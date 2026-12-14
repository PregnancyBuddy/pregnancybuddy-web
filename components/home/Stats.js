import { View, Text, StyleSheet } from 'react-native';
import useCountUp, { dots } from '../../hooks/useCountUp';
import { colors, fonts } from '../../constants/theme';

export default function Stats({ start }) {
  const k = useCountUp(start);

  const items = [
    { value: dots(Math.round(60543 * k)), label: 'geboorten in Vlaanderen in 2024', bg: colors.lilac, color: '#4A3E66' },
    { value: (46.9 * k).toFixed(1).replace('.', ',') + '%', label: 'van de bevallingen is een eerste kind', bg: colors.pinkBg, color: '#6B3550' },
    { value: '10–' + Math.round(10 + 10 * k) + '%', label: 'van de vrouwen krijgt een postpartumdepressie', bg: colors.mint, color: '#2E4F47' },
    { value: '1 op ' + Math.max(1, Math.round(10 * k)), label: 'zwangerschappen na een vruchtbaarheidsbehandeling', bg: colors.blue, color: '#334A66' },
  ];

  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <View key={item.label} style={[styles.card, { backgroundColor: item.bg }]}>
          <Text style={styles.number}>{item.value}</Text>
          <Text style={[styles.label, { color: item.color }]}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  card: {
    flexGrow: 1,
    flexBasis: 250,
    minHeight: 200,
    borderRadius: 30,
    paddingVertical: 36,
    paddingHorizontal: 28,
    gap: 10,
  },
  number: {
    fontFamily: fonts.bold,
    fontSize: 46,
    lineHeight: 50,
    letterSpacing: -1,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 15,
    lineHeight: 23,
  },
});
