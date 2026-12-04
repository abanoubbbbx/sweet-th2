// src/components/LocationModal.tsx
import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Colors, Typography, Spacing, Radius } from '../theme';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const LocationModal = ({ visible, onClose }: Props) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const textStyle = {
    textAlign: (isArabic ? 'right' : 'left') as 'right' | 'left',
    writingDirection: (isArabic ? 'rtl' : 'ltr') as 'rtl' | 'ltr',
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={Colors.textDark} />
            </TouchableOpacity>
            <Text style={styles.title}>{t('location.title')}</Text>
          </View>

          {/* Current Location Option (Selected) */}
          <TouchableOpacity style={styles.activeOption} onPress={onClose}>
            <View style={styles.iconContainer}>
              <Ionicons name="locate" size={24} color={Colors.primary} />
            </View>
            <View style={styles.optionText}>
              <Text style={[styles.optionTitle, textStyle]}>{t('location.current')}</Text>
              <Text style={[styles.optionDesc, textStyle]}>{t('location.currentDesc')}</Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />
          </TouchableOpacity>

          {/* Another Location Option */}
          <TouchableOpacity style={styles.option} onPress={onClose}>
            <View style={[styles.iconContainer, { backgroundColor: Colors.background }]}>
              <Ionicons name="location-outline" size={24} color={Colors.textMuted} />
            </View>
            <View style={styles.optionText}>
              <Text style={[styles.optionTitle, textStyle]}>{t('location.another')}</Text>
              <Text style={[styles.optionDesc, textStyle]}>{t('location.anotherDesc')}</Text>
            </View>
            <Ionicons name={isArabic ? "chevron-back" : "chevron-forward"} size={20} color={Colors.textMuted} />
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContainer: { 
    backgroundColor: Colors.white, 
    borderTopLeftRadius: 24, borderTopRightRadius: 24, 
    padding: Spacing.lg, paddingBottom: Spacing.xxl 
  },
  header: { 
    flexDirection: 'row-reverse', // تم تصحيح الخطأ هنا (حذف التكرار)
    alignItems: 'center', 
    justifyContent: 'space-between', 
    marginBottom: Spacing.xl 
  },
  closeBtn: { backgroundColor: Colors.background, padding: 8, borderRadius: 20 },
  title: { fontFamily: Typography.fontArBold, fontSize: 18, color: Colors.textDark },
  activeOption: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: Colors.tint, borderWidth: 1, borderColor: Colors.primary, 
    padding: Spacing.md, borderRadius: Radius.card, marginBottom: Spacing.md 
  },
  option: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.border, 
    padding: Spacing.md, borderRadius: Radius.card 
  },
  iconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  optionText: { flex: 1, marginHorizontal: Spacing.md },
  optionTitle: { fontFamily: Typography.fontArBold, fontSize: 16, color: Colors.textDark },
  optionDesc: { fontFamily: Typography.fontArRegular, fontSize: 13, color: Colors.textMuted, marginTop: 4 },
});