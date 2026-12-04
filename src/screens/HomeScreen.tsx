// src/screens/HomeScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ScrollView, Image, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { mockRestaurants } from '../data/mockData';
import { RestaurantCard } from '../components/RestaurantCard';
import { LocationModal } from '../components/LocationModal';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { Restaurant } from '../types/models';

interface NeedItem {
  id: string;
  key: string;
  img: string;
  categoryKey: string;
}

const NEEDS: NeedItem[] = [
  { id: '1', key: 'need1', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80', categoryKey: 'Cakes' },
  { id: '2', key: 'need2', img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&q=80', categoryKey: 'Ice Cream' },
  { id: '3', key: 'need3', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80', categoryKey: 'Donuts' },
  { id: '4', key: 'need4', img: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&q=80', categoryKey: 'Arabic Sweets' },
  { id: '5', key: 'need5', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80', categoryKey: 'All' },
  { id: '6', key: 'need6', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&q=80', categoryKey: 'All' },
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

  // الوصفة السحرية للاتجاهات
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  // الوصفة السحرية للخطوط
  const fontRegular = isArabic ? Typography.fontArRegular : Typography.fontEnRegular;
  const fontSemiBold = isArabic ? Typography.fontArSemiBold : Typography.fontEnSemiBold;
  const fontBold = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  useEffect(() => {
    if (route.params?.category) setSelectedCategory(route.params.category);
  }, [route.params]);

  const filteredRestaurants = selectedCategory === 'All' 
    ? mockRestaurants 
    : mockRestaurants.filter((r: Restaurant) => r.cuisineType === selectedCategory);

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
            {/* Location Header */}
            <TouchableOpacity style={styles.locationHeader} onPress={() => setLocationModalVisible(true)}>
              <View style={{ alignItems }}>
                <Text style={[styles.locationLabel, { textAlign, fontFamily: fontRegular }]}>{t('home.locationLabel')}</Text>
                <View style={[styles.locationValueRow, { flexDirection: flexDir }]}>
                  <Text style={[styles.locationArea, { textAlign, fontFamily: fontBold }]}>{t('home.area')}</Text>
                  <Ionicons name="chevron-down" size={16} color={Colors.textDark} style={{ marginHorizontal: 4 }} />
                </View>
                <Text style={[styles.locationAddress, { textAlign, fontFamily: fontRegular }]}>{t('home.address')}</Text>
              </View>
            </TouchableOpacity>

            {/* Search Bar */}
            <View style={[styles.searchContainer, { flexDirection: flexDir }]}>
              <Ionicons name="search" size={20} color={Colors.textMuted} />
              <TextInput placeholder={t('home.search')} placeholderTextColor={Colors.textMuted} style={[styles.searchInput, { textAlign, fontFamily: fontRegular }]} />
            </View>

            {/* Welcome / Sign In Banner - تم إرجاعه هنا */}
            <View style={[styles.welcomeBanner, { alignItems }]}>
              <Text style={[styles.welcomeTitle, { textAlign, fontFamily: fontBold }]}>{t('home.welcomeTitle')}</Text>
              <Text style={[styles.welcomeDesc, { textAlign, fontFamily: fontRegular }]}>{t('home.welcomeDesc')}</Text>
              <TouchableOpacity 
                style={styles.welcomeBtn} 
                onPress={() => navigation.navigate('PhoneAuth')}
              >
                <Text style={[styles.welcomeBtnText, { fontFamily: fontBold }]}>{t('home.welcomeBtn')}</Text>
              </TouchableOpacity>
            </View>

            {/* Promo Banner */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.promoContainer, { flexDirection: flexDir }]}>
              <View style={styles.promoCard}>
                 <Image source={{uri: 'https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=800&q=80'}} style={styles.promoImage} resizeMode="cover" />
              </View>
              <View style={styles.promoCard}>
                 <Image source={{uri: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80'}} style={styles.promoImage} resizeMode="cover" />
              </View>
            </ScrollView>

            {/* What do you need? */}
            <Text style={[styles.sectionTitle, { textAlign, fontFamily: fontBold, marginTop: Spacing.xl }]}>{t('home.needTitle')}</Text>
            <View style={[styles.gridContainer, { flexDirection: flexDir }]}>
              {NEEDS.map((item: NeedItem) => (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.gridCard}
                  onPress={() => {
                    const categoryName = item.categoryKey === 'All' 
                      ? (isArabic ? 'كل الحلويات' : 'All Sweets') 
                      : t(`categories.${item.categoryKey.toLowerCase().replace(' ', '')}`) || item.categoryKey;
                    navigation.navigate('CategoryDetails', { categoryName, categoryKey: item.categoryKey });
                  }}
                >
                  <Text style={[styles.gridText, { fontFamily: fontSemiBold }]}>{t(`home.${item.key}`)}</Text>
                  <Image source={{ uri: item.img }} style={styles.gridImage} />
                </TouchableOpacity>
              ))}
            </View>

            {/* Title */}
            <View style={[styles.sectionHeader, { marginTop: Spacing.xl }]}>
              <Text style={[styles.sectionTitle, { textAlign, fontFamily: fontBold }]}>{t('home.kitchensNear')}</Text>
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
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: 120 },
  columnWrapper: { gap: Spacing.md },
  
  // Location
  locationHeader: { marginTop: Spacing.sm, marginBottom: Spacing.lg },
  locationLabel: { fontSize: 13, color: Colors.textMuted },
  locationValueRow: { alignItems: 'center', marginVertical: 2 },
  locationArea: { fontSize: 20, color: Colors.textDark },
  locationAddress: { fontSize: 14, color: Colors.textMuted },

  // Search
  searchContainer: { alignItems: 'center', backgroundColor: '#F9F9F9', borderRadius: Radius.pill, paddingHorizontal: Spacing.lg, height: 50, marginBottom: Spacing.xl },
  searchInput: { flex: 1, marginHorizontal: Spacing.sm, fontSize: 15, color: Colors.textDark },

  // Welcome Banner
  welcomeBanner: { backgroundColor: Colors.primary, borderRadius: Radius.card, padding: Spacing.xl, marginBottom: Spacing.xl },
  welcomeTitle: { fontSize: 20, color: Colors.white, marginBottom: Spacing.sm, width: '100%' },
  welcomeDesc: { fontSize: 14, color: Colors.white, opacity: 0.9, marginBottom: Spacing.lg, width: '100%' },
  welcomeBtn: { backgroundColor: Colors.white, height: 44, borderRadius: Radius.pill, justifyContent: 'center', alignItems: 'center', width: '100%' },
  welcomeBtnText: { fontSize: 15, color: Colors.primary },

  // Promo
  promoContainer: { gap: Spacing.md, paddingBottom: Spacing.md },
  promoCard: { width: 320, height: 160, borderRadius: Radius.card, overflow: 'hidden', marginEnd: Spacing.md, backgroundColor: Colors.background },
  promoImage: { width: '100%', height: '100%' },

  // Grid
  gridContainer: { flexWrap: 'wrap', justifyContent: 'space-between', gap: Spacing.md },
  gridCard: { width: '31%', backgroundColor: '#F5F5F5', borderRadius: Radius.card, height: 130, overflow: 'hidden', alignItems: 'center', justifyContent: 'space-between', paddingTop: Spacing.sm, paddingBottom: 0 },
  gridImage: { width: '100%', height: 80, marginTop: 'auto' },
  gridText: { fontSize: 13, color: Colors.textDark, textAlign: 'center', paddingHorizontal: 4 },

  // Section
  sectionHeader: { marginBottom: Spacing.lg },
  sectionTitle: { fontSize: 20, color: Colors.textDark, width: '100%' },
});