import {useEffect, useState} from 'react';
import {Animated, Easing, Platform, StyleSheet, View} from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import {useReducedMotion} from 'react-native-reanimated';
import {LaunchMascot} from './LaunchMascot';

const useNativeDriver = Platform.OS !== 'web';

type LaunchIntroProps = {
  appReady: boolean;
  onFinish: () => void;
};

export function LaunchIntro({appReady, onFinish}: LaunchIntroProps) {
  const [progress] = useState(() => new Animated.Value(0));
  const [opacity] = useState(() => new Animated.Value(1));
  const reduceMotion = useReducedMotion();
  const [laidOut, setLaidOut] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [motionDone, setMotionDone] = useState(false);

  useEffect(() => {
    if (!laidOut || !imageReady) return;

    let active = true;
    void SplashScreen.hideAsync().catch(() => undefined).then(() => {
      if (active) setRevealed(true);
    });
    return () => {active = false;};
  }, [laidOut, imageReady]);

  useEffect(() => {
    if (!revealed || reduceMotion) return;

    const entry = Animated.timing(progress, {
      toValue: 1,
      duration: 1750,
      easing: Easing.linear,
      useNativeDriver,
    });
    entry.start(({finished}) => {
      if (finished) setMotionDone(true);
    });
    return () => entry.stop();
  }, [progress, reduceMotion, revealed]);

  useEffect(() => {
    if (!revealed || !appReady) return;
    if (reduceMotion) {
      onFinish();
      return;
    }
    if (!motionDone) return;

    const exit = Animated.timing(opacity, {
      toValue: 0,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver,
    });
    exit.start(({finished}) => {
      if (finished) onFinish();
    });
    return () => exit.stop();
  }, [appReady, motionDone, onFinish, opacity, reduceMotion, revealed]);

  const titleOpacity = progress.interpolate({
    inputRange: [0.6, 0.81],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const titleRise = progress.interpolate({
    inputRange: [0.6, 0.81],
    outputRange: [10, 0],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View
      testID="launch-intro"
      onLayout={() => setLaidOut(true)}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.overlay, {opacity}]}
    >
      <View style={styles.artboard}>
        <LaunchMascot progress={progress} onImageReady={() => setImageReady(true)} />
        <Animated.Text
          style={[styles.title, {opacity: titleOpacity, transform: [{translateY: titleRise}]}]}
        >
          GHOSTING
        </Animated.Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#B898EE',
    zIndex: 1,
  },
  artboard: {
    width: 270,
    height: 270,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    position: 'absolute',
    top: 225,
    color: '#29144A',
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: 4,
    textAlign: 'center',
  },
});
