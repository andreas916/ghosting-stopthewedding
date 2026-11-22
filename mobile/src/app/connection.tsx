import {useState} from 'react';
import {Text} from 'react-native';
import {useConfig} from '../context/AppContext';
import {DEFAULT_API_URL} from '../services/ApiService';
import {createClient,normalizeBaseUrl} from '../services/clientCore';
import {Button,Header,Input,Notice,Page,s} from '../components/ui';
import {errorText} from '../utils/format';
export default function ConnectionScreen() {
  const config=useConfig();const [value,setValue]=useState(config.url),[busy,setBusy]=useState(false),[error,setError]=useState(''),[success,setSuccess]=useState('');
  async function test(save:boolean) {setBusy(true);setError('');setSuccess('');try{const normalized=normalizeBaseUrl(value);const probe=createClient(()=>normalized);const result=await probe('/health') as {service?:string;status?:string};if(result?.service!=='GHOSTING'||result?.status!=='ok')throw new Error('Alamat ini belum memberikan respons GHOSTING yang sesuai.');if(save)await config.save(normalized);setSuccess(save?'Alamat tersimpan. Masuk kembali jika kamu mengganti layanan.':'Terhubung ke GHOSTING. Layanan siap digunakan.');}catch(e){setError(errorText(e));}finally{setBusy(false);}}
  return <Page><Header title="Pengaturan koneksi" back/><Text style={s.body}>Gunakan halaman ini jika alamat tunnel berubah atau aplikasi belum terhubung ke layanan kelompok.</Text><Input label="Alamat API GHOSTING" autoCapitalize="none" autoCorrect={false} keyboardType="url" value={value} onChangeText={v=>{setValue(v);setError('');setSuccess('');}}/><Text style={s.small}>Contoh: https://nama-tunnel.trycloudflare.com/api</Text><Button title="Uji koneksi" busy={busy} onPress={()=>test(false)}/><Button title="Simpan alamat" variant="outline" disabled={busy} onPress={()=>test(true)}/><Button title="Gunakan alamat awal" variant="outline" disabled={busy} onPress={()=>setValue(DEFAULT_API_URL)}/>{error?<Notice text={error} tone="error"/>:null}{success?<Notice text={success} tone="success"/>:null}<Notice text="Alamat ini bersifat publik. Jangan masukkan token, password, atau API key mitra. Mengganti alamat layanan menggunakan sesi akun yang terpisah."/></Page>;
}
