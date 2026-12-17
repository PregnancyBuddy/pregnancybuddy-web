import { View, Text, Image, StyleSheet, useWindowDimensions } from 'react-native';

import Screen from '../components/Screen';
import Container from '../components/Container';
import Reveal from '../components/Reveal';
import { colors, fonts, WIDE } from '../constants/theme';
import { common } from '../constants/styles';

const TEAM = [
  { name: 'Marwan Amakran', ini: 'MA', role: 'Product owner', tags: ['AI-chatbot', 'Testen', 'Documentatie', 'Contactpersoon'], bg: '#7B68C4', fg: '#FFFFFF', photo: require('../assets/images/team/marwan.jpg') },
  { name: 'Rania Azaoum', ini: 'RA', role: 'Design & frontend', tags: ['Design', 'Frontend', 'Contactpersoon'], bg: '#F2A9CB', fg: colors.navy, photo: require('../assets/images/team/rania.jpg') },
  { name: 'Amine Zerouali', ini: 'AZ', role: 'Design & frontend', tags: ['Design', 'Frontend', 'Expo Go'], bg: '#5FBFA9', fg: colors.navy, photo: require('../assets/images/team/amine.jpg') },
  { name: 'Ismael Charia Jimenez', ini: 'IC', role: 'Backend', tags: ['Backend', 'Testen', 'PostgreSQL'], bg: '#2E1F55', fg: '#FFFFFF', photo: require('../assets/images/team/ismael.jpg') },
  { name: 'Hassan Parvaiz', ini: 'HP', role: 'Scrum master', tags: ['Backend', 'Planning', 'Security'], bg: '#A897E0', fg: colors.navy, photo: require('../assets/images/team/hassan.jpg') },
  { name: 'Inès El Yanaoui', ini: 'IE', role: 'Design, frontend & webpagina', tags: ['Design', 'Frontend', 'Webpagina'], bg: '#E37FAE', fg: colors.navy, photo: require('../assets/images/team/ines.jpg') },
];

// Achtergrondkleuren voor de labels, om de beurt
const TAG_COLORS = [colors.lilac, colors.pinkBg, colors.mint];

export default function TeamScreen() {
  const { width } = useWindowDimensions();
  const wide = width >= WIDE;

  return (
    <Screen>
      {/* HERO */}
      <Container style={[styles.hero, wide && styles.heroWide]}>
        <View style={[{ gap: 18, maxWidth: 760 }, wide && { flex: 1 }]}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>HET TEAM</Text>
          </View>
          <Text style={[styles.h1, !wide && styles.h1Small]} accessibilityRole="header">
            De mensen achter <Text style={{ color: colors.purple }}>Buddy</Text>
          </Text>
          <Text style={styles.lead}>
            We zijn met zes. Van chatbot tot security, van design tot testen: elk van ons bouwt een stukje van
            PregnancyBuddy.
          </Text>
        </View>
        <Text style={styles.slogan}>Samen sterker ♡</Text>
      </Container>

      {/* TEAMLEDEN */}
      <Reveal style={styles.sectionNoTop}>
        <Container style={[styles.grid, { gap: 24 }]}>
          {TEAM.map((m) => (
            <View key={m.name} style={styles.card}>
              <View style={styles.cardTop}>
                <View style={[styles.avatar, { backgroundColor: m.bg }]}>
                  {m.photo ? (
                    <Image source={m.photo} style={styles.avatarPhoto} accessibilityLabel={`Foto van ${m.name}`} />
                  ) : (
                    <Text style={[styles.avatarText, { color: m.fg }]}>{m.ini}</Text>
                  )}
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.name}>{m.name}</Text>
                  <Text style={styles.role}>{m.role}</Text>
                </View>
              </View>
              <View style={styles.tags}>
                {m.tags.map((t, i) => (
                  <View key={t} style={[styles.tag, { backgroundColor: TAG_COLORS[i % TAG_COLORS.length] }]}>
                    <Text style={styles.tagText}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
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
    fontSize: 38,
    lineHeight: 42,
    color: colors.pinkText,
  },

  // Kaart per teamlid
  card: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 330,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#ECE4F6',
    borderRadius: 32,
    padding: 32,
    gap: 20,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarPhoto: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    fontFamily: fonts.bold,
    fontSize: 26,
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: 23,
    lineHeight: 28,
    color: colors.text,
  },
  role: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.pinkText,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  tagText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.text,
  },
});
