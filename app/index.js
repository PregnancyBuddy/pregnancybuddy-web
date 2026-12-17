import { useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Link, useRouter, useLocalSearchParams } from 'expo-router';

import Screen from '../components/Screen';
import Container from '../components/Container';
import Button from '../components/Button';
import Reveal, { VisibleView } from '../components/Reveal';
import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import FeatureMarquee from '../components/home/FeatureMarquee';
import { colors, fonts, WIDE } from '../constants/theme';
import { common } from '../constants/styles';

const AUDIENCE = [
  { n: '01', t: 'Zwangere vrouwen die hulp nodig hebben', d: 'Voor de dagen dat alles net iets te zwaar is.' },
  { n: '02', t: 'Alleenstaande vrouwen', d: 'Een netwerk om je heen, ook als je er alleen voor staat.' },
  { n: '03', t: 'Vrouwen van wie de partner werkt', d: 'Extra handen wanneer je partner niet thuis kan zijn.' },
  { n: '04', t: 'Zwangere vrouwen die zelf willen helpen', d: 'Want mama’s begrijpen elkaar als geen ander.', highlight: true },
];

const STEPS = [
  'Vraag om hulp of bied hulp aan',
  'Koppel met een geselecteerde buddy',
  'Gebruik de zwangerschapstool',
  'Lees blogs en krijg advies',
  'Ontvang herinneringen en belangrijke info',
  'Blijf verbonden, ook na de bevalling',
];

