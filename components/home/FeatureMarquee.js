import { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, Platform, StyleSheet } from 'react-native';
import { colors, fonts } from '../../constants/theme';

const FEATURES = [
  { t: 'Hulp van een buddy', d: 'Boodschappen, een lift naar het ziekenhuis of kleine klusjes, door geselecteerde buddy’s.', c: colors.mint },
  { t: 'Zwangerschap op maat', d: 'Volg je zwangerschap week per week. Jouw kindje is nu even groot als een druif!', c: colors.lilac },
  { t: 'Symptomen & chatbot', d: 'Noteer je klachten en krijg advies uit gecontroleerde bronnen.', c: colors.blue },
  { t: 'Afspraken & herinneringen', d: 'Controles, bloedonderzoek, echo’s en vaccinaties: tijdig herinnerd.', c: colors.pinkBg },
  { t: 'Blog & podcast', d: 'Artikels, ervaringen en gesprekken. Kennis geeft vertrouwen.', c: colors.mint },
  { t: 'Na de bevalling', d: 'Hulp bij herstel en borstvoeding, en buddy’s voor mama’s met een baby.', c: colors.lilac },
];

const CARD_WIDTH = 340;
const CARD_GAP = 20;
const SET_WIDTH = FEATURES.length * (CARD_WIDTH + CARD_GAP);

// Kaarten die eindeloos van rechts naar links schuiven.
// De lijst staat er twee keer in, zodat de lus naadloos is.
export default function FeatureMarquee() {
  const x = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(x, {
        toValue: -SET_WIDTH,
        duration: 45000,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
      })
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const cards = FEATURES.concat(FEATURES);

  return (
    <View style={styles.viewport}>
      <Animated.View style={[styles.track, { transform: [{ translateX: x }] }]}>
        {cards.map((f, i) => (
          <View
            key={i}
            style={[styles.card, { backgroundColor: f.c }]}
            accessibilityElementsHidden={i >= FEATURES.length}
            importantForAccessibility={i >= FEATURES.length ? 'no-hide-descendants' : 'auto'}
          >
            <Text style={styles.title}>{f.t}</Text>
            <Text style={styles.text}>{f.d}</Text>
          </View>
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  viewport: {
    width: '100%',
    overflow: 'hidden',
  },
  track: {
    flexDirection: 'row',
    alignItems: 'stretch',
    width: SET_WIDTH * 2,
    paddingVertical: 4,
  },
  card: {
    width: CARD_WIDTH,
    marginRight: CARD_GAP,
    borderRadius: 30,
    padding: 32,
    gap: 10,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.text,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 25,
    color: colors.textSoft,
  },
});
