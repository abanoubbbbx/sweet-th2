import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { useCart, CartItem } from '../context/CartContext';

export const CartScreen = ({ navigation }: any) => {
  const { cartItems, addToCart, removeFromCart, getCartTotal, clearCart } = useCart();
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith('ar');
  const numberFont = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  // الوصفة السحرية
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  const deliveryFee = 15.0;
  const subtotal = getCartTotal();
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.header, { flexDirection: flexDir }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.textDark} style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('cart.title')}</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color={Colors.pinkLight} />
          <Text style={styles.emptyTitle}>{t('cart.empty')}</Text>
          <Text style={styles.emptySubtitle}>{t('cart.emptyDesc')}</Text>
          <TouchableOpacity style={styles.browseButton} onPress={() => navigation.navigate('MainTabs')}>
            <Text style={styles.browseButtonText}>{t('cart.browse')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, { flexDirection: flexDir }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textDark} style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('cart.title')}</Text>
        <TouchableOpacity onPress={clearCart}><Text style={styles.clearText}>{t('cart.clear')}</Text></TouchableOpacity>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item: CartItem) => item.menuItem.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: { item: CartItem }) => {
          const displayName = isArabic ? (item.menuItem.nameAr || item.menuItem.name) : item.menuItem.name;
          return (
            <View style={[styles.cartItemCard, { flexDirection: flexDir }]}>
              <Image source={{ uri: item.menuItem.imageUrl }} style={styles.itemImage} />
              <View style={[styles.itemDetails, { alignItems }]}>
                <Text style={[styles.itemName, { textAlign }]} numberOfLines={1}>{displayName}</Text>
                <Text style={[styles.itemPrice, { fontFamily: numberFont }]}>
                  {item.menuItem.price.toFixed(2)} {t('currency')}
                </Text>
              </View>
              <View style={[styles.quantityContainer, { flexDirection: flexDir }]}>
                <TouchableOpacity style={styles.qtyButton} onPress={() => removeFromCart(item.menuItem.id)}>
                  <Ionicons name="remove" size={16} color={Colors.primary} />
                </TouchableOpacity>
                <Text style={[styles.qtyText, { fontFamily: numberFont }]}>{item.quantity}</Text>
                <TouchableOpacity style={styles.qtyButton} onPress={() => addToCart(item.menuItem)}>
                  <Ionicons name="add" size={16} color={Colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.checkoutContainer}>
        <View style={[styles.summaryRow, { flexDirection: flexDir }]}><Text style={styles.summaryLabel}>{t('cart.subtotal')}</Text><Text style={[styles.summaryValue, { fontFamily: numberFont }]}>{subtotal.toFixed(2)} {t('currency')}</Text></View>
        <View style={[styles.summaryRow, { flexDirection: flexDir }]}><Text style={styles.summaryLabel}>{t('cart.deliveryFee')}</Text><Text style={[styles.summaryValue, { fontFamily: numberFont }]}>{deliveryFee.toFixed(2)} {t('currency')}</Text></View>
        <View style={styles.divider} />
        <View style={[styles.summaryRow, { flexDirection: flexDir }]}><Text style={styles.totalLabel}>{t('cart.total')}</Text><Text style={[styles.totalValue, { fontFamily: numberFont }]}>{total.toFixed(2)} {t('currency')}</Text></View>
        <TouchableOpacity style={styles.checkoutButton} onPress={() => { Alert.alert(t('cart.success')); clearCart(); navigation.navigate('MainTabs'); }}>
          <Text style={styles.checkoutButtonText}>{t('cart.checkout')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: Colors.background },
  backButton: { padding: Spacing.xs },
  headerTitle: { fontFamily: Typography.fontArBold, fontSize: 20, color: Colors.textDark },
  clearText: { fontFamily: Typography.fontArSemiBold, fontSize: 14, color: Colors.primary },
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  cartItemCard: { alignItems: 'center', backgroundColor: Colors.white, borderRadius: Radius.card, padding: Spacing.md, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border, gap: Spacing.md },
  itemImage: { width: 60, height: 60, borderRadius: Radius.card - 4, backgroundColor: Colors.tint },
  itemDetails: { flex: 1 },
  itemName: { fontFamily: Typography.fontArBold, fontSize: 16, color: Colors.textDark },
  itemPrice: { fontSize: 14, color: Colors.primary, marginTop: 4 },
  quantityContainer: { alignItems: 'center', backgroundColor: Colors.tint, borderRadius: Radius.pill, padding: 4 },
  qtyButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 1 },
  qtyText: { fontSize: 14, color: Colors.textDark, marginHorizontal: Spacing.sm },
  checkoutContainer: { backgroundColor: Colors.white, padding: Spacing.lg, borderTopLeftRadius: Radius.card, borderTopRightRadius: Radius.card, borderWidth: 1, borderColor: Colors.border, borderBottomWidth: 0, ...Shadows.card },
  summaryRow: { justifyContent: 'space-between', marginBottom: Spacing.sm },
  summaryLabel: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted },
  summaryValue: { fontSize: 14, color: Colors.textDark },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.sm },
  totalLabel: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.textDark },
  totalValue: { fontSize: 18, color: Colors.primary },
  checkoutButton: { backgroundColor: Colors.primary, height: 56, borderRadius: Radius.pill, justifyContent: 'center', alignItems: 'center', marginTop: Spacing.lg },
  checkoutButtonText: { fontFamily: Typography.fontArBold, fontSize: 16, color: Colors.white },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
  emptyTitle: { fontFamily: Typography.fontArBold, fontSize: 22, color: Colors.textDark, marginTop: Spacing.lg },
  emptySubtitle: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted, marginTop: Spacing.sm, textAlign: 'center' },
  browseButton: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderRadius: Radius.pill, marginTop: Spacing.xl },
  browseButtonText: { fontFamily: Typography.fontArBold, fontSize: 16, color: Colors.white },
});
