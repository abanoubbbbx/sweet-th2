// src/screens/PasswordAuthScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';

export const PasswordAuthScreen = ({ navigation }: any) => {
  const { t, i18n } = useTranslation();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const isArabic = i18n.language.startsWith('ar');
  const flexDir = isArabic ? 'row-reverse' : 'row';
  const textAlign = isArabic ? 'right' : 'left';
  const alignItems = isArabic ? 'flex-end' : 'flex-start';

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <View style={[styles.header, { alignItems }]}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={24} color={Colors.primary} style={{ transform: [{ scaleX: isArabic ? -1 : 1 }] }} />
            </TouchableOpacity>
          </View>

          {/* Progress Bar (Full) */}
          <View style={[styles.progressContainer, { flexDirection: flexDir }]}>
            <View style={[styles.progressBar, styles.progressActive]} />
            <View style={[styles.progressBar, styles.progressActive]} />
          </View>

          <View style={{ alignItems, marginTop: Spacing.xxl }}>
            <Text style={[styles.title, { textAlign }]}>{t('auth.passTitle')}</Text>
            <Text style={[styles.subtitle, { textAlign }]}>{t('auth.passSubtitle')}</Text>
          </View>

          {/* Password Input */}
          <Text style={[styles.label, { textAlign }]}>{t('auth.passwordLabel')}</Text>
          <View style={[styles.inputContainer, { flexDirection: flexDir }]}>
            <TextInput
              style={[styles.input, { textAlign }]}
              placeholder="••••••"
              placeholderTextColor={Colors.textMuted}
              secureTextEntry={!showPass}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeIcon}>
              <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={22} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Confirm Password Input */}
          <Text style={[styles.label, { textAlign, marginTop: Spacing.lg }]}>{t('auth.confirmPasswordLabel')}</Text>
          <View style={[styles.inputContainer, { flexDirection: flexDir }]}>
            <TextInput
              style={[styles.input, { textAlign }]}
              placeholder="••••••"
              placeholderTextColor={Colors.textMuted}
              secureTextEntry={!showConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)} style={styles.eyeIcon}>
              <Ionicons name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={22} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={{ flex: 1 }} />

          {/* Save Button */}
          <TouchableOpacity 
            style={[styles.continueBtn, (!password || password !== confirmPassword) && { opacity: 0.5 }]}
            disabled={!password || password !== confirmPassword}
            onPress={() => navigation.navigate('RoleSelection')}
          >
            <Text style={styles.continueBtnText}>{t('auth.save')}</Text>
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
  label: { fontFamily: Typography.fontArSemiBold, fontSize: 14, color: Colors.textDark, marginTop: Spacing.xl, marginBottom: Spacing.sm },
  inputContainer: { alignItems: 'center', backgroundColor: Colors.background, borderRadius: Radius.card, paddingHorizontal: Spacing.md, height: 56 },
  input: { flex: 1, fontFamily: Typography.fontArRegular, fontSize: 16, color: Colors.textDark, height: '100%' },
  eyeIcon: { padding: Spacing.sm },
  continueBtn: { backgroundColor: Colors.primary, height: 56, borderRadius: Radius.pill, justifyContent: 'center', alignItems: 'center', marginTop: Spacing.xl },
  continueBtnText: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.white },
});