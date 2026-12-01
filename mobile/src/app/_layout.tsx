import React, {useCallback, useState} from 'react';
import {View} from 'react-native';
import {Stack} from 'expo-router';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {useFonts,Inter_400Regular,Inter_700Bold} from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import {AuthProvider,ConfigProvider,PlannerProvider,useConfig} from '../context/AppContext';
import {COLORS} from '../theme/colors';
import {Loading} from '../components/ui';
import {LaunchIntro} from '../components/LaunchIntro';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

function Navigation() {
  const {ready,url}=useConfig();
  if(!ready)return <Loading text="Menyiapkan GHOSTING…"/>;
  return <AuthProvider key={url}><PlannerProvider><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:COLORS.background}}}><Stack.Screen name="(tabs)"/><Stack.Screen name="auth" options={{presentation:'modal'}}/></Stack></PlannerProvider></AuthProvider>;
}
function AppShell({fontsReady}: {fontsReady: boolean}) {
  const {ready} = useConfig();
  const [showIntro, setShowIntro] = useState(true);
  const finishIntro = useCallback(() => setShowIntro(false), []);

  return (
    <View style={{flex: 1, backgroundColor: '#EDEBE8', alignItems: 'center'}}>
      {fontsReady && (
        <View
          style={{flex: 1, width: '100%', maxWidth: 760}}
          accessibilityElementsHidden={showIntro}
          importantForAccessibility={showIntro ? 'no-hide-descendants' : 'auto'}
        >
          <Navigation />
        </View>
      )}
      {showIntro && <LaunchIntro appReady={fontsReady && ready} onFinish={finishIntro} />}
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({Inter_400Regular,Inter_700Bold});
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ConfigProvider>
        <AppShell fontsReady={loaded || Boolean(error)} />
      </ConfigProvider>
    </SafeAreaProvider>
  );
}
