import {useCallback,useState} from 'react';
import {Text,View} from 'react-native';
import {router,useLocalSearchParams} from 'expo-router';
import {useAuth} from '../../context/AppContext';
import {useAsync} from '../../hooks/useAsync';
import {api} from '../../services/ApiService';
import type {PaceResult,PaceSession} from '../../services/partnerTypes';
import {Button,Header,Loading,Notice,Page,Pill,s} from '../../components/ui';
import {errorText} from '../../utils/format';
import {travelQuizzes} from '../../utils/partnerCatalogue';
import {PartnerCacheNotice} from '../../components/DestinationPartners';

export default function DestinationQuizScreen() {
  const {id}=useLocalSearchParams<{id:string}>();
  const quiz=travelQuizzes.find(item=>item.id===id);
  if(!quiz)return <Page><Header title="Kuis PACE" back/><Notice text="Kuis ini tidak tersedia."/></Page>;
  return <Quiz key={quiz.id} id={quiz.id} title={quiz.title}/>;
}

function Quiz({id,title}: {id:string;title:string}) {
  const {token,user,ready}=useAuth();
  return <Page>
    <Header title={title} subtitle="Bahasa Inggris untuk berwisata · PACE" back/>
    <Materials id={id}/>
    <Assessment key={user?.id??'guest'} id={id} token={token} ready={ready}/>
  </Page>;
}

function Materials({id}: {id:string}) {
  const load=useCallback(()=>api.paceMaterials(id),[id]);
  const {data,loading,error,refresh}=useAsync(load);
  const [expanded,setExpanded]=useState(false);
  const materials=data?.items??[];
  return <View style={s.card}>
    <Text style={s.h2}>Materi PACE</Text>
    {data?.cachedAt!==undefined?<PartnerCacheNotice partner="PACE" cachedAt={data.cachedAt} onRetry={refresh}/>:null}
    {loading?<Loading text="Memuat materi…"/>:error
      ?<><Text style={s.muted}>Materi PACE belum dapat dimuat.</Text><Button title="Muat ulang materi" variant="outline" onPress={refresh}/></>
      :materials.length?<><Button title={expanded?'Tutup materi':'Baca materi'} variant="outline" onPress={()=>setExpanded(!expanded)}/>
        {expanded?materials.map(material=><View key={material.id} style={{gap:6}}>
          <Text style={s.h3}>{material.title}</Text>
          {!material.reviewed?<Text style={s.small}>Materi contoh dari PACE</Text>:null}
          <Text style={s.body}>{material.content}</Text>
        </View>):null}</>
      :<Text style={s.muted}>Materi untuk kuis ini belum tersedia.</Text>}
  </View>;
}

function Assessment({id,token,ready}: {id:string;token:string;ready:boolean}) {
  const [session,setSession]=useState<PaceSession|null>(null);
  const [answers,setAnswers]=useState<Record<string,number>>({});
  const [step,setStep]=useState(0);
  const [result,setResult]=useState<PaceResult|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const question=session?.questions[step];

  async function run(action:()=>Promise<void>) {
    setBusy(true);
    setError('');
    try {await action();}
    catch(cause){setError(errorText(cause));}
    finally{setBusy(false);}
  }

  function start() {
    void run(async()=>{
      const next=await api.startPaceQuiz(id,token);
      if(!next?.id||!Array.isArray(next.questions)||!next.questions.length||
        next.questions.some(q=>!q.id||typeof q.prompt!=='string'||!Array.isArray(q.options)||!q.options.length)){
        throw new Error('Soal kuis belum tersedia dari PACE.');
      }
      setSession(next);
      setAnswers({});
      setStep(0);
      setResult(null);
    });
  }

  function submit() {
    if(!session||session.questions.some(q=>answers[q.id]===undefined))return;
    void run(async()=>{
      const response=await api.submitPaceQuiz(session.id,session.questions.map(q=>({
        question_id:q.id,selected_index:answers[q.id],
      })),token);
      if(!Number.isFinite(response?.score)||!Array.isArray(response.feedback)){
        throw new Error('Hasil kuis belum tersedia dari PACE.');
      }
      setResult(response);
    });
  }

  if(!ready)return <Loading/>;
  if(!token)return <View style={s.card}>
    <Text style={s.h2}>Kuis PACE</Text>
    <Button title="Masuk untuk ikut kuis" onPress={()=>router.push('/auth')}/>
  </View>;

  return <View style={s.card}>
    {error?<Notice tone="error" text={error}/>:null}
    {result?<View style={{gap:12}}>
      <Text style={s.h2}>Skor {result.score.toLocaleString('id-ID')}/100</Text>
      <Text style={s.body}>{result.correct} dari {result.total} jawaban benar</Text>
      {result.feedback.map(feedback=><View key={feedback.question_id} style={{gap:3}}>
        <Text style={s.h3}>{session?.questions.find(q=>q.id===feedback.question_id)?.prompt}</Text>
        <Text style={s.muted}>{feedback.correct?'Benar':'Perlu ditinjau'}</Text>
        <Text style={s.body}>{feedback.explanation}</Text>
      </View>)}
      <Button title="Ulangi kuis" variant="outline" busy={busy} onPress={start}/>
    </View>:question&&session?<View style={{gap:10}}>
      <Text style={s.small}>Soal {step+1} dari {session.questions.length}</Text>
      <Text style={s.h2}>{question.prompt}</Text>
      {question.options.map((choice,index)=><Pill key={index} text={choice}
        active={answers[question.id]===index}
        onPress={busy?undefined:()=>setAnswers(previous=>({...previous,[question.id]:index}))}/>)}
      {step>0?<Button title="Soal sebelumnya" variant="outline" disabled={busy} onPress={()=>setStep(step-1)}/>:null}
      {step+1<session.questions.length
        ?<Button title="Soal berikutnya" disabled={answers[question.id]===undefined} onPress={()=>setStep(step+1)}/>
        :<Button title="Kirim jawaban" busy={busy} disabled={answers[question.id]===undefined} onPress={submit}/>}
    </View>:<><Text style={s.h2}>Kuis PACE</Text><Button title="Mulai kuis" busy={busy} onPress={start}/></>}
  </View>;
}
