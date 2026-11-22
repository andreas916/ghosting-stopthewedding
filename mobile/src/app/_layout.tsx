import React from 'react';
import {View} from 'react-native';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {useFonts,Inter_400Regular,Inter_700Bold} from '@expo-google-fonts/inter';
import {AuthProvider,ConfigProvider,PlannerProvider,useConfig} from '../context/AppContext';
import {COLORS} from '../theme/colors';
import {Loading} from '../components/ui';

function Navigation() {
  const {ready,url}=useConfig();
  if(!ready)return <Loading text="Menyiapkan GHOSTING…"/>;
  return <AuthProvider key={url}><PlannerProvider><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:COLORS.background}}}><Stack.Screen name="(tabs)"/><Stack.Screen name="auth" options={{presentation:'modal'}}/></Stack></PlannerProvider></AuthProvider>;
}
export default function RootLayout() {
  const [loaded,error]=useFonts({Inter_400Regular,Inter_700Bold});
  if(!loaded&&!error)return <View style={{flex:1,backgroundColor:COLORS.background}}/>;
  return <SafeAreaProvider><StatusBar style="dark"/><View style={{flex:1,backgroundColor:'#EDEBE8',alignItems:'center'}}><View style={{flex:1,width:'100%',maxWidth:760}}><ConfigProvider><Navigation/></ConfigProvider></View></View></SafeAreaProvider>;
}
