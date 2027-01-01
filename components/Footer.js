import { View, Text, StyleSheet } from 'react-native';
import { Link, usePathname } from 'expo-router';
import Container from './Container';
import { NAV_LINKS } from './Header';
import { colors, fonts } from '../constants/theme';

export default function Footer() {
  const pathname = usePathname();

  return (
    <View style={styles.footer}>
      <Container style={styles.inner}>
        <Text style={styles.slogan}>Buddy – Jouw zwangerschap, onze zorg ♡</Text>
        <View style={styles.bottom}>
          <Text style={styles.small}>
            © 2026 PregnancyBuddy · PregnancyBuddy vervangt geen medische zorg. Noodgeval: bel 112.
          </Text>
          <View style={styles.nav} accessibilityRole="navigation">
            {/* alle pagina's behalve de huidige */}
            {NAV_LINKS.filter((l) => l.href !== pathname).map((link) => (
              <Link key={link.href} href={link.href} style={styles.small}>
                {link.label}
              </Link>
            ))}
          </View>
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: colors.navy,
    paddingTop: 56,
    paddingBottom: 40,
  },
  inner: {
    gap: 28,
  },
  slogan: {
    fontFamily: fonts.script,
    fontSize: 40,
    color: colors.white,
    textAlign: 'center',
  },
  bottom: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: '#4A3A7A',
    paddingTop: 24,
  },
  nav: {
    maxWidth: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  small: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: '#D8CFEE',
  },
});
