// Contact screen: opening hours, location, phone, email and social links.
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, MAX_WIDTH, shadow } from '../constants/theme';
import { CAFE } from '../data/cafeInfo';
import NavBar from '../components/NavBar';

export default function ContactScreen() {
  const router = useRouter();

  function handleGoHome() {
    router.push('/');
  }
  function handleOpenLink(url) {
    Linking.openURL(url);
  }

  return (
    <View style={styles.screen}>
      <NavBar onHomePress={handleGoHome} onMenuPress={handleGoHome} onOrderPress={handleGoHome} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>CONTACT {CAFE.name.toUpperCase()}</Text>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Opening hours</Text>
          {CAFE.hours.map((row) => (
            <Text key={row.days} style={styles.text}>{row.days}: {row.time}</Text>
          ))}
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Find us</Text>
          <Text style={styles.text}>{CAFE.location}</Text>
          <Text style={styles.text}>{CAFE.phone}</Text>
          <Text style={styles.text}>{CAFE.email}</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Follow us</Text>
          <View style={styles.row}>
            {CAFE.social.map((link) => (
              <Pressable key={link.label} style={styles.social} onPress={() => handleOpenLink(link.url)}>
                <Text style={styles.socialText}>{link.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', padding: 20, gap: 18 },
  title: { fontFamily: fonts.heading, fontSize: 34, fontWeight: '900', color: colors.text },
  text: { fontSize: 17, lineHeight: 26, color: colors.text },
  box: {
    padding: 18,
    borderWidth: 3,
    borderColor: colors.line,
    borderRadius: 14,
    ...shadow,
    backgroundColor: colors.surface,
    gap: 4,
  },
  boxTitle: { fontFamily: fonts.heading, fontSize: 20, fontWeight: '900', color: colors.ember },
  row: { flexDirection: 'row', gap: 10, marginTop: 6 },
  social: { backgroundColor: colors.accent, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 8, borderWidth: 3, borderColor: colors.line },
  socialText: { color: colors.onAccent, fontWeight: '900' },
});
