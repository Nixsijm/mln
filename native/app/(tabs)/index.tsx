import { ScrollView, View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Phone, Plane, Clock, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { FONT_HEADER, FONT_BODY, FONT_BODY_SEMIBOLD } from '@/constants/Fonts';
import { CONTACT, SOCIAL } from '@/lib/constants';

const HIGHLIGHTS = [
  { icon: Plane, title: 'Airport Transfers', desc: 'MIA · FLL · PBI' },
  { icon: Clock, title: 'Hourly Service', desc: 'Flexible scheduling' },
  { icon: MapPin, title: 'Point-to-Point', desc: 'Anywhere in SoFlo' },
];

const WHY_US = [
  'Professional, licensed chauffeurs',
  '24/7 availability & on-time guarantee',
  'Modern, meticulously maintained fleet',
  'Transparent pricing, no hidden fees',
];

export default function HomeScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <ScrollView style={[styles.scroll, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: colors.background }]}>
        <Text style={[styles.heroLabel, { color: colors.primary }]}>Miami Limousine Network</Text>
        <Text style={[styles.heroTitle, { color: colors.text }]}>
          Where Every Journey is <Text style={{ color: colors.primary }}>First Class</Text>
        </Text>
        <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
          Premium chauffeured transportation across Miami, Fort Lauderdale & South Florida.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.cta, { backgroundColor: colors.primary }, pressed && styles.ctaPressed]}
          onPress={() => router.push('/(tabs)/book')}
        >
          <Text style={[styles.ctaText, { color: colors.primaryForeground }]}>Book a Ride</Text>
        </Pressable>
      </View>

      {/* Service Highlights */}
      <View style={styles.section}>
        <View style={styles.highlightRow}>
          {HIGHLIGHTS.map((h) => {
            const Icon = h.icon;
            return (
              <View key={h.title} style={[styles.highlightCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.highlightIconWrap, { backgroundColor: colors.muted }]}>
                  <Icon size={20} color={colors.primary} />
                </View>
                <Text style={[styles.highlightTitle, { color: colors.text }]}>{h.title}</Text>
                <Text style={[styles.highlightDesc, { color: colors.mutedForeground }]}>{h.desc}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Why Choose Us */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Why Choose Us</Text>
        {WHY_US.map((item) => (
          <View key={item} style={[styles.whyRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
            <Text style={[styles.whyText, { color: colors.text }]}>{item}</Text>
          </View>
        ))}
      </View>

      {/* Call & Socials */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.phoneBtn, { backgroundColor: colors.primary }, pressed && styles.ctaPressed]}
          onPress={() => Linking.openURL(`tel:${CONTACT.phone}`)}
        >
          <Phone size={18} color={colors.primaryForeground} />
          <Text style={[styles.phoneBtnText, { color: colors.primaryForeground }]}>(305) 789-0455</Text>
        </Pressable>
        <View style={styles.socialRow}>
          <Pressable onPress={() => Linking.openURL(SOCIAL.facebook)} style={styles.socialBtn}>
            <Facebook size={22} color={colors.mutedForeground} />
          </Pressable>
          <Pressable onPress={() => Linking.openURL(SOCIAL.instagram)} style={styles.socialBtn}>
            <Instagram size={22} color={colors.mutedForeground} />
          </Pressable>
          <Pressable onPress={() => Linking.openURL(SOCIAL.linkedin)} style={styles.socialBtn}>
            <Linkedin size={22} color={colors.mutedForeground} />
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 32 },
  hero: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    alignItems: 'center',
  },
  heroLabel: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 11, letterSpacing: 2, marginBottom: 12, textTransform: 'uppercase' },
  heroTitle: { fontFamily: FONT_HEADER, fontSize: 26, textAlign: 'center', marginBottom: 12, paddingHorizontal: 8 },
  heroSub: { fontFamily: FONT_BODY, fontSize: 14, textAlign: 'center', maxWidth: 280, marginBottom: 24 },
  cta: { paddingVertical: 14, paddingHorizontal: 28, borderRadius: 9999 },
  ctaPressed: { opacity: 0.9 },
  ctaText: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 16 },
  section: { paddingHorizontal: 20, paddingVertical: 24 },
  sectionTitle: { fontFamily: FONT_HEADER, fontSize: 20, marginBottom: 16 },
  highlightRow: { flexDirection: 'row', gap: 12, justifyContent: 'space-between' },
  highlightCard: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  highlightIconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  highlightTitle: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 11 },
  highlightDesc: { fontFamily: FONT_BODY, fontSize: 10, marginTop: 2 },
  whyRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 8, borderWidth: 1, marginBottom: 10 },
  bullet: { width: 8, height: 8, borderRadius: 4 },
  whyText: { fontFamily: FONT_BODY, fontSize: 14, flex: 1 },
  footer: { alignItems: 'center', paddingVertical: 28, gap: 16 },
  phoneBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 9999 },
  phoneBtnText: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 15 },
  socialRow: { flexDirection: 'row', gap: 24 },
  socialBtn: { padding: 8 },
});
