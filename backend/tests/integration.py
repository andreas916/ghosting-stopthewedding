"""Start an isolated REAL PocketBase runtime and test the API. No Docker required.
Run: python3 tests/integration.py --pocketbase /path/to/pocketbase
"""
import argparse,json,os,secrets,socket,subprocess,tempfile,time,unittest,urllib.error,urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class API(unittest.TestCase):
    def req(self,method,path,body=None,token=None,key=None):
        headers={'Content-Type':'application/json'}
        if token:headers['Authorization']='Bearer '+token
        if key:headers['X-API-Key']=key
        request=urllib.request.Request(self.base+path,method=method,headers=headers,data=json.dumps(body).encode() if body is not None else None)
        try:
            with urllib.request.urlopen(request,timeout=10) as r:
                raw=r.read();return r.status,json.loads(raw) if raw else None
        except urllib.error.HTTPError as e:
            raw=e.read();return e.code,json.loads(raw) if raw else None
    def check(self,method,path,expected=200,body=None,token=None,key=None):
        status,data=self.req(method,path,body,token,key)
        self.assertEqual(status,expected,(method,path,data));return data
    def test_01_catalog_and_auth(self):
        self.check('GET','/api/ghosting/health')
        ds=self.check('GET','/api/ghosting/destinations?dataset=demo');self.assertEqual(ds['totalItems'],10)
        regular=self.check('GET','/api/ghosting/destinations?dataset=demo&hidden_gem=false');self.assertEqual(regular['totalItems'],7)
        curated=self.check('GET','/api/ghosting/destinations?dataset=demo&hidden_gem=true');self.assertEqual(curated['totalItems'],3)
        self.check('GET','/api/ghosting/destinations?page=-1',400)
        self.check('GET','/api/ghosting/destinations',key=self.key)
        self.check('GET','/api/ghosting/destinations',401,key='wrong-key')
        self.check('GET','/api/ghosting/itineraries',401)
        # Underlying records are locked; access must use domain endpoints.
        self.check('GET','/api/collections/destinations/records',403)
        self.check('POST','/api/collections/destinations/records',403,body={'name':'Injected'})
    def test_02_recommend_and_generate(self):
        r=self.check('POST','/api/ghosting/recommendations',body={'region':'Wilayah Demo','interests':['budaya'],'budget':50000});self.assertTrue(r['items'][0]['reasons'])
        p=self.check('POST','/api/ghosting/itineraries/generate',body=self.prefs);self.assertTrue(p['agenda']);self.assertLessEqual(p['total_known_cost'],100000);self.assertTrue(p['is_demo'])
        self.check('POST','/api/ghosting/itineraries/generate',400,body={**self.prefs,'date':'2026-02-30'})
        self.check('POST','/api/ghosting/itineraries/generate',400,body={**self.prefs,'budget':-1})
        event=self.check('POST','/api/ghosting/itineraries/generate',body={**self.prefs,'event_ids':['demoeven0000001']});self.assertEqual(event['agenda'][0]['event_id'],'demoeven0000001')
    def test_03_itinerary_ownership(self):
        data={'title':'Rencana Uji','preferences':self.prefs}
        r=self.check('POST','/api/ghosting/itineraries',201,body=data,token=self.a)
        path='/api/ghosting/itineraries/'+r['id']
        self.check('GET',path,token=self.a)
        self.check('GET',path,404,token=self.b)
        self.check('PUT',path,404,body=data,token=self.b)
        self.check('DELETE',path,404,token=self.b)
        changed=self.check('PUT',path,body={**data,'preferences':{**self.prefs,'end_time':'12:00'}},token=self.a);self.assertLessEqual(changed['plan']['estimated_finish_time'],'12:00')
        self.check('DELETE',path,204,token=self.a)
        self.check('GET',path,404,token=self.a)
    def test_04_reviews_moderation_and_reports(self):
        base='/api/ghosting/destinations/demodest0000001'
        body={'text':'Biaya kunjungan cukup jelas dan tempat terawat.','visited_on':'2026-11-01','green_flags':['biaya_transparan'],'red_flags':['akses_sulit']}
        self.check('PUT',base+'/review',401,body=body)
        r=self.check('PUT',base+'/review',201,body=body,token=self.a)
        self.check('PUT',base+'/review',body={**body,'text':'Pengalaman diperbarui setelah mengunjungi tempat.'},token=self.a)
        s=self.check('GET',base);self.assertEqual(s['experience_summary']['total_reviews'],1)
        self.check('PUT',base+'/review',400,body={**body,'red_flags':['unknown']},token=self.a)
        report='/api/ghosting/reviews/'+r['id']+'/reports'
        self.check('POST',report,201,body={'reason':'Informasi ini perlu ditinjau kembali.'},token=self.b)
        self.check('POST',report,400,body={'reason':'Laporan kedua seharusnya ditolak.'},token=self.b)
        mod='/api/ghosting/admin/reviews/'+r['id']+'/moderation'
        self.check('POST',mod,403,body={'status':'hidden'},token=self.b)
        self.check('POST',mod,body={'status':'hidden'},token=self.admin)
        s=self.check('GET',base);self.assertEqual(s['experience_summary']['total_reviews'],0)
        r2=self.check('PUT',base+'/review',body=body,token=self.a);self.assertEqual(r2['status'],'hidden')
        self.check('DELETE',base+'/review',404,token=self.b)
        self.check('DELETE',base+'/review',204,token=self.a)
    def test_05_favorites_ownership(self):
        path='/api/ghosting/favorites/demodest0000002'
        self.check('PUT',path,201,token=self.a)
        self.check('PUT',path,token=self.a)
        mine=self.check('GET','/api/ghosting/favorites',token=self.a);self.assertEqual(mine['totalItems'],1)
        other=self.check('GET','/api/ghosting/favorites',token=self.b);self.assertEqual(other['totalItems'],0)
        self.check('DELETE',path,404,token=self.b)
        self.check('DELETE',path,204,token=self.a)
    def test_06_drafts_and_expired_events(self):
        ds=self.check('GET','/api/ghosting/destinations')
        record=ds['items'][0]
        self.check('PATCH','/api/collections/destinations/records/'+record['id'],body={'status':'draft'},token=self.admin)
        self.check('GET','/api/ghosting/destinations/'+record['id'],404)
        self.check('PATCH','/api/collections/destinations/records/'+record['id'],body={'status':'published'},token=self.admin)
        ev=self.check('GET','/api/ghosting/events?date=2026-12-05');self.assertEqual(ev['totalItems'],1)
        self.check('GET','/api/ghosting/events?date=2026-02-30',400)

    def test_07_real_catalogue_and_itinerary_boundary(self):
        base = '/api/ghosting/destinations'
        real = self.check('GET', base + '?dataset=real&perPage=100')
        self.assertEqual(real['totalItems'], 50)
        self.assertEqual(len({d['region'] for d in real['items']}), 10)
        self.assertEqual(sum(d['hidden_gem'] for d in real['items']), 40)
        self.assertTrue(all(d['story'].count('\n\n') == 1 and not d['is_demo'] for d in real['items']))
        bandung = self.check('GET', base + '?dataset=real&region=Bandung')
        self.assertEqual(bandung['totalItems'], 5)
        self.assertEqual(self.check('GET', base + '?dataset=real&region=Bandung&hidden_gem=true')['totalItems'], 4)
        self.check('GET', base + '?dataset=unknown', 400)
        puro_id = 'gstdest00000044'
        story_search = self.check('GET', base + '?dataset=real&q=Kumenyar')
        self.assertEqual([d['id'] for d in story_search['items']], [puro_id])
        detail = self.check('GET', base + '/' + puro_id)
        self.assertIn('Kyai Roro Kumenyar', detail['story'])
        self.assertEqual(detail['timezone'], 'Asia/Jakarta')
        self.assertFalse(detail['schedule_available'])
        for key in ('cost', 'open_time', 'close_time', 'duration_minutes', 'latitude', 'longitude'):
            self.assertIsNone(detail[key], key)
        discover = self.check('POST', '/api/ghosting/recommendations', body={'region':'Yogyakarta'})
        self.assertEqual(discover['totalItems'], 5)
        constrained = self.check('POST', '/api/ghosting/recommendations', body={'region':'Yogyakarta','budget':50000})
        self.assertEqual(constrained['totalItems'], 0)
        plan = self.check('POST', '/api/ghosting/itineraries/generate', body={
            **self.prefs, 'region':'Yogyakarta', 'start_location_id':puro_id, 'must_visit_ids':[puro_id],
        })
        self.assertEqual(plan['agenda'], [])
        self.assertIn('belum tersedia', plan['unscheduled'][0]['reason'])
        self.assertEqual(self.check('GET','/api/ghosting/events?date=2026-12-05&dataset=real')['totalItems'],0)

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--pocketbase',required=True);args=parser.parse_args()
    binary=str(Path(args.pocketbase).resolve())
    with tempfile.TemporaryDirectory(prefix='ghosting-api-test-') as tmp:
        admin_pass=secrets.token_urlsafe(24)
        env={**os.environ,'PARTNER_EDUCATION_KEY':secrets.token_urlsafe(24)}
        # Bind to a free loopback port in this process's execution environment.
        with socket.socket() as s:s.bind(('127.0.0.1',0));port=s.getsockname()[1]
        common=['--dir='+tmp+'/data','--hooksDir='+str(ROOT/'pb_hooks'),'--migrationsDir='+str(ROOT/'pb_migrations'),'--automigrate=false']
        subprocess.run([binary,'migrate','up',*common],check=True,capture_output=True)
        subprocess.run([binary,'superuser','upsert','admin@example.test',admin_pass,*common],check=True,capture_output=True)
        with open(tmp+'/server.log','w') as log:
            process=subprocess.Popen([binary,'serve','--http=127.0.0.1:'+str(port),*common],env=env,stdout=log,stderr=log)
            API.base='http://127.0.0.1:'+str(port);API.key=env['PARTNER_EDUCATION_KEY']
            helper=API()
            try:
                for _ in range(100):
                    try:urllib.request.urlopen(API.base+'/api/ghosting/health',timeout=1).close();break
                    except Exception:time.sleep(.1)
                else:raise RuntimeError('PocketBase did not start')
                for attr,email in [('a','a@example.test'),('b','b@example.test')]:
                    pwd=secrets.token_urlsafe(24)
                    helper.check('POST','/api/collections/users/records',200,body={'email':email,'password':pwd,'passwordConfirm':pwd,'name':'Pengguna Uji'})
                    result=helper.check('POST','/api/collections/users/auth-with-password',body={'identity':email,'password':pwd});setattr(API,attr,result['token'])
                result=helper.check('POST','/api/collections/_superusers/auth-with-password',body={'identity':'admin@example.test','password':admin_pass});API.admin=result['token']
                API.prefs={'region':'Wilayah Demo','date':'2026-12-05','start_time':'08:00','end_time':'17:00','budget':100000,'mode':'car','start_location_id':'demo-start','interests':['budaya']}
                result=unittest.TextTestRunner(verbosity=2).run(unittest.defaultTestLoader.loadTestsFromTestCase(API))
                if not result.wasSuccessful():raise SystemExit(1)
            finally:process.terminate();process.wait(timeout=10)
if __name__=='__main__':main()
