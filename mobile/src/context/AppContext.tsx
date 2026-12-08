import React, {createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import {Platform} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import {api,DEFAULT_API_URL,setBaseUrl} from '../services/ApiService';
import {normalizeBaseUrl} from '../services/clientCore';
import type {AuthResponse, User} from '../types';

const ConfigContext=createContext<{url:string;ready:boolean;save:(url:string)=>Promise<void>}>({url:DEFAULT_API_URL,ready:false,save:async()=>{}});
export function ConfigProvider({children}:{children:React.ReactNode}) {
  const [url,setUrl]=useState(DEFAULT_API_URL),[ready,setReady]=useState(false);
  useEffect(()=>{let active=true;AsyncStorage.getItem('ghosting_api_url').then(value=>{if(!active)return;const next=normalizeBaseUrl(value||DEFAULT_API_URL);setBaseUrl(next);setUrl(next);}).catch(()=>setBaseUrl(DEFAULT_API_URL)).finally(()=>{if(active)setReady(true);});return()=>{active=false;};},[]);
  const save=useCallback(async(value:string)=>{const next=normalizeBaseUrl(value);await AsyncStorage.setItem('ghosting_api_url',next);setBaseUrl(next);setUrl(next);},[]);
  return <ConfigContext.Provider value={{url,ready,save}}>{children}</ConfigContext.Provider>;
}
export const useConfig=()=>useContext(ConfigContext);
function sessionKey(url:string) {let hash=2166136261;for(let i=0;i<url.length;i++)hash=Math.imul(hash^url.charCodeAt(i),16777619);return `ghosting_session_${(hash>>>0).toString(16)}`;}
async function readToken(key:string) {return Platform.OS==='web'? (typeof sessionStorage!=='undefined'?sessionStorage.getItem(key):null):SecureStore.getItemAsync(key);}
async function writeToken(key:string,value:string|null) {if(Platform.OS==='web'){if(typeof sessionStorage!=='undefined'){if(value)sessionStorage.setItem(key,value);else sessionStorage.removeItem(key);}return;}if(value)await SecureStore.setItemAsync(key,value);else await SecureStore.deleteItemAsync(key);}
type AuthState={token:string;user:User|null;ready:boolean;login:(email:string,password:string)=>Promise<void>;register:(name:string,email:string,password:string)=>Promise<void>;logout:()=>Promise<void>};
const AuthContext=createContext<AuthState|null>(null);
export function AuthProvider({children}:{children:React.ReactNode}) {
  const {url}=useConfig();const key=useMemo(()=>sessionKey(url),[url]);
  const [token,setToken]=useState(''),[user,setUser]=useState<User|null>(null),[ready,setReady]=useState(false);
  const accept=useCallback(async(data:AuthResponse)=>{await writeToken(key,data.token);await AsyncStorage.setItem(`${key}_user`,JSON.stringify(data.record));setToken(data.token);setUser(data.record);},[key]);
  const logout=useCallback(async()=>{setToken('');setUser(null);await Promise.all([writeToken(key,null),AsyncStorage.removeItem(`${key}_user`)]);},[key]);
  useEffect(()=>{let active=true;(async()=>{try{const saved=await readToken(key);if(!saved)return;const cached=await AsyncStorage.getItem(`${key}_user`);if(active){setToken(saved);if(cached)setUser(JSON.parse(cached));}try{const fresh=await api.refresh(saved);if(active)await accept(fresh);}catch(error){const status=(error as {status?:number}).status;if((status===401||status===400)&&active)await logout();}}catch{if(active){setToken('');setUser(null);}}finally{if(active)setReady(true);}})();return()=>{active=false;};},[key,accept,logout]);
  const login=useCallback(async(email:string,password:string)=>accept(await api.login(email,password)),[accept]);
  const register=useCallback(async(name:string,email:string,password:string)=>{await api.register(name,email,password);await login(email,password);},[login]);
  return <AuthContext.Provider value={{token,user,ready,login,register,logout}}>{children}</AuthContext.Provider>;
}
export function useAuth() {const value=useContext(AuthContext);if(!value)throw new Error('AuthProvider belum dipasang');return value;}

type PlannerTarget={id:string;region:string};
type PlannerContextValue={
  selected:string[]; target:PlannerTarget|null; toggle:(id:string)=>void; clear:(ids:string[])=>void;
  openDestination:(destination:PlannerTarget)=>void;
};
const PlannerContext=createContext<PlannerContextValue>({
  selected:[],target:null,toggle:()=>{},clear:()=>{},openDestination:()=>{},
});
export function PlannerProvider({children}:{children:React.ReactNode}) {
  const [selected,setSelected]=useState<string[]>([]);
  const [target,setTarget]=useState<PlannerTarget|null>(null);
  const toggle=(id:string)=>setSelected(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
  function openDestination(destination:PlannerTarget) {
    setSelected(prev=>prev.includes(destination.id)?prev:[...prev,destination.id]);
    setTarget(destination);
  }
  return <PlannerContext.Provider value={{selected,target,toggle,clear:ids=>setSelected(prev=>prev.filter(id=>!ids.includes(id))),openDestination}}>{children}</PlannerContext.Provider>;
}
export const usePlanner=()=>useContext(PlannerContext);
