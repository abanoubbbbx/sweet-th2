// src/components/RestaurantCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Restaurant } from '../types/models';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';

interface Props {
  restaurant: Restaurant;
  onPress?: () => void;
}

export const RestaurantCard = ({ restaurant, onPress }: Props) => {
  const { t, i18n } = useTranslation();
  
  // نستخدم startsWith عشان نضمن قراءة ar-EG بشكل صحيح
  const isArabic = i18n.language.startsWith('ar');

  const displayName = isArabic ? (restaurant.nameAr || restaurant.name) : restaurant.name;
  const displayCuisine = isArabic ? (restaurant.cuisineTypeAr || restaurant.cuisineType) : restaurant.cuisineType;
  const ratingFont = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  // الكود الشرطي الصريح
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      <Image source={{ uri: `https://picsum.photos/seed/${restaurant.id}/400/200` }} style={styles.image} />
      
      <View style={styles.content}>
        {/* صف الاسم والتقييم */}
        <View style={[styles.headerRow, { flexDirection: flexDir }]}>
          <Text style={[styles.name, { textAlign }]} numberOfLines={1}>{displayName}</Text>
          <View style={[styles.ratingBadge, { flexDirection: flexDir }]}>
            <Ionicons name="star" size={12} color={Colors.textDark} />
            <Text style={[styles.ratingText, { fontFamily: ratingFont }]}>{restaurant.rating}</Text>
          </View>
        </View>
        
        {/* نوع المطبخ */}
        <Text style={[styles.cuisine, { textAlign }]}>
          {displayCuisine} • {t('restaurant.time')}
        </Text>
        
        {/* صف التوصيل والحالة */}
        <View style={[styles.footerRow, { flexDirection: flexDir }]}>
          <View style={[styles.deliveryInfo, { flexDirection: flexDir }]}>
            <Ionicons name="bicycle-outline" size={16} color={Colors.primary} />
            <Text style={styles.deliveryText}>{t('restaurant.freeDelivery')}</Text>
          </View>
          <Text style={[styles.status, { color: restaurant.isOpen ? Colors.primary : Colors.textMuted }]}>
            {restaurant.isOpen ? t('restaurant.open') : t('restaurant.closed')}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.white, borderRadius: Radius.card, borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.lg, overflow: 'hidden', ...Shadows.card, flex: 1 },
  image: { width: '100%', aspectRatio: 16 / 9, backgroundColor: Colors.tint },
  content: { padding: Spacing.lg },
  headerRow: { justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xs },
  name: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.textDark, flex: 1 },
  ratingBadge: { alignItems: 'center', backgroundColor: Colors.accentGold, paddingHorizontal: Spacing.sm, paddingVertical: 2, borderRadius: Radius.pill, gap: 4 },
  ratingText: { fontSize: 12, color: Colors.textDark },
  cuisine: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted, marginBottom: Spacing.md, width: '100%' },
  footerRow: { justifyContent: 'space-between', alignItems: 'center' },
  deliveryInfo: { alignItems: 'center', gap: 4 },
  deliveryText: { fontFamily: Typography.fontArSemiBold, fontSize: 13, color: Colors.primary },
  status: { fontFamily: Typography.fontArBold, fontSize: 13 },
});