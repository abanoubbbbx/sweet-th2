// src/screens/MerchantDashboardScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';

export const MerchantDashboardScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();

  // الوصفة السحرية
  const isArabic = i18n.language.startsWith('ar');
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';
  const numberFont = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={[styles.header, { flexDirection: flexDir }]}>
          <View style={[styles.headerIcons, { flexDirection: flexDir }]}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="chatbubble-outline" size={20} color={Colors.textDark} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="star-outline" size={20} color={Colors.textDark} />
            </TouchableOpacity>
          </View>
          <Text style={[styles.greeting, { textAlign }]}>{t('merchant.greeting')}</Text>
        </View>

        {/* Status Banner */}
        <View style={[styles.statusBanner, { flexDirection: flexDir }]}>
          <Ionicons name="time-outline" size={24} color={Colors.accentGold} />
          <View style={styles.bannerTextContainer}>
            <Text style={[styles.bannerTitle, { textAlign }]}>{t('merchant.statusTitle')}</Text>
            <Text style={[styles.bannerDesc, { textAlign }]}>{t('merchant.statusDesc')}</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={[styles.statsRow, { flexDirection: flexDir }]}>
          <View style={[styles.statCard, styles.statCardPrimary]}>
            <Text style={[styles.statTitlePrimary, { textAlign }]}>{t('merchant.totalSales')}</Text>
            <Text style={[styles.statValuePrimary, { textAlign, fontFamily: numberFont }]}>
              0 {t('currency')}
            </Text>
          </View>
          <View style={[styles.statCard, styles.statCardSecondary]}>
            <Text style={[styles.statTitleSecondary, { textAlign }]}>{t('merchant.completedOrders')}</Text>
            <Text style={[styles.statValueSecondary, { textAlign, fontFamily: numberFont }]}>
              0
            </Text>
          </View>
        </View>

        {/* Orders Section */}
        <View style={styles.ordersSection}>
          <View style={[styles.sectionHeader, { flexDirection: flexDir }]}>
            <Text style={[styles.sectionTitle, { textAlign }]}>{t('merchant.ordersTitle')}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{t('merchant.ordersCount')}</Text>
            </View>
          </View>

          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>{t('merchant.noOrders')}</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  scrollContent: { padding: Spacing.lg, flexGrow: 1 },
  
  header: { justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xl, marginTop: Spacing.md },
  headerIcons: { gap: Spacing.sm },
  iconButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center' },
  greeting: { fontFamily: Typography.fontArBold, fontSize: 24, color: Colors.textDark },
  
  statusBanner: { backgroundColor: '#FFF9E6', padding: Spacing.md, borderRadius: Radius.card, borderWidth: 1, borderColor: '#FFE8A1', marginBottom: Spacing.xl, gap: Spacing.md },
  bannerTextContainer: { flex: 1 },
  bannerTitle: { fontFamily: Typography.fontArBold, fontSize: 14, color: '#B27B00', marginBottom: 4 },
  bannerDesc: { fontFamily: Typography.fontArRegular, fontSize: 12, color: '#B27B00', lineHeight: 20 },
  
  statsRow: { gap: Spacing.md, marginBottom: Spacing.xxl },
  statCard: { flex: 1, padding: Spacing.lg, borderRadius: Radius.card, height: 120, justifyContent: 'center' },
  statCardPrimary: { backgroundColor: Colors.primary, ...Shadows.card },
  statCardSecondary: { backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.border },
  statTitlePrimary: { fontFamily: Typography.fontArSemiBold, fontSize: 14, color: Colors.white, marginBottom: Spacing.sm },
  statValuePrimary: { fontSize: 28, color: Colors.white },
  statTitleSecondary: { fontFamily: Typography.fontArSemiBold, fontSize: 14, color: Colors.textMuted, marginBottom: Spacing.sm },
  statValueSecondary: { fontSize: 28, color: Colors.textDark },
  
  ordersSection: { flex: 1 },
  sectionHeader: { justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  sectionTitle: { fontFamily: Typography.fontArBold, fontSize: 20, color: Colors.textDark },
  badge: { backgroundColor: Colors.primary, paddingHorizontal: Spacing.md, paddingVertical: 4, borderRadius: Radius.pill },
  badgeText: { fontFamily: Typography.fontArSemiBold, fontSize: 12, color: Colors.white },
  
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 40 },
  emptyText: { fontFamily: Typography.fontArRegular, fontSize: 16, color: Colors.textMuted },
});