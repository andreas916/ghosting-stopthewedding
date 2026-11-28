import {useCallback,useMemo,useState} from 'react';
import {FlatList,Image,Pressable,ScrollView,Text,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {router} from 'expo-router';
import {api} from '../../services/ApiService';
import {useAsync} from '../../hooks/useAsync';
import {COLORS as C,FONT} from '../../theme/colors';
import {DestinationCard,Empty,Input,Loading,Notice,Page,Pill,s} from '../../components/ui';

export default function ExploreScreen() {
  const [query,setQuery]=useState(''),[category,setCategory]=useState('Semua'),[hidden,setHidden]=useState(false);
  const [region,setRegion]=useState('');
  const load=useCallback(()=>api.recommendations(category==='Semua'?[]:[category.toLowerCase()]),[category]);
  const {data,loading,error,refresh}=useAsync(load);
  const catalogue=useMemo(()=>{
    const items=data?.items||[];
    const real=items.filter(({destination})=>!destination.is_demo);
    return real.length ? real : items;
  },[data]);
  const regions=useMemo(()=>Array.from(new Set(catalogue.map(({destination})=>destination.region))).sort((a,b)=>a.localeCompare(b,'id')),[catalogue]);
  const activeRegion=regions.includes(region)?region:'';
  const filtered=useMemo(()=>{
    const term=query.trim().toLowerCase();
    return catalogue.filter(({destination:d})=>(!activeRegion||d.region===activeRegion)&&
      (!hidden||d.hidden_gem)&&`${d.name} ${d.region} ${d.description} ${d.story}`.toLowerCase().includes(term));
  },[catalogue,query,hidden,activeRegion]);
  const heading=<View style={{gap:20,paddingBottom:20}}>
    <View style={s.between}><View style={s.row}><Image source={require('../../../assets/logo.png')}style={{width:40,height:40,borderRadius:12}}resizeMode="contain"accessibilityLabel="Logo GHOSTING"/><Text style={{fontFamily:FONT.bold,fontSize:17,color:C.ink,letterSpacing:1}}>GHOSTING</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Buka profil" onPress={()=>router.navigate('/profile')} style={{padding:9,borderRadius:20,backgroundColor:C.card}}><Ionicons name="person-outline" size={19} color={C.ink}/></Pressable></View>
    <View style={{gap:8}}><Text style={[s.title,{fontSize:34,lineHeight:40}]}>Pergi ke mana{`\n`}hari ini?</Text><Text style={s.body}>Temukan tempat, kenali ceritanya.</Text></View>
    <Pressable accessibilityRole="button" accessibilityLabel="Buat rencana perjalanan" onPress={()=>router.navigate('/planner')} style={{padding:20,borderRadius:23,backgroundColor:C.primarySoft,overflow:'hidden',minHeight:133,justifyContent:'space-between'}}><View style={{position:'absolute',right:-14,top:-14,width:148,height:148,borderRadius:80,borderWidth:1,borderColor:'#C9C0EC'}}/><View style={{position:'absolute',right:23,top:18,width:88,height:88,borderRadius:50,backgroundColor:'#DDD5F3',alignItems:'center',justifyContent:'center'}}><Ionicons name="trail-sign-outline" size={45} color={C.primary}/></View><View style={{gap:7,maxWidth:'70%'}}><Text style={s.h2}>Perjalananmu,{`\n`}caramu.</Text><Text style={[s.muted,{color:C.primary}]}>Susun itinerary sesuai waktu dan minat.</Text></View><View style={[s.row,{marginTop:12}]}><Text style={s.link}>Buat rencana</Text><Ionicons name="arrow-forward" size={16} color={C.primary}/></View></Pressable>
    <Input placeholder="Cari tempat atau cerita…" value={query} onChangeText={setQuery}/>
    {regions.length>1?<View style={{gap:8}}><Text style={s.small}>Kota tujuan</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8}}><Pill text="Semua kota" active={!activeRegion} onPress={()=>setRegion('')}/>{regions.map(city=><Pill key={city} text={city} active={activeRegion===city} onPress={()=>setRegion(city)}/>)}</ScrollView></View>:null}
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8}}>{['Semua','Budaya','Alam','Sejarah','Kuliner'].map(c=><Pill key={c} text={c} active={c===category} onPress={()=>setCategory(c)}/>)}</ScrollView>
    <View style={s.between}><Pill text="✦ Hidden gem" active={hidden} tone="green" onPress={()=>setHidden(!hidden)}/><Pressable accessibilityRole="button" onPress={()=>router.push('/events')}><Text style={s.link}>Acara budaya ↗</Text></Pressable></View>
    <View style={s.between}><Text style={s.h2}>{hidden?'Di luar yang biasa':'Pilihan untukmu'}</Text><Text style={s.small}>{filtered.length} tempat</Text></View>
    {catalogue.some(x=>x.destination.is_demo)?<Text style={s.small}>Wilayah Demo · Data contoh untuk pengujian aplikasi</Text>:null}
  </View>;
  return <Page scroll={false}><FlatList data={loading||error?[]:filtered} keyExtractor={item=>item.destination.id} contentContainerStyle={{padding:22,paddingBottom:30}} refreshing={loading&&!!data} onRefresh={refresh} ListHeaderComponent={heading} ItemSeparatorComponent={()=><View style={{height:12}}/>} renderItem={({item})=><DestinationCard destination={item.destination} reason={category!=='Semua'?item.reasons[0]:undefined} onPress={()=>router.push({pathname:'/destination/[id]',params:{id:item.destination.id}})}/>} ListEmptyComponent={loading?<Loading/>:error?<View style={{gap:12}}><Notice tone="error" text={error}/><Empty title="Belum terhubung" text="Coba muat ulang atau periksa alamat layanan di Profil." onRetry={refresh}/></View>:<Empty title="Belum ada tempat" text="Coba kata pencarian atau kategori lain."/>}/></Page>;
}
