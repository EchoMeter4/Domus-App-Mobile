import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

// Simple bottom nav that mirrors DashboardScreen's nav behavior
// Tabs: Inicio (Dashboard/home), Pagos, Avisos, Amenidades, Perfil

const TABS = [
  { key: "Home", label: "Inicio", route: "Dashboard" },
  { key: "Payments", label: "Pagos", route: "Payments" },
  { key: "Notices", label: "Avisos", route: "Notices" },
  { key: "Amenities", label: "Amenidades", route: "Amenities" },
  { key: "Profile", label: "Perfil", route: "Profile" },
];

export default function BottomNav({ activeTab = "Home" }) {
  const navigation = useNavigation();

  const handlePress = (tab) => {
    if (!tab.route) return;
    // Avoid pushing again if we're already on that route
    if (navigation.getCurrentRoute?.()?.name === tab.route) return;
    navigation.navigate(tab.route);
  };

  return (
    <View style={styles.tabBar}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tabItem}
            onPress={() => handlePress(tab)}
          >
            <View style={isActive ? styles.tabIconActive : styles.tabIcon} />
            <Text style={isActive ? styles.tabLabelActive : styles.tabLabel}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 4,
  },
  tabIcon: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: "#9ca3af",
    marginBottom: 2,
  },
  tabIconActive: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: "#2563eb",
    marginBottom: 2,
  },
  tabLabel: { fontSize: 11, color: "#6b7280" },
  tabLabelActive: { fontSize: 11, color: "#2563eb", fontWeight: "600" },
});

