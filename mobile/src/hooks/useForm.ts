import {useState} from 'react';
// Adapted from the user's Modul 6 useForm: shared state and per-field validation.
export default function useForm<T extends Record<string,string>>(initial:T,validate:(values:T)=>Partial<Record<keyof T,string>>) {
  const [values,setValues]=useState(initial),[errors,setErrors]=useState<Partial<Record<keyof T,string>>>({});
  const change=(key:keyof T)=>(text:string)=>{setValues(prev=>({...prev,[key]:text}));setErrors(prev=>({...prev,[key]:undefined}));};
  const valid=()=>{const next=validate(values);setErrors(next);return Object.keys(next).length===0;};
  return {values,errors,change,valid};
}
