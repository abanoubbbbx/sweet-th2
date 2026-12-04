// src/screens/CategoryDetailsScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { mockRestaurants, mockMenuItems } from '../data/mockData';
import { MenuItem, Restaurant } from '../types/models';

export const CategoryDetailsScreen = ({ route, navigation }: any) => {
  const { categoryName, categoryKey } = route.params;
  const { t, i18n } = useTranslation();
  
  const isArabic = i18n.language.startsWith('ar');
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  const categoryRestaurants = mockRestaurants.filter((r: Restaurant) => r.cuisineType === categoryKey);
  const subCategories = ['All', ...Array.from(new Set(
    categoryRestaurants.flatMap((r: Restaurant) => mockMenuItems.filter((m: MenuItem) => m.restaurantId === r.id).map((m: MenuItem) => m.category))
  ))];
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');

  const filteredRestaurants = categoryRestaurants.filter((restaurant: Restaurant) => {
    if (selectedSubCategory === 'All') return true;
    return mockMenuItems.some((m: MenuItem) => m.restaurantId === restaurant.id && m.category === selectedSubCategory);
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      
      {/* Header */}
      <View style={[styles.header, { flexDirection: flexDir }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={20} color={Colors.primary} style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }} />
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.title}>{categoryName}</Text>
          <Text style={styles.subtitle}>{t('categoryDetails.kitchensNearby', { count: filteredRestaurants.length })}</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Search Bar with Filter inside */}
      <View style={styles.searchWrapper}>
        <View style={[styles.searchInner, { flexDirection: flexDir }]}>
          <Ionicons name="search" size={20} color={Colors.textMuted} />
          <TextInput placeholder={t('categoryDetails.searchIn', { category: categoryName })} placeholderTextColor={Colors.textMuted} style={[styles.searchInput, { textAlign }]} />
          <TouchableOpacity style={[styles.nearestBtn, { flexDirection: flexDir }]}>
             <Ionicons name="navigate-outline" size={14} color={Colors.textDark} />
             <Text style={styles.nearestText}>{t('categoryDetails.nearest')}</Text>
             <Ionicons name="chevron-down" size={12} color={Colors.textDark} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Top Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.pillsRow, { flexDirection: flexDir }]}>
         <TouchableOpacity style={[styles.pill, styles.pillActive]}><Text style={styles.pillTextActive}>All</Text></TouchableOpacity>
         <TouchableOpacity style={styles.pill}><Text style={styles.pillText}>{t('categoryDetails.readyNow')}</Text></TouchableOpacity>
         <TouchableOpacity style={styles.pill}><Text style={styles.pillText}>{t('categoryDetails.within1Hour')}</Text></TouchableOpacity>
      </ScrollView>

      {/* Sub-Categories */}
      <View style={{ height: 100, marginBottom: Spacing.md }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.subCatContainer, { flexDirection: flexDir }]}>
          {subCategories.map((sub: string) => {
            const isSelected = selectedSubCategory === sub;
            return (
              <TouchableOpacity key={sub} style={styles.subCatItem} onPress={() => setSelectedSubCategory(sub)}>
                <Image source={{ uri: `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=80&random=${sub}` }} style={[styles.subCatImage, isSelected && { borderWidth: 2, borderColor: Colors.primary }]} />
                <Text style={[styles.subCatText, isSelected && { color: Colors.primary }]}>{sub}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Restaurants List */}
      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item: Restaurant) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: restaurant }: { item: Restaurant }) => {
          let restaurantItems = mockMenuItems.filter((m: MenuItem) => m.restaurantId === restaurant.id);
          if (selectedSubCategory !== 'All') {
             restaurantItems = restaurantItems.filter((m: MenuItem) => m.category === selectedSubCategory);
          }

          return (
            <View style={styles.restaurantCard}>
              {/* Header */}
              <View style={[styles.restaurantHeader, { flexDirection: flexDir }]}>
                <Image source={{ uri: `https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=200&q=80&random=${restaurant.id}` }} style={styles.restaurantLogo} />
                <View style={{ flex: 1, alignItems }}>
                  <Text style={[styles.restaurantName, { textAlign }]}>{isArabic ? restaurant.nameAr : restaurant.name}</Text>
                  <Text style={[styles.restaurantTags, { textAlign }]} numberOfLines={1}>Cakes, Desserts, Sweets...</Text>
                  <View style={[styles.ratingRow, { flexDirection: flexDir }]}>
                    <Ionicons name="star-outline" size={12} color={Colors.textMuted} />
                    <Text style={styles.ratingText}>{restaurant.rating} (12)</Text>
                    <Text style={styles.dot}>•</Text>
                    <Ionicons name="navigate-outline" size={12} color={Colors.textMuted} />
                    <Text style={styles.ratingText}>1 km</Text>
                  </View>
                </View>
              </View>

              {/* Dishes */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.dishesRow, { flexDirection: flexDir }]}>
                {restaurantItems.map((dish: MenuItem) => (
                  <TouchableOpacity key={dish.id} style={styles.dishCard} onPress={() => navigation.navigate('DishDetails', { dish, restaurantName: isArabic ? restaurant.nameAr : restaurant.name })}>
                    <View style={styles.dishImageContainer}>
                      <Image source={{ uri: dish.imageUrl }} style={styles.dishImage} />
                      <TouchableOpacity style={styles.addBtn}><Ionicons name="add" size={20} color={Colors.white} /></TouchableOpacity>
                    </View>
                    <View style={{ alignItems }}>
                      <Text style={[styles.dishPrice, { textAlign }]}>{dish.price} {t('currency')}</Text>
                      <Text style={[styles.dishName, { textAlign }]} numberOfLines={2}>{isArabic ? dish.nameAr : dish.name}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, alignItems: 'center', marginBottom: Spacing.sm },
  backBtn: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  title: { fontFamily: Typography.fontEnBold, fontSize: 20, color: Colors.textDark },
  subtitle: { fontFamily: Typography.fontEnRegular, fontSize: 13, color: Colors.textMuted, marginTop: 2 },
  
  searchWrapper: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  searchInner: { alignItems: 'center', backgroundColor: '#F9F9F9', borderRadius: Radius.pill, paddingHorizontal: Spacing.md, height: 50 },
  searchInput: { flex: 1, marginHorizontal: Spacing.sm, fontFamily: Typography.fontEnRegular, fontSize: 14, color: Colors.textDark },
  nearestBtn: { alignItems: 'center', backgroundColor: Colors.white, borderRadius: Radius.pill, paddingHorizontal: Spacing.sm, paddingVertical: 6, gap: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  nearestText: { fontFamily: Typography.fontEnSemiBold, fontSize: 12, color: Colors.textDark },

  pillsRow: { paddingHorizontal: Spacing.lg, gap: Spacing.sm, marginBottom: Spacing.md },
  pill: { paddingHorizontal: Spacing.lg, paddingVertical: 8, borderRadius: Radius.pill, borderWidth: 1, borderColor: Colors.border },
  pillActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  pillText: { fontFamily: Typography.fontEnSemiBold, fontSize: 13, color: Colors.textMuted },
  pillTextActive: { fontFamily: Typography.fontEnSemiBold, fontSize: 13, color: Colors.white },

  subCatContainer: { paddingHorizontal: Spacing.lg, gap: Spacing.lg, alignItems: 'center' },
  subCatItem: { alignItems: 'center', gap: Spacing.xs },
  subCatImage: { width: 64, height: 64, borderRadius: Radius.card, backgroundColor: Colors.background },
  subCatText: { fontFamily: Typography.fontEnSemiBold, fontSize: 12, color: Colors.textDark },

  listContent: { padding: Spacing.lg, paddingBottom: 100 },
  restaurantCard: { marginBottom: Spacing.xl },
  restaurantHeader: { alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.md },
  restaurantLogo: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.background },
  restaurantName: { fontFamily: Typography.fontEnBold, fontSize: 18, color: Colors.textDark },
  restaurantTags: { fontFamily: Typography.fontEnRegular, fontSize: 12, color: Colors.textMuted, marginVertical: 2 },
  ratingRow: { alignItems: 'center', gap: 4 },
  ratingText: { fontFamily: Typography.fontEnRegular, fontSize: 12, color: Colors.textMuted },
  dot: { color: Colors.textMuted, fontSize: 10 },

  dishesRow: { gap: Spacing.md },
  dishCard: { width: 150 },
  dishImageContainer: { position: 'relative', marginBottom: Spacing.sm },
  dishImage: { width: '100%', height: 130, borderRadius: Radius.card, backgroundColor: Colors.background },
  addBtn: { position: 'absolute', bottom: -12, start: -12, backgroundColor: Colors.primary, width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: Colors.white },
  dishPrice: { fontFamily: Typography.fontEnBold, fontSize: 15, color: Colors.textDark },
  dishName: { fontFamily: Typography.fontEnRegular, fontSize: 13, color: Colors.textMuted, marginTop: 2 },
});