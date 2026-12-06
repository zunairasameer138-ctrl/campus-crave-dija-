// Campus Café logo: a mustard circle with a "C" and the cafe name (used on the dark nav bar).
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../constants/theme';
import { CAFE } from '../data/cafeInfo';

export default function Logo() {
  return (
    <View style={styles.row}>
      <View style={styles.circle}>
        <Text style={styles.letter}>C</Text>
      </View>
      <Text style={styles.name}>{CAFE.name.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  circle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: { fontFamily: fonts.heading, fontSize: 20, fontWeight: '900', color: colors.onAccent },
  name: { fontFamily: fonts.heading, fontSize: 18, fontWeight: '900', color: colors.nightText, letterSpacing: 1 },
});
