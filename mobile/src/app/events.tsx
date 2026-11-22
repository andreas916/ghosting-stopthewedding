import {useCallback} from 'react';
import {Pressable,Text,View} from 'react-native';
import {router} from 'expo-router';
import {api} from '../services/ApiService';
import {useAsync} from '../hooks/useAsync';
import {Empty,Header,Loading,Page,Pill,s} from '../components/ui';
import {friendlyDate,money} from '../utils/format';
export default function EventsScreen() {
  const load=useCallback(()=>api.events(),[]);const {data,loading,error,refresh}=useAsync(load);
  return <Page><Header title="Acara budaya" subtitle="Temukan cerita yang hidup di suatu tempat." back/>{loading?<Loading/>:error?<Empty title="Acara belum dapat dimuat" text={error} onRetry={refresh}/>:data?.items.length?data.items.map(e=><Pressable key={e.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/destination/[id]',params:{id:e.destination_id}})} style={s.card}>{e.is_demo?<Pill text="Event simulasi"/>:null}<Text style={s.h2}>{e.name}</Text><View style={s.between}><Text style={s.muted}>{friendlyDate(e.date)}</Text><Text style={s.link}>{money(e.cost)}</Text></View><Text style={s.body}>{e.start_time}–{e.end_time}</Text><Text style={s.body}>{e.description}</Text><Text style={s.small}>Sumber: {e.source}</Text><Text style={s.link}>Lihat lokasi →</Text></Pressable>):<Empty title="Belum ada acara" text="Belum ada informasi acara mendatang pada layanan."/>}</Page>;
}
