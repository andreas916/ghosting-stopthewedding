import React from 'react';
import {ActivityIndicator,Alert,Image,Linking,Pressable,ScrollView,StyleSheet,Text,TextInput,View,type TextInputProps,type ViewStyle} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {router} from 'expo-router';
import {COLORS as C,FONT as F} from '../theme/colors';
import type {Destination,Plan} from '../types';
import {money} from '../utils/format';
import {categoryLabel} from '../utils/catalogue';
import {destinationAdmission} from '../data/destinationAdmission';
import {destinationPhotos,type DestinationPhoto} from '../data/destinationPhotos';
type IconName=React.ComponentProps<typeof Ionicons>['name'];
export const s=StyleSheet.create({
  page:{flex:1,backgroundColor:C.background},content:{padding:22,paddingBottom:36,gap:18},row:{flexDirection:'row',alignItems:'center',gap:10},between:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12},
  title:{fontFamily:F.bold,fontSize:29,lineHeight:36,color:C.ink,letterSpacing:-.9},h2:{fontFamily:F.bold,fontSize:19,lineHeight:25,color:C.ink,letterSpacing:-.35},h3:{fontFamily:F.bold,fontSize:15,lineHeight:22,color:C.ink},body:{fontFamily:F.regular,fontSize:14,lineHeight:22,color:C.ink},muted:{fontFamily:F.regular,fontSize:12,lineHeight:19,color:C.muted},small:{fontFamily:F.regular,fontSize:11,lineHeight:17,color:C.muted},card:{backgroundColor:C.card,borderRadius:20,padding:18,borderWidth:1,borderColor:C.border,gap:12},divider:{height:1,backgroundColor:C.border},link:{fontFamily:F.bold,fontSize:13,color:C.primary},
});
export function Page({children,scroll=true,style}:{children:React.ReactNode;scroll?:boolean;style?:ViewStyle}) {return <SafeAreaView style={s.page} edges={['top','left','right']}>{scroll?<ScrollView contentContainerStyle={[s.content,style]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>:<View style={[{flex:1},style]}>{children}</View>}</SafeAreaView>;}
export function Button({title,onPress,variant='primary',busy=false,disabled=false,icon}:{title:string;onPress:()=>void;variant?:'primary'|'outline'|'danger';busy?:boolean;disabled?:boolean;icon?:IconName}) {
  const soft=variant==='outline',bg=soft?C.card:variant==='danger'?C.red:C.primary,fg=soft?C.primary:'#FFFFFF';
  return <Pressable accessibilityRole="button" accessibilityLabel={title} accessibilityState={{disabled:disabled||busy}} disabled={disabled||busy} onPress={onPress} style={({pressed})=>[{minHeight:49,borderRadius:14,paddingHorizontal:18,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:9,backgroundColor:bg,borderWidth:1,borderColor:soft?C.border:bg},(pressed||disabled||busy)&&{opacity:.55}]}>{busy?<ActivityIndicator color={fg}/>:icon?<Ionicons name={icon} color={fg} size={19}/>:null}<Text style={{fontFamily:F.bold,fontSize:13,color:fg}}>{title}</Text></Pressable>;
}
export function Input({label,error,...props}:TextInputProps&{label?:string;error?:string}) {return <View style={{gap:7,flex:1}}>{label?<Text style={s.h3}>{label}</Text>:null}<TextInput accessibilityLabel={label||props.placeholder} placeholderTextColor={C.muted} {...props} style={[{fontFamily:F.regular,fontSize:14,color:C.ink,backgroundColor:C.card,borderRadius:13,borderWidth:1,borderColor:error?C.red:C.border,minHeight:49,paddingHorizontal:14,paddingVertical:13},props.style]}/>{error?<Text accessibilityRole="alert" style={{...s.small,color:C.red}}>{error}</Text>:null}</View>;}
export function Notice({text,tone='info'}:{text:string;tone?:'info'|'error'|'success'}) {return <View style={{backgroundColor:tone==='error'?C.redSoft:tone==='success'?C.greenSoft:C.primarySoft,borderRadius:13,padding:13}}><Text accessibilityRole={tone==='error'?'alert':undefined} style={{...s.muted,color:tone==='error'?C.red:tone==='success'?C.green:C.primary}}>{text}</Text></View>;}
export function Empty({title,text,onRetry,action='Coba lagi',icon='compass-outline'}:{title:string;text:string;onRetry?:()=>void;action?:string;icon?:IconName}) {return <View style={{paddingVertical:35,gap:14,alignItems:'center'}}><View style={{height:68,width:68,borderRadius:24,backgroundColor:C.primarySoft,alignItems:'center',justifyContent:'center'}}><Ionicons name={icon} size={30} color={C.primary}/></View><Text style={s.h2}>{title}</Text><Text style={[s.body,{textAlign:'center',color:C.muted,maxWidth:320}]}>{text}</Text>{onRetry?<Button title={action} onPress={onRetry}/>:null}</View>;}
export function Loading({text='Sedang memuat…'}:{text?:string}) {return <View style={{padding:36,alignItems:'center',gap:12}}><ActivityIndicator color={C.primary}/><Text style={s.muted}>{text}</Text></View>;}
export function Header({title,back=false,subtitle}:{title:string;back?:boolean;subtitle?:string}) {return <View style={[s.row,{paddingBottom:2}]}>{back?<Pressable accessibilityRole="button" accessibilityLabel="Kembali" onPress={()=>router.canGoBack()?router.back():router.replace('/')} style={{width:40,height:44,justifyContent:'center'}}><Ionicons name="arrow-back" size={23} color={C.ink}/></Pressable>:null}<View style={{flex:1}}><Text style={s.title}>{title}</Text>{subtitle?<Text style={[s.muted,{marginTop:5}]}>{subtitle}</Text>:null}</View></View>;}
export function Pill({text,active=false,onPress,tone='purple'}:{text:string;active?:boolean;onPress?:()=>void;tone?:'purple'|'green'|'red'}) {const color=tone==='green'?C.green:tone==='red'?C.red:C.primary;return <Pressable disabled={!onPress} accessibilityRole={onPress?'button':undefined} accessibilityState={onPress?{selected:active}:undefined} onPress={onPress} style={{minHeight:onPress?42:29,paddingHorizontal:12,paddingVertical:7,borderRadius:30,backgroundColor:active?color:tone==='green'?C.greenSoft:tone==='red'?C.redSoft:C.card,borderWidth:1,borderColor:active?color:C.border,justifyContent:'center'}}><Text style={{fontFamily:active?F.bold:F.regular,fontSize:11,color:active?'#FFFFFF':color}}>{text}</Text></Pressable>;}
export function Illustration({category='budaya',large=false}:{category?:string;large?:boolean}) {const bg=category==='alam'?C.greenSoft:category==='kuliner'?C.peach:category==='sejarah'?C.sand:C.primarySoft;const icon:IconName=category==='alam'?'leaf-outline':category==='kuliner'?'restaurant-outline':category==='sejarah'?'library-outline':'color-palette-outline';return <View style={{height:large?180:94,width:large?'100%':90,borderRadius:large?24:16,backgroundColor:bg,overflow:'hidden',alignItems:'center',justifyContent:'center'}}><View style={{position:'absolute',width:large?170:75,height:large?170:75,borderRadius:100,backgroundColor:'#FFFFFF70',right:large?30:-20,top:large?10:-22}}/><View style={{position:'absolute',width:large?100:55,height:large?100:55,borderRadius:100,borderWidth:1,borderColor:'#FFFFFF',left:large?65:-20,bottom:large?-35:-25}}/><Ionicons name={icon} size={large?72:35} color={category==='alam'?C.green:C.primary}/>{large?<Text style={{...s.small,position:'absolute',bottom:15,color:C.ink}}>Ilustrasi kategori wisata</Text>:null}</View>;}
export function DestinationVisual({destination,large=false}:{destination:Destination;large?:boolean}) {
  const category=destination.categories[0];
  const photo=destination.is_demo?undefined:destinationPhotos[destination.id];
  if(!photo)return <Illustration category={category} large={large}/>;

  return <DestinationImage key={destination.id} photo={photo} name={destination.name} category={category} large={large}/>;
}

function DestinationImage({photo,name,category,large}:{photo:DestinationPhoto;name:string;category?:string;large:boolean}) {
  const [failed,setFailed]=React.useState(false);
  const {image,source,credit,license}=photo;
  if(failed)return <Illustration category={category} large={large}/>;

  function openLink(url:string) {
    void Linking.openURL(url).catch(()=>{
      Alert.alert('Tautan belum terbuka','Coba buka sumber saat koneksi tersedia.');
    });
  }

  return <View style={large?{gap:6}:undefined}>
    <Image source={image}
      accessible={large}
      accessibilityLabel={large?`Foto ${name}`:undefined}
      resizeMode={large?'contain':'cover'}
      style={{height:large?220:94,width:large?'100%':90,borderRadius:large?24:16,backgroundColor:C.primarySoft}}
      onError={()=>setFailed(true)}/>
    {large?<Text style={s.small}>
      <Text accessibilityRole="link" onPress={()=>openLink(source)} style={s.link}>{credit?`Foto: ${credit}`:'Sumber foto'}</Text>
      {license?<> · <Text accessibilityRole="link" onPress={()=>openLink(license.url)} style={s.link}>{license.label}</Text> · Diperkecil</>:null}
    </Text>:null}
  </View>;
}

export function DestinationCard({destination:d,onPress}:{destination:Destination;onPress:()=>void}) {
  const admission=destinationAdmission(d);
  return <Pressable accessibilityRole="button" accessibilityLabel={`Lihat ${d.name}`} onPress={onPress}
    style={({pressed})=>[s.card,{flexDirection:'row',gap:14,padding:12,opacity:pressed?0.7:1}]}>
    <DestinationVisual destination={d}/>
    <View style={{flex:1,gap:5,justifyContent:'center'}}>
      {d.categories.length?<Text style={[s.small,{textTransform:'uppercase',letterSpacing:1,fontSize:9}]}>{d.categories.map(categoryLabel).join(' · ')}</Text>:null}
      <Text style={s.h3}>{d.name}</Text>
      <Text style={s.small}>{d.region}{d.duration_minutes?` · ${d.duration_minutes} menit`:''}</Text>
      {admission?<Text style={[s.link,{fontSize:12}]}>
        {money(admission.amount)}{admission.audience?<Text style={s.small}>{` · ${admission.audience}`}</Text>:null}
      </Text>:null}
      {d.hidden_gem?<Text style={[s.small,{color:C.green}]}>✦ Hidden gem terkurasi</Text>:null}
    </View>
  </Pressable>;
}
export function PlanTimeline({plan}:{plan:Plan}) {
  function openSource(url:string) {
    void Linking.openURL(url).catch(()=>Alert.alert('Tautan belum terbuka','Coba buka sumber saat koneksi tersedia.'));
  }
  const unknownCost=plan.agenda.some(a=>a.cost===null);
  const knownSubtotal=plan.total_known_cost===0&&unknownCost?'Rp0 tercatat':money(plan.total_known_cost);
  return <View style={{gap:18}}>
    <View style={[s.card,{backgroundColor:C.primarySoft,borderColor:C.primarySoft}]}>
      <Text style={s.small}>RINGKASAN PERJALANAN</Text>
      <View style={s.between}>
        <View><Text style={s.h2}>{plan.agenda.length} tempat</Text><Text style={s.muted}>Perkiraan selesai {plan.estimated_finish_time}</Text></View>
        <Text style={[s.h2,{color:C.primary}]}>{knownSubtotal}</Text>
      </View>
      <Text style={s.small}>Subtotal tiket dan aktivitas yang tercatat</Text>
      {plan.return_travel_minutes!=null?<Text style={s.small}>
        {plan.end_location_id===plan.start_location_id?'Kembali ke titik awal':'Menuju titik akhir'} {plan.return_travel_minutes} menit{plan.return_travel_source?` · ${plan.return_travel_source}`:''}
      </Text>:null}
    </View>
    {plan.agenda.map((a,index)=>{
      const source=a.visit_source?.startsWith('https://')?a.visit_source:null;
      const admission=destinationAdmission(a.snapshot);
      const admissionSource=admission?.source;
      return <View key={a.destination_id} style={{flexDirection:'row',gap:13}}>
        <View style={{width:50,alignItems:'center',gap:8}}>
          <Text style={s.h3}>{a.start_time}</Text>
          <View style={{height:28,width:28,borderRadius:14,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'}}>
            <Text style={{fontFamily:F.bold,color:'white',fontSize:11}}>{index+1}</Text>
          </View>
          {index<plan.agenda.length-1?<View style={{width:1,flex:1,minHeight:45,backgroundColor:C.border}}/>:null}
        </View>
        <View style={[s.card,{flex:1,padding:15}]}>
          <Text style={s.h3}>{a.destination_name}</Text>
          {a.event_name?<Text style={s.body}>{a.event_name}</Text>:null}
          <Text style={s.muted}>{a.start_time}–{a.end_time} · {money(a.cost)}{admission?.audience?` · ${admission.audience}`:''}</Text>
          <Text style={s.small}>{a.travel_minutes===0?'Sudah di lokasi':`Perpindahan ${a.travel_minutes} menit`}
            {a.waiting_minutes?` · Tunggu ${a.waiting_minutes} menit`:''}
          </Text>
          {a.travel_minutes>0&&a.travel_source?<Text style={s.small}>{a.travel_source}</Text>:null}
          {a.planning_notes?.map(note=><Text key={note} style={s.small}>{note}</Text>)}
          {source?<Text accessibilityRole="link" style={s.link} onPress={()=>openSource(source)}>Sumber jam atau tarif</Text>:null}
          {admissionSource&&admissionSource!==source?<Text accessibilityRole="link" style={s.link}
            onPress={()=>openSource(admissionSource)}>Sumber tarif</Text>:null}
        </View>
      </View>;
    })}
    {plan.unscheduled.length?<Notice tone="error" text={plan.unscheduled.map(x=>x.name?`${x.name}. ${x.reason}`:x.reason).join('\n')}/>:null}
    {plan.warnings.map(w=><Text key={w} style={s.small}>• {w}</Text>)}
  </View>;
}
