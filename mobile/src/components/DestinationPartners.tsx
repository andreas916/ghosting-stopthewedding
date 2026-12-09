import {useCallback} from 'react';
import {Text,View} from 'react-native';
import {router} from 'expo-router';
import {api} from '../services/ApiService';
import {useAsync} from '../hooks/useAsync';
import type {Destination} from '../types';
import {foodIdsForDestination,selectTravelQuizzes} from '../utils/partnerCatalogue';
import {Button,Loading,Notice,s} from './ui';

export function DestinationPartners({destination}: {destination:Destination}) {
  return <View style={{gap:12}}>
    <PaceQuizzes destination={destination}/>
    {destination.categories.includes('kuliner')?<BatasKuFoods destinationId={destination.id}/>:null}
  </View>;
}

export function PartnerCacheNotice({partner,cachedAt,onRetry}:{
  partner:string; cachedAt:number; onRetry:()=>void;
}) {
  const timestamp = new Date(cachedAt).toLocaleString('id-ID', {
    day:'numeric', month:'short', hour:'2-digit', minute:'2-digit',
  });
  return <>
    <Notice text={`${partner} sedang tidak dapat diakses. Menampilkan data tersimpan dari ${timestamp}.`}/>
    <Button title={`Muat ulang ${partner}`} variant="outline" onPress={onRetry}/>
  </>;
}

function PaceQuizzes({destination}: {destination:Destination}) {
  const {data,loading,error,refresh}=useAsync(api.paceConcepts);
  const conceptIds=data?.items.map(concept=>concept.id)??[];
  const quizzes=selectTravelQuizzes(destination.categories,conceptIds);

  return <View style={s.card}>
    <Text style={s.h2}>Bahasa Inggris untuk berwisata</Text>
    <Text style={s.small}>Materi dan kuis dari PACE</Text>
    {data?.cachedAt!==undefined?<PartnerCacheNotice partner="PACE" cachedAt={data.cachedAt} onRetry={refresh}/>:null}
    {loading?<Loading text="Memuat pilihan kuis…"/>:error
      ?<><Text style={s.muted}>Pilihan kuis PACE belum dapat dimuat.</Text><Button title="Muat ulang kuis" variant="outline" onPress={refresh}/></>
      :quizzes.length?quizzes.map(quiz=><Button key={quiz.id} title={quiz.title} variant="outline"
        onPress={()=>router.push({pathname:'/quiz/[id]',params:{id:quiz.id}})}/>)
      :<Text style={s.muted}>Belum ada kuis untuk destinasi ini.</Text>}
  </View>;
}

function BatasKuFoods({destinationId}: {destinationId:string}) {
  const ids=foodIdsForDestination(destinationId);
  const load=useCallback(()=>ids.length?api.batasKuFoods(ids):Promise.resolve({items:[],cachedAt:undefined}),[ids]);
  const {data,loading,error,refresh}=useAsync(load);
  const foods=data?.items.filter(food=>ids.includes(food.id))??[];
  return <View style={s.card}>
    <Text style={s.h2}>Kuliner di destinasi ini</Text>
    <Text style={s.small}>Informasi per porsi dari katalog BatasKu</Text>
    {data?.cachedAt!==undefined?<PartnerCacheNotice partner="BatasKu" cachedAt={data.cachedAt} onRetry={refresh}/>:null}
    {loading?<Loading text="Memuat data kuliner…"/>:error
      ?<><Text style={s.muted}>Data kuliner BatasKu belum dapat dimuat.</Text><Button title="Muat ulang kuliner" variant="outline" onPress={refresh}/></>
      :foods.length?foods.map(food=><View key={food.id} style={{gap:3}}>
        <Text style={s.h3}>{food.name}</Text>
        <Text style={s.muted}>{food.portion_label}{food.is_verified?'':' · Perkiraan BatasKu'}</Text>
        <Text style={s.small}>Gula {food.sugar} g · Garam {food.salt} g · Lemak {food.fat} g</Text>
        <Text style={s.small}>Kafein {food.caffeine} mg · Alkohol {food.alcohol} g</Text>
      </View>):<Text style={s.muted}>Belum ada makanan terkait di katalog BatasKu.</Text>}
  </View>;
}
