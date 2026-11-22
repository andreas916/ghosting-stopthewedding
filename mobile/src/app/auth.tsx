import {useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {router,useLocalSearchParams} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {useAuth} from '../context/AppContext';
import useForm from '../hooks/useForm';
import {Button,Header,Input,Loading,Notice,Page,s} from '../components/ui';
import {COLORS as C} from '../theme/colors';
import {errorText} from '../utils/format';

export default function AuthScreen() {
  const {login,register,ready}=useAuth();const {returnTo}=useLocalSearchParams<{returnTo?:string}>();
  const [signup,setSignup]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const form=useForm({name:'',email:'',password:'',confirmation:''},v=>{const e:Partial<Record<keyof typeof v,string>>={};if(signup&&!v.name.trim())e.name='Nama wajib diisi';if(!/^\S+@\S+\.\S+$/.test(v.email.trim()))e.email='Format email belum sesuai';if(v.password.length<8)e.password='Password minimal 8 karakter';if(signup&&v.password!==v.confirmation)e.confirmation='Konfirmasi password harus sama';return e;});
  async function submit() {if(!form.valid())return;setBusy(true);setError('');try{if(signup)await register(form.values.name,form.values.email,form.values.password);else await login(form.values.email,form.values.password);if(router.canGoBack())router.back();else if(returnTo==='/planner'||returnTo==='/saved')router.replace(returnTo);else router.replace('/profile');}catch(e){setError(errorText(e));}finally{setBusy(false);}}
  if(!ready)return <Page><Loading/></Page>;
  return <Page><Header title="" back/><View style={{gap:13,marginBottom:12}}><View style={{width:64,height:64,borderRadius:24,backgroundColor:C.primarySoft,alignItems:'center',justifyContent:'center'}}><Ionicons name="navigate-outline" size={31} color={C.primary}/></View><Text style={s.title}>{signup?'Mulai jejakmu.':'Senang kamu kembali.'}</Text><Text style={s.body}>{signup?'Buat akun untuk menyimpan perjalanan dan berbagi pengalaman.':'Masuk untuk membuka rencana dan tempat yang kamu simpan.'}</Text></View>{signup?<Input label="Nama" autoComplete="name" value={form.values.name} onChangeText={form.change('name')} error={form.errors.name}/>:null}<Input label="Email" autoComplete="email" keyboardType="email-address" autoCapitalize="none" value={form.values.email} onChangeText={form.change('email')} error={form.errors.email}/><Input label="Password" secureTextEntry autoCapitalize="none" autoComplete={signup?'new-password':'current-password'} value={form.values.password} onChangeText={form.change('password')} error={form.errors.password}/>{signup?<Input label="Ulangi password" secureTextEntry autoCapitalize="none" value={form.values.confirmation} onChangeText={form.change('confirmation')} error={form.errors.confirmation}/>:null}{error?<Notice tone="error" text={error}/>:null}<Button title={signup?'Buat akun':'Masuk'} busy={busy} onPress={submit}/><Pressable accessibilityRole="button" onPress={()=>{setSignup(!signup);setError('');}} style={{padding:12}}><Text style={[s.body,{textAlign:'center'}]}>{signup?'Sudah punya akun? ':'Belum punya akun? '}<Text style={s.link}>{signup?'Masuk':'Daftar'}</Text></Text></Pressable><Text style={[s.small,{textAlign:'center'}]}>Gunakan akun uji untuk demonstrasi tugas.</Text></Page>;
}
