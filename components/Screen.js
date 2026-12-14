import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Header from './Header';
import Footer from './Footer';
import { useScrollWatcher, ScrollWatcherProvider } from './Reveal';
import { colors } from '../constants/theme';

// Basis van elke pagina: header, scrollbare inhoud en footer.
// - scrollRef: optioneel, als de pagina zelf wil scrollen (bv. naar "Download")
// - onDownload: wat de Download-knop in de header doet.
//   Standaard: naar de Home gaan en daar naar het download-blok scrollen.
export default function Screen({ children, scrollRef, onDownload }) {
  const router = useRouter();
  const watcher = useScrollWatcher();

  const goToDownload = onDownload || (() => router.push({ pathname: '/', params: { download: '1' } }));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollWatcherProvider value={watcher}>
        <ScrollView
          ref={scrollRef}
          onLayout={watcher.onViewport}
          onScroll={watcher.onScroll}
          scrollEventThrottle={100}
        >
          <Header onDownload={goToDownload} />
          {children}
          <Footer />
        </ScrollView>
      </ScrollWatcherProvider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
