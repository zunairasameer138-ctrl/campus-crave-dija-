// Assignment Q2: one card for one menu item.
// Required props: name, price, details.  Tapping the card calls onPress.
// Extra props (image, isFavorite, onToggleFavorite) are optional.
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, shadow } from '../constants/theme';
import { formatPrice } from '../utils/format';

export default function MenuCard({
  name,
  price,
  details,
  image,
  onPress,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {image ? (
        <View style={styles.imageBox}>
          <Image source={image} style={styles.image} />
        </View>
      ) : null}

      {onToggleFavorite ? (
        <Pressable style={styles.heart} onPress={onToggleFavorite} hitSlop={8}>
          <Text style={[styles.heartText, isFavorite && styles.heartOn]}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </Pressable>
      ) : null}

      <View style={styles.body}>
        <Text style={styles.name}>{name.toUpperCase()}</Text>
        <Text style={styles.price}>{formatPrice(price)}</Text>
        {/* If details is not passed we show a fallback text */}
        <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
        <View style={styles.addButton}>
          <Text style={styles.addText}>+ Add to Order</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 10,
    padding: 12,
    borderWidth: 3,
    borderColor: colors.line,
    borderRadius: 14,
    backgroundColor: colors.surface,
    ...shadow,
  },
  imageBox: {
    width: '100%',
    aspectRatio: 1, // square box; the image fills it
    borderRadius: 8,
    borderWidth: 3,
    borderColor: colors.line,
    overflow: 'hidden',
    backgroundColor: colors.bg,
  },
  image: { width: '100%', height: '100%' },
  heart: {
    position: 'absolute',
    top: 22,
    right: 22,
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 3,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartText: { fontSize: 20, color: colors.text },
  heartOn: { color: colors.danger },
  body: { paddingTop: 12, flex: 1 },
  name: { fontFamily: fonts.heading, fontSize: 17, lineHeight: 21, fontWeight: '900', color: colors.text },
  price: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderWidth: 2,
    borderColor: colors.line,
    borderRadius: 6,
    backgroundColor: colors.accent,
    fontSize: 17,
    fontWeight: '900',
    color: colors.onAccent,
  },
  details: { fontSize: 14, color: colors.muted, marginTop: 8, lineHeight: 20, flex: 1 },
  addButton: {
    marginTop: 12,
    paddingVertical: 11,
    borderRadius: 8,
    backgroundColor: colors.text,
    alignItems: 'center',
  },
  addText: { color: colors.nightText, fontWeight: '900' },
});