const TEAM = [
  { i: 'MA', bg: '#7B68C4', fg: '#FFFFFF' },
  { i: 'RA', bg: '#E37FAE', fg: colors.navy },
  { i: 'AZ', bg: '#5FBFA9', fg: colors.navy },
  { i: 'IC', bg: '#2E1F55', fg: '#FFFFFF' },
  { i: 'HP', bg: '#A897E0', fg: colors.navy },
  { i: 'IE', bg: '#F2A9CB', fg: colors.navy },
];

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  const scrollRef = useRef(null);
  const downloadY = useRef(0);
  const [statsStarted, setStatsStarted] = useState(false);

  // Komen we van een andere pagina via "Download"? (/?download=1)
  const { download } = useLocalSearchParams();
  const autoScrolled = useRef(false);

  const scrollToDownload = () => {
    scrollRef.current?.scrollTo({ y: downloadY.current, animated: true });
  };

  const onDownloadLayout = (e) => {
    downloadY.current = e.nativeEvent.layout.y;
    if (download && !autoScrolled.current) {
      autoScrolled.current = true;
      setTimeout(scrollToDownload, 300);
    }
  };

  const h2 = [styles.h2, !wide && styles.h2Small];
  const panel = [styles.panel, !wide && styles.panelSmall];

  return (
    <Screen scrollRef={scrollRef} onDownload={scrollToDownload}>
      <Hero onDownload={scrollToDownload} />

      {/* WAT IS PREGNANCYBUDDY */}
      <VisibleView style={[styles.section, styles.white]} onVisible={() => setStatsStarted(true)}>
        <Container style={{ gap: 48 }}>
          <View style={[styles.intro, { maxWidth: 760, gap: 18 }]}>
            <Text style={styles.eyebrow}>WAT IS PREGNANCYBUDDY?</Text>
            <Text style={h2} accessibilityRole="header">Eén app voor info, opvolging en hulp</Text>
            <Text style={styles.textLg}>
              Elk jaar worden in Vlaanderen tienduizenden kinderen geboren, en bijna de helft van de mama’s
              beleeft haar eerste bevalling. Veel vragen, weinig tijd, en niet altijd iemand in de buurt. Daar
              willen we iets aan doen.
            </Text>
            <Link href="/verhaal" style={styles.linkBold}>Lees hoe het idee ontstond →</Link>
          </View>
          <Stats start={statsStarted} />
        </Container>
      </VisibleView>

      {/* WAT DE APP DOET */}
      <Reveal style={styles.section}>
        <Container style={styles.featuresHead}>
          <View style={[styles.intro, { maxWidth: 680, flexShrink: 1 }]}>
            <Text style={styles.eyebrow}>WAT DE APP DOET</Text>
            <Text style={h2} accessibilityRole="header">Alles voor je zwangerschap, op één plek</Text>
          </View>
          <Text style={[styles.script, { color: colors.purpleDark }]}>Eén app, zoveel steun ♡</Text>
        </Container>
        <FeatureMarquee />
      </Reveal>

      {/* VOOR WIE */}
      <Reveal style={[styles.section, styles.dark]}>
        <Container style={{ gap: 40 }}>
          <View style={styles.intro}>
            <Text style={[styles.eyebrow, { color: colors.pinkLight }]}>VOOR WIE?</Text>
            <Text style={[h2, { color: colors.white }]} accessibilityRole="header">
              Voor elke mama, en wie haar wil helpen
            </Text>
          </View>
          <View style={styles.grid}>
            {AUDIENCE.map((a) => (
              <View key={a.n} style={[styles.audienceCard, a.highlight && { backgroundColor: colors.purple }]}>
                <Text style={[styles.audienceNum, a.highlight && { color: colors.white }]}>{a.n}</Text>
                <Text style={styles.audienceTitle}>{a.t}</Text>
                <Text style={[styles.audienceText, a.highlight && { color: '#F1ECFB' }]}>{a.d}</Text>
              </View>
            ))}
          </View>
        </Container>
      </Reveal>

      {/* HOE WERKT HET */}
      <Reveal style={[styles.section, styles.white]}>
        <Container style={[{ gap: 56 }, wide && styles.row]}>
          <View style={[styles.intro, { gap: 16 }, wide && { flex: 1 }]}>
            <Text style={styles.eyebrow}>HOE WERKT HET?</Text>
            <Text style={h2} accessibilityRole="header">In zes stappen samen</Text>
            <Text style={styles.textLg}>
              Of je nu hulp nodig hebt of een buddy wil zijn, je begint op dezelfde plek.
            </Text>
          </View>
          <View style={[styles.grid, { gap: 14 }, wide && { flex: 1.3 }]}>
            {STEPS.map((s, i) => (
              <View key={s} style={styles.step}>
                <View style={[styles.stepDot, i === 5 && { backgroundColor: colors.pink }]}>
                  <Text style={[styles.stepDotText, i === 5 && { color: colors.navy }]}>{i + 1}</Text>
                </View>
                <Text style={styles.stepText}>{s}</Text>
              </View>
            ))}
          </View>
        </Container>
      </Reveal>

      {/* WIE ZIJN WE */}
      <Reveal style={styles.section}>
        <Container>
          <View style={[...panel, { backgroundColor: colors.lilac, gap: 40 }, wide && styles.row]}>
            <View style={[{ gap: 14 }, wide && { flex: 1 }]}>
              <Text style={[styles.eyebrow, { color: colors.purpleDark }]}>WIE ZIJN WE?</Text>
              <Text style={[h2, wide && { fontSize: 40, lineHeight: 44 }]} accessibilityRole="header">
                Zes mensen, één missie
              </Text>
              <Text style={[styles.textLg, { color: colors.textSoft }]}>
                Van chatbot tot security: elk van ons bouwt een stukje van PregnancyBuddy, zodat geen enkele mama
                er alleen voor staat.
              </Text>
              <Button title="Ontmoet het team" variant="dark" size="md" onPress={() => router.push('/team')} />
            </View>
            <View style={styles.avatars} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {TEAM.map((m, i) => (
                <View key={i} style={[styles.avatar, { backgroundColor: m.bg, marginLeft: i ? -14 : 0 }]}>
                  <Text style={[styles.avatarText, { color: m.fg }]}>{m.i}</Text>
                </View>
              ))}
            </View>
          </View>
        </Container>
      </Reveal>

      {/* BLOG + SAMENWERKEN */}
      <Reveal style={styles.sectionNoTop}>
        <Container style={styles.grid}>
          <LinkCard
            href="/blog"
            bg={colors.pinkBg}
            eyebrow="BLOG & PODCAST"
            eyebrowColor="#A63F72"
            title="Kennis geeft vertrouwen"
            text="Artikels en onze podcast Buddy Talks."
            textColor="#6B3550"
            cta="Lees en luister →"
          />
          <LinkCard
            href="/samenwerken"
            bg={colors.mint}
            eyebrow="SAMENWERKEN"
            eyebrowColor="#2F7A68"
            title="Samen maken we het mogelijk"
            text="Onze partners en de organisaties met wier toestemming we hun informatie gebruiken."
            textColor="#2E4F47"
            cta="Bekijk onze samenwerkingen →"
          />
        </Container>
      </Reveal>

      {/* DOWNLOAD */}
      <Reveal style={styles.sectionNoTop} onLayout={onDownloadLayout}>
        <Container>
          <View style={[...panel, { backgroundColor: colors.purple, gap: 32 }, wide && styles.row]}>
            <View style={[{ gap: 12, maxWidth: 640 }, wide && { flex: 1 }]}>
              <Text style={[h2, { color: colors.white }, wide && { fontSize: 44, lineHeight: 48 }]} accessibilityRole="header">
                Word een buddy
              </Text>
              <Text style={[styles.textLg, { color: '#F1ECFB' }]}>
                Volg je zwangerschap, vraag hulp of help zelf een mama in je buurt. Alles begint met de app.
              </Text>
              <Text style={[styles.script, { color: colors.white }]}>Kleine hulp, groot verschil ♡</Text>
            </View>
            <Button title="Download nu" variant="white" size="xl" onPress={scrollToDownload} />
          </View>
        </Container>
      </Reveal>
    </Screen>
  );
}

