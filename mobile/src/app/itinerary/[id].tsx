import {useCallback,useState} from 'react';
import {Text} from 'react-native';
import {router,useLocalSearchParams} from 'expo-router';
import {api} from '../../services/ApiService';
import {useAsync} from '../../hooks/useAsync';
import {useAuth} from '../../context/AppContext';
import {Button,Empty,Header,Loading,Notice,Page,PlanTimeline,s} from '../../components/ui';
import {errorText,friendlyDate} from '../../utils/format';
export default function SavedItineraryScreen() {
  const {id}=useLocalSearchParams<{id:string}>(),{token}=useAuth();
  const load=useCallback(()=>token?api.plan(id,token):Promise.reject(new Error('Masuk untuk membuka rencana ini.')),[id,token]);
  const {data,loading,error,refresh}=useAsync(load);const [confirm,setConfirm]=useState(false),[deleting,setDeleting]=useState(false),[actionError,setActionError]=useState('');
  async function remove(){setDeleting(true);try{await api.deletePlan(id,token);router.replace('/saved');}catch(e){setActionError(errorText(e));}finally{setDeleting(false);}}
  return <Page><Header title={data?.title||'Rencana tersimpan'} back/>{loading?<Loading/>:error||!data?<Empty title="Rencana belum tersedia" text={error||'Rencana tidak ditemukan.'} onRetry={refresh}/>:<><Text style={s.body}>{friendlyDate(data.plan.date)}</Text>{data.plan.is_demo?<Notice text="Menggunakan data simulasi untuk pengujian aplikasi."/>:null}<PlanTimeline plan={data.plan}/><Text style={s.small}>Rencana ini menyimpan informasi saat dibuat. Periksa kembali jam kunjungan dan kondisi akses sebelum berangkat.</Text>{actionError?<Notice text={actionError} tone="error"/>:null}{confirm?<><Notice text="Hapus rencana ini dari akunmu?"/><Button title="Ya, hapus rencana" variant="danger" busy={deleting} onPress={remove}/><Button title="Batal" variant="outline" onPress={()=>setConfirm(false)}/></>:<Button title="Hapus rencana" variant="outline" onPress={()=>setConfirm(true)}/>}</>}</Page>;
}
