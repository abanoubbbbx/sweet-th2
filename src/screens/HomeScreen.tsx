import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ScrollView, Image, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { mockRestaurants } from '../data/mockData';
import { Restaurant } from '../types/models';
import { RestaurantCard } from '../components/RestaurantCard';
import { LocationModal } from '../components/LocationModal';
import { Colors, Typography, Spacing, Radius } from '../theme';

const CATEGORIES = [
  { id: 'All', key: 'all' },
  { id: 'Cakes', key: 'cakes' },
  { id: 'Ice Cream', key: 'iceCream' },
];

export const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { t, i18n } = useTranslation();
  const { width } = useWindowDimensions();
  const numColumns = width > 600 ? 2 : 1;
  const isArabic = i18n.language.startsWith('ar');
  const [isLocationModalVisible, setLocationModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // الوصفة السحرية
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';

  useEffect(() => {
    if (route.params?.category) setSelectedCategory(route.params.category);
  }, [route.params]);

  const filteredRestaurants = selectedCategory === 'All'
    ? mockRestaurants
    : mockRestaurants.filter(r => r.cuisineType === selectedCategory);

  const getCategoryName = (id: string) => {
    const cat = CATEGORIES.find(c => c.id === id);
    return cat ? t(`categories.${cat.key}`) : id;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LocationModal visible={isLocationModalVisible} onClose={() => setLocationModalVisible(false)} />

      <FlatList
        key={numColumns}
        data={filteredRestaurants}
        keyExtractor={(item: Restaurant) => item.id}
        numColumns={numColumns}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
        ListHeaderComponent={
          <>
            {/* Location */}
            <TouchableOpacity style={[styles.locationHeader, { flexDirection: flexDir }]} onPress={() => setLocationModalVisible(true)}>
              <View style={{ flex: 1, alignItems: isArabic ? 'flex-end' : 'flex-start' }}>
                <Text style={[styles.locationLabel, { textAlign }]}>{t('location.current')}</Text>
                <View style={[styles.locationValueRow, { flexDirection: flexDir }]}>
                  <Text style={[styles.locationValue, { textAlign }]}>{t('home.location')}</Text>
                  <Ionicons name="chevron-down" size={16} color={Colors.textDark} style={{ marginHorizontal: 4 }} />
                </View>
              </View>
            </TouchableOpacity>

            {/* Search */}
            <View style={[styles.searchContainer, { flexDirection: flexDir }]}>
              <Ionicons name="search" size={20} color={Colors.textMuted} />
              <TextInput placeholder={t('home.search')} placeholderTextColor={Colors.textMuted} style={[styles.searchInput, { textAlign }]} />
            </View>

            {/* Welcome Banner */}
            <View style={[styles.welcomeBanner, { alignItems: isArabic ? 'flex-end' : 'flex-start' }]}>
              <Text style={[styles.welcomeTitle, { textAlign }]}>{t('home.welcomeTitle')}</Text>
              <Text style={[styles.welcomeDesc, { textAlign }]}>{t('home.welcomeDesc')}</Text>
              <TouchableOpacity style={styles.welcomeBtn}>
                <Text style={styles.welcomeBtnText}>{t('home.welcomeBtn')}</Text>
              </TouchableOpacity>
            </View>

            {/* Promo */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.promoContainer, { flexDirection: flexDir }]}>
              <View style={[styles.promoCard, { backgroundColor: '#FFF' }]}><Image source={{ uri: 'https://picsum.photos/seed/promo1/400/200' }} style={styles.promoImage} /></View>
              <View style={[styles.promoCard, { backgroundColor: '#FFF' }]}><Image source={{ uri: 'https://picsum.photos/seed/promo2/400/200' }} style={styles.promoImage} /></View>
            </ScrollView>

            {/* Need Section */}
            <Text style={[styles.sectionTitle, { textAlign, marginTop: Spacing.xl }]}>{t('home.needTitle')}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.needContainer, { flexDirection: flexDir }]}>
              <TouchableOpacity style={styles.needCard}>
                <Ionicons name="time-outline" size={30} color={Colors.primary} />
                <Text style={styles.needText}>{t('home.withinHour')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.needCard}>
                <Ionicons name="star-outline" size={30} color={Colors.primary} />
                <Text style={styles.needText}>{t('home.bestSellers')}</Text>
              </TouchableOpacity>
            </ScrollView>

            {/* Section Title */}
            <View style={[styles.sectionHeader, { marginTop: Spacing.xl }]}>
              <Text style={[styles.sectionTitle, { textAlign }]}>
                {selectedCategory === 'All' ? t('home.popularAll') : t('home.popularSpecific', { category: getCategoryName(selectedCategory) })}
              </Text>
            </View>
          </>
        }
        renderItem={({ item }: { item: Restaurant }) => (
          <View style={{ flex: 1, marginHorizontal: numColumns > 1 ? Spacing.sm : 0 }}>
            <RestaurantCard restaurant={item} onPress={() => navigation.navigate('Restaurant', { restaurantId: item.id })} />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl },
  columnWrapper: { gap: Spacing.md },
  locationHeader: { marginTop: Spacing.sm, marginBottom: Spacing.lg },
  locationLabel: { fontFamily: Typography.fontArRegular, fontSize: 12, color: Colors.textMuted },
  locationValueRow: { alignItems: 'center' },
  locationValue: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.textDark },
  searchContainer: { alignItems: 'center', backgroundColor: Colors.background, borderRadius: Radius.pill, paddingHorizontal: Spacing.md, height: 52, marginBottom: Spacing.xl },
  searchInput: { flex: 1, marginHorizontal: Spacing.sm, fontFamily: Typography.fontArRegular, fontSize: 15, color: Colors.textDark },
  welcomeBanner: { backgroundColor: Colors.primary, borderRadius: Radius.card, padding: Spacing.xl, marginBottom: Spacing.xl },
  welcomeTitle: { fontFamily: Typography.fontArBold, fontSize: 20, color: Colors.white, marginBottom: Spacing.sm, width: '100%' },
  welcomeDesc: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.white, opacity: 0.9, marginBottom: Spacing.lg, width: '100%' },
  welcomeBtn: { backgroundColor: Colors.white, height: 44, borderRadius: Radius.pill, justifyContent: 'center', alignItems: 'center', width: '100%' },
  welcomeBtnText: { fontFamily: Typography.fontArBold, fontSize: 15, color: Colors.primary },
  promoContainer: { gap: Spacing.md, paddingBottom: Spacing.md },
  promoCard: { width: 280, height: 140, borderRadius: Radius.card, overflow: 'hidden', marginEnd: Spacing.md },
  promoImage: { width: '100%', height: '100%' },
  needContainer: { gap: Spacing.md, paddingVertical: Spacing.md },
  needCard: { backgroundColor: Colors.background, width: 100, height: 100, borderRadius: Radius.card, justifyContent: 'center', alignItems: 'center', padding: Spacing.sm, gap: Spacing.sm },
  needText: { fontFamily: Typography.fontArSemiBold, fontSize: 12, color: Colors.textDark, textAlign: 'center' },
  sectionHeader: { alignItems: 'center', marginBottom: Spacing.lg },
  sectionTitle: { fontFamily: Typography.fontArBold, fontSize: 20, color: Colors.textDark, width: '100%' },
});
