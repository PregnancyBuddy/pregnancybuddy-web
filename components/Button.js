import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../constants/theme';

const variants = {
  dark: { bg: colors.navy, color: colors.white },
  purple: { bg: colors.purple, color: colors.white },
  white: { bg: colors.white, color: colors.navy },
  outline: { bg: colors.white, color: colors.navy, border: colors.border },
};

const sizes = {
  sm: { paddingVertical: 12, paddingHorizontal: 22, fontSize: 15 },
  md: { paddingVertical: 14, paddingHorizontal: 24, fontSize: 16 },
  lg: { paddingVertical: 16, paddingHorizontal: 28, fontSize: 16 },
  xl: { paddingVertical: 18, paddingHorizontal: 32, fontSize: 17 },
};

// Afgeronde knop. Kleur via "variant", grootte via "size".
export default function Button({ title, onPress, variant = 'dark', size = 'sm', style }) {
  const v = variants[variant];
  const s = sizes[size];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: v.bg,
          paddingVertical: s.paddingVertical,
          paddingHorizontal: s.paddingHorizontal,
          borderWidth: v.border ? 1.5 : 0,
          borderColor: v.border,
        },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.text, { color: v.color, fontSize: s.fontSize }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  text: {
    fontFamily: fonts.bold,
  },
});
