import {useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {router} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {useAuth} from '../../context/AppContext';
import {Button,Header,Loading,Notice,Page,s} from '../../components/ui';
import {COLORS as C,FONT} from '../../theme/colors';
import {errorText} from '../../utils/format';
export default function ProfileScreen() {
  const {user,ready,logout}=useAuth();const [error,setError]=useState('');
  return <Page><Header title="Profil" subtitle="Kenalan dulu, lalu mulai menjelajah."/>{!ready?<Loading/>:<View style={s.card}><View style={s.row}><View style={{height:60,width:60,borderRadius:23,backgroundColor:C.primarySoft,alignItems:'center',justifyContent:'center'}}>{user?<Text style={{fontFamily:FONT.bold,fontSize:24,color:C.primary}}>{(user.name||user.email).charAt(0).toUpperCase()}</Text>:<Ionicons name="person-outline" size={27} color={C.primary}/>}</View><View style={{flex:1}}><Text style={s.h2}>{user?.name||'Halo, penjelajah!'}</Text><Text style={s.muted}>{user?.email||'Perjalanan menarik dimulai di sini.'}</Text></View></View>{user?<Button title="Buka perjalanan tersimpan" variant="outline" onPress={()=>router.navigate('/saved')}/>:<Button title="Masuk atau buat akun" onPress={()=>router.push('/auth')}/>}</View>}
    <Pressable accessibilityRole="button" onPress={()=>router.push('/connection')} style={[s.card,s.between]}><View style={s.row}><Ionicons name="options-outline" size={21} color={C.primary}/><View><Text style={s.h3}>Pengaturan koneksi</Text><Text style={s.small}>Periksa atau perbarui alamat layanan</Text></View></View><Ionicons name="chevron-forward" size={20} color={C.muted}/></Pressable>
    <View style={s.card}><Text style={s.h2}>Tentang GHOSTING</Text><Text style={s.body}>Temukan destinasi, kenali budaya lokal, dan susun perjalanan sesuai minatmu.</Text><Text style={s.body}>Green flag dan red flag membantu sesama pengunjung berbagi pengalaman dengan konteks yang lebih jelas.</Text><View style={s.divider}/><Text style={s.small}>STOPTHEWEDDING · Tourism & Culture Exchange{`\n`}Tugas Besar TST × PAWM · Versi awal 0.1.0</Text></View>
    <Notice text="Data bawaan saat ini berupa simulasi untuk pengujian. Integrasi Education dan Health akan ditambahkan setelah kontraknya disepakati."/>
    {error?<Notice text={error} tone="error"/>:null}{user?<Button title="Keluar dari akun" variant="outline" onPress={async()=>{try{await logout();}catch(e){setError(errorText(e));}}}/>:null}
  </Page>;
}
