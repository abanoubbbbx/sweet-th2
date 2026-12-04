// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';

// الشاشات
import { HomeScreen } from '../screens/HomeScreen';
import { RestaurantScreen } from '../screens/RestaurantScreen';
import { CartScreen } from '../screens/CartScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { RoleSelectionScreen } from '../screens/RoleSelectionScreen';
import { MerchantDashboardScreen } from '../screens/MerchantDashboardScreen';
import { CategorySelectionScreen } from '../screens/CategorySelectionScreen';
import { PhoneAuthScreen } from '../screens/PhoneAuthScreen';
import { PasswordAuthScreen } from '../screens/PasswordAuthScreen';
import { CategoryDetailsScreen } from '../screens/CategoryDetailsScreen';
import { DishDetailsScreen } from '../screens/DishDetailsScreen';

import { Colors, Typography } from '../theme';

export type RootStackParamList = {
  MainTabs: { screen?: string; params?: { category?: string } } | undefined;
  PhoneAuth: undefined;
  PasswordAuth: undefined;
  RoleSelection: undefined;
  CategorySelection: undefined;
  MerchantDashboard: undefined;
  Restaurant: { restaurantId: string };
  Cart: undefined;
  CategoryDetails: { categoryName: string; categoryKey: string };
  DishDetails: { dish: any; restaurantName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith('ar');
  const tabBarFont = isArabic ? Typography.fontArSemiBold : Typography.fontEnSemiBold;

  let tabs = [
    { name: 'Home', component: HomeScreen, label: t('tabs.home'), icon: 'home' },
    { name: 'Orders', component: OrdersScreen, label: t('tabs.orders'), icon: 'receipt' },
    { name: 'Profile', component: ProfileScreen, label: t('tabs.profile'), icon: 'person' },
  ];

  if (isArabic) {
    tabs = [...tabs].reverse();
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: { 
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
          borderTopWidth: 0,
          backgroundColor: Colors.white,
          borderRadius: 30,
          height: 70,
          paddingBottom: Platform.OS === 'ios' ? 20 : 10,
          paddingTop: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
        },
        tabBarLabelStyle: { 
          fontFamily: tabBarFont,
          fontSize: 11, 
          marginTop: 4,
        },
        tabBarIcon: ({ focused, color }) => {
          const tab = tabs.find(t => t.name === route.name);
          let iconName: any = tab ? (focused ? tab.icon : `${tab.icon}-outline`) : 'home';
          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      {tabs.map((tab) => (
        <Tab.Screen 
          key={tab.name}
          name={tab.name} 
          component={tab.component} 
          options={{ tabBarLabel: tab.label }} 
        />
      ))}
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="PhoneAuth" component={PhoneAuthScreen} />
        <Stack.Screen name="PasswordAuth" component={PasswordAuthScreen} />
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="CategorySelection" component={CategorySelectionScreen} />
        <Stack.Screen name="MerchantDashboard" component={MerchantDashboardScreen} />
        <Stack.Screen name="Restaurant" component={RestaurantScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="CategoryDetails" component={CategoryDetailsScreen} />
        <Stack.Screen name="DishDetails" component={DishDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};