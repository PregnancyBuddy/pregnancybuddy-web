import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';

// Laat een blok zachtjes op en neer zweven. Met "delay" (ms) bewegen
// meerdere blokken niet allemaal gelijk.
export default function Floating({ delay = 0, style, children }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const step = (toValue) =>
      Animated.timing(anim, {
        toValue,
        duration: 3000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: Platform.OS !== 'web',
      });
    const loop = Animated.loop(Animated.sequence([step(1), step(0)]));
    const timer = setTimeout(() => loop.start(), delay);
    return () => {
      clearTimeout(timer);
      loop.stop();
    };
  }, [anim, delay]);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -10] });
  return <Animated.View style={[style, { transform: [{ translateY }] }]}>{children}</Animated.View>;
}
