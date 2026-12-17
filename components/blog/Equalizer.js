import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { colors } from '../../constants/theme';

// Elk balkje start op een ander punt van dezelfde golf
const PHASES = [0, 0.33, 0.66, 0.17];
const STEPS = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];

// Hoogte (0.35 tot 1) op een bepaald moment van de golf
const heightAt = (t) => 0.675 - 0.325 * Math.cos(2 * Math.PI * t);

// Bewegende balkjes naast de aflevering die "speelt"
export default function Equalizer() {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
      })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);

  return (
    <View style={styles.row} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {PHASES.map((phase) => (
        <Animated.View
          key={phase}
          style={[
            styles.bar,
            {
              transform: [
                {
                  scaleY: anim.interpolate({
                    inputRange: STEPS,
                    outputRange: STEPS.map((s) => heightAt(s + phase)),
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 3,
    height: 22,
  },
  bar: {
    width: 4,
    height: 22,
    borderRadius: 2,
    backgroundColor: colors.pinkLight,
    transformOrigin: 'bottom',
  },
});
