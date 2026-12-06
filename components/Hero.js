// Full-screen landing hero. The video is your burger animation (the burger builds
// itself layer by layer). On wide screens the text sits on top of the video;
// on phones the video is on top and the text is below it.
import { useEffect } from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { colors, fonts, MAX_WIDTH } from '../constants/theme';
import { CAFE } from '../data/cafeInfo';

const videoSource = require('../assets/video/hero.mp4');
const posterSource = require('../assets/images/hero-poster.jpg');

export default function Hero({ onExplorePress, onOrderPress, onSurprisePress }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 800;

  // Muted + looping so it can autoplay on phones and browsers.
  const player = useVideoPlayer(videoSource, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  // Some browsers ignore play() until the video is ready, so we call it again when it is.
  useEffect(() => {
    const subscription = player.addListener('statusChange', ({ status }) => {
      if (status === 'readyToPlay') player.play();
    });
    return () => subscription.remove();
  }, [player]);

  return (
    <View style={[styles.hero, isWide && styles.heroWide]}>
      <ImageBackground source={posterSource} style={isWide ? styles.fill : styles.videoNarrow}>
        <VideoView player={player} style={styles.fillView} contentFit="cover" nativeControls={false} />
      </ImageBackground>

      {/* dark layers so the white text is easy to read on the video */}
      {isWide ? <View style={styles.overlay} pointerEvents="none" /> : null}
      {isWide ? [60, 48, 36, 24, 12].map((w) => <View key={w} style={[styles.overlayLeft, { width: `${w}%` }]} pointerEvents="none" />) : null}

      <View style={[styles.textBlock, isWide && styles.textBlockWide]}>
        <View style={isWide && styles.textInner}>
          <Text style={styles.welcome}>★ {CAFE.name.toUpperCase()} ★</Text>
          <Text style={[styles.title, isWide && styles.titleWide]}>{CAFE.tagline.toUpperCase()}</Text>
          <Text style={styles.intro}>{CAFE.intro}</Text>

          <View style={styles.buttons}>
            <Pressable style={styles.primary} onPress={onExplorePress}>
              <Text style={styles.primaryText}>Explore Menu</Text>
            </Pressable>
            <Pressable style={styles.secondary} onPress={onOrderPress}>
              <Text style={styles.secondaryText}>Order Now</Text>
            </Pressable>
            <Pressable style={styles.surprise} onPress={onSurprisePress}>
              <Text style={styles.surpriseText}>Surprise Me!</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const fillAbsolute = { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 };

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.night },
  heroWide: { aspectRatio: 16 / 9, minHeight: 560, maxHeight: 780, justifyContent: 'center' }, // same shape as the video, so nothing is cropped
  fill: { ...fillAbsolute, overflow: 'hidden' },
  fillView: { width: '100%', height: '100%' },
  videoNarrow: { width: '100%', aspectRatio: 16 / 9, overflow: 'hidden' },
  overlay: { ...fillAbsolute, backgroundColor: 'rgba(18,8,4,0.30)' },
  overlayLeft: { position: 'absolute', top: 0, bottom: 0, left: 0, backgroundColor: 'rgba(18,8,4,0.12)' },
  textBlock: { padding: 20, backgroundColor: colors.night },
  textBlockWide: { backgroundColor: 'transparent', width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 24 },
  textInner: { maxWidth: 360 },
  welcome: { fontSize: 13, fontWeight: '900', letterSpacing: 3, color: colors.accent },
  title: {
    fontFamily: fonts.heading,
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '900',
    color: colors.nightText,
    marginTop: 12,
  },
  titleWide: { fontSize: 46, lineHeight: 50 },
  intro: { fontSize: 16, lineHeight: 24, color: colors.nightMuted, marginTop: 14 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 24 },
  primary: { backgroundColor: colors.accent, paddingVertical: 14, paddingHorizontal: 22, borderRadius: 6 },
  primaryText: { color: colors.onAccent, fontWeight: '900', fontSize: 15 },
  secondary: {
    borderWidth: 3,
    borderColor: colors.nightText,
    paddingVertical: 11,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  secondaryText: { color: colors.nightText, fontWeight: '900', fontSize: 15 },
  surprise: { backgroundColor: colors.danger, paddingVertical: 14, paddingHorizontal: 22, borderRadius: 6 },
  surpriseText: { color: '#fff', fontWeight: '900', fontSize: 15 },
});
