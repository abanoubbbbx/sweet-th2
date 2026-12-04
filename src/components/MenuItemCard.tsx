import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { MenuItem } from '../types/models';
import { Colors, Typography, Spacing, Radius } from '../theme';

interface Props {
  item: MenuItem;
  onAdd?: () => void;
}

export const MenuItemCard = ({ item, onAdd }: Props) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith('ar');

  const displayName = isArabic ? (item.nameAr || item.name) : item.name;
  const displayDesc = isArabic ? (item.descriptionAr || item.description) : item.description;
  const priceFont = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  // الوصفة السحرية
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  return (
    <View style={[styles.card, { flexDirection: flexDir }]}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <View style={{ alignItems, width: '100%' }}>
          <Text style={[styles.name, { textAlign }]} numberOfLines={1}>{displayName}</Text>
          <Text style={[styles.description, { textAlign }]} numberOfLines={2}>{displayDesc}</Text>
        </View>
        <View style={[styles.footer, { flexDirection: flexDir }]}>
          <Text style={[styles.price, { fontFamily: priceFont }]}>
            {item.price.toFixed(2)} {t('currency')}
          </Text>
          <TouchableOpacity style={styles.addButton} onPress={onAdd}>
            <Ionicons name="add" size={20} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.white, borderRadius: Radius.card, borderWidth: 1, borderColor: Colors.border, padding: Spacing.md, marginBottom: Spacing.md, gap: Spacing.md },
  image: { width: 90, height: 90, borderRadius: Radius.card - 4, backgroundColor: Colors.tint },
  content: { flex: 1, justifyContent: 'space-between' },
  name: { fontFamily: Typography.fontArBold, fontSize: 16, color: Colors.textDark },
  description: { fontFamily: Typography.fontArRegular, fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  footer: { justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.sm },
  price: { fontSize: 15, color: Colors.primary },
  addButton: { backgroundColor: Colors.primary, width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
});