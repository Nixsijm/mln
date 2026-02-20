import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Car } from 'lucide-react-native';
import { WebView } from 'react-native-webview';
import { useTheme } from '@/context/ThemeContext';
import { FONT_HEADER, FONT_BODY } from '@/constants/Fonts';
import { BOOKING_URL } from '@/lib/constants';

const BOOK_BG = '#000000';
const TEAL = '#2d9d7a';
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DRIVE_DURATION = 2800;

function LuxuryLoadingView() {
  const carX = useSharedValue(-80);
  const shimmer = useSharedValue(0);

  useEffect(() => {
    carX.value = withRepeat(
      withTiming(SCREEN_WIDTH + 80, { duration: DRIVE_DURATION, easing: Easing.inOut(Easing.ease) }),
      -1,
      false
    );
    shimmer.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1200, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, [carX, shimmer]);

  const carStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: carX.value }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: 0.15 + shimmer.value * 0.25,
  }));

  return (
    <View style={styles.loadingOverlay} pointerEvents="none">
      <View style={styles.carTrack}>
        <Animated.View style={[styles.carWrap, carStyle]}>
          <Car size={56} color={TEAL} strokeWidth={1.5} />
        </Animated.View>
      </View>
      <Animated.View style={[styles.shimmerLine, shimmerStyle]} />
      <Text style={styles.loadingTagline}>Preparing your ride</Text>
      <Text style={styles.loadingSub}>Your chariot awaits...</Text>
    </View>
  );
}

export default function BookScreen() {
  useTheme();
  const [loading, setLoading] = useState(true);

  return (
    <View style={[styles.container, { backgroundColor: BOOK_BG }]}>
      <View style={[styles.header, { backgroundColor: BOOK_BG }]}>
        <Text style={[styles.title, { color: '#ffffff' }]}>Book a Ride</Text>
        <Text style={[styles.subtitle, { color: 'rgba(255,255,255,0.7)' }]}>Reserve your luxury transportation</Text>
      </View>
      <View style={styles.webviewWrap}>
        <WebView
          source={{ uri: BOOKING_URL }}
          style={styles.webview}
          javaScriptEnabled
          domStorageEnabled
          startInLoadingState
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          {...(Platform.OS === 'android' && {
            cacheMode: 'LOAD_CACHE_ELSE_NETWORK',
          })}
        />
        {loading && <LuxuryLoadingView />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  title: { fontFamily: FONT_HEADER, fontSize: 24 },
  subtitle: { fontFamily: FONT_BODY, fontSize: 14 },
  webviewWrap: { flex: 1, position: 'relative' },
  webview: { flex: 1, minHeight: 600, backgroundColor: BOOK_BG },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BOOK_BG,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  carTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '38%',
    height: 60,
    justifyContent: 'center',
  },
  carWrap: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shimmerLine: {
    position: 'absolute',
    top: '42%',
    left: 24,
    right: 24,
    height: 2,
    backgroundColor: TEAL,
    borderRadius: 1,
  },
  loadingTagline: {
    fontFamily: FONT_HEADER,
    fontSize: 20,
    color: '#ffffff',
    marginTop: 120,
    letterSpacing: 0.5,
  },
  loadingSub: {
    fontFamily: FONT_BODY,
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 6,
  },
});
