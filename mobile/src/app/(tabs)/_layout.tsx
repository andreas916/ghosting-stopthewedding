import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {COLORS as C,FONT} from '../../theme/colors';
export default function TabsLayout() {
  return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:C.primary,tabBarInactiveTintColor:C.muted,tabBarStyle:{backgroundColor:C.card,borderTopColor:C.border,minHeight:66,paddingTop:8,paddingBottom:8},tabBarLabelStyle:{fontFamily:FONT.bold,fontSize:10,marginTop:3}}}>
    <Tabs.Screen name="index" options={{title:'Jelajah',tabBarIcon:({color,size})=><Ionicons name="compass-outline" size={size} color={color}/>}}/>
    <Tabs.Screen name="planner" options={{title:'Rencana',tabBarIcon:({color,size})=><Ionicons name="trail-sign-outline" size={size} color={color}/>}}/>
    <Tabs.Screen name="saved" options={{title:'Tersimpan',tabBarIcon:({color,size})=><Ionicons name="bookmark-outline" size={size} color={color}/>}}/>
    <Tabs.Screen name="profile" options={{title:'Profil',tabBarIcon:({color,size})=><Ionicons name="person-outline" size={size} color={color}/>}}/>
  </Tabs>;
}
