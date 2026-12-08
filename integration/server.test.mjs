import assert from 'node:assert/strict';
import test from 'node:test';
import {createIntegrationServer} from './server.mjs';

const ghostingUrl = 'https://ghosting.example.test/api';
const paceUrl = 'https://pace.example.test/api';
const paceKey = 'test-key';
const session = {id:'session-01', questions:[{id:'question-01',prompt:'Example?',options:['A','B']}]};
const answers = [{question_id:'question-01',selected_index:0}];
const result = {score:100,correct:1,total:1,feedback:[]};
const startPath = '/pace/assessments';
const submitPath = '/pace/assessments/session-01/submit';

async function fixture(t, options) {
  const server = createIntegrationServer({ghostingUrl, paceUrl, ...options});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve())));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  return (path, token, body) => fetch(base + path, body === undefined ? {} : {
    method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},
    body:JSON.stringify(body),
  });
}

test('public PACE concepts work without a key; assessment reports missing configuration', async t=>{
  const items=[{id:'travel-vocabulary'}];
  const call=await fixture(t,{fetcher:async(url,options)=>{
    assert.equal(url,paceUrl+'/concepts');
    assert.equal(options.method,'GET');
    assert.equal(options.headers,undefined);
    return Response.json({items});
  }});
  const list=await call('/pace/concepts');
  assert.deepEqual(await list.json(),{items});
  assert.equal((await call(startPath,'a',{concept_id:'travel-vocabulary'})).status,503);
});

const touristConcepts = [
  'travel-vocabulary',
  'museum-history-vocabulary',
  'beach-river-vocabulary',
  'crafts-traditions-vocabulary',
];

for (const conceptId of touristConcepts) {
  test(`${conceptId}: loads its material and preserves the learner between create and submit`, async t=>{
    const learners=[];
    const material = {items:[{id:'material-01',concept_id:conceptId,content:'Example material'}]};
    const materialPath = `/pace/concepts/${conceptId}/materials`;
    const call=await fixture(t,{paceKey,fetcher:async(url,options)=>{
      if(url.startsWith(ghostingUrl)){
        assert.equal(url,ghostingUrl+'/auth/auth-refresh');
        assert.equal(options.headers.Authorization,'Bearer user-token');
        assert.equal(options.headers['X-API-Key'],undefined);
        return Response.json({record:{id:'user-01',email:'example@example.test'}});
      }
      if(options.method==='GET'){
        assert.equal(url,paceUrl+materialPath.slice('/pace'.length));
        assert.equal(options.headers,undefined);
        return Response.json(material);
      }
      assert.equal(options.headers.Authorization,undefined);
      assert.equal(options.headers['X-API-Key'],paceKey);
      const match=url.match(/\/partner\/learners\/([a-f0-9]{64})\/assessments(\/session-01\/submit)?$/);
      assert.ok(match);
      learners.push(match[1]);
      assert.deepEqual(JSON.parse(options.body),match[2]?{answers}:{concept_id:conceptId});
      return match[2]?Response.json(result):Response.json(session,{status:201});
    }});
    const materials = await call(materialPath);
    assert.equal(materials.status,200);
    assert.deepEqual(await materials.json(),material);
    const created=await call(startPath,'user-token',{concept_id:conceptId});
    assert.equal(created.status,201);
    assert.deepEqual(await created.json(),session);
    const graded=await call(submitPath,'user-token',{answers});
    assert.equal(graded.status,200);
    assert.deepEqual(await graded.json(),result);
    assert.equal(learners.length,2);
    assert.equal(learners[0],learners[1]);
  });
}

test('rejects an expired GHOSTING session and handles partner outages', async t=>{
  let upstreamCalls=0;
  const call=await fixture(t,{paceKey,fetcher:async(url,options)=>{
    upstreamCalls++;
    if(url.startsWith(ghostingUrl)){
      return options.headers.Authorization==='Bearer expired'?new Response(null,{status:401}):Response.json({record:{id:'user-01'}});
    }
    return new Response('<html>failure</html>',{status:502});
  }});
  assert.equal((await call(startPath,null,{concept_id:'travel-vocabulary'})).status,401);
  assert.equal((await call(startPath,'token',{concept_id:'outside-scope'})).status,400);
  assert.equal(upstreamCalls,0);
  assert.equal((await call(startPath,'expired',{concept_id:'travel-vocabulary'})).status,401);
  assert.equal(upstreamCalls,1);
  assert.equal((await call(startPath,'token',{concept_id:'travel-vocabulary'})).status,503);
});
