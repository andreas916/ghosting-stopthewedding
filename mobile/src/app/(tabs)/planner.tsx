import {useCallback,useMemo,useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {api} from '../../services/ApiService';
import {useAsync} from '../../hooks/useAsync';
import {useAuth,usePlanner} from '../../context/AppContext';
import {Button,Empty,Header,Input,Loading,Notice,Page,Pill,PlanTimeline,s} from '../../components/ui';
import {COLORS as C} from '../../theme/colors';
import {errorText,localDate} from '../../utils/format';
import {validatePlanner,type PlannerFields} from '../../utils/validators';
import type {Plan,Preferences} from '../../types';

export default function PlannerScreen() {
  const auth=useAuth(),selection=usePlanner();
  const load=useCallback(async()=>{const [ds,es]=await Promise.all([api.destinations(),api.events()]);return {destinations:ds.items,events:es.items};},[]);
  const {data,loading,error:loadError,refresh}=useAsync(load);
  const [fields,setFields]=useState<PlannerFields>({region:'Wilayah Demo',date:localDate(1),start:'08:00',end:'12:00',budget:'50000'});
  const [mode,setMode]=useState<Preferences['mode']>('car'),[interests,setInterests]=useState(['budaya']),[eventIds,setEventIds]=useState<string[]>([]);
  const [origin,setOrigin]=useState('demo-start'),[showOrigins,setShowOrigins]=useState(false),[returnToStart,setReturnToStart]=useState(false);
  const [errors,setErrors]=useState<Partial<Record<keyof PlannerFields,string>>>({}),[error,setError]=useState(''),[busy,setBusy]=useState(false),[saving,setSaving]=useState(false),[saved,setSaved]=useState(false),[showPlaces,setShowPlaces]=useState(false);
  const [result,setResult]=useState<{plan:Plan;preferences:Preferences}|null>(null);
  const [title,setTitle]=useState('Jelajah budaya sehari');
  const planningDestinations=useMemo(()=>data?.destinations.filter(d=>d.cost!==null&&d.open_time&&d.close_time&&d.duration_minutes)||[],[data]);
  const regions=useMemo(()=>Array.from(new Set(planningDestinations.map(d=>d.region))),[planningDestinations]);
  const regionDestinations=planningDestinations.filter(d=>d.region.toLowerCase()===fields.region.trim().toLowerCase());
  const availableEvents=data?.events.filter(x=>x.date===fields.date&&regionDestinations.some(d=>d.id===x.destination_id))||[];
  function change(k:keyof PlannerFields,value:string) {setFields(prev=>({...prev,[k]:value}));setErrors(prev=>({...prev,[k]:undefined}));setSaved(false);if(k==='date'||k==='region')setEventIds([]);if(k==='region')setOrigin('demo-start');}
  async function generate() {
    const next=validatePlanner(fields);
    if(!next.region&&!regionDestinations.length)next.region='Data kunjungan untuk daerah ini belum lengkap.';
    setErrors(next);if(Object.keys(next).length)return;
    const prefs:Preferences={region:fields.region.trim(),date:fields.date,start_time:fields.start,end_time:fields.end,budget:Number(fields.budget),mode,start_location_id:origin,...(returnToStart?{end_location_id:origin}:{}),interests,must_visit_ids:selection.selected.filter(id=>regionDestinations.some(d=>d.id===id)),event_ids:eventIds};
    setBusy(true);setError('');setSaved(false);setResult(null);
    try {setResult({plan:await api.generate(prefs),preferences:prefs});}catch(e){setError(errorText(e));}finally{setBusy(false);}
  }
  async function save() {if(!auth.token){router.push({pathname:'/auth',params:{returnTo:'/planner'}});return;}if(!result)return;if(!title.trim()){setError('Beri judul rencana terlebih dahulu.');return;}setSaving(true);setError('');try{const stored=await api.save(title.trim(),result.preferences,auth.token);setResult({plan:stored.plan,preferences:stored.preferences});setSaved(true);}catch(e){setError(errorText(e));}finally{setSaving(false);}}
  return <Page><Header title="Rencanakan jejakmu" subtitle="Satu hari, banyak cerita."/>{loading?<Loading/>:loadError?<Empty title="Data belum tersedia" text={loadError} onRetry={refresh}/>:<>
    <View style={s.card}><Text style={s.h3}>Mau menjelajah ke mana?</Text><Input label="Daerah tujuan" value={fields.region} onChangeText={v=>change('region',v)} error={errors.region}/>{regions.length>1?<View style={[s.row,{flexWrap:'wrap'}]}>{regions.map(r=><Pill key={r} text={r} active={r===fields.region} onPress={()=>change('region',r)}/>)}</View>:null}<Input label="Tanggal perjalanan" placeholder="YYYY-MM-DD" value={fields.date} onChangeText={v=>change('date',v)} error={errors.date}/><View style={{flexDirection:'row',gap:12}}><Input label="Mulai" placeholder="08:00" value={fields.start} onChangeText={v=>change('start',v)} error={errors.start}/><Input label="Selesai" placeholder="12:00" value={fields.end} onChangeText={v=>change('end',v)} error={errors.end}/></View><Input label="Anggaran kunjungan (Rp)" keyboardType="number-pad" value={fields.budget} onChangeText={v=>change('budget',v)} error={errors.budget}/><Text style={s.small}>Tiket dan aktivitas yang tercatat. Transportasi dan konsumsi di luar estimasi.</Text></View>
    <View style={s.card}><Text style={s.h3}>Cara dan minat perjalanan</Text><View style={[s.row,{flexWrap:'wrap'}]}>{([{id:'car',label:'Mobil'},{id:'motorcycle',label:'Motor'},{id:'walking',label:'Jalan kaki'}] as const).map(x=><Pill key={x.id} text={x.label} active={mode===x.id} onPress={()=>setMode(x.id)}/>)}</View><View style={[s.row,{flexWrap:'wrap'}]}>{['budaya','alam','sejarah','kuliner'].map(x=><Pill key={x} text={x.charAt(0).toUpperCase()+x.slice(1)} active={interests.includes(x)} onPress={()=>setInterests(prev=>prev.includes(x)?prev.filter(y=>y!==x):[...prev,x])}/>)}</View></View>
    <View style={s.card}><Text style={s.h3}>Titik awal perjalanan</Text><Pill text={`${regionDestinations.find(d=>d.id===origin)?.name||'Titik awal contoh'} ▾`} active onPress={()=>setShowOrigins(!showOrigins)}/>{showOrigins?<View style={{gap:8}}><Pill text="Titik awal contoh" active={origin==='demo-start'} onPress={()=>{setOrigin('demo-start');setShowOrigins(false);}}/>{regionDestinations.map(d=><Pill key={d.id} text={d.name} active={origin===d.id} onPress={()=>{setOrigin(d.id);setShowOrigins(false);}}/>)}</View>:null}<Text style={s.small}>Pilih titik keberangkatan yang sudah tersedia. Waktu perpindahan pada data contoh merupakan simulasi.</Text><Pill text={returnToStart?'✓ Kembali ke titik awal':'Kembali ke titik awal'} active={returnToStart} onPress={()=>setReturnToStart(!returnToStart)}/></View>
    <View style={s.card}><Pressable accessibilityRole="button" onPress={()=>setShowPlaces(!showPlaces)} style={s.between}><View><Text style={s.h3}>Tempat wajib dikunjungi</Text><Text style={s.muted}>{regionDestinations.filter(d=>selection.selected.includes(d.id)).length} tempat dipilih · opsional</Text></View><Ionicons name={showPlaces?'chevron-up':'chevron-down'} size={20} color={C.primary}/></Pressable>{showPlaces?regionDestinations.map(d=><Pill key={d.id} text={`${selection.selected.includes(d.id)?'✓ ':''}${d.name}`} active={selection.selected.includes(d.id)} onPress={()=>selection.toggle(d.id)}/>):null}</View>
    {availableEvents.length?<View style={s.card}><Text style={s.h3}>Acara pada tanggal pilihan</Text>{availableEvents.map(e=><Pill key={e.id} text={`${eventIds.includes(e.id)?'✓ ':''}${e.name} · ${e.start_time}`} active={eventIds.includes(e.id)} onPress={()=>setEventIds(prev=>prev.includes(e.id)?prev.filter(x=>x!==e.id):[...prev,e.id])}/>)}</View>:null}
    <Button title="Susun itinerary" icon="sparkles-outline" busy={busy} onPress={generate}/>{error?<Notice text={error} tone="error"/>:null}
    {result?<View style={{gap:18}}><View style={s.divider}/><Header title="Rencana perjalananmu" subtitle={result.plan.status==='partial'?'Ada pilihan yang belum dapat dimasukkan.':'Tersusun sesuai batas yang kamu tentukan.'}/>{result.plan.is_demo?<Notice text="Rencana ini menggunakan data simulasi untuk demonstrasi aplikasi."/>:null}<PlanTimeline plan={result.plan}/>{result.plan.agenda.length?<><Input label="Nama rencana" value={title} onChangeText={setTitle}/><Button title={saved?'Sudah tersimpan':auth.user?'Simpan rencana':'Masuk untuk menyimpan'} icon={saved?'checkmark':'bookmark-outline'} busy={saving} disabled={saved} onPress={save}/>{saved?<Button title="Buka rencana tersimpan" variant="outline" onPress={()=>router.navigate('/saved')}/>:null}<Text style={s.small}>Rencana yang disimpan menggunakan hasil terakhir di atas. Setelah mengubah isian, tekan Susun itinerary untuk memperbarui hasil.</Text></>:null}</View>:null}
  </>}</Page>;
}
