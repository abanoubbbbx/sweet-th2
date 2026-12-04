import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { changeLanguage } from '../i18n';

export const RoleSelectionScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  const [selectedRole, setSelectedRole] = useState('merchant');
  const isArabic = i18n.language.startsWith('ar');

  // الوصفة السحرية
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  return (
    <SafeAreaView style={styles.container}>
      
      {/* زر اللغة: في العربي على الشمال، وفي الإنجليزي على اليمين */}
      <View style={[styles.topBar, { alignItems: isArabic ? 'flex-start' : 'flex-end' }]}>
        <TouchableOpacity
          style={[styles.langButton, { flexDirection: flexDir }]}
          onPress={() => changeLanguage(isArabic ? 'en' : 'ar')}
        >
          <Ionicons name="language-outline" size={18} color={Colors.primary} />
          <Text style={styles.langButtonText}>{isArabic ? 'EN' : 'AR'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={[styles.header, { alignItems }]}>
          <Text style={[styles.title, { textAlign }]}>{t('role.title')}</Text>
          <Text style={[styles.subtitle, { textAlign }]}>{t('role.subtitle')}</Text>
        </View>

        <View style={styles.cardsContainer}>
          
          <TouchableOpacity
            style={[styles.card, selectedRole === 'customer' && styles.cardActive]}
            onPress={() => setSelectedRole('customer')}
          >
            <View style={[styles.cardHeader, { flexDirection: flexDir }]}>
              <View style={[styles.iconContainer, selectedRole === 'customer' && styles.iconActive]}>
                <Ionicons name="cart-outline" size={24} color={selectedRole === 'customer' ? Colors.white : Colors.primary} />
              </View>
              <View style={[styles.radio, selectedRole === 'customer' && styles.radioActive]}>
                {selectedRole === 'customer' && <View style={styles.radioInner} />}
              </View>
            </View>
            <View style={{ alignItems, width: '100%' }}>
              <Text style={[styles.cardTitle, { textAlign }, selectedRole === 'customer' && styles.textActive]}>
                {t('role.customer')}
              </Text>
              <Text style={[styles.cardDesc, { textAlign }, selectedRole === 'customer' && styles.textActive]}>
                {t('role.customerDesc')}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, selectedRole === 'merchant' && styles.cardActive]}
            onPress={() => setSelectedRole('merchant')}
          >
            <View style={[styles.cardHeader, { flexDirection: flexDir }]}>
              <View style={[styles.iconContainer, { backgroundColor: selectedRole === 'merchant' ? 'rgba(255,255,255,0.2)' : Colors.tint }]}>
                <Ionicons name="restaurant-outline" size={24} color={selectedRole === 'merchant' ? Colors.white : Colors.primary} />
              </View>
              <View style={[styles.radio, selectedRole === 'merchant' && styles.radioActive]}>
                {selectedRole === 'merchant' && <View style={styles.radioInner} />}
              </View>
            </View>
            <View style={{ alignItems, width: '100%' }}>
              <Text style={[styles.cardTitle, { textAlign }, selectedRole === 'merchant' && styles.textActive]}>
                {t('role.merchant')}
              </Text>
              <Text style={[styles.cardDesc, { textAlign }, selectedRole === 'merchant' && styles.textActive]}>
                {t('role.merchantDesc')}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, selectedRole === 'driver' && styles.cardActive]}
            onPress={() => setSelectedRole('driver')}
          >
            <View style={[styles.cardHeader, { flexDirection: flexDir }]}>
              <View style={[styles.iconContainer, selectedRole === 'driver' && styles.iconActive]}>
                <Ionicons name="bicycle-outline" size={24} color={selectedRole === 'driver' ? Colors.white : Colors.primary} />
              </View>
              <View style={[styles.radio, selectedRole === 'driver' && styles.radioActive]}>
                {selectedRole === 'driver' && <View style={styles.radioInner} />}
              </View>
            </View>
            <View style={{ alignItems, width: '100%' }}>
              <Text style={[styles.cardTitle, { textAlign }, selectedRole === 'driver' && styles.textActive]}>
                {t('role.driver')}
              </Text>
              <Text style={[styles.cardDesc, { textAlign }, selectedRole === 'driver' && styles.textActive]}>
                {t('role.driverDesc')}
              </Text>
            </View>
          </TouchableOpacity>

        </View>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => {
            if (selectedRole === 'merchant') navigation.navigate('MerchantDashboard');
            else if (selectedRole === 'customer') navigation.navigate('CategorySelection');
            else navigation.navigate('MainTabs');
          }}
        >
          <Text style={styles.continueText}>{t('role.continue')}</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  topBar: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.md },
  langButton: { alignItems: 'center', backgroundColor: Colors.tint, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: Radius.pill, borderWidth: 1, borderColor: Colors.border, gap: 6 },
  langButtonText: { fontFamily: Typography.fontEnSemiBold, fontSize: 14, color: Colors.primary },
  scrollContent: { padding: Spacing.lg, paddingTop: 0, flexGrow: 1 },
  header: { marginVertical: Spacing.xl },
  title: { fontFamily: Typography.fontArBold, fontSize: 32, color: Colors.textDark, lineHeight: 45 },
  subtitle: { fontFamily: Typography.fontArRegular, fontSize: 16, color: Colors.textMuted, marginTop: Spacing.md },
  cardsContainer: { gap: Spacing.md, flex: 1 },
  card: { padding: Spacing.lg, borderRadius: Radius.card, backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.border },
  cardActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  cardHeader: { justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  iconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.tint, justifyContent: 'center', alignItems: 'center' },
  iconActive: { backgroundColor: 'rgba(255,255,255,0.2)' },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  radioActive: { borderColor: Colors.white },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.white },
  cardTitle: { fontFamily: Typography.fontArBold, fontSize: 20, color: Colors.textDark },
  cardDesc: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted, marginTop: Spacing.sm },
  textActive: { color: Colors.white },
  continueButton: { backgroundColor: Colors.primary, height: 56, borderRadius: Radius.pill, justifyContent: 'center', alignItems: 'center', marginTop: Spacing.xl },
  continueText: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.white },
});