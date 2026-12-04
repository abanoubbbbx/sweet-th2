// src/screens/DishDetailsScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { useCart } from '../context/CartContext';

export const DishDetailsScreen = ({ route, navigation }: any) => {
  const { dish, restaurantName } = route.params;
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const isArabic = i18n.language.startsWith('ar');
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const numberFont = isArabic ? Typography.fontArBold : Typography.fontEnBold;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) addToCart(dish);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      
      {/* Header Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: dish.imageUrl }} style={styles.image} />
        
        <View style={[styles.overlayHeader, { flexDirection: flexDir }]}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={22} color={Colors.primary} />
          </TouchableOpacity>
          <View style={[styles.rightIcons, { flexDirection: flexDir }]}>
            <TouchableOpacity style={styles.iconBtn}><Ionicons name="heart-outline" size={22} color={Colors.primary} /></TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Cart')}><Ionicons name="cart-outline" size={22} color={Colors.primary} /></TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { textAlign }]}>{isArabic ? dish.nameAr : dish.name}</Text>
        <Text style={[styles.restaurantName, { textAlign }]}>{restaurantName}</Text>

        <View style={styles.infoBox}>
          <Text style={[styles.infoTitle, { textAlign }]}>{t('categoryDetails.dishDetails')}</Text>
          <Text style={[styles.infoDesc, { textAlign }]}>{isArabic ? dish.descriptionAr : dish.description}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={[styles.infoTitle, { textAlign }]}>{t('categoryDetails.prepTime')}</Text>
          <View style={[styles.timeRow, { flexDirection: flexDir }]}>
            <Ionicons name="time-outline" size={18} color={Colors.textMuted} />
            <Text style={styles.timeText}>2 {t('categoryDetails.hours')}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={[styles.bottomBar, { flexDirection: flexDir }]}>
        <View style={[styles.quantityContainer, { flexDirection: flexDir }]}>
          <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.qtyBtn}><Ionicons name="remove" size={20} color={Colors.textMuted} /></TouchableOpacity>
          <Text style={[styles.qtyText, { fontFamily: numberFont }]}>{quantity}</Text>
          <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={styles.qtyBtn}><Ionicons name="add" size={20} color={Colors.primary} /></TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.addButton, { flexDirection: flexDir }]} onPress={handleAdd}>
          <Text style={styles.addText}>{t('categoryDetails.add')}</Text>
          <Text style={[styles.priceText, { fontFamily: numberFont }]}>{(dish.price * quantity).toFixed(0)} {t('currency')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  imageContainer: { height: 320, position: 'relative' },
  image: { width: '100%', height: '100%', backgroundColor: Colors.background },
  
  overlayHeader: { position: 'absolute', top: Spacing.lg, left: Spacing.lg, right: Spacing.lg, justifyContent: 'space-between', alignItems: 'center' },
  rightIcons: { gap: Spacing.sm },
  iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },

  content: { padding: Spacing.lg, paddingBottom: 120 },
  title: { fontFamily: Typography.fontEnBold, fontSize: 24, color: Colors.textDark, marginBottom: Spacing.xs, lineHeight: 32 },
  restaurantName: { fontFamily: Typography.fontEnRegular, fontSize: 16, color: Colors.textMuted, marginBottom: Spacing.xl },

  infoBox: { backgroundColor: '#F9F9F9', borderRadius: Radius.card, padding: Spacing.xl, marginBottom: Spacing.md },
  infoTitle: { fontFamily: Typography.fontEnBold, fontSize: 16, color: Colors.textDark, marginBottom: Spacing.sm },
  infoDesc: { fontFamily: Typography.fontEnRegular, fontSize: 14, color: Colors.textMuted, lineHeight: 22 },
  timeRow: { alignItems: 'center', gap: 6 },
  timeText: { fontFamily: Typography.fontEnRegular, fontSize: 14, color: Colors.textMuted },

  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: Colors.white, padding: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.border, gap: Spacing.md, paddingBottom: 30 },
  quantityContainer: { alignItems: 'center', borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.card, height: 56, paddingHorizontal: Spacing.sm },
  qtyBtn: { padding: Spacing.md },
  qtyText: { fontSize: 18, color: Colors.textDark, width: 30, textAlign: 'center' },
  
  addButton: { flex: 1, backgroundColor: Colors.primary, height: 56, borderRadius: Radius.card, justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg },
  addText: { fontFamily: Typography.fontEnBold, fontSize: 18, color: Colors.white },
  priceText: { fontSize: 18, color: Colors.white },
});