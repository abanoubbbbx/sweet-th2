// src/screens/CategorySelectionScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';

interface CategoryItem {
  id: string;
  key: string;
  icon: string;
  color: string;
}

const CATEGORIES: CategoryItem[] = [
  { id: 'Cakes', key: 'cakes', icon: 'cafe', color: '#C10562' },
  { id: 'Ice Cream', key: 'iceCream', icon: 'ice-cream', color: '#F4B942' },
  { id: 'Donuts', key: 'donuts', icon: 'ellipse', color: '#A20452' },
  { id: 'Arabic Sweets', key: 'arabicSweets', icon: 'star', color: '#7A0340' },
];

export const CategorySelectionScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  // الوصفة السحرية
  const isArabic = i18n.language.startsWith('ar');
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, { alignItems }]}>
        <Text style={[styles.title, { textAlign }]}>{t('categoryScreen.title')}</Text>
        <Text style={[styles.subtitle, { textAlign }]}>{t('categoryScreen.subtitle')}</Text>
      </View>

      <FlatList
        data={CATEGORIES}
        keyExtractor={(item: CategoryItem) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        // هنا بنجبر الصف يمشي من اليمين لليسار في العربي
        columnWrapperStyle={[styles.row, { flexDirection: flexDir }]}
        renderItem={({ item }: { item: CategoryItem }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: item.color }]}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Home', params: { category: item.id } })}
          >
            <Ionicons name={item.icon as any} size={40} color={Colors.white} />
            <Text style={[styles.cardTitle, { textAlign }]}>{t(`categories.${item.key}`)}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.xl },
  title: { fontFamily: Typography.fontArBold, fontSize: 28, color: Colors.textDark },
  subtitle: { fontFamily: Typography.fontArRegular, fontSize: 16, color: Colors.textMuted, marginTop: Spacing.sm },
  listContent: { paddingHorizontal: Spacing.lg },
  row: { justifyContent: 'space-between', marginBottom: Spacing.md },
  card: {
    width: '48%', height: 140, borderRadius: Radius.card, padding: Spacing.lg,
    justifyContent: 'center', alignItems: 'center', ...Shadows.card,
  },
  cardTitle: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.white, marginTop: Spacing.sm },
});
