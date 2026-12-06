// Dark top navigation: Home, Menu, About, Contact + My Order button.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, MAX_WIDTH } from '../constants/theme';
import Logo from './Logo';

export default function NavBar({ onHomePress, onMenuPress, onOrderPress, orderCount = 0 }) {
  const router = useRouter();

  function handleAboutPress() {
    router.push('/about');
  }
  function handleContactPress() {
    router.push('/contact');
  }

  return (
    <View style={styles.bar}>
      <View style={styles.inner}>
        <Logo />
        <View style={styles.links}>
          <Pressable onPress={onHomePress}><Text style={styles.link}>Home</Text></Pressable>
          <Pressable onPress={onMenuPress}><Text style={styles.link}>Menu</Text></Pressable>
          <Pressable onPress={handleAboutPress}><Text style={styles.link}>About</Text></Pressable>
          <Pressable onPress={handleContactPress}><Text style={styles.link}>Contact</Text></Pressable>
          <Pressable onPress={onOrderPress} style={styles.orderLink}>
            <Text style={styles.orderText}>My Order ({orderCount})</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: colors.night, borderBottomWidth: 3, borderBottomColor: colors.accent },
  inner: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  links: { flexDirection: 'row', alignItems: 'center', gap: 16, flexWrap: 'wrap' },
  link: { fontSize: 15, fontWeight: '700', color: colors.nightText, paddingVertical: 8 },
  orderLink: {
    backgroundColor: colors.accent,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  orderText: { color: colors.onAccent, fontWeight: '900' },
});
