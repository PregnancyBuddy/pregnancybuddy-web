import { useEffect, useRef } from 'react';
import { View, Text, Image, Animated, Easing, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import Container from '../Container';
import Button from '../Button';
import { colors, fonts, WIDE } from '../../constants/theme';

const logo = require('../../assets/images/logo.png');

export default function Hero({ onDownload }) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  // Logo zweeft zachtjes op en neer
  const float = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: 1, duration: 3000, easing: Easing.inOut(Easing.ease), useNativeDriver: Platform.OS !== 'web' }),
        Animated.timing(float, { toValue: 0, duration: 3000, easing: Easing.inOut(Easing.ease), useNativeDriver: Platform.OS !== 'web' }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  const translateY = float.interpolate({ inputRange: [0, 1], outputRange: [0, -10] });

  return (
    <Container style={[styles.hero, wide && styles.heroWide]}>
      <View style={[styles.text, wide && { flex: 1 }]}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>DE APP VOOR (AANSTAANDE) MAMA’S</Text>
        </View>

        <Text style={[styles.h1, !wide && styles.h1Small]} accessibilityRole="header">
          Samen sterker tijdens je <Text style={{ color: colors.purple }}>zwangerschap</Text>.
        </Text>

        <Text style={styles.script}>zorgeloos zwanger zijn ♡</Text>

        <Text style={styles.lead}>
          PregnancyBuddy volgt je zwangerschap week per week, geeft betrouwbare informatie en brengt je in
          contact met een buddy uit je buurt wanneer je een extra paar handen kunt gebruiken.
        </Text>

        <View style={styles.buttons}>
          <Button title="Download nu" variant="purple" size="lg" onPress={onDownload} />
          <Button title="Lees ons verhaal" variant="outline" size="lg" onPress={() => router.push('/verhaal')} />
        </View>
      </View>

      <View style={[styles.visual, wide && { flex: 0.85 }]}>
        <Animated.View style={[styles.imageBox, { transform: [{ translateY }] }]}>
          <Image
            source={logo}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel="PregnancyBuddy logo – zorgeloos zwanger zijn"
          />
        </Animated.View>

        <View style={styles.tag}>
          <View style={styles.tagIcon}>
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#2F8C76" strokeWidth={2} strokeLinecap="round">
              <Path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />
            </Svg>
          </View>
          <Text style={styles.tagText}>Kleine hulp, groot verschil</Text>
        </View>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 48,
    paddingBottom: 96,
    gap: 56,
  },
  heroWide: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    gap: 22,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.lilac,
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  badgeText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    letterSpacing: 0.5,
    color: colors.purpleText,
  },
  h1: {
    fontFamily: fonts.bold,
    fontSize: 68,
    lineHeight: 70,
    letterSpacing: -2,
    color: colors.text,
  },
  h1Small: {
    fontSize: 44,
    lineHeight: 47,
    letterSpacing: -1.2,
  },
  script: {
    fontFamily: fonts.script,
    fontSize: 34,
    lineHeight: 38,
    color: colors.pinkText,
  },
  lead: {
    fontFamily: fonts.regular,
    fontSize: 20,
    lineHeight: 31,
    color: colors.textMuted,
    maxWidth: 540,
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 6,
  },
  visual: {
    alignItems: 'center',
    paddingBottom: 18,
  },
  imageBox: {
    width: '100%',
    maxWidth: 480,
    aspectRatio: 1,
    borderRadius: 48,
    backgroundColor: '#F4EEFA',
    overflow: 'hidden',
    boxShadow: '0 30px 60px -30px rgba(46,31,85,0.35)',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  tag: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    boxShadow: '0 12px 30px -12px rgba(46,31,85,0.3)',
  },
  tagIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagText: {
    fontFamily: fonts.scriptBold,
    fontSize: 24,
    color: colors.text,
  },
});
