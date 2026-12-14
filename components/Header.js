import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Link, usePathname, useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import Container from './Container';
import Button from './Button';
import { colors, fonts } from '../constants/theme';

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/verhaal', label: 'Ons verhaal' },
  { href: '/team', label: 'Team' },
  { href: '/blog', label: 'Blog & podcast' },
  { href: '/samenwerken', label: 'Samenwerken' },
];

export function LogoMark() {
  return (
    <Svg width={34} height={40} viewBox="0 0 34 40">
      <Circle cx="8" cy="6" r="5" fill={colors.navy} />
      <Path
        d="M4 14h10a7 7 0 0 1 0 12H4zM4 26h12a10 7 0 0 1 0 12H4z"
        fill="none"
        stroke={colors.navy}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <Path
        d="M14 34.5s-4-2.4-4-5a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3c0 2.6-4 5-4 5z"
        fill={colors.pink}
      />
    </Svg>
  );
}

export default function Header({ onDownload }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Container style={styles.header}>
      <Pressable
        style={styles.logo}
        onPress={() => router.push('/')}
        accessibilityRole="link"
        accessibilityLabel="PregnancyBuddy home"
      >
        <LogoMark />
        <Text style={styles.logoText}>
          <Text style={{ color: colors.purple }}>Pregnancy</Text>
          <Text style={{ color: colors.navy }}>Buddy</Text>
        </Text>
      </Pressable>

      <View style={styles.nav} accessibilityRole="navigation">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link key={link.href} href={link.href} style={[styles.navLink, active && styles.navLinkActive]}>
              {link.label}
            </Link>
          );
        })}
      </View>

      <Button title="Download" variant="dark" onPress={onDownload} />
    </Container>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 22,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoText: {
    fontFamily: fonts.bold,
    fontSize: 24,
    letterSpacing: -0.5,
  },
  nav: {
    maxWidth: '100%', // anders loopt het menu op gsm buiten het scherm
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 26,
    rowGap: 8,
  },
  navLink: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.navy,
    paddingVertical: 6,
  },
  navLinkActive: {
    fontFamily: fonts.bold,
    color: colors.purple,
  },
});
