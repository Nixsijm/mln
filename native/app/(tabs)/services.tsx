import { ScrollView, View, Text, Pressable, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';
import { FONT_HEADER, FONT_BODY, FONT_BODY_SEMIBOLD } from '@/constants/Fonts';
import { services, getServiceIcon } from '@/lib/data';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PADDING = 20;
const GAP = 12;
const NUM_COLUMNS = 2;
const CARD_WIDTH = (SCREEN_WIDTH - PADDING * 2 - GAP) / NUM_COLUMNS;

export default function ServicesScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: colors.text }]}>Our Services</Text>
      <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Premium transportation for every need</Text>

      <View style={styles.grid}>
        {services.map((s) => {
          const Icon = getServiceIcon(s.icon);
          return (
            <View key={s.id} style={[styles.card, { width: CARD_WIDTH, backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.iconWrap, { backgroundColor: colors.muted }]}>
                <Icon size={20} color={colors.primary} />
              </View>
              <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={2}>{s.name}</Text>
              <Text style={[styles.cardDesc, { color: colors.mutedForeground }]} numberOfLines={2}>{s.description}</Text>
              <Pressable onPress={() => router.push('/(tabs)/book')} style={styles.bookLinkWrap}>
                <Text style={[styles.bookLink, { color: colors.primary }]}>Book Now →</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: PADDING, paddingBottom: 32 },
  title: { fontFamily: FONT_HEADER, fontSize: 24 },
  subtitle: { fontFamily: FONT_BODY, fontSize: 14, marginBottom: 24 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
  },
  card: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  iconWrap: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  cardTitle: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 13, marginBottom: 4 },
  cardDesc: { fontFamily: FONT_BODY, fontSize: 11, marginBottom: 8 },
  bookLinkWrap: { alignSelf: 'flex-start' },
  bookLink: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 12 },
});
