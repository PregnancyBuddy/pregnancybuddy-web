import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

import Screen from '../components/Screen';
import Container from '../components/Container';
import Reveal from '../components/Reveal';
import PodcastList from '../components/blog/PodcastList';
import { colors, fonts, WIDE } from '../constants/theme';
import { common } from '../constants/styles';

const ARTICLES = [
  { tag: 'Eerste trimester', t: 'Misselijk in het begin: wat helpt echt?', d: 'Praktische tips voor elke dag, en wanneer je beter je vroedvrouw belt.', min: 5, bg: colors.lilac, color: colors.purpleText },
  { tag: 'Ervaringen', t: 'Hoe word je een goede mama?', d: 'Mama’s vertellen wat hen hielp, en wat ze anders zouden doen.', min: 7, bg: colors.pinkBg, color: '#8A3561' },
  { tag: 'Na de bevalling', t: 'Herstel en borstvoeding: de eerste weken', d: 'Wat normaal is, wat niet, en waar je hulp vindt.', min: 6, bg: colors.mint, color: '#2E5F53' },
  { tag: 'Zwanger worden', t: 'Zwanger na een vruchtbaarheidsbehandeling', d: 'Waarom de eerste weken soms extra spannend zijn, en wat helpt.', min: 6, bg: colors.blue, color: '#334A66' },
  { tag: 'Bevalling', t: 'Je ziekenhuistas: de complete checklist', d: 'Voor jou, je partner en je baby.', min: 4, bg: '#F7E7D4', color: '#7A4A1E' },
  { tag: 'Welzijn', t: 'Postpartumdepressie herkennen', d: 'De signalen, en waar je terechtkunt voor hulp.', min: 6, bg: colors.lilac, color: colors.purpleText },
];

export default function BlogScreen() {
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;
  const h2 = [styles.h2, styles.h2Page, !wide && styles.h2Small];

  return (
    <Screen>
      {/* HERO */}
      <Container style={[styles.hero, wide && styles.heroWide]}>
        <View style={[{ gap: 18, maxWidth: 760 }, wide && { flexShrink: 1 }]}>
          <View style={[styles.badge, { backgroundColor: colors.pinkBg }]}>
            <Text style={[styles.badgeText, { color: '#8A3561' }]}>BLOG & PODCAST</Text>
          </View>
          <Text style={[styles.h1, !wide && styles.h1Small]} accessibilityRole="header">
            Kennis geeft <Text style={{ color: colors.purple }}>vertrouwen</Text>
          </Text>
          <Text style={styles.lead}>
            Lees, luister en leer, in je eigen tempo. Met artikels en onze podcast Buddy Talks.
          </Text>
        </View>
        <Text style={[styles.slogan, wide && { flexShrink: 1 }]}>Luister, leer en voel je minder alleen ♡</Text>
      </Container>

      {/* PODCAST */}
      <Reveal style={styles.sectionNoTop}>
        <Container>
          <View style={[styles.panel, !wide && styles.panelSmall, styles.podcast, wide && { flexDirection: 'row' }]}>
            <View style={[{ gap: 14 }, wide && { flex: 1 }]}>
              <Text style={[styles.eyebrow, { color: colors.pinkLight }]}>ONZE PODCAST</Text>
              <Text style={[h2, { color: colors.white }]} accessibilityRole="header">
                Buddy Talks
              </Text>
              <Text style={styles.podcastText}>
                Eerlijke gesprekken met vroedvrouwen, mama’s, papa’s en buddy’s. Om naar te luisteren onderweg, op de
                bank of tijdens een slapeloze nacht.
              </Text>
            </View>
            <View style={wide && { flex: 1.6 }}>
              <PodcastList />
            </View>
          </View>
        </Container>
      </Reveal>

      {/* ARTIKELS */}
      <Reveal style={styles.sectionNoTop}>
        <Container style={{ gap: 32 }}>
          <Text style={h2} accessibilityRole="header">
            Artikels
          </Text>
          <View style={[styles.grid, { gap: 22 }]}>
            {ARTICLES.map((a) => (
              <View key={a.t} style={styles.card}>
                <View style={[styles.cardTop, { backgroundColor: a.bg }]}>
                  <View style={styles.tag}>
                    <Text style={[styles.tagText, { color: a.color }]}>{a.tag}</Text>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{a.t}</Text>
                  <Text style={styles.cardText}>{a.d}</Text>
                  <Text style={styles.cardMeta}>{a.min} min leestijd</Text>
                </View>
              </View>
            ))}
          </View>
        </Container>
      </Reveal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  ...common,

  hero: {
    paddingTop: 56,
    paddingBottom: 64,
    gap: 24,
  },
  heroWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  lead: {
    fontFamily: fonts.regular,
    fontSize: 20,
    lineHeight: 31,
    color: colors.textMuted,
  },
  slogan: {
    fontFamily: fonts.script,
    fontSize: 36,
    lineHeight: 40,
    color: colors.pinkText,
  },
  h2Page: {
    fontSize: 44,
    lineHeight: 48,
  },

  // Podcast
  podcast: {
    backgroundColor: colors.navy,
    gap: 48,
  },
  podcastText: {
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 26,
    color: '#D8CFEE',
  },

  // Kaart per artikel
  card: {
    flexGrow: 1,
    flexBasis: 300,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#ECE4F6',
    borderRadius: 28,
    overflow: 'hidden',
  },
  cardTop: {
    height: 150,
    padding: 18,
    justifyContent: 'flex-end',
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  tagText: {
    fontFamily: fonts.bold,
    fontSize: 13,
  },
  cardBody: {
    padding: 24,
    gap: 8,
  },
  cardTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 25,
    color: colors.text,
  },
  cardText: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 23,
    color: colors.textMuted,
  },
  cardMeta: {
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 20,
    color: '#6B5F85',
  },
});
