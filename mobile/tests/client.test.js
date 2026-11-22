import {createClient,normalizeBaseUrl} from '../src/services/clientCore';
const response=(status,body)=>({status,ok:status>=200&&status<300,text:async()=>typeof body==='string'?body:JSON.stringify(body)});
test('root and trailing slash normalize without accepting embedded credentials',()=>{
  expect(normalizeBaseUrl(' https://example.test/ ')).toBe('https://example.test/api');
  expect(normalizeBaseUrl('https://example.test/api///')).toBe('https://example.test/api');
  for(const url of ['ftp://example.test','https://user:pass@example.test','https://example.test?key=secret','https://example.test/#fragment'])expect(()=>normalizeBaseUrl(url)).toThrow();
});
test('body and bearer token reach the intended service only',async()=>{
  let base='https://one.test/api';const fetcher=jest.fn(async()=>response(200,{ok:true}));const call=createClient(()=>base,fetcher);
  await call('/plans',{method:'POST',body:{title:'Budaya'},token:'user-token'});
  expect(fetcher.mock.calls[0][0]).toBe('https://one.test/api/plans');
  expect(fetcher.mock.calls[0][1]).toEqual(expect.objectContaining({method:'POST',body:'{"title":"Budaya"}',headers:expect.objectContaining({Authorization:'Bearer user-token'})}));
  base='https://two.test/api';await call('/health');
  expect(fetcher.mock.calls[1][0]).toBe('https://two.test/api/health');
  expect(fetcher.mock.calls[1][1].headers.Authorization).toBeUndefined();
});
test('expired session retains status for logout handling',async()=>{
  await expect(createClient(()=> 'https://test.test/api',async()=>response(401,{message:'Unauthorized'}))('/private')).rejects.toMatchObject({status:401,message:expect.stringContaining('masuk kembali')});
});
test('incorrect password and HTML tunnel failures have readable messages',async()=>{
  await expect(createClient(()=> 'https://test.test/api',async()=>response(400,{}))('/auth/auth-with-password')).rejects.toThrow('Email atau password salah');
  await expect(createClient(()=> 'https://test.test/api',async()=>response(502,'<html>offline</html>'))('/health')).rejects.toThrow('502');
  await expect(createClient(()=> 'https://test.test/api',async()=>response(200,'<html>wrong site</html>'))('/health')).rejects.toThrow('Respons layanan tidak sesuai');
});
test('delete handles empty 204 and offline networks are explained',async()=>{
  await expect(createClient(()=> 'https://test.test/api',async()=>response(204,''))('/private',{method:'DELETE'})).resolves.toBeNull();
  await expect(createClient(()=> 'https://test.test/api',async()=>{throw new TypeError('Failed to fetch');})('/health')).rejects.toThrow('Tidak dapat terhubung');
});
test('timeout aborts stalled request',async()=>{
  const never=(_url,{signal})=>new Promise((_resolve,reject)=>signal.addEventListener('abort',()=>reject(new Error('aborted'))));
  await expect(createClient(()=> 'https://test.test/api',never,5)('/health')).rejects.toThrow('terlalu lama');
});
