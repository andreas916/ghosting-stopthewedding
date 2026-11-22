import {useCallback,useEffect,useState} from 'react';
import {errorText} from '../utils/format';
export function useAsync<T>(load:()=>Promise<T>) {
  const [version,setVersion]=useState(0);
  const [state,setState]=useState<{loader:typeof load|null;version:number;data:T|null;error:string}>({loader:null,version:-1,data:null,error:''});
  useEffect(()=>{let active=true;load().then(data=>{if(active)setState({loader:load,version,data,error:''});}).catch(e=>{if(active)setState({loader:load,version,data:null,error:errorText(e)});});return()=>{active=false;};},[load,version]);
  const refresh=useCallback(()=>setVersion(v=>v+1),[]);
  const loading=state.loader!==load||state.version!==version;
  return {data:loading?null:state.data,loading,error:loading?'':state.error,refresh};
}
