import { colors, fonts } from './theme';

// Stijlen die op meerdere pagina's terugkomen.
// Gebruik: StyleSheet.create({ ...common, eigenStijl: {...} })
export const common = {
  section: {
    paddingVertical: 96,
  },
  sectionNoTop: {
    paddingBottom: 96,
  },
  white: {
    backgroundColor: colors.white,
  },
  dark: {
    backgroundColor: colors.navy,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },
  intro: {
    gap: 12,
  },

  // Tekst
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
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 14,
    letterSpacing: 1.1,
    color: colors.pinkText,
  },
  h2: {
    fontFamily: fonts.bold,
    fontSize: 46,
    lineHeight: 50,
    letterSpacing: -0.9,
    color: colors.text,
  },
  h2Small: {
    fontSize: 34,
    lineHeight: 38,
  },
  textLg: {
    fontFamily: fonts.regular,
    fontSize: 18,
    lineHeight: 28,
    color: colors.textMuted,
  },
  linkBold: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.purpleDark,
  },
  script: {
    fontFamily: fonts.script,
    fontSize: 28,
    lineHeight: 32,
  },

  // Grote afgeronde blokken
  panel: {
    borderRadius: 40,
    padding: 56,
    justifyContent: 'space-between',
  },
  panelSmall: {
    borderRadius: 28,
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
};
