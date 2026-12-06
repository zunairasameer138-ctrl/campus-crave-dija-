// All colours, fonts and sizes live here so the whole website keeps ONE theme.
// Style: "food poster". Dark cinematic hero (your burger animation), then a cream page
// with thick black borders and hard shadows. Colours come from the animation.
import { Platform } from 'react-native';

export const colors = {
  bg: '#FFF0D2',        // cream page background
  surface: '#FFFBF1',   // cards and boxes
  text: '#1A0D05',      // main text AND border colour (dark chocolate)
  line: '#1A0D05',      // thick borders
  muted: '#6E5646',     // softer text
  accent: '#FFB300',    // mustard gold: buttons, price tags, highlights
  ember: '#C2571A',     // burnt orange: small headings
  danger: '#E4381C',    // tomato red: Surprise Me, heart, Clear Order
  success: '#2E8B3E',   // green: "Added ..." message, online status
  onAccent: '#1A0D05',  // text on top of mustard
  night: '#120804',     // dark hero and nav background
  nightText: '#FFF0D2', // text on the dark parts
  nightMuted: '#CDB398',
};

export const fonts = {
  // Heavy poster-style font for headings (always used with uppercase text)
  heading: Platform.select({
    web: '"Arial Black", "Helvetica Neue", Arial, sans-serif',
    ios: 'Avenir-Black',
    android: 'sans-serif-black',
  }),
};

// Hard offset shadow: the "sticker" look of the cards and buttons
export const shadow = { boxShadow: '4px 4px 0px #1A0D05' };
export const bigShadow = { boxShadow: '6px 6px 0px #1A0D05' };

export const MAX_WIDTH = 1100; // page content never gets wider than this
