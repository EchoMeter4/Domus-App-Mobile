import React, {useState} from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
  Image,
} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {SafeAreaView} from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const AMENITY_RESERVATION_SCREEN = null;

export default function AmenitiesScreen() {
  const navigation = useNavigation();
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");

  const navOrAlert = (screenConst, label) => {
    if (!screenConst) {
      Alert.alert("Navigation", `Navigate to ${label} screen`);
      return;
    }
    navigation.navigate(screenConst);
  };

  const handleReserve = name => {
    Alert.alert("Reservar", `Iniciar reserva para: ${name}`);
    navOrAlert(AMENITY_RESERVATION_SCREEN, name);
  };

  const renderChip = label => (
      <TouchableOpacity
          key={label}
          style={[
            styles.chip,
            category === label && styles.chipActive,
          ]}
          onPress={() => setCategory(label)}
      >
        <View style={styles.chipContent}>
          {label === 'Disponible' && (
            <Ionicons name="checkmark-circle" size={14} color="#22c55e" style={{ marginRight: 6 }} />
          )}
          {label === 'Ocupado' && (
            <Ionicons name="close-circle" size={14} color="#ef4444" style={{ marginRight: 6 }} />
          )}
          <Text
              style={[
                styles.chipText,
                category === label && styles.chipTextActive,
              ]}
          >
            {label}
          </Text>
        </View>
      </TouchableOpacity>
  );

  const renderAmenity = (id, name, hours, imgUrl) => (
      <View key={id} style={styles.amenityCard}>
        <Image source={{uri: imgUrl}} style={styles.amenityImage}/>
        <Text style={styles.amenityName}>{name}</Text>
        <Text style={styles.amenityHours}>{hours}</Text>
        <TouchableOpacity
            style={styles.reserveButton}
            onPress={() => handleReserve(name)}
        >
          <Ionicons name="calendar" size={16} color="#ffffff" style={{ marginRight: 6 }} />
          <Text style={styles.reserveButtonText}>Reservar</Text>
        </TouchableOpacity>
      </View>
  );

  return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
          >
            <View style={styles.titleWrapper}>
              <Text style={styles.screenTitle}>Amenidades</Text>
            </View>

            <TextInput
                style={styles.searchInput}
                placeholder="Buscar amenidades..."
                placeholderTextColor="#9ca3af"
                value={query}
                onChangeText={setQuery}
            />

            <View style={styles.chipsRow}>
              {["Todos", "Disponible", "Ocupado"].map(renderChip)}
            </View>

            <View style={styles.grid}>
              {renderAmenity(
                  1,
                  "Alberca",
                  "6:00 AM - 10:00 PM",
                  "https://i.imgur.com/fz7KPvC.jpeg",
              )}
              {renderAmenity(
                  2,
                  "Gimnasio",
                  "5:00 AM - 11:00 PM",
                  "https://i.imgur.com/te5G5G3.jpeg",
              )}
              {renderAmenity(
                  3,
                  "Salón de Eventos",
                  "8:00 AM - 12:00 AM",
                  "https://i.imgur.com/wbI3k0J.jpeg",
              )}
              {renderAmenity(
                  4,
                  "Área de Juegos",
                  "6:00 AM - 8:00 PM",
                  "https://i.imgur.com/4pYylgp.jpeg",
              )}
              {renderAmenity(
                  5,
                  "Cancha de Tenis",
                  "6:00 AM - 10:00 PM",
                  "https://i.imgur.com/Kk9w7dl.jpeg",
              )}
              {renderAmenity(
                  6,
                  "Área de Asadores",
                  "8:00 AM - 10:00 PM",
                  "https://i.imgur.com/ZmBtM3r.jpeg",
              )}
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: "#f5f7fb"},
  container: {flex: 1, paddingHorizontal: 16, paddingTop: 8},
  scroll: {flex: 1},
  scrollContent: {paddingBottom: 32},
  titleWrapper: {
    alignItems: "center",
    paddingVertical: 8,
    marginBottom: 4,
  },
  screenTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },

  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#ffffff",
    fontSize: 14,
    color: "#111827",
    marginBottom: 12,
  },

  chipsRow: {
    flexDirection: "row",
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#e5e7eb",
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: "#2563eb",
  },
  chipContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  chipText: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "500",
  },
  chipTextActive: {
    color: "#ffffff",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  amenityCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginBottom: 14,
    paddingBottom: 14,
    overflow: "hidden",
  },

  amenityImage: {
    width: "100%",
    height: 110,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#e5e7eb",
  },

  amenityName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginTop: 10,
    marginHorizontal: 10,
  },

  amenityHours: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
    marginHorizontal: 10,
  },

  reserveButton: {
    marginTop: 10,
    backgroundColor: "#2563eb",
    marginHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },

  reserveButtonText: {
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "600",
  },
});