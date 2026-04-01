import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";import DashboardScreen from '../screens/DashboardScreen';
import PaymentsScreen from '../screens/PaymentsScreen';
import NoticesScreen from '../screens/NoticesScreen';
import AmenitiesScreen from '../screens/AmenitiesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ServicesScreen from '../screens/ServiciosScreen';
import DetalleAvisoScreen from '../screens/DetalleAvisoScreen';
import AusenciaScreen from '../screens/AusenciaScreen';
import VisitaScreen from '../screens/RegistroVisitaScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardMain" component={DashboardScreen} />
      <Stack.Screen name="Services" component={ServicesScreen} />
      <Stack.Screen name="AbsenceReport" component={AusenciaScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="ProgramVisit" component={VisitaScreen} />
    </Stack.Navigator>
  );
}

function PaymentsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PaymentsMain" component={PaymentsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

function NoticesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="NoticesMain" component={NoticesScreen} />
      <Stack.Screen name="DetalleAviso" component={DetalleAvisoScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

function AmenitiesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AmenitiesMain" component={AmenitiesScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

export default function AppTabs() {
  const insets = useSafeAreaInsets();

  const getTabBarStyle = (route) => {
    const routeName = getFocusedRouteNameFromRoute(route) ?? '';
    // Hide tab bar when Profile or DetalleAviso is the active screen in any stack
    if (routeName === 'Profile' || routeName === 'DetalleAviso') {
      return { display: 'none' };
    }
    return {
      position: 'absolute',
      height: 60 + insets.bottom,
      paddingBottom: Math.max(insets.bottom, 6),
      paddingTop: 6,
      borderTopWidth: 1,
      borderTopColor: '#e5e7eb',
      backgroundColor: '#ffffff',
    };
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: getTabBarStyle(route),
        tabBarLabelStyle: {
          fontSize: 11,
          marginBottom: 2,
        },
        tabBarIconStyle: {
          marginTop: 2,
        },
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          switch (route.name) {
            case 'DashboardTab':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'PaymentsTab':
              iconName = focused ? 'card' : 'card-outline';
              break;
            case 'NoticesTab':
              iconName = focused ? 'megaphone' : 'megaphone-outline';
              break;
            case 'AmenitiesTab':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="DashboardTab"
        component={DashboardStack}
        options={{ tabBarLabel: 'Inicio' }}
      />
      <Tab.Screen
        name="PaymentsTab"
        component={PaymentsStack}
        options={{ tabBarLabel: 'Pagos' }}
      />
      <Tab.Screen
        name="NoticesTab"
        component={NoticesStack}
        options={{ tabBarLabel: 'Avisos' }}
      />
      <Tab.Screen
        name="AmenitiesTab"
        component={AmenitiesStack}
        options={{ tabBarLabel: 'Amenidades' }}
      />
    </Tab.Navigator>
  );
}
