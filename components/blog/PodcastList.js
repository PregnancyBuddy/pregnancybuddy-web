import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import Equalizer from './Equalizer';
import { colors, fonts } from '../../constants/theme';

const EPISODES = [
  { ep: 1, len: 32, t: 'Zwanger, en nu? De eerste 12 weken' },
  { ep: 2, len: 41, t: 'Een dag uit het leven van een jonge vroedvrouw' },
  { ep: 3, len: 36, t: 'Alleen zwanger: hoe bouw je een netwerk?' },
  { ep: 4, len: 28, t: 'Buddy worden: waarom ik help' },
];

function PlayIcon({ playing }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      {playing ? (
        <>
          <Rect x="6" y="5" width="4" height="14" rx="1" fill={colors.navy} />
          <Rect x="14" y="5" width="4" height="14" rx="1" fill={colors.navy} />
        </>
      ) : (
        <Path d="M8 5v14l11-7z" fill={colors.navy} />
      )}
    </Svg>
  );
}

// Lijst met afleveringen. Er kan er maar één tegelijk "spelen".
// TODO: echte audio koppelen, nu verandert alleen de knop.
export default function PodcastList() {
  const [playing, setPlaying] = useState(null);

  return (
    <View style={{ gap: 12 }}>
      {EPISODES.map((p) => {
        const on = playing === p.ep;
        return (
          <View key={p.ep} style={styles.episode}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${on ? 'Pauzeer' : 'Speel'} aflevering ${p.ep}`}
              onPress={() => setPlaying(on ? null : p.ep)}
              style={({ pressed }) => [styles.play, pressed && { opacity: 0.8 }]}
            >
              <PlayIcon playing={on} />
            </Pressable>
            <View style={{ flex: 1 }}>
              <Text style={styles.meta}>
                Aflevering {p.ep} · {p.len} min
              </Text>
              <Text style={styles.title}>{p.t}</Text>
            </View>
            {on && <Equalizer />}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  episode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.navy2,
    borderRadius: 22,
    paddingVertical: 16,
    paddingHorizontal: 20,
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
