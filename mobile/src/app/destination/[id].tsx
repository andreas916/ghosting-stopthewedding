import {useCallback,useEffect,useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {Link,router,useLocalSearchParams} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {api} from '../../services/ApiService';
import {useAsync} from '../../hooks/useAsync';
import {useAuth,usePlanner} from '../../context/AppContext';
import {Button,DestinationVisual,Empty,Header,Input,Loading,Notice,Page,Pill,s} from '../../components/ui';
import {COLORS as C} from '../../theme/colors';
import {errorText,FLAG_LABELS,friendlyDate,money} from '../../utils/format';
import {categoryLabel} from '../../utils/catalogue';
import {DestinationPartners} from '../../components/DestinationPartners';
import {destinationAdmission} from '../../data/destinationAdmission';

export default function DestinationScreen() {
  const {id}=useLocalSearchParams<{id:string}>();const {token,user}=useAuth(),planner=usePlanner();
  const load=useCallback(()=>api.destination(id),[id]);
  const {data,loading,error,refresh}=useAsync(load);
  const loadReviews=useCallback(()=>api.reviews(id),[id]);
  const reviews=useAsync(loadReviews);
  const [favoriteState,setFavoriteState]=useState({token:'',id:'',value:false}),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[actionError,setActionError]=useState('');
  const [reportId,setReportId]=useState(''),[reason,setReason]=useState('');
  const favorite=favoriteState.token===token&&favoriteState.id===id&&favoriteState.value;
  useEffect(()=>{let active=true;if(token)api.favorites(token).then(r=>{if(active)setFavoriteState({token,id,value:r.items.some(x=>x.destination_id===id)});}).catch(()=>{});return()=>{active=false;};},[id,token]);
  async function toggleFavorite(){if(!user){router.push('/auth');return;}setBusy(true);setActionError('');try{if(favorite)await api.unfavorite(id,token);else await api.favorite(id,token);setFavoriteState({token,id,value:!favorite});}catch(e){setActionError(errorText(e));}finally{setBusy(false);}}
  async function sendReport(){if(reason.trim().length<10){setActionError('Tulis alasan laporan minimal 10 karakter.');return;}setBusy(true);setActionError('');try{await api.report(reportId,reason.trim(),token);setReportId('');setReason('');setMessage('Laporan terkirim untuk ditinjau admin.');}catch(e){setActionError(errorText(e));}finally{setBusy(false);}}
  if(loading)return <Page><Header title="Detail tempat" back/><Loading/></Page>;
  if(error||!data)return <Page><Header title="Detail tempat" back/><Empty title="Tempat belum tersedia" text={error||'Informasi tidak ditemukan.'} onRetry={refresh}/></Page>;
  const d=data,summary=d.experience_summary;
  const admission=destinationAdmission(d);
  const destinationSource=d.source?.split(/\s+/).find((url):url is `https://${string}`=>url.startsWith('https://'));
  const canSchedule=!!(d.open_time&&d.close_time&&d.duration_minutes&&d.cost!==null);
  return <Page><Header title="Kenali tempatnya" back/><DestinationVisual destination={d} large/><View style={[s.row,{flexWrap:'wrap'}]}>{d.categories.map(x=><Pill key={x} text={categoryLabel(x)}/>)}{d.hidden_gem?<Pill text="✦ Hidden gem" tone="green"/>:null}</View><View style={{gap:7}}><Text style={s.title}>{d.name}</Text><View style={s.row}><Ionicons name="location-outline" size={16} color={C.muted}/><Text style={s.muted}>{d.region}</Text></View></View>
    <View style={s.card}>
      <View style={{gap:4}}>
        <Text style={s.small}>{admission&&!admission.source?'Biaya kunjungan':'Tiket masuk'}</Text>
        {admission?<Text style={[s.h3,{color:C.primary}]}>{money(admission.amount)}</Text>:
          <Text style={s.body}>Tarif belum tersedia. Cek ke pengelola sebelum berkunjung.</Text>}
        {admission?.audience?<Text style={s.small}>{admission.audience}</Text>:null}
        {admission?.source?<Link href={admission.source} style={s.link}>Lihat sumber tarif</Link>:
          !admission&&destinationSource?<Link href={destinationSource} style={s.link}>Lihat informasi destinasi</Link>:null}
      </View>
      {d.open_time&&d.close_time?<View><Text style={s.small}>Jam kunjungan</Text><Text style={s.h3}>{d.open_time}–{d.close_time}</Text></View>:null}
      {d.duration_minutes?<View><Text style={s.small}>Durasi</Text><Text style={s.h3}>{d.duration_minutes} menit</Text></View>:null}
    </View>
    {d.is_demo?<Notice text="Data destinasi ini merupakan simulasi untuk pengujian, bukan informasi tempat wisata nyata."/>:null}
    <Text style={s.body}>{d.description}</Text>
    {canSchedule?<Button title={planner.selected.includes(id)?'Lihat dalam rencana':'Tambahkan ke rencana'} icon="trail-sign-outline" onPress={()=>{if(!planner.selected.includes(id))planner.toggle(id);router.navigate('/planner');}}/>:<Notice text="Data kunjungan untuk menyusun itinerary belum lengkap. Lihat catatan akses di bawah."/>}
    <Button title={favorite?'Tempat sudah disimpan':'Simpan tempat'} variant="outline" busy={busy} icon={favorite?'bookmark':'bookmark-outline'} onPress={toggleFavorite}/>
    {d.hidden_gem?<View style={s.card}><Text style={s.h3}>Alasan kurasi hidden gem</Text><Text style={s.body}>{d.curation_reason}</Text></View>:null}
    <View style={s.card}><Text style={s.h2}>Cerita di balik tempat</Text><Text style={s.body}>{d.story||'Cerita lokal belum tersedia.'}</Text><View style={s.divider}/><Text style={s.h3}>Etika berkunjung</Text><Text style={s.body}>{d.etiquette||'Panduan etika belum tersedia.'}</Text><Text style={s.h3}>Catatan akses</Text><Text style={s.body}>{d.access_notes||'Informasi akses belum tersedia.'}</Text><Text style={s.small}>Sumber: {d.source}{'\n'}Diperbarui {d.information_updated_at}</Text></View>
    {!d.is_demo?<DestinationPartners destination={d}/>:null}
    <View style={s.between}><Text style={s.h2}>Cerita pengunjung</Text><Text style={s.small}>{summary?.total_reviews||0} testimoni</Text></View>
    <View style={s.card}><View style={s.row}><Ionicons name="flag-outline" size={18} color={C.green}/><Text style={[s.h3,{color:C.green}]}>Green flag</Text></View><View style={[s.row,{flexWrap:'wrap'}]}>{Object.entries(summary?.green_flags||{}).map(([k,n])=><Pill key={k} text={`${FLAG_LABELS[k]||k} · ${n}`} tone="green"/>)}</View>{!Object.keys(summary?.green_flags||{}).length?<Text style={s.muted}>Belum ada pengalaman positif yang dibagikan.</Text>:null}<View style={s.divider}/><View style={s.row}><Ionicons name="flag-outline" size={18} color={C.red}/><Text style={[s.h3,{color:C.red}]}>Red flag</Text></View><View style={[s.row,{flexWrap:'wrap'}]}>{Object.entries(summary?.red_flags||{}).map(([k,n])=><Pill key={k} text={`${FLAG_LABELS[k]||k} · ${n}`} tone="red"/>)}</View>{!Object.keys(summary?.red_flags||{}).length?<Text style={s.muted}>Belum ada catatan yang dilaporkan.</Text>:null}<Text style={s.small}>Flag merangkum pengalaman pengguna. Kunjungan belum diverifikasi dan kondisi tempat dapat berubah.</Text></View>
    <Button title={user?'Tulis atau perbarui testimoni':'Masuk untuk berbagi pengalaman'} variant="outline" icon="create-outline" onPress={()=>user?router.push({pathname:'/review/[id]',params:{id}}):router.push('/auth')}/>
    {reviews.loading?<Loading text="Sedang memuat testimoni…"/>:reviews.error?<View style={{gap:8}}><Notice text="Daftar testimoni belum dapat dimuat."/><Button title="Muat ulang testimoni" variant="outline" onPress={reviews.refresh}/></View>:reviews.data?.items.map(r=><View key={r.id} style={s.card}><Text style={s.small}>Kunjungan {friendlyDate(r.visited_on)}</Text><Text style={s.body}>{r.text}</Text><View style={[s.row,{flexWrap:'wrap'}]}>{r.green_flags.map(f=><Pill key={f} text={FLAG_LABELS[f]||f} tone="green"/>)}{r.red_flags.map(f=><Pill key={f} text={FLAG_LABELS[f]||f} tone="red"/>)}</View><Pressable accessibilityRole="button" onPress={()=>{if(!user){router.push('/auth');return;}setReportId(r.id);setReason('');setActionError('');}}><Text style={s.small}>Laporkan testimoni</Text></Pressable>{reportId===r.id?<View style={{gap:12}}><Input label="Alasan laporan" multiline value={reason} onChangeText={setReason} maxLength={500}/><Button title="Kirim laporan" onPress={sendReport} busy={busy}/><Button title="Batal" variant="outline" onPress={()=>setReportId('')}/></View>:null}</View>)}
    {actionError?<Notice tone="error" text={actionError}/>:null}{message?<Notice tone="success" text={message}/>:null}
  </Page>;
}
