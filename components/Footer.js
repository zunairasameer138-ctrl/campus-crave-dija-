// Short cafe info at the bottom of the home page (dark block, like the hero).
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../constants/theme';
import { CAFE } from '../data/cafeInfo';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.name}>{CAFE.name.toUpperCase()}</Text>
      <Text style={styles.line}>{CAFE.location}</Text>
      <Text style={styles.line}>{CAFE.hours[0].days}: {CAFE.hours[0].time}</Text>
      <Text style={styles.line}>{CAFE.phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { margin: 10, marginTop: 36, padding: 24, borderRadius: 16, backgroundColor: colors.night, borderWidth: 3, borderColor: colors.line, gap: 4 },
  name: { fontFamily: fonts.heading, fontSize: 22, fontWeight: '900', color: colors.accent, letterSpacing: 1 },
  line: { color: colors.nightMuted, fontSize: 15 },
});
