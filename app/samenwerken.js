import { View, Text, Pressable, Linking, StyleSheet, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';

import Screen from '../components/Screen';
import Container from '../components/Container';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import Floating from '../components/Floating';
import { colors, fonts, WIDE } from '../constants/theme';
import { common } from '../constants/styles';

// TODO: vul hier het mailadres van het team in. Dan verschijnt de contactknop.
const CONTACT_EMAIL = '';

const PARTNERS = [
  {
    name: 'Joeri Vermeulen',
    ini: 'JV',
    role: 'Vroedkunde & onderzoek',
    d: 'Hoofd van de opleiding vroedkunde aan de Erasmushogeschool Brussel. Doet onderzoek naar het beroep van vroedvrouw en vertegenwoordigt België in de European Midwives Association.',
    link: { t: 'Onderzoeksprofiel', url: 'https://bsi.brussels/en/researcher/vermeulen-joeri/' },
    bg: colors.purple,
    fg: colors.white,
  },
  {
    name: 'Televitas',
    ini: 'TV',
    role: 'Technologie voor zorg op afstand',
    d: 'Gents e-healthbedrijf waarmee zorgverleners patiënten thuis opvolgen. Leverde de technologie voor ‘Zwanger Zonder Zorgen’, een project voor zwangere vrouwen met hoge bloeddruk.',
    link: { t: 'televitas.com', url: 'https://televitas.com/nl' },
    bg: '#5FBFA9',
    fg: colors.navy,
  },
];

const SOURCES = [
  { name: 'Gezondheid en Wetenschap', d: 'Betrouwbare, wetenschappelijk onderbouwde gezondheidsinformatie.', bg: colors.blue, tag: '#334A66', color: '#334A66' },
  { name: 'Opgroeien | Kind en Gezin', d: 'Informatie en ondersteuning voor (aanstaande) ouders en gezinnen in Vlaanderen.', bg: colors.pinkBg, tag: '#8A3561', color: '#6B3550' },
  { name: 'SPE', d: 'Studiecentrum voor Perinatale Epidemiologie: cijfers over geboorten en perinatale gezondheid in Vlaanderen.', bg: colors.lilac, tag: colors.purpleText, color: '#4A3E66' },
];

export default function SamenwerkenScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  const goToDownload = () => router.push({ pathname: '/', params: { download: '1' } });

  const h2 = [styles.h2, styles.h2Page, !wide && styles.h2Small];
  const block = [styles.block, !wide && styles.panelSmall];

  return (
    <Screen>
      {/* HERO */}
      <Container style={[styles.hero, wide && styles.heroWide]}>
        <View style={[{ gap: 18, maxWidth: 760 }, wide && { flexShrink: 1 }]}>
          <View style={[styles.badge, { backgroundColor: colors.mint }]}>
            <Text style={[styles.badgeText, { color: '#2E5F53' }]}>SAMENWERKEN</Text>
          </View>
          <Text style={[styles.h1, !wide && styles.h1Small]} accessibilityRole="header">
            Samen maken we het <Text style={{ color: colors.purple }}>mogelijk</Text>
          </Text>
          <Text style={styles.lead}>
            PregnancyBuddy bouwt op betrouwbare kennis. Daarom werken we met partners en gebruiken we informatie van
            organisaties die ons daarvoor toestemming gaven.
          </Text>
        </View>
        <Text style={styles.slogan}>Samen met jou, voor jou ♡</Text>
      </Container>

      {/* PARTNERS */}
      <Reveal style={styles.sectionNoTop}>
        <Container>
          <View style={[styles.panel, !wide && styles.panelSmall, styles.dark, { gap: wide ? 48 : 36 }]}>
            <View style={styles.intro}>
              <Text style={[styles.eyebrow, { color: colors.pinkLight }]}>OFFICIËLE PARTNERS</Text>
              <Text style={[h2, { color: colors.white }]} accessibilityRole="header">Met wie we samenwerken</Text>
            </View>
            <View style={wide && { flexDirection: 'row' }}>
              {PARTNERS.map((p, i) => (
                <View
                  key={p.name}
                  style={[
                    { gap: 20 },
                    wide && { flex: 1 },
                    i === 0 && (wide ? { paddingRight: 48 } : { paddingBottom: 36 }),
                    i > 0 && (wide ? styles.lineLeft : styles.lineTop),
                  ]}
                >
                  <View style={styles.partnerTop}>
                    <Floating delay={i * 1500} style={[styles.partnerLogo, { backgroundColor: p.bg }]}>
                      <Text style={[styles.partnerInitials, { color: p.fg }]}>{p.ini}</Text>
                    </Floating>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text style={styles.partnerName}>{p.name}</Text>
                      <Text style={styles.partnerRole}>{p.role}</Text>
                    </View>
                  </View>
                  <Text style={[styles.textLg, { color: '#D8CFEE' }]}>{p.d}</Text>
                  <Pressable
                    accessibilityRole="link"
                    onPress={() => Linking.openURL(p.link.url)}
                    style={({ pressed }) => [styles.partnerLink, pressed && { opacity: 0.6 }]}
                  >
                    <Text style={[styles.linkBold, { color: colors.white }]}>{p.link.t} →</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          </View>
        </Container>
      </Reveal>

      {/* BRONNEN */}
      <Reveal style={[styles.section, styles.white]}>
        <Container style={{ gap: 36 }}>
          <View style={[styles.intro, { maxWidth: 760 }]}>
            <Text style={styles.eyebrow}>BETROUWBARE BRONNEN</Text>
            <Text style={h2} accessibilityRole="header">Informatie gebruikt met toestemming van</Text>
            <Text style={styles.textLg}>
              Deze organisaties gaven ons toestemming om hun informatie te gebruiken in de app en op de website.
            </Text>
          </View>
          <View style={[styles.grid, { gap: 22 }]}>
            {SOURCES.map((s) => (
              <View key={s.name} style={[styles.source, { backgroundColor: s.bg }]}>
                <View style={styles.tag}>
                  <Text style={[styles.tagText, { color: s.tag }]}>Met toestemming van</Text>
                </View>
                <Text style={styles.sourceName}>{s.name}</Text>
                <Text style={[styles.cardText, { color: s.color }]}>{s.d}</Text>
              </View>
            ))}
          </View>
        </Container>
      </Reveal>

      {/* BOUW MEE + DOWNLOAD */}
      <Reveal style={styles.section}>
        <Container style={[{ gap: 24 }, wide && { flexDirection: 'row' }]}>
          <View style={[block, { backgroundColor: colors.mint }, wide && { flex: 1.4 }]}>
            <Text style={[styles.eyebrow, { color: '#2F7A68' }]}>BOUW MEE</Text>
            <Text style={[h2, wide && styles.blockTitle]} accessibilityRole="header">Bouw mee aan PregnancyBuddy</Text>
            <Text style={[styles.textLg, { color: '#2E4F47' }]}>
              Ben je vroedvrouw, zorgverlener, organisatie of gemeente? Samen met onze partners Joeri Vermeulen en
              Televitas bouwen we verder, en we werken graag met jou samen om nog meer mama’s te bereiken.
            </Text>
            <Text style={styles.mail}>
              {CONTACT_EMAIL ? `Mail ons via ${CONTACT_EMAIL}` : 'Ons mailadres volgt binnenkort.'}
            </Text>
            {CONTACT_EMAIL !== '' && (
              <Button
                title="Neem contact op"
                size="lg"
                onPress={() => Linking.openURL(`mailto:${CONTACT_EMAIL}`)}
                style={styles.blockButton}
              />
            )}
          </View>
          <View style={[block, { backgroundColor: colors.purple }, wide && { flex: 1 }]}>
            <Text style={[styles.eyebrow, { color: '#F1ECFB' }]}>DOWNLOAD</Text>
            <Text style={[h2, wide && styles.blockTitle, { color: colors.white }]} accessibilityRole="header">
              Word een buddy
            </Text>
            <Text style={[styles.textLg, { color: '#F1ECFB' }]}>
              Volg je zwangerschap, vraag hulp of help zelf een mama in je buurt. Alles begint met de app.
            </Text>
            <Text style={[styles.script, { color: colors.white }]}>Kleine hulp, groot verschil ♡</Text>
            <Button title="Download nu" variant="white" size="lg" onPress={goToDownload} style={styles.blockButton} />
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
    paddingBottom: 72,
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
    color: '#2F7A68',
  },
  h2Page: {
    fontSize: 44,
    lineHeight: 48,
  },
  cardText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 25,
  },

  // Partners: naast elkaar, met een dunne lijn ertussen
  partnerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  partnerLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  partnerInitials: {
    fontFamily: fonts.bold,
    fontSize: 27,
  },
  partnerName: {
    fontFamily: fonts.bold,
    fontSize: 26,
    lineHeight: 33,
    color: colors.white,
  },
  partnerRole: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.pinkLight,
  },
  partnerLink: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
  lineLeft: {
    paddingLeft: 48,
    borderLeftWidth: 1,
    borderLeftColor: '#4A3A7A',
  },
  lineTop: {
    paddingTop: 36,
    borderTopWidth: 1,
    borderTopColor: '#4A3A7A',
  },

  // Bronnen
  source: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 300,
    borderRadius: 30,
    padding: 32,
    gap: 12,
  },
  sourceName: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 31,
    color: colors.text,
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

  // Bouw mee + download
  block: {
    borderRadius: 40,
    padding: 48,
    gap: 14,
  },
  blockTitle: {
    fontSize: 40,
    lineHeight: 44,
  },
  blockButton: {
    marginTop: 'auto',
  },
  mail: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 23,
    color: '#2E4F47',
  },
});
