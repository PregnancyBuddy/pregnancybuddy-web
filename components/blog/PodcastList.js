import { View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import Button from '../Button';
import { colors, fonts } from '../../constants/theme';

const SOUNDCLOUD = 'https://soundcloud.com/user-896118590';

// Echte afleveringen van "Gezondheid en Wetenschap" op SoundCloud.
// Aflevering toevoegen? Zet hier een regel bij met de juiste link.
const EPISODES = [
  { ep: 54, len: 34, t: 'Medicatie tijdens de zwangerschap', url: `${SOUNDCLOUD}/aflevering-54-medicatie-tijdens-de-zwangerschap` },
  { ep: 69, len: 27, t: 'Voedingssupplementen', url: `${SOUNDCLOUD}/aflevering-69-voedingssupplementen` },
  { ep: 59, len: 22, t: 'Eerste hulp bij psychische problemen', url: `${SOUNDCLOUD}/aflevering-59-eerste-hulp-bij-psychische-problemen` },
  { ep: 79, len: 27, t: 'Kinderen bij de tandarts', url: `${SOUNDCLOUD}/aflevering-79-kinderen-bij-de` },
];

// Een tik op een aflevering opent precies die aflevering op SoundCloud
export default function PodcastList() {
  return (
    <View style={{ gap: 12 }}>
      {EPISODES.map((p) => (
        <Pressable
          key={p.ep}
          accessibilityRole="link"
          accessibilityLabel={`Beluister aflevering ${p.ep} op SoundCloud: ${p.t}`}
          onPress={() => Linking.openURL(p.url)}
          style={({ pressed }) => [styles.episode, pressed && { backgroundColor: '#47367A' }]}
        >
          <View style={styles.play}>
            <Svg width={18} height={18} viewBox="0 0 24 24">
              <Path d="M8 5v14l11-7z" fill={colors.navy} />
            </Svg>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.meta}>
              Aflevering {p.ep} · {p.len} min
            </Text>
            <Text style={styles.title}>{p.t}</Text>
          </View>
        </Pressable>
      ))}
      <Button
        title="Alle podcasts op SoundCloud"
        variant="white"
        size="md"
        onPress={() => Linking.openURL(SOUNDCLOUD)}
        style={{ marginTop: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  episode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.navy2,
    borderRadius: 22,
    paddingVertical: 16,
    paddingHorizontal: 14,
  },
  play: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.pinkLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: '#CFC3F0',
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 17,
    lineHeight: 25,
    color: colors.white,
  },
});
