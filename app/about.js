// About screen: who we are.
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, MAX_WIDTH, shadow } from '../constants/theme';
import { CAFE } from '../data/cafeInfo';
import NavBar from '../components/NavBar';

export default function AboutScreen() {
  const router = useRouter();

  function handleGoHome() {
    router.push('/');
  }

  return (
    <View style={styles.screen}>
      <NavBar
        onHomePress={handleGoHome}
        onMenuPress={handleGoHome}
        onOrderPress={handleGoHome}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>ABOUT {CAFE.name.toUpperCase()}</Text>
        <Text style={styles.text}>{CAFE.intro}</Text>
        <Text style={styles.text}>{CAFE.about}</Text>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Why students like us</Text>
          <Text style={styles.text}>Fresh food, student prices and a menu you can read in ten seconds.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', padding: 20, gap: 18 },
  title: { fontFamily: fonts.heading, fontSize: 34, fontWeight: '900', color: colors.text },
  text: { fontSize: 17, lineHeight: 26, color: colors.text, maxWidth: 640 },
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
});
