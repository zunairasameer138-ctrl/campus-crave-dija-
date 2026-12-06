// "Surprise Me!" - picks a random item from the real menu and shows it in a popup.
import { useEffect, useRef, useState } from 'react';
import { Animated, Image, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { bigShadow, colors, fonts } from '../constants/theme';
import { formatPrice } from '../utils/format';

export default function SurpriseModal({ visible, menu, onAdd, onClose }) {
  const [item, setItem] = useState(null);
  const scale = useRef(new Animated.Value(0.7)).current;

  // Pick a random item from the menu array (a different one when possible).
  function pickRandom(current) {
    if (menu.length === 0) return null;
    let next = menu[Math.floor(Math.random() * menu.length)];
    while (menu.length > 1 && current && next.id === current.id) {
      next = menu[Math.floor(Math.random() * menu.length)];
    }
    return next;
  }

  // Pop-in animation every time a new item appears.
  function playAnimation() {
    scale.setValue(0.7);
    Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: Platform.OS !== 'web' }).start();
  }

  useEffect(() => {
    if (visible) {
      setItem(pickRandom(null));
      playAnimation();
    }
  }, [visible]);

  function handleTryAgain() {
    setItem(pickRandom(item));
    playAnimation();
  }

  function handleAdd() {
    onAdd(item);
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <Text style={styles.title}>How about this?</Text>
          {item ? (
            <>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.name}>{item.name.toUpperCase()}</Text>
              <Text style={styles.price}>{formatPrice(item.price)}</Text>
              <Text style={styles.details}>{item.details ? item.details : 'No details yet'}</Text>
              <View style={styles.row}>
                <Pressable style={styles.add} onPress={handleAdd}>
                  <Text style={styles.addText}>Add to Order</Text>
                </Pressable>
                <Pressable style={styles.again} onPress={handleTryAgain}>
                  <Text style={styles.againText}>Try Again</Text>
                </Pressable>
              </View>
            </>
          ) : (
            <Text style={styles.details}>No items found</Text>
          )}
          <Pressable onPress={onClose}>
            <Text style={styles.close}>Close</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18,8,4,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: colors.accent,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: colors.line,
    padding: 20,
    alignItems: 'center',
    ...bigShadow,
  },
  title: { fontFamily: fonts.heading, fontSize: 24, fontWeight: '900', color: colors.text },
  image: { width: 220, height: 220, borderRadius: 10, borderWidth: 3, borderColor: colors.line, marginTop: 14 },
  name: { fontFamily: fonts.heading, fontSize: 20, fontWeight: '900', color: colors.text, marginTop: 12, textAlign: 'center' },
  price: { fontSize: 20, fontWeight: '900', color: colors.text, marginTop: 4 },
  details: { fontSize: 14, color: colors.text, textAlign: 'center', marginTop: 6 },
  row: { flexDirection: 'row', gap: 10, marginTop: 16 },
  add: { backgroundColor: colors.text, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  addText: { color: colors.nightText, fontWeight: '900' },
  again: { borderWidth: 3, borderColor: colors.line, paddingVertical: 9, paddingHorizontal: 18, borderRadius: 8 },
  againText: { color: colors.text, fontWeight: '900' },
  close: { marginTop: 14, color: colors.text, fontWeight: '700' },
});
