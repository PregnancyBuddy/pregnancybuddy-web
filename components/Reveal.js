import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Animated, Platform, View } from 'react-native';

// ------------------------------------------------------------------
// Laat secties verschijnen wanneer je ernaartoe scrolt.
//
// 1. Het scherm maakt met useScrollWatcher() een "watcher" aan en geeft
//    watcher.onScroll / watcher.onViewport aan de ScrollView.
// 2. <ScrollWatcherProvider value={watcher}> rond de inhoud.
// 3. <Reveal> (of useOnVisible) voor blokken die RECHTSTREEKS in de
//    ScrollView staan: hun onLayout-y is dan de positie in de lijst.
// ------------------------------------------------------------------

const ScrollContext = createContext(null);

export function useScrollWatcher() {
  const ref = useRef(null);
  if (!ref.current) {
    const listeners = new Set();
    const state = { scrollY: 0, height: 0 };
    const bottom = () => state.scrollY + state.height;
    const notify = () => listeners.forEach((fn) => fn(bottom()));

    ref.current = {
      bottom,
      subscribe(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      onScroll(e) {
        state.scrollY = e.nativeEvent.contentOffset.y;
        notify();
      },
      onViewport(e) {
        state.height = e.nativeEvent.layout.height;
        notify();
      },
    };
  }
  return ref.current;
}

export function ScrollWatcherProvider({ value, children }) {
  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

// Roept onVisible één keer op wanneer het blok in beeld komt.
// Geeft een onLayout-functie terug die je op het blok zet.
// Buiten de Provider kan je de watcher zelf meegeven.
export function useOnVisible(onVisible, ownWatcher) {
  const ctxWatcher = useContext(ScrollContext);
  const watcher = ownWatcher || ctxWatcher;
  const y = useRef(null);
  const done = useRef(false);
  const cb = useRef(onVisible);
  cb.current = onVisible;

  const test = (bottom) => {
    if (!done.current && y.current !== null && bottom > 0 && bottom > y.current + 80) {
      done.current = true;
      cb.current();
    }
  };

  useEffect(() => {
    if (!watcher) {
      done.current = true;
      cb.current();
      return undefined;
    }
    return watcher.subscribe(test);
  }, [watcher]);

  return (e) => {
    y.current = e.nativeEvent.layout.y;
    if (watcher) test(watcher.bottom());
  };
}

// Gewone View die onVisible oproept zodra hij in beeld komt (zonder animatie)
export function VisibleView({ onVisible, style, children }) {
  const onLayout = useOnVisible(onVisible);
  return (
    <View style={style} onLayout={onLayout}>
      {children}
    </View>
  );
}

const useNative = Platform.OS !== 'web';

// onLayout (optioneel) krijg je ook door, bv. om de positie te onthouden
export default function Reveal({ style, children, onLayout: onLayoutProp }) {
  const anim = useRef(new Animated.Value(0)).current;
  const [shown, setShown] = useState(false);
  const onVisibleLayout = useOnVisible(() => setShown(true));
  const onLayout = (e) => {
    onVisibleLayout(e);
    if (onLayoutProp) onLayoutProp(e);
  };

  useEffect(() => {
    if (shown) {
      Animated.timing(anim, { toValue: 1, duration: 700, useNativeDriver: useNative }).start();
    }
  }, [shown]);

  return (
    <Animated.View
      onLayout={onLayout}
      style={[
        style,
        {
          opacity: anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
