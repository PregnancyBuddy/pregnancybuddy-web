import { View, StyleSheet } from 'react-native';
import { MAX_WIDTH } from '../constants/theme';

// Centreert de inhoud met een maximale breedte (zoals .container op het web)
export default function Container({ style, children }) {
  return <View style={[styles.container, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
});
