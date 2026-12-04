import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { mockOrders, mockRestaurants } from '../data/mockData';
import { Order } from '../types/models';

export const OrdersScreen = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith('ar');

  // الوصفة السحرية
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  const numberFont = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={[styles.header, { alignItems }]}>
        <Text style={[styles.headerTitle, { textAlign }]}>{t('orders.title')}</Text>
      </View>
      <FlatList
        data={mockOrders}
        keyExtractor={(item: Order) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: { item: Order }) => {
          const restaurant = mockRestaurants.find(r => r.id === item.restaurantId);
          const restaurantName = isArabic
            ? (restaurant?.nameAr || restaurant?.name || 'مطعم')
            : (restaurant?.name || 'Restaurant');

          const statusText = t(`orders.${item.status}`);

          return (
            <View style={styles.orderCard}>
              <View style={[styles.orderHeader, { flexDirection: flexDir }]}>
                <Text style={[styles.restaurantName, { textAlign }]}>{restaurantName}</Text>
                <View style={[styles.statusBadge, { backgroundColor: item.status === 'delivered' ? Colors.tint : Colors.accentGold }]}>
                  <Text style={[styles.statusText, { color: item.status === 'delivered' ? Colors.primary : Colors.textDark }]}>
                    {statusText}
                  </Text>
                </View>
              </View>
              <Text style={[styles.orderDate, { textAlign }]}>
                {new Date(item.createdAt).toLocaleDateString(isArabic ? 'ar-EG' : 'en-US')}
              </Text>
              <View style={styles.divider} />
              <View style={[styles.orderFooter, { flexDirection: flexDir }]}>
                <Text style={[styles.orderTotal, { textAlign }]}>
                  {t('orders.total')}: <Text style={[styles.boldText, { fontFamily: numberFont }]}>{item.totalAmount.toFixed(2)} {t('currency')}</Text>
                </Text>
                <TouchableOpacity style={styles.reorderButton}>
                  <Text style={styles.reorderText}>{t('orders.reorder')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.lg, paddingBottom: Spacing.md },
  headerTitle: { fontFamily: Typography.fontArBold, fontSize: 24, color: Colors.textDark },
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  orderCard: { backgroundColor: Colors.white, borderRadius: Radius.card, padding: Spacing.lg, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadows.card },
  orderHeader: { justifyContent: 'space-between', alignItems: 'center' },
  restaurantName: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.textDark, flex: 1 },
  statusBadge: { paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: Radius.pill },
  statusText: { fontFamily: Typography.fontArBold, fontSize: 10 },
  orderDate: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted, marginTop: 4 },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md },
  orderFooter: { justifyContent: 'space-between', alignItems: 'center' },
  orderTotal: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted, flex: 1 },
  boldText: { color: Colors.textDark },
  reorderButton: { backgroundColor: Colors.tint, paddingHorizontal: Spacing.md, paddingVertical: 6, borderRadius: Radius.pill },
  reorderText: { fontFamily: Typography.fontArSemiBold, fontSize: 12, color: Colors.primary },
});
