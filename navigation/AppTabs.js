import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import DashboardScreen from '../screens/DashboardScreen';
import PaymentsScreen from '../screens/PaymentsScreen';
import NoticesScreen from '../screens/NoticesScreen';
import AmenitiesScreen from '../screens/AmenitiesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route, navigation }) => ({
        headerShown: true,
        header: ({ route: headerRoute }) => {
          // Use a native-looking header with a back arrow for Profile
          const isProfile = headerRoute.name === 'Profile';
          const canGoBack = navigation.canGoBack();

          return (
            <React.Fragment>
              {/* Simple header bar with optional back arrow and title */}
              <div
                style={{
                  height: 56,
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  display: 'flex',
                  backgroundColor: '#ffffff',
                  borderBottomWidth: 1,
                  borderBottomColor: '#e5e7eb',
                }}
              >
                {isProfile && canGoBack && (
                  <button
                    onClick={() => navigation.goBack()}
                    style={{ marginRight: 12, background: 'transparent', border: 'none' }}
                  >
                    <Ionicons name="chevron-back" size={22} color="#111827" />
                  </button>
                )}
                <span style={{ fontSize: 18, fontWeight: 600, color: '#111827' }}>
                  {isProfile ? 'Mi Perfil' : headerRoute.name}
                </span>
              </div>
            </React.Fragment>
          );
        },
        tabBarStyle: {
          position: 'absolute',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;

          switch (route.name) {
            case 'Dashboard':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Payments':
              iconName = focused ? 'card' : 'card-outline';
              break;
            case 'Notices':
              iconName = focused ? 'megaphone' : 'megaphone-outline';
              break;
            case 'Amenities':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#9ca3af',
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarLabel: 'Inicio', headerShown: false }}
      />
      <Tab.Screen
        name="Payments"
        component={PaymentsScreen}
        options={{ tabBarLabel: 'Pagos', headerShown: false }}
      />
      <Tab.Screen
        name="Notices"
        component={NoticesScreen}
        options={{ tabBarLabel: 'Avisos', headerShown: false }}
      />
      <Tab.Screen
        name="Amenities"
        component={AmenitiesScreen}
        options={{ tabBarLabel: 'Amenidades', headerShown: false }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarButton: () => null, tabBarStyle: { display: 'none' } }}
      />
    </Tab.Navigator>
  );
}
