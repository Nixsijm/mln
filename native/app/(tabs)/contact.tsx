import { useState } from 'react';
import { ScrollView, View, Text, Pressable, TextInput, StyleSheet, Linking, KeyboardAvoidingView, Platform } from 'react-native';
import Toast from 'react-native-toast-message';
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { FONT_HEADER, FONT_BODY, FONT_BODY_SEMIBOLD } from '@/constants/Fonts';
import { CONTACT, SERVICE_AREAS } from '@/lib/constants';

function buildMailtoUrl(to: string, subject: string, body: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body.trim()) params.set('body', body.trim());
  return `mailto:${to}?${params.toString()}`;
}

export default function ContactScreen() {
  const { colors } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = () => {
    const subject = `Miami Limo Network – from ${form.name || 'App'}`;
    const body = [
      form.name && `Name: ${form.name}`,
      form.email && `Email: ${form.email}`,
      form.message && `\nMessage:\n${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');
    const url = buildMailtoUrl(CONTACT.email, subject, body);
    Linking.openURL(url).catch(() => {
      Toast.show({ type: 'error', text1: 'Could not open email', text2: 'Please email us directly.' });
    });
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.title, { color: colors.text }]}>Contact Us</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>We're here to help 24/7</Text>

        <Pressable
          style={({ pressed }) => [styles.linkCard, { backgroundColor: colors.card, borderColor: colors.border }, pressed && { opacity: 0.9 }]}
          onPress={() => Linking.openURL(`tel:${CONTACT.phone}`)}
        >
          <View style={[styles.linkIconWrap, { backgroundColor: colors.muted }]}>
            <Phone size={22} color={colors.primary} />
          </View>
          <View>
            <Text style={[styles.linkTitle, { color: colors.text }]}>(305) 789-0455</Text>
            <Text style={[styles.linkSub, { color: colors.mutedForeground }]}>Tap to call</Text>
          </View>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.linkCard, { backgroundColor: colors.card, borderColor: colors.border }, pressed && { opacity: 0.9 }]}
          onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)}
        >
          <View style={[styles.linkIconWrap, { backgroundColor: colors.muted }]}>
            <Mail size={22} color={colors.primary} />
          </View>
          <View>
            <Text style={[styles.linkTitle, { color: colors.text }]}>{CONTACT.email}</Text>
            <Text style={[styles.linkSub, { color: colors.mutedForeground }]}>Tap to email</Text>
          </View>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.linkCard, { backgroundColor: colors.card, borderColor: colors.border }, pressed && { opacity: 0.9 }]}
          onPress={() => Linking.openURL(CONTACT.whatsApp)}
        >
          <View style={[styles.linkIconWrap, { backgroundColor: colors.muted }]}>
            <MessageCircle size={22} color={colors.primary} />
          </View>
          <View>
            <Text style={[styles.linkTitle, { color: colors.text }]}>WhatsApp</Text>
            <Text style={[styles.linkSub, { color: colors.mutedForeground }]}>Chat with us</Text>
          </View>
        </Pressable>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Service Areas</Text>
        <View style={styles.chipRow}>
          {SERVICE_AREAS.map((area) => (
            <View key={area} style={[styles.chip, { backgroundColor: colors.muted }]}>
              <MapPin size={12} color={colors.primary} />
              <Text style={[styles.chipText, { color: colors.primary }]}>{area}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Send a Message</Text>
        <View style={styles.form}>
          <Text style={[styles.label, { color: colors.text }]}>Name</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            value={form.name}
            onChangeText={(t) => setForm((f) => ({ ...f, name: t }))}
            placeholder="Your name"
            placeholderTextColor={colors.mutedForeground}
          />
          <Text style={[styles.label, { color: colors.text }]}>Email</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            value={form.email}
            onChangeText={(t) => setForm((f) => ({ ...f, email: t }))}
            placeholder="your@email.com"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={[styles.label, { color: colors.text }]}>Message</Text>
          <TextInput
            style={[styles.input, styles.textArea, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]}
            value={form.message}
            onChangeText={(t) => setForm((f) => ({ ...f, message: t }))}
            placeholder="Your message"
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={4}
          />
          <Pressable
            style={({ pressed }) => [styles.submitBtn, { backgroundColor: colors.primary }, pressed && { opacity: 0.9 }]}
            onPress={handleSubmit}
          >
            <Text style={[styles.submitBtnText, { color: colors.primaryForeground }]}>Send Message</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontFamily: FONT_HEADER, fontSize: 24 },
  subtitle: { fontFamily: FONT_BODY, fontSize: 14, marginBottom: 24 },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  linkIconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  linkTitle: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 14 },
  linkSub: { fontFamily: FONT_BODY, fontSize: 12 },
  sectionTitle: { fontFamily: FONT_HEADER, fontSize: 18, marginTop: 24, marginBottom: 12 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999 },
  chipText: { fontFamily: FONT_BODY, fontSize: 12 },
  form: { marginTop: 8 },
  label: { fontFamily: FONT_BODY, fontSize: 14, marginBottom: 6 },
  input: { fontFamily: FONT_BODY, borderWidth: 1, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, marginBottom: 12 },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  submitBtn: { marginTop: 8, paddingVertical: 14, borderRadius: 999, alignItems: 'center' },
  submitBtnText: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 16 },
});
