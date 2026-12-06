// Shows the internet connection status (Offline support, feature 7).
// Green strip = online, red strip = offline. The cart and favourites
// are saved on the device, so they still work without internet.
import { StyleSheet, Text, View } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import { colors } from '../constants/theme';

export default function ConnectionBanner() {
  const netInfo = useNetInfo();
  // isConnected is null while the app is still checking
  const isOffline = netInfo.isConnected === false;

  return (
    <View style={[styles.bar, isOffline ? styles.offline : styles.online]}>
      <Text style={styles.text}>
        {isOffline
          ? 'You are offline - your cart and favourites are saved on this device'
          : 'Online'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingVertical: 4, alignItems: 'center' },
  online: { backgroundColor: colors.success },
  offline: { backgroundColor: colors.danger },
  text: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