function LinkCard({ href, bg, eyebrow, eyebrowColor, title, text, textColor, cta }) {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => router.push(href)}
      style={({ pressed }) => [styles.linkCard, { backgroundColor: bg }, pressed && { opacity: 0.85 }]}
    >
      <Text style={[styles.eyebrow, { color: eyebrowColor }]}>{eyebrow}</Text>
      <Text style={styles.linkCardTitle}>{title}</Text>
      <Text style={[styles.linkCardText, { color: textColor }]}>{text}</Text>
      <Text style={[styles.linkCardCta, { color: eyebrowColor }]}>{cta}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ...common,

  featuresHead: {
    marginBottom: 40,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 16,
  },

  // Voor wie
  audienceCard: {
    flexGrow: 1,
    flexBasis: 240,
    backgroundColor: colors.navy2,
    borderRadius: 26,
    padding: 28,
    gap: 10,
  },
  audienceNum: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.pinkLight,
  },
  audienceTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.white,
  },
  audienceText: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 23,
    color: '#D8CFEE',
  },

  // Stappen
  step: {
    flexGrow: 1,
    flexBasis: 230,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.bg,
    borderRadius: 20,
    padding: 18,
  },
  stepDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotText: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.white,
  },
  stepText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },

  // Panelen

  // Team
  avatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    borderColor: colors.lilac,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: fonts.bold,
    fontSize: 20,
  },

  // Link-kaarten
  linkCard: {
    flexGrow: 1,
    flexBasis: 320,
    borderRadius: 32,
    padding: 40,
    gap: 12,
  },
  linkCardTitle: {
    fontFamily: fonts.bold,
    fontSize: 30,
    lineHeight: 35,
    color: colors.navy,
  },
  linkCardText: {
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 26,
  },
  linkCardCta: {
    fontFamily: fonts.bold,
    fontSize: 16,
  },
});
