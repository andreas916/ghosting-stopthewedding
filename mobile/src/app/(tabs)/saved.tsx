import {useCallback,useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {router,useFocusEffect} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {useAuth} from '../../context/AppContext';
import {api} from '../../services/ApiService';
import {Button,DestinationCard,Empty,Header,Loading,Notice,Page,Pill,s} from '../../components/ui';
import {COLORS as C} from '../../theme/colors';
import {errorText,friendlyDate,money} from '../../utils/format';
import type {Favorite,SavedPlan} from '../../types';

export default function SavedScreen() {
  const {token,user,ready}=useAuth();
  const [tab,setTab]=useState('Rencana'),[plans,setPlans]=useState<SavedPlan[]>([]),[favorites,setFavorites]=useState<Favorite[]>([]),[loading,setLoading]=useState(false),[error,setError]=useState('');
  const refresh=useCallback(async()=>{if(!token)return;setLoading(true);setError('');try{const [p,f]=await Promise.all([api.plans(token),api.favorites(token)]);setPlans(p.items);setFavorites(f.items);}catch(e){setError(errorText(e));}finally{setLoading(false);}},[token]);
  useFocusEffect(useCallback(()=>{let active=true;if(token){setLoading(true);setError('');Promise.all([api.plans(token),api.favorites(token)]).then(([p,f])=>{if(active){setPlans(p.items);setFavorites(f.items);}}).catch(e=>{if(active)setError(errorText(e));}).finally(()=>{if(active)setLoading(false);});}else{setPlans([]);setFavorites([]);}return()=>{active=false;};},[token]));
  return <Page><Header title="Jejak yang disimpan" subtitle="Rencana dan tempat untuk perjalanan berikutnya."/>{!ready?<Loading/>:!user?<Empty title="Simpan untuk nanti" text="Masuk untuk membuka rencana dan tempat favoritmu." action="Masuk" onRetry={()=>router.push({pathname:'/auth',params:{returnTo:'/saved'}})} icon="bookmark-outline"/>:<><View style={s.row}>{['Rencana','Tempat'].map(x=><Pill key={x} text={x} active={tab===x} onPress={()=>setTab(x)}/>)}</View>{error?<><Notice text={error} tone="error"/><Button title="Coba lagi" onPress={refresh}/></>:loading?<Loading/>:tab==='Rencana'?plans.length?plans.map(p=><Pressable key={p.id} accessibilityRole="button" accessibilityLabel={`Buka rencana ${p.title}`} onPress={()=>router.push({pathname:'/itinerary/[id]',params:{id:p.id}})} style={s.card}><View style={s.between}><View style={{width:42,height:42,borderRadius:14,backgroundColor:C.primarySoft,alignItems:'center',justifyContent:'center'}}><Ionicons name="trail-sign-outline" size={22} color={C.primary}/></View><Ionicons name="arrow-forward" size={20} color={C.primary}/></View><Text style={s.h2}>{p.title}</Text><Text style={s.muted}>{friendlyDate(p.plan.date)}</Text><View style={s.between}><Text style={s.small}>{p.plan.agenda.length} tempat · {p.plan.estimated_finish_time}</Text><Text style={s.link}>{money(p.plan.total_known_cost)}</Text></View></Pressable>):<Empty title="Belum ada rencana" text="Susun itinerary pertamamu, lalu simpan di sini." action="Buat rencana" onRetry={()=>router.navigate('/planner')}/>:favorites.length?favorites.map(f=>f.destination?<DestinationCard key={f.id} destination={f.destination} onPress={()=>router.push({pathname:'/destination/[id]',params:{id:f.destination_id}})}/>:<Notice key={f.id} text="Salah satu tempat tersimpan sedang tidak tersedia."/>):<Empty title="Belum ada tempat favorit" text="Buka detail tempat, lalu tekan Simpan tempat." action="Jelajahi tempat" onRetry={()=>router.navigate('/')}/>}</>}</Page>;
}
