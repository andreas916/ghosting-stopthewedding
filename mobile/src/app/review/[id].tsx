import {useCallback,useState} from 'react';
import {Text,View} from 'react-native';
import {router,useLocalSearchParams} from 'expo-router';
import {api} from '../../services/ApiService';
import {useAuth} from '../../context/AppContext';
import {useAsync} from '../../hooks/useAsync';
import {Button,Empty,Header,Input,Loading,Notice,Page,Pill,s} from '../../components/ui';
import {errorText,FLAG_LABELS,GREEN_FLAGS,localDate,RED_FLAGS} from '../../utils/format';
import {COLORS as C} from '../../theme/colors';
import type {Testimony} from '../../types';

export default function ReviewScreen() {
  const {id}=useLocalSearchParams<{id:string}>(),{user,token,ready}=useAuth();
  const load=useCallback(async()=>{
    if(!token)return null;
    const [destination,reviews]=await Promise.all([api.destination(id),api.myReviews(token)]);
    return {name:destination.name,mine:reviews.items.find(review=>review.destination_id===id)};
  },[id,token]);
  const {data,loading,error,refresh}=useAsync(load);

  return <Page><Header title="Bagikan pengalaman" back/>{!ready?<Loading/>:!user?<Empty title="Masuk terlebih dahulu" text="Testimoni dikaitkan dengan akunmu agar dapat diperbarui." action="Masuk" onRetry={()=>router.push('/auth')}/>:loading?<Loading/>:error||!data?<Empty title="Testimoni belum dapat dimuat" text={error||'Informasi testimoni tidak tersedia.'} onRetry={refresh}/>:<ReviewForm key={id} id={id} token={token} name={data.name} mine={data.mine}/>}</Page>;
}

function ReviewForm({id,token,name,mine}: {id:string;token:string;name:string;mine?:Testimony}) {
  const [text,setText]=useState(mine?.text??''),[visited,setVisited]=useState(mine?.visited_on??localDate());
  const [green,setGreen]=useState(mine?.green_flags??[]),[red,setRed]=useState(mine?.red_flags??[]);
  const [busy,setBusy]=useState(false),[error,setError]=useState('');
  const [message,setMessage]=useState(mine?.status==='hidden'?'Testimoni sedang disembunyikan oleh admin. Perubahan tetap menunggu peninjauan.':'');
  async function save(){setError('');if(text.trim().length<10){setError('Ceritakan pengalaman minimal 10 karakter.');return;}const date=new Date(`${visited}T12:00:00Z`);if(!/^\d{4}-\d{2}-\d{2}$/.test(visited)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==visited||visited>localDate()){setError('Tanggal kunjungan harus valid dan tidak di masa depan.');return;}setBusy(true);try{const r=await api.review(id,{text,visited_on:visited,green_flags:green,red_flags:red,status:'published'},token);if(r.status==='hidden'){setMessage('Perubahan tersimpan. Testimoni tetap disembunyikan sampai ditinjau admin.');}else{router.replace({pathname:'/destination/[id]',params:{id}});}}catch(e){setError(errorText(e));}finally{setBusy(false);}}
  return <><Text style={s.body}>Bagaimana kunjunganmu ke {name}?</Text><Input label="Tanggal kunjungan" placeholder="YYYY-MM-DD" value={visited} onChangeText={setVisited}/><Input label="Ceritamu" placeholder="Apa yang menarik dan apa yang perlu diperhatikan?" multiline value={text} onChangeText={setText} maxLength={3000} style={{minHeight:150,textAlignVertical:'top'}}/><Text style={s.small}>{text.length}/3000 karakter</Text><View style={s.card}><Text style={[s.h3,{color:C.green}]}>Green flag</Text><Text style={s.muted}>Hal positif yang kamu alami.</Text><View style={[s.row,{flexWrap:'wrap'}]}>{GREEN_FLAGS.map(f=><Pill key={f} text={FLAG_LABELS[f]} tone="green" active={green.includes(f)} onPress={()=>setGreen(prev=>prev.includes(f)?prev.filter(x=>x!==f):[...prev,f])}/>)}</View></View><View style={s.card}><Text style={[s.h3,{color:C.red}]}>Red flag</Text><Text style={s.muted}>Hal yang perlu diketahui pengunjung berikutnya.</Text><View style={[s.row,{flexWrap:'wrap'}]}>{RED_FLAGS.map(f=><Pill key={f} text={FLAG_LABELS[f]} tone="red" active={red.includes(f)} onPress={()=>setRed(prev=>prev.includes(f)?prev.filter(x=>x!==f):[...prev,f])}/>)}</View></View><Text style={s.small}>Tulis berdasarkan pengalaman pribadi. Kunjungan belum diverifikasi oleh GHOSTING.</Text>{error?<Notice tone="error" text={error}/>:null}{message?<Notice text={message}/>:null}<Button title="Simpan testimoni" busy={busy} onPress={save}/></>;
}
