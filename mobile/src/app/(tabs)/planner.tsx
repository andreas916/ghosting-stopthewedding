import {useMemo,useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {api} from '../../services/ApiService';
import {useAsync} from '../../hooks/useAsync';
import {useAuth,usePlanner} from '../../context/AppContext';
import {Button,Empty,Header,Input,Loading,Notice,Page,Pill,PlanTimeline,s} from '../../components/ui';
import {COLORS as C} from '../../theme/colors';
import {PlannerDateTime} from '../../components/PlannerDateTime';
import {errorText,localDate} from '../../utils/format';
import {validatePlanner,type PlannerFields} from '../../utils/validators';
import type {Plan,Preferences} from '../../types';

export default function PlannerScreen() {
  const auth=useAuth(),selection=usePlanner();
  const {data,loading,error:loadError,refresh}=useAsync(api.destinations);
  const events=useAsync(api.events);
  const [fields,setFields]=useState<PlannerFields>({region:'',date:localDate(1),start:'08:00',end:'12:00',budget:'50000'});
  const [mode,setMode]=useState<Preferences['mode']>('car'),[interests,setInterests]=useState(['budaya']),[eventIds,setEventIds]=useState<string[]>([]);
  const [origin,setOrigin]=useState(''),[showOrigins,setShowOrigins]=useState(false),[returnToStart,setReturnToStart]=useState(false);
  const [errors,setErrors]=useState<Partial<Record<keyof PlannerFields,string>>>({}),[error,setError]=useState(''),[busy,setBusy]=useState(false),[saving,setSaving]=useState(false),[showPlaces,setShowPlaces]=useState(false);
  const [generated,setGenerated]=useState<{plan:Plan;preferences:Preferences;inputs:string;saved:boolean}|null>(null);
  const [title,setTitle]=useState('Jelajah budaya sehari');
  const [handledTarget,setHandledTarget]=useState<typeof selection.target>(null);
  if(handledTarget!==selection.target) {
    setHandledTarget(selection.target);
    if(selection.target) {
      const target=selection.target;
      setFields(prev=>({...prev,region:target.region,manualTravel:prev.region===target.region?prev.manualTravel:''}));
      setOrigin(target.id);
      setEventIds([]);
    }
  }
  const planningDestinations=useMemo(()=>(data?.items??[]).slice().sort((a,b)=>
    Number(a.is_demo)-Number(b.is_demo)||a.region.localeCompare(b.region,'id')), [data]);
  const regions=useMemo(()=>Array.from(new Set(planningDestinations.map(d=>d.region))),[planningDestinations]);
  const region=regions.includes(fields.region)?fields.region:regions[0]??'';
  const regionDestinations=planningDestinations.filter(d=>d.region===region);
  const availableEvents=events.data?.items.filter(x=>x.date===fields.date&&regionDestinations.some(d=>d.id===x.destination_id))||[];
  const startingDestination=regionDestinations.find(d=>d.id===origin);
  const hasDemoStart=regionDestinations.some(d=>d.is_demo);
  const selectedStart=regionDestinations.find(d=>selection.selected.includes(d.id));
  const mappedStart=regionDestinations.find(d=>d.latitude!=null&&d.longitude!=null);
  const startLocationId=startingDestination?.id??(hasDemoStart?'demo-start':selectedStart?.id??mappedStart?.id??regionDestinations[0]?.id??'');
  const startLocationName=regionDestinations.find(d=>d.id===startLocationId)?.name??'Titik awal contoh';
  const selectedPlaces=selection.selected.filter(id=>regionDestinations.some(d=>d.id===id));
  const prefs:Preferences={region,date:fields.date,start_time:fields.start,end_time:fields.end,budget:Number(fields.budget),mode,start_location_id:startLocationId,...(returnToStart?{end_location_id:startLocationId}:{}),interests,must_visit_ids:selectedPlaces,event_ids:eventIds,
    ...(!hasDemoStart?{allow_estimates:true,...(fields.manualTravel?{manual_travel_minutes:Number(fields.manualTravel)}:{})}:{}),
  };
  const inputs=JSON.stringify({...prefs,budget:fields.budget});
  const result=generated?.inputs===inputs?generated:null;
  const demoOnly=planningDestinations.length>0&&planningDestinations.every(d=>d.is_demo);

  function change(k:keyof PlannerFields,value:string) {
    setFields(prev=>{
      const next={...prev,[k]:value};
      if(k==='region')next.manualTravel='';
      if(k==='start'&&value>=prev.end) {
        const endHour=Number(value.slice(0,2))+2;
        next.end=endHour>=24?'23:59':`${String(endHour).padStart(2,'0')}${value.slice(2)}`;
      }
      return next;
    });
    setErrors(prev=>({...prev,[k]:undefined,...(k==='region'?{manualTravel:undefined}:{}),...(k==='start'?{end:undefined}:{})}));
    if(k==='date'||k==='region')setEventIds([]);
    if(k==='region')setOrigin('');
  }
  async function generate() {
    const next=validatePlanner({...fields,region,manualTravel:hasDemoStart?undefined:fields.manualTravel});
    setError('');setErrors(next);if(Object.keys(next).length)return;
    setBusy(true);setGenerated(null);
    try {
      const plan=await api.generate(prefs);
      // Earlier servers omit this field and cannot build estimated real-world plans.
      if(prefs.allow_estimates&&!plan.agenda.length&&!('return_travel_source' in plan)) {
        setError('Generator di server GHOSTING masih memakai versi lama. Minta pengelola STB memperbarui backend, lalu coba lagi.');
        return;
      }
      setGenerated({plan,preferences:prefs,inputs,saved:false});
    }catch(e){setError(errorText(e));}finally{setBusy(false);}
  }
  async function save() {if(!result||result.saved)return;if(!auth.token){router.push({pathname:'/auth',params:{returnTo:'/planner'}});return;}if(!title.trim()){setError('Beri judul rencana terlebih dahulu.');return;}setSaving(true);setError('');try{const stored=await api.save(title.trim(),result.preferences,auth.token);setGenerated({...result,plan:stored.plan,preferences:stored.preferences,saved:true});}catch(e){setError(errorText(e));}finally{setSaving(false);}}
  return <Page><Header title="Rencanakan jejakmu" subtitle="Satu hari, banyak cerita."/>{loading?<Loading/>:loadError?<Empty title="Data belum tersedia" text={loadError} onRetry={refresh}/>:!regions.length?<Empty title="Belum ada daerah yang bisa direncanakan" text="Coba jelajahi destinasi sambil menunggu data kunjungan tersedia." action="Buka Jelajah" onRetry={()=>router.navigate('/')}/>:<>
    {demoOnly?<Notice text="Katalog saat ini hanya memuat destinasi demo."/>:hasDemoStart?<Notice text="Wilayah Demo menggunakan destinasi simulasi."/>:null}
    <View style={s.card}><Text style={s.h3}>Daerah tujuan</Text>
      {regions.length===1?<Text style={s.body}>{region}</Text>:<View style={[s.row,{flexWrap:'wrap'}]}>{regions.map(r=><Pill key={r} text={r} active={r===region} onPress={()=>{if(r!==region)change('region',r);}}/>)}</View>}
      <PlannerDateTime date={fields.date} start={fields.start} end={fields.end} errors={errors} onChange={change}/>
      <Input label="Anggaran kunjungan (Rp)" keyboardType="number-pad" value={fields.budget} onChangeText={v=>change('budget',v)} error={errors.budget}/>
      <Text style={s.small}>Anggaran untuk tiket dan aktivitas yang tarifnya tersedia. Tarif yang belum diketahui, transportasi, dan konsumsi perlu dihitung terpisah.</Text>
    </View>
    <View style={s.card}><Text style={s.h3}>Cara dan minat perjalanan</Text><View style={[s.row,{flexWrap:'wrap'}]}>{([{id:'car',label:'Mobil'},{id:'motorcycle',label:'Motor'},{id:'walking',label:'Jalan kaki'}] as const).map(x=><Pill key={x.id} text={x.label} active={mode===x.id} onPress={()=>setMode(x.id)}/>)}</View><View style={[s.row,{flexWrap:'wrap'}]}>{['budaya','alam','sejarah','kuliner'].map(x=><Pill key={x} text={x.charAt(0).toUpperCase()+x.slice(1)} active={interests.includes(x)} onPress={()=>setInterests(prev=>prev.includes(x)?prev.filter(y=>y!==x):[...prev,x])}/>)}</View></View>
    {!hasDemoStart?<View style={s.card}>
      <Input label="Cadangan perpindahan (menit)" placeholder="Opsional" keyboardType="number-pad"
        value={fields.manualTravel??''} onChangeText={v=>change('manualTravel',v)} error={errors.manualTravel}/>
      <Text style={s.small}>Dipakai untuk setiap perpindahan tanpa estimasi, termasuk saat kembali. Masukkan waktu sesuai moda dan tambahkan waktu penyeberangan jika diperlukan.</Text>
    </View>:null}
    <View style={s.card}><Text style={s.h3}>Titik awal perjalanan</Text><Pill text={`${startLocationName} ▾`} active onPress={()=>setShowOrigins(!showOrigins)}/>{showOrigins?<View style={{gap:8}}>{hasDemoStart?<Pill text="Titik awal contoh" active={startLocationId==='demo-start'} onPress={()=>{setOrigin('demo-start');setShowOrigins(false);}}/>:null}{regionDestinations.map(d=><Pill key={d.id} text={d.name} active={startLocationId===d.id} onPress={()=>{setOrigin(d.id);setShowOrigins(false);}}/>)}</View>:null}<Pill text={returnToStart?'✓ Kembali ke titik awal':'Kembali ke titik awal'} active={returnToStart} onPress={()=>setReturnToStart(!returnToStart)}/></View>
    <View style={s.card}>
      <Pressable accessibilityRole="button" accessibilityState={{expanded:showPlaces}} onPress={()=>setShowPlaces(!showPlaces)} style={s.between}>
        <View><Text style={s.h3}>Tempat wajib dikunjungi</Text><Text style={s.muted}>{selectedPlaces.length} tempat dipilih · opsional</Text></View>
        <Ionicons name={showPlaces?'chevron-up':'chevron-down'} size={20} color={C.primary}/>
      </Pressable>
      {showPlaces?<>
        {regionDestinations.map(d=><Pill key={d.id} text={`${selectedPlaces.includes(d.id)?'✓ ':''}${d.name}`}
          active={selectedPlaces.includes(d.id)} onPress={()=>selection.toggle(d.id)}/>)}
        {selectedPlaces.length?<Button title="Kosongkan pilihan" variant="outline" onPress={()=>selection.clear(selectedPlaces)}/>:null}
      </>:null}
    </View>
    {availableEvents.length?<View style={s.card}><Text style={s.h3}>Acara pada tanggal pilihan</Text>{availableEvents.map(e=><Pill key={e.id} text={`${eventIds.includes(e.id)?'✓ ':''}${e.name} · ${e.start_time}`} active={eventIds.includes(e.id)} onPress={()=>setEventIds(prev=>prev.includes(e.id)?prev.filter(x=>x!==e.id):[...prev,e.id])}/>)}</View>:null}
    {events.error?<View style={{gap:8}}><Notice text="Acara belum dapat dimuat. Kamu tetap bisa menyusun rencana tanpa acara."/><Button title="Muat ulang acara" variant="outline" onPress={events.refresh}/></View>:null}
    <Button title="Susun itinerary" icon="sparkles-outline" busy={busy} disabled={saving} onPress={generate}/>{error?<Notice text={error} tone="error"/>:null}
    {generated&&!result?<Notice text="Isian berubah. Tekan Susun itinerary untuk melihat hasil terbaru."/>:null}
    {result?<View style={{gap:18}}><View style={s.divider}/>{result.plan.agenda.length?<><Header title="Rencana perjalananmu" subtitle={result.plan.status==='partial'?'Ada pilihan yang belum dapat dimasukkan.':'Periksa waktu dan tarif sebelum berangkat.'}/>{result.plan.is_demo?<Notice text="Rencana ini menggunakan data simulasi untuk demonstrasi aplikasi."/>:null}<PlanTimeline plan={result.plan}/><Input label="Nama rencana" value={title} onChangeText={setTitle}/><Button title={result.saved?'Sudah tersimpan':auth.user?'Simpan rencana':'Masuk untuk menyimpan'} icon={result.saved?'checkmark':'bookmark-outline'} busy={saving} disabled={result.saved} onPress={save}/>{result.saved?<Button title="Buka rencana tersimpan" variant="outline" onPress={()=>router.navigate('/saved')}/>:null}</>:<>
      <Empty title="Belum ada agenda" text="Periksa penyebab di bawah, lalu sesuaikan rencanamu."/>
      {result.plan.unscheduled.map(item=><Notice key={item.destination_id??item.event_id} text={item.name?`${item.name}. ${item.reason}`:item.reason}/>)}
      {(result.plan.empty_reasons?.length?result.plan.empty_reasons:result.plan.unscheduled.length?[]:result.plan.warnings.slice(0,1))
        .map(reason=><Notice key={reason} text={reason}/>)}
    </>}</View>:null}
  </>}</Page>;
}
