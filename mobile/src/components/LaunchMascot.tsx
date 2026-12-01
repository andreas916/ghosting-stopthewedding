import {Animated, Image, StyleSheet, View} from 'react-native';

const artworkSize = 512;
const logoSize = 192;
const ink = '#2C1242';
const mapPin = '#5C3497';
const mapRoute = '#FFF2BD';

// Positions use the original artwork's coordinates so the eyes and route follow the mascot.
const route = [[191, 332], [215, 348], [241, 358], [265, 368], [287, 355], [306, 337], [328, 326]] as const;
const routeTimes = [0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55];
const [destinationX, destinationY] = route[route.length - 1];

type LaunchMascotProps = {
  progress: Animated.Value;
  onImageReady: () => void;
};

function position(x: number, y: number) {
  return {
    left: x * logoSize / artworkSize,
    top: y * logoSize / artworkSize,
  };
}

function keyframes(progress: Animated.Value, inputRange: number[], outputRange: number[]) {
  return progress.interpolate({inputRange, outputRange, extrapolate: 'clamp'});
}

export function LaunchMascot({progress, onImageReady}: LaunchMascotProps) {
  const movement = [0, 0.13, 0.28, 0.49, 0.59, 0.67, 0.76, 0.88, 1];
  const glide = keyframes(progress, movement, [0, -7, -10, 9, 11, 6, 0, 0, 0]);
  const lift = keyframes(progress, movement, [0, 3, 1, -6, 0, -39, -32, -17, -22]);
  const stretch = keyframes(progress, movement, [1, 0.95, 0.97, 1, 0.89, 1.10, 1.03, 0.97, 1]);
  const tilt = progress.interpolate({
    inputRange: movement,
    outputRange: ['0deg', '-9deg', '-6deg', '8deg', '5deg', '-6deg', '3deg', '0deg', '0deg'],
  });

  const eyeOpacity = keyframes(progress, [0, 0.07], [0, 1]);
  const glanceX = keyframes(progress, [0, 0.15, 0.26, 0.48, 0.64, 0.88], [0, -1.8, -2.2, 2.1, 2.4, 0]);
  const glanceY = keyframes(progress, [0, 0.18, 0.42, 0.65, 0.84], [0, 3.1, 3, -2.2, 0]);
  const leftBlink = keyframes(progress, [0.11, 0.16, 0.20, 0.26, 0.35], [1, 0.13, 0.13, 1, 1]);
  const rightBlink = keyframes(
    progress, [0.11, 0.16, 0.20, 0.26, 0.74, 0.79, 0.83, 0.89, 1],
    [1, 0.13, 0.13, 1, 1, 0.13, 0.13, 1, 1],
  );

  const travellerX = keyframes(progress, routeTimes, route.map(([x]) => x * logoSize / artworkSize));
  const travellerY = keyframes(progress, routeTimes, route.map(([, y]) => y * logoSize / artworkSize));
  const travellerOpacity = keyframes(progress, [0.22, 0.25, 0.55, 0.6], [0, 1, 1, 0]);
  const pinOpacity = keyframes(progress, [0.55, 0.60], [0, 1]);
  const pinLift = keyframes(progress, [0.55, 0.63, 0.71, 0.79], [6, -12, 1, -2]);
  const pinScale = keyframes(progress, [0.55, 0.64, 0.73, 0.82], [0.14, 1.25, 0.91, 1]);
  const sparkOpacity = keyframes(progress, [0.60, 0.67, 0.76, 0.88], [0, 1, 0.65, 0]);
  const sparkLift = keyframes(progress, [0.60, 0.88], [4, -8]);

  return (
    <Animated.View
      testID="launch-mascot"
      style={[styles.artwork, {transform: [
        {translateX: glide}, {translateY: lift}, {rotate: tilt}, {scaleY: stretch},
      ]}]}
    >
      <Image
        source={require('../../assets/splash-icon.png')}
        style={styles.artwork}
        resizeMode="contain"
        fadeDuration={0}
        onLoadEnd={onImageReady}
      />
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, {opacity: eyeOpacity}]}>
        {[
          {x: 234, y: 227, blink: leftBlink},
          {x: 306, y: 222, blink: rightBlink},
        ].map(({x, y, blink}, index) => (
          <View key={x} style={[styles.eyePatch, position(x - 26, y - 36)]}>
            <Animated.View
              testID={index === 0 ? 'launch-eye-left' : 'launch-eye-right'}
              style={[styles.eye, {transform: [
                {translateX: glanceX}, {translateY: glanceY}, {scaleY: blink},
              ]}]}
            />
          </View>
        ))}
      </Animated.View>
      {route.map(([x, y], index) => (
        <Animated.View
          key={x}
          style={[styles.routeDot, position(x, y), {
            opacity: keyframes(progress, [routeTimes[index], routeTimes[index] + 0.055], [0, 0.95]),
          }]}
        />
      ))}
      <Animated.View
        testID="launch-route-mover"
        style={[styles.traveller, {
          opacity: travellerOpacity,
          transform: [{translateX: travellerX}, {translateY: travellerY}],
        }]}
      />
      <Animated.View
        testID="launch-destination-pin"
        style={[styles.pin, position(destinationX, destinationY), {
          opacity: pinOpacity,
          transform: [{translateY: pinLift}, {scale: pinScale}],
        }]}
      >
        <View style={styles.pinShape} />
        <View style={styles.pinCenter} />
      </Animated.View>
      <Animated.View style={[styles.spark, position(369, 276), {
        opacity: sparkOpacity, transform: [{translateY: sparkLift}, {rotate: '14deg'}],
      }]}>
        <View style={styles.sparkHorizontal} />
        <View style={styles.sparkVertical} />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  artwork: {width: logoSize, height: logoSize},
  eyePatch: {
    position: 'absolute',
    width: 19.5,
    height: 27,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FDFDFD',
  },
  eye: {width: 12.6, height: 20, borderRadius: 12, backgroundColor: ink},
  routeDot: {
    position: 'absolute',
    width: 4.5,
    height: 4.5,
    marginLeft: -2.25,
    marginTop: -2.25,
    borderRadius: 3,
    backgroundColor: mapPin,
    borderColor: mapRoute,
    borderWidth: 0.8,
  },
  traveller: {
    position: 'absolute',
    top: -3.5,
    left: -3.5,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: mapRoute,
    borderColor: mapPin,
    borderWidth: 1.4,
  },
  pin: {
    position: 'absolute',
    marginLeft: -10,
    marginTop: -23,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinShape: {
    ...StyleSheet.absoluteFill,
    borderRadius: 10,
    borderBottomRightRadius: 3,
    borderWidth: 1.7,
    borderColor: '#F9EEFF',
    backgroundColor: mapPin,
    transform: [{rotate: '45deg'}],
  },
  pinCenter: {width: 6, height: 6, borderRadius: 3, backgroundColor: mapRoute},
  spark: {position: 'absolute', width: 12, height: 12, alignItems: 'center', justifyContent: 'center'},
  sparkHorizontal: {position: 'absolute', width: 12, height: 2, borderRadius: 1, backgroundColor: mapRoute},
  sparkVertical: {position: 'absolute', width: 2, height: 12, borderRadius: 1, backgroundColor: mapRoute},
});
