import { useState } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';

import Screen from '../components/Screen';
import Container from '../components/Container';
import Button from '../components/Button';
import Reveal, { VisibleView } from '../components/Reveal';
import useCountUp, { dots } from '../hooks/useCountUp';
import { colors, fonts, WIDE } from '../constants/theme';
import { common } from '../constants/styles';

const VALUES = [
  { t: 'Toegankelijk', d: 'Er voor elke zwangere vrouw, wat haar situatie ook is.' },
  { t: 'Samen sterker', d: 'Geselecteerde buddy’s uit je buurt die er echt voor je zijn.' },
  { t: 'Betrouwbare info', d: 'Alleen informatie uit gecontroleerde bronnen.' },
  { t: 'Ook na de geboorte', d: 'Je staat er niet alleen voor, ook niet in de eerste weken met je baby.' },
];

export default function VerhaalScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  // Twee tellers: de cijfers-sectie en het AI-blok
  const [statsStarted, setStatsStarted] = useState(false);
  const [aiStarted, setAiStarted] = useState(false);
  const k = useCountUp(statsStarted);
  const kAi = useCountUp(aiStarted);

  const goToDownload = () => router.push({ pathname: '/', params: { download: '1' } });

  const h2 = [styles.h2, styles.h2Page, !wide && styles.h2Small];
  const panel = [styles.panel, !wide && styles.panelSmall];

  const stats = [
    { value: dots(Math.round(60543 * k)), label: 'geboorten in Vlaanderen in 2024', d: 'Elk jaar opnieuw tienduizenden gezinnen die een nieuw begin maken.', bg: colors.lilac, color: '#4A3E66' },
    { value: (46.9 * k).toFixed(1).replace('.', ',') + '%', label: 'van de bevallingen is een eerste kind', d: 'Bijna de helft van de moeders weet nog niet wat hen te wachten staat.', bg: colors.pinkBg, color: '#6B3550' },
    { value: '1 op ' + Math.max(1, Math.round(10 * k)), label: 'zwangerschappen na een vruchtbaarheidsbehandeling', d: 'Een traject dat vaak extra vragen en zorgen meebrengt.', bg: colors.blue, color: '#334A66' },
    { value: '10–' + Math.round(10 + 10 * k) + '%', label: 'van de vrouwen krijgt een postpartumdepressie', d: 'Daarom stopt PregnancyBuddy niet bij de bevalling.', bg: colors.mint, color: '#2E4F47' },
  ];

  return (
    <Screen>
      {/* HERO */}
      <Container style={styles.hero}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>ONS VERHAAL</Text>
        </View>
        <Text style={[styles.h1, !wide && styles.h1Small, { maxWidth: 900 }]} accessibilityRole="header">
          Niemand zou alleen <Text style={{ color: colors.purple }}>zwanger</Text> moeten zijn.
        </Text>
        <Text style={styles.lead}>
          PregnancyBuddy begon met een eenvoudige vraag: wie helpt een zwangere vrouw wanneer ze er alleen voor
          staat? Ons onderzoek toonde dat die vraag vaker gesteld wordt dan je denkt.
        </Text>
      </Container>

      {/* HOE HET IDEE ONTSTOND */}
      <Reveal style={[styles.section, styles.white]}>
        <Container style={[{ gap: wide ? 64 : 24 }, wide && styles.rowTop]}>
          <View style={[{ gap: 18 }, wide && { flex: 1 }]}>
            <Text style={styles.eyebrow}>HOE HET IDEE ONTSTOND</Text>
            <Text style={h2} accessibilityRole="header">Veel vragen, weinig houvast</Text>
          </View>
          <View style={[{ gap: 18 }, wide && { flex: 1.3 }]}>
            <Text style={styles.textLg}>
              Zwanger zijn is mooi, maar niet altijd makkelijk. Niet iedereen heeft familie in de buurt, een partner
              die thuis is of iemand die even boodschappen doet wanneer het zwaar wordt. En wie voor het eerst zwanger
              is, weet vaak nog niet wat er op haar afkomt.
            </Text>
            <Text style={styles.textLg}>
              De zus van een van ons is jonge vroedvrouw. Zo zagen we van dichtbij hoe belangrijk betrouwbare
              informatie en een helpende hand zijn, tijdens de zwangerschap én erna.
            </Text>
            <Text style={styles.textLg}>
              We zochten uit hoe groot de nood is. De cijfers hieronder overtuigden ons: er is plaats voor een app die
              opvolging, informatie en hulp uit de buurt samenbrengt.
            </Text>
          </View>
        </Container>
      </Reveal>

      {/* CIJFERS */}
      <VisibleView style={styles.section} onVisible={() => setStatsStarted(true)}>
        <Container style={{ gap: 40 }}>
          <View style={[styles.intro, { maxWidth: 720 }]}>
            <Text style={styles.eyebrow}>WAT ONS ONDERZOEK TOONT</Text>
            <Text style={h2} accessibilityRole="header">De cijfers achter Buddy</Text>
          </View>
          <View style={[styles.grid, { gap: 20 }]}>
            {stats.map((s) => (
              <View key={s.label} style={[styles.statCard, { backgroundColor: s.bg }]}>
                <Text style={styles.statNumber}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
                <Text style={[styles.statText, { color: s.color }]}>{s.d}</Text>
              </View>
            ))}
          </View>
        </Container>
      </VisibleView>

      {/* CHATBOT / AI */}
      <VisibleView style={styles.sectionNoTop} onVisible={() => setAiStarted(true)}>
        <Container>
          <View style={[...panel, styles.aiPanel, wide && styles.row]}>
            <View style={[styles.aiNumberBox, wide && { width: 300 }]}>
              <Text style={[styles.aiNumber, !wide && { fontSize: 88, lineHeight: 92 }]}>
                {Math.round(35 * kAi)}%
              </Text>
              <Text style={styles.aiCaption}>juiste inschattingen door AI</Text>
            </View>
            <View style={[{ gap: 16 }, wide && { flex: 1 }]}>
              <Text style={[styles.eyebrow, { color: colors.pinkLight }]}>WAAROM ONZE CHATBOT ANDERS WERKT</Text>
              <Text style={[styles.aiTitle, !wide && { fontSize: 30, lineHeight: 34 }]} accessibilityRole="header">
                Een chatbot die zich enkel op gecontroleerde bronnen baseert
              </Text>
              <Text style={[styles.textLg, { color: '#D8CFEE' }]}>
                Uit een studie van de Universiteit van Oxford (Nature Medicine, 2026) blijkt dat AI zelf beschreven
                klachten maar in 35% van de gevallen juist inschat. Daarom werkt de chatbot van PregnancyBuddy enkel
                met gecontroleerde bronnen, en verwijst hij bij twijfel door naar je vroedvrouw of arts.
              </Text>
            </View>
          </View>
        </Container>
      </VisibleView>

      {/* WAARDEN */}
      <Reveal style={[styles.section, styles.white]}>
        <Container style={{ gap: 40 }}>
          <View style={styles.intro}>
            <Text style={styles.eyebrow}>WAAR WE VOOR STAAN</Text>
            <Text style={h2} accessibilityRole="header">Onze waarden</Text>
          </View>
          <View style={[styles.grid, { gap: 20 }]}>
            {VALUES.map((v) => (
              <View key={v.t} style={styles.valueCard}>
                <Text style={styles.valueTitle}>{v.t}</Text>
                <Text style={styles.valueText}>{v.d}</Text>
              </View>
            ))}
          </View>
        </Container>
      </Reveal>

      {/* BRONNEN + KNOPPEN */}
      <Reveal style={styles.sources}>
        <Container style={[{ gap: 24 }, wide && styles.rowTop, { justifyContent: 'space-between' }]}>
          <View style={[{ gap: 8, maxWidth: 640 }, wide && { flex: 1 }]}>
            <Text style={styles.sourcesTitle}>Bronnen</Text>
            <Text style={styles.sourcesText}>
              SPE, Perinatale gezondheid in Vlaanderen – Jaar 2024 · vlaanderen.be · Gezondheid en Wetenschap ·
              Universiteit van Oxford, Nature Medicine (2026). De volledige referenties staan in onze
              bronnendocumenten.
            </Text>
          </View>
          <View style={styles.buttons}>
            <Button title="Ontmoet het team" variant="dark" size="md" onPress={() => router.push('/team')} />
            <Button title="Download nu" variant="outline" size="md" onPress={goToDownload} />
          </View>
        </Container>
      </Reveal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  ...common,

  rowTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  hero: {
    paddingTop: 56,
    paddingBottom: 80,
    gap: 22,
  },
  lead: {
    fontFamily: fonts.regular,
    fontSize: 21,
    lineHeight: 32,
    color: colors.textMuted,
    maxWidth: 760,
  },
  h2Page: {
    fontSize: 44,
    lineHeight: 48,
  },

  // Cijfers
  statCard: {
    flexGrow: 1,
    flexBasis: 260,
    borderRadius: 30,
    paddingVertical: 32,
    paddingHorizontal: 26,
    gap: 10,
  },
  statNumber: {
    fontFamily: fonts.bold,
    fontSize: 52,
    lineHeight: 54,
    letterSpacing: -1.5,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    fontFamily: fonts.bold,
    fontSize: 15,
    lineHeight: 23,
    color: colors.text,
  },
  statText: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 23,
  },

  // AI-blok
  aiPanel: {
    backgroundColor: colors.navy,
    gap: 48,
  },
  aiNumberBox: {
    alignItems: 'center',
    gap: 8,
  },
  aiNumber: {
    fontFamily: fonts.bold,
    fontSize: 120,
    lineHeight: 124,
    letterSpacing: -4,
    color: colors.pinkLight,
    fontVariant: ['tabular-nums'],
  },
  aiCaption: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: '#D8CFEE',
    textAlign: 'center',
  },
  aiTitle: {
    fontFamily: fonts.bold,
    fontSize: 38,
    lineHeight: 42,
    letterSpacing: -0.7,
    color: colors.white,
  },

  // Waarden
  valueCard: {
    flexGrow: 1,
    flexBasis: 250,
    backgroundColor: colors.bg,
    borderRadius: 28,
    padding: 30,
    gap: 10,
    borderWidth: 1,
    borderColor: '#ECE4F6',
  },
  valueTitle: {
    fontFamily: fonts.bold,
    fontSize: 21,
    color: colors.text,
  },
  valueText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 25,
    color: colors.textMuted,
  },

  // Bronnen
  sources: {
    paddingVertical: 72,
  },
  sourcesTitle: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.text,
  },
  sourcesText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.textMuted,
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
});
