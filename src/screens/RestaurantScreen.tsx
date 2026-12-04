import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { mockRestaurants, mockMenuItems } from '../data/mockData';
import { MenuItem } from '../types/models';
import { MenuItemCard } from '../components/MenuItemCard';
import { useCart } from '../context/CartContext';

export const RestaurantScreen = ({ route, navigation }: any) => {
  const { restaurantId } = route.params;
  const { addToCart, getCartTotal, getCartCount } = useCart();
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith('ar');
  const numberFont = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  // الوصفة السحرية
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  const restaurant = mockRestaurants.find(r => r.id === restaurantId);
  const menuItems = mockMenuItems.filter(m => m.restaurantId === restaurantId);
  const cartCount = getCartCount();
  const cartTotal = getCartTotal();

  if (!restaurant) return null;

  const displayName = isArabic ? (restaurant.nameAr || restaurant.name) : restaurant.name;
  const displayCuisine = isArabic ? (restaurant.cuisineTypeAr || restaurant.cuisineType) : restaurant.cuisineType;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerImageContainer}>
        <Image source={{ uri: `https://picsum.photos/seed/${restaurant.id}/800/400` }} style={styles.headerImage} />
        <TouchableOpacity style={[styles.backButton, { left: isArabic ? 'auto' : Spacing.lg, right: isArabic ? Spacing.lg : 'auto' }]} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.textDark} style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }} />
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <View style={[styles.titleRow, { flexDirection: flexDir }]}>
          <Text style={[styles.restaurantName, { textAlign }]}>{displayName}</Text>
          <View style={[styles.ratingBadge, { flexDirection: flexDir }]}>
            <Ionicons name="star" size={14} color={Colors.textDark} />
            <Text style={[styles.ratingText, { fontFamily: numberFont }]}>{restaurant.rating}</Text>
          </View>
        </View>
        <Text style={[styles.cuisineText, { textAlign }]}>
          {displayCuisine} • {t('restaurant.time')} • {t('restaurant.freeDelivery')}
        </Text>
      </View>

      <View style={styles.menuContainer}>
        <Text style={[styles.menuTitle, { textAlign }]}>{t('restaurant.menu')}</Text>
        <FlatList
          data={menuItems}
          keyExtractor={(item: MenuItem) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: cartCount > 0 ? 120 : 40 }}
          renderItem={({ item }: { item: MenuItem }) => <MenuItemCard item={item} onAdd={() => addToCart(item)} />}
        />
      </View>

      {cartCount > 0 && (
        <View style={styles.floatingCartContainer}>
          <TouchableOpacity style={[styles.floatingCartButton, { flexDirection: flexDir }]} activeOpacity={0.9} onPress={() => navigation.navigate('Cart')}>
            <View style={styles.cartCountBadge}>
              <Text style={[styles.cartCountText, { fontFamily: numberFont }]}>{cartCount}</Text>
            </View>
            <Text style={styles.viewCartText}>{t('restaurant.viewCart')}</Text>
            <Text style={[styles.cartTotalText, { fontFamily: numberFont }]}>
              {cartTotal.toFixed(2)} {t('currency')}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerImageContainer: { position: 'relative', height: 200 },
  headerImage: { width: '100%', height: '100%', backgroundColor: Colors.tint },
  backButton: { position: 'absolute', top: Spacing.lg, backgroundColor: Colors.white, width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  infoContainer: { backgroundColor: Colors.white, padding: Spacing.lg, borderBottomLeftRadius: Radius.card, borderBottomRightRadius: Radius.card, borderWidth: 1, borderColor: Colors.border, borderTopWidth: 0, marginTop: -Radius.card, marginHorizontal: Spacing.lg, shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  titleRow: { justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xs },
  restaurantName: { fontFamily: Typography.fontArBold, fontSize: 22, color: Colors.textDark, flex: 1 },
  ratingBadge: { alignItems: 'center', backgroundColor: Colors.accentGold, paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: Radius.pill, gap: 4 },
  ratingText: { fontSize: 13, color: Colors.textDark },
  cuisineText: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted, width: '100%' },
  menuContainer: { flex: 1, padding: Spacing.lg },
  menuTitle: { fontFamily: Typography.fontArBold, fontSize: 20, color: Colors.textDark, marginBottom: Spacing.lg },
  floatingCartContainer: { position: 'absolute', bottom: Spacing.xl, left: Spacing.lg, right: Spacing.lg },
  floatingCartButton: { alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.primary, height: 56, borderRadius: Radius.pill, paddingHorizontal: Spacing.lg, shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  cartCountBadge: { backgroundColor: Colors.white, width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  cartCountText: { fontSize: 14, color: Colors.primary },
  viewCartText: { fontFamily: Typography.fontArSemiBold, fontSize: 16, color: Colors.white },
  cartTotalText: { fontSize: 16, color: Colors.white },
});
