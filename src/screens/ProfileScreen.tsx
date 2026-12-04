// src/screens/ProfileScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';
import { mockUsers } from '../data/mockData';
import { changeLanguage } from '../i18n';

export const ProfileScreen = () => {
  const { t, i18n } = useTranslation();
  const user = mockUsers[0];
  
  // الوصفة السحرية
  const isArabic = i18n.language.startsWith('ar');
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      
      {/* Header */}
      <View style={[styles.header, { alignItems }]}>
        <Text style={[styles.headerTitle, { textAlign }]}>{t('profile.title')}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Avatar & Info */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
          <Text style={[styles.userName, { textAlign: 'center' }]}>{user.name}</Text>
          <Text style={[styles.userEmail, { textAlign: 'center' }]}>{user.email}</Text>
        </View>

        {/* Contact Details */}
        <View style={styles.infoCard}>
          <View style={[styles.infoRow, { flexDirection: flexDir }]}>
            <Ionicons name="call-outline" size={20} color={Colors.primary} />
            <Text style={[styles.infoText, { textAlign }]}>{user.phone}</Text>
          </View>
          <View style={styles.divider} />
          <View style={[styles.infoRow, { flexDirection: flexDir }]}>
            <Ionicons name="location-outline" size={20} color={Colors.primary} />
            <Text style={[styles.infoText, { textAlign }]}>{user.address}</Text>
          </View>
        </View>

        {/* Language Switcher */}
        <TouchableOpacity 
          style={[styles.langButton, { flexDirection: flexDir }]} 
          onPress={() => changeLanguage(isArabic ? 'en' : 'ar')}
        >
          <Ionicons name="language-outline" size={20} color={Colors.primary} />
          <Text style={[styles.langText, { textAlign }]}>{t('profile.switchLang')}</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>{t('profile.logout')}</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.lg, paddingBottom: Spacing.md },
  headerTitle: { fontFamily: Typography.fontArBold, fontSize: 24, color: Colors.textDark },
  content: { paddingHorizontal: Spacing.lg },
  
  avatarContainer: { alignItems: 'center', marginVertical: Spacing.xl },
  avatarPlaceholder: { 
    width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, 
    justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.md 
  },
  avatarText: { fontFamily: Typography.fontEnBold, fontSize: 32, color: Colors.white },
  userName: { fontFamily: Typography.fontArBold, fontSize: 22, color: Colors.textDark },
  userEmail: { fontFamily: Typography.fontEnRegular, fontSize: 14, color: Colors.textMuted, marginTop: 4 },
  
  infoCard: { 
    backgroundColor: Colors.white, borderRadius: Radius.card, padding: Spacing.lg, 
    borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.md 
  },
  infoRow: { alignItems: 'center', gap: Spacing.md },
  infoText: { fontFamily: Typography.fontArRegular, fontSize: 15, color: Colors.textDark, flex: 1 },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md },
  
  langButton: { 
    backgroundColor: Colors.white, borderRadius: Radius.card, padding: Spacing.lg, 
    borderWidth: 1, borderColor: Colors.border, marginBottom: Spacing.xl, alignItems: 'center', gap: Spacing.md 
  },
  langText: { fontFamily: Typography.fontArSemiBold, fontSize: 15, color: Colors.primary, flex: 1 },
  
  logoutButton: { 
    borderWidth: 1, borderColor: Colors.primary, borderRadius: Radius.pill, 
    height: 50, justifyContent: 'center', alignItems: 'center' 
  },
  logoutText: { fontFamily: Typography.fontArBold, fontSize: 16, color: Colors.primary },
});