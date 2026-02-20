import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Users, Briefcase, ChevronLeft, ChevronRight, Check, X } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { FONT_HEADER, FONT_BODY, FONT_BODY_SEMIBOLD } from '@/constants/Fonts';
import { vehicles, type Vehicle } from '@/lib/data';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MODAL_MAX_HEIGHT = Math.floor(SCREEN_HEIGHT * 0.78);
const MODAL_HEADER_HEIGHT = 52;
const MODAL_VERTICAL_PADDING = 24 * 2;
const MODAL_SCROLL_HEIGHT = MODAL_MAX_HEIGHT - MODAL_HEADER_HEIGHT - MODAL_VERTICAL_PADDING;

function imageSource(img: number | string): { uri: string } | number {
  return typeof img === 'number' ? img : { uri: img };
}
const PADDING = 20;
const GAP = 12;
const NUM_COLUMNS = 2;
const CARD_WIDTH = (SCREEN_WIDTH - PADDING * 2 - GAP) / NUM_COLUMNS;

export default function FleetScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<Vehicle | null>(null);
  const [activeImg, setActiveImg] = useState(0);

  const openVehicle = (v: Vehicle) => {
    setSelected(v);
    setActiveImg(0);
  };

  const allImages: (number | string)[] = selected ? [selected.image, ...selected.gallery] : [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Our Fleet</Text>
      <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Luxury vehicles for every occasion</Text>

      <FlatList
        key={`fleet-${NUM_COLUMNS}`}
        data={vehicles}
        keyExtractor={(item) => item.id}
        numColumns={NUM_COLUMNS}
        columnWrapperStyle={[styles.columnWrapper, { gap: GAP }]}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              { width: CARD_WIDTH, backgroundColor: colors.card, borderColor: colors.border },
              pressed && { opacity: 0.9 },
            ]}
            onPress={() => openVehicle(item)}
          >
            <View style={[styles.thumbWrap, { backgroundColor: colors.muted }]}>
              <Image source={imageSource(item.image)} style={styles.thumb} resizeMode="contain" />
            </View>
            <View style={styles.cardBody}>
              <Text style={[styles.vehicleName, { color: colors.text }]} numberOfLines={2}>{item.name}</Text>
              <Text style={[styles.vehicleType, { color: colors.mutedForeground }]}>{item.type}</Text>
              <View style={styles.meta}>
                <View style={styles.metaItem}>
                  <Users size={14} color={colors.mutedForeground} />
                  <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{item.passengers}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Briefcase size={14} color={colors.mutedForeground} />
                  <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{item.luggage}</Text>
                </View>
              </View>
            </View>
          </Pressable>
        )}
      />

      <Modal visible={!!selected} animationType="slide" transparent presentationStyle="overFullScreen">
        <Pressable style={styles.modalOverlay} onPress={() => setSelected(null)}>
          <Pressable
            style={[
              styles.modalContent,
              {
                backgroundColor: colors.card,
                paddingBottom: Math.max(24, insets.bottom),
                maxHeight: MODAL_MAX_HEIGHT,
                height: MODAL_MAX_HEIGHT,
              },
            ]}
            onPress={() => {}}
          >
            {selected && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={[styles.modalTitle, { color: colors.text }]}>{selected.name}</Text>
                  <Pressable onPress={() => setSelected(null)} hitSlop={12}>
                    <X size={24} color={colors.mutedForeground} />
                  </Pressable>
                </View>

                <View style={[styles.modalScrollWrap, { height: MODAL_SCROLL_HEIGHT }]} collapsable={false}>
                  <ScrollView
                    style={styles.modalScroll}
                    contentContainerStyle={{ paddingBottom: 56 + insets.bottom }}
                    showsVerticalScrollIndicator={false}
                    bounces={true}
                    alwaysBounceVertical={true}
                    scrollEventThrottle={16}
                    keyboardShouldPersistTaps="handled"
                    nestedScrollEnabled={true}
                  >
                    <TouchableOpacity activeOpacity={1} style={styles.modalScrollContent}>
                      <View style={[styles.galleryWrap, { backgroundColor: colors.muted }]}>
                        <Image
                          source={imageSource(allImages[activeImg] ?? selected.image)}
                          style={styles.galleryImg}
                          resizeMode="contain"
                        />
                        {allImages.length > 1 && (
                          <>
                            <Pressable
                              style={[styles.galleryNav, styles.galleryNavLeft, { backgroundColor: colors.card, borderColor: colors.border }]}
                              onPress={() => setActiveImg((p) => (p - 1 + allImages.length) % allImages.length)}
                            >
                              <ChevronLeft size={18} color={colors.text} />
                            </Pressable>
                            <Pressable
                              style={[styles.galleryNav, styles.galleryNavRight, { backgroundColor: colors.card, borderColor: colors.border }]}
                              onPress={() => setActiveImg((p) => (p + 1) % allImages.length)}
                            >
                              <ChevronRight size={18} color={colors.text} />
                            </Pressable>
                          </>
                        )}
                      </View>

                      {allImages.length > 1 && (
                        <View style={styles.thumbStrip}>
                          {allImages.map((img, idx) => (
                            <Pressable
                              key={idx}
                              onPress={() => setActiveImg(idx)}
                              style={[
                                styles.thumbStripItem,
                                idx === activeImg && { borderColor: colors.primary, borderWidth: 2 },
                              ]}
                            >
                              <Image source={imageSource(img)} style={styles.thumbStripImg} resizeMode="cover" />
                            </Pressable>
                          ))}
                        </View>
                      )}

                      <View style={styles.metaRow}>
                        <View style={styles.metaItem}>
                          <Users size={16} color={colors.mutedForeground} />
                          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{selected.passengers} passengers</Text>
                        </View>
                        <View style={styles.metaItem}>
                          <Briefcase size={16} color={colors.mutedForeground} />
                          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{selected.luggage} bags</Text>
                        </View>
                      </View>
                      <Text style={[styles.desc, { color: colors.text }]}>{selected.longDescription}</Text>
                      {selected.features.map((f) => (
                        <View key={f} style={styles.featureRow}>
                          <Check size={16} color={colors.primary} />
                          <Text style={[styles.featureText, { color: colors.text }]}>{f}</Text>
                        </View>
                      ))}
                      <Pressable
                        style={[styles.bookBtn, { backgroundColor: colors.primary }]}
                        onPress={() => {
                          setSelected(null);
                          router.push('/(tabs)/book');
                        }}
                      >
                        <Text style={[styles.bookBtnText, { color: colors.primaryForeground }]}>Book This Vehicle</Text>
                      </Pressable>
                    </TouchableOpacity>
                  </ScrollView>
                </View>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: PADDING, paddingTop: 8 },
  title: { fontFamily: FONT_HEADER, fontSize: 24 },
  subtitle: { fontFamily: FONT_BODY, fontSize: 14, marginBottom: 20 },
  list: { paddingBottom: 24 },
  columnWrapper: { marginBottom: GAP },
  card: {
    flexDirection: 'column',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  thumbWrap: { width: '100%', aspectRatio: 4/3, borderRadius: 8, overflow: 'hidden', marginBottom: 8 },
  thumb: { width: '100%', height: '100%' },
  cardBody: {},
  vehicleName: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 13 },
  vehicleType: { fontFamily: FONT_BODY, fontSize: 11 },
  meta: { flexDirection: 'row', gap: 10, marginTop: 4 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontFamily: FONT_BODY, fontSize: 11 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    flexDirection: 'column',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  modalTitle: { fontFamily: FONT_HEADER, fontSize: 20 },
  modalScrollWrap: { minHeight: 0 },
  modalScroll: { flex: 1, height: '100%' },
  modalScrollContent: { paddingRight: 8 },
  galleryWrap: { width: '100%', height: 180, borderRadius: 12, marginBottom: 12, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  galleryImg: { width: '100%', height: '100%' },
  galleryNav: { position: 'absolute', padding: 8, borderRadius: 999, borderWidth: 1 },
  galleryNavLeft: { left: 8 },
  galleryNavRight: { right: 8 },
  thumbStrip: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  thumbStripItem: { width: 56, height: 40, borderRadius: 8, overflow: 'hidden', borderWidth: 2, borderColor: 'transparent' },
  thumbStripImg: { width: '100%', height: '100%' },
  metaRow: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  desc: { fontFamily: FONT_BODY, fontSize: 14, marginBottom: 16 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  featureText: { fontFamily: FONT_BODY, fontSize: 14 },
  bookBtn: { marginTop: 16, paddingVertical: 14, borderRadius: 999, alignItems: 'center' },
  bookBtnText: { fontFamily: FONT_BODY_SEMIBOLD, fontSize: 16 },
});
