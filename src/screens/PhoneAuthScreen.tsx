// src/screens/PhoneAuthScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';

export const PhoneAuthScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  const [phone, setPhone] = useState('');

  const isArabic = i18n.language.startsWith('ar');
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* Header / Back Button */}
          <View style={[styles.header, { alignItems }]}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={24} color={Colors.primary} style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }} />
            </TouchableOpacity>
          </View>

          {/* Progress Bar */}
          <View style={[styles.progressContainer, { flexDirection: flexDir }]}>
            <View style={[styles.progressBar, styles.progressActive]} />
            <View style={styles.progressBar} />
          </View>

          {/* Titles */}
          <View style={{ alignItems, marginTop: Spacing.xxl }}>
            <Text style={[styles.title, { textAlign }]}>{t('auth.phoneTitle')}</Text>
            <Text style={[styles.subtitle, { textAlign }]}>{t('auth.phoneSubtitle')}</Text>
          </View>

          {/* Phone Input */}
          <View style={[styles.inputContainer, { flexDirection: flexDir }]}>
            <View style={[styles.countryCode, { flexDirection: flexDir }]}>
              <Text style={styles.flag}>🇪🇬</Text>
              <Text style={styles.code}>+20</Text>
            </View>
            <TextInput
              style={[styles.input, { textAlign }]}
              placeholder="012345678"
              placeholderTextColor={Colors.textMuted}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          {/* Terms */}
          <Text style={[styles.terms, { textAlign: 'center' }]}>
            {t('auth.terms')}
          </Text>

          <View style={{ flex: 1 }} />

          {/* Continue Button */}
          <TouchableOpacity 
            style={[styles.continueBtn, phone.length < 10 && { opacity: 0.5 }]}
            disabled={phone.length < 10}
            onPress={() => navigation.navigate('PasswordAuth')}
          >
            <Text style={styles.continueBtnText}>{t('auth.continue')}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  scrollContent: { padding: Spacing.lg, flexGrow: 1 },
  header: { marginBottom: Spacing.lg },
  backBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  progressContainer: { gap: 8 },
  progressBar: { flex: 1, height: 4, backgroundColor: Colors.border, borderRadius: 2 },
  progressActive: { backgroundColor: Colors.primary },
  title: { fontFamily: Typography.fontArBold, fontSize: 28, color: Colors.textDark, lineHeight: 40 },
  subtitle: { fontFamily: Typography.fontArRegular, fontSize: 14, color: Colors.textMuted, marginTop: Spacing.sm, lineHeight: 22 },
  inputContainer: { marginTop: Spacing.xxl, gap: Spacing.md },
  countryCode: { alignItems: 'center', backgroundColor: Colors.background, borderRadius: Radius.card, paddingHorizontal: Spacing.md, height: 56, gap: 8, borderWidth: 1, borderColor: Colors.border },
  flag: { fontSize: 20 },
  code: { fontFamily: Typography.fontArSemiBold, fontSize: 16, color: Colors.textDark },
  input: { flex: 1, height: 56, borderWidth: 2, borderColor: Colors.primary, borderRadius: Radius.card, paddingHorizontal: Spacing.md, fontFamily: Typography.fontArRegular, fontSize: 16, color: Colors.textDark },
  terms: { fontFamily: Typography.fontArRegular, fontSize: 12, color: Colors.textMuted, marginTop: Spacing.xl, lineHeight: 20 },
  continueBtn: { backgroundColor: Colors.primary, height: 56, borderRadius: Radius.pill, justifyContent: 'center', alignItems: 'center', marginTop: Spacing.xl },
  continueBtnText: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.white },
});