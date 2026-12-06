// "Featured food item" section: one big mustard sticker-style card.
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { bigShadow, colors, fonts } from '../constants/theme';
import { formatPrice } from '../utils/format';

export default function FeaturedItem({ item, onAdd }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  if (!item) return null; // nothing featured (e.g. empty menu)

  return (
    <View style={[styles.box, isWide && styles.boxWide]}>
      <Image source={item.image} style={[styles.image, isWide && styles.imageWide]} />
      <View style={styles.info}>
        <Text style={styles.label}>★ FEATURED TODAY</Text>
        <Text style={styles.name}>{item.name.toUpperCase()}</Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
        <Text style={styles.details}>{item.details ? item.details : 'No details yet'}</Text>
        <Pressable style={styles.button} onPress={() => onAdd(item)}>
          <Text style={styles.buttonText}>Add to Order</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    margin: 10,
    marginTop: 28,
    padding: 16,
    gap: 16,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: colors.line,
    backgroundColor: colors.accent,
    ...bigShadow,
  },
  boxWide: { flexDirection: 'row', alignItems: 'center' },
  image: { width: '100%', aspectRatio: 1, borderRadius: 10, borderWidth: 3, borderColor: colors.line },
  imageWide: { width: 260, height: 260, aspectRatio: undefined },
  info: { flex: 1, gap: 6 },
  label: { fontSize: 13, fontWeight: '900', letterSpacing: 2, color: colors.text },
  name: { fontFamily: fonts.heading, fontSize: 30, lineHeight: 34, fontWeight: '900', color: colors.text },
  price: { fontSize: 24, fontWeight: '900', color: colors.text },
  details: { fontSize: 16, lineHeight: 24, color: colors.text },
  button: {
    alignSelf: 'flex-start',
    marginTop: 10,
    backgroundColor: colors.text,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  buttonText: { color: colors.nightText, fontWeight: '900' },
});
