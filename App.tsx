// App.tsx
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppNavigator } from './src/navigation/AppNavigator';
import { CartProvider } from './src/context/CartContext';
import { Colors } from './src/theme';

import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { Cairo_400Regular, Cairo_600SemiBold, Cairo_700Bold } from '@expo-google-fonts/cairo';

import { loadSavedLanguage } from './src/i18n';

export default function App() {
  const [appReady, setAppReady] = useState(false);
  
  let [fontsLoaded] = useFonts({
    Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold,
    Cairo_400Regular, Cairo_600SemiBold, Cairo_700Bold,
  });

  useEffect(() => {
    const prepareApp = async () => {
      if (fontsLoaded) {
        await loadSavedLanguage();
        setAppReady(true);
      }
    };
    prepareApp();
  }, [fontsLoaded]);

  if (!appReady) {
    return <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />;
  }

  return (
    <SafeAreaProvider>
      <CartProvider>
        <StatusBar style="dark" />
        <View style={Platform.OS === 'web' ? styles.webContainer : styles.mobileContainer}>
          <AppNavigator />
        </View>
      </CartProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1, backgroundColor: Colors.background },
  mobileContainer: { flex: 1 },
  webContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 800, // عرض أقصى للشاشة على الويب
    alignSelf: 'center',
    backgroundColor: Colors.background,
    boxShadow: '0px 0px 20px rgba(0,0,0,0.1)', // ظل خفيف للويب
  },
});