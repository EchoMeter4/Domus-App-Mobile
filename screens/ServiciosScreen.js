import React, {useState} from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    TextInput,
} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {SafeAreaView} from "react-native-safe-area-context";
import AppHeader from "../components/AppHeader";
import {Ionicons} from "@expo/vector-icons";

const SERVICE_DETAIL_SCREEN = null;

export default function ServicesScreen() {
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

    const handleContact = name => {
        Alert.alert("Acción", `Contactar a ${name}`);
    };

    const handleCardPress = name => {
        navOrAlert(SERVICE_DETAIL_SCREEN, `Servicio de ${name}`);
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
            <Text
                style={[
                    styles.chipText,
                    category === label && styles.chipTextActive,
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );

    const renderService = (id, name, role, rating, reviews, availability) => (
        <TouchableOpacity
            key={id}
            style={styles.serviceCard}
            onPress={() => handleCardPress(name)}
            activeOpacity={0.9}
        >
            <View style={styles.serviceLeft}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={22} color="#4b5563" />
                </View>
            </View>
            <View style={styles.serviceCenter}>
                <Text style={styles.serviceName}>{name}</Text>
                <Text style={styles.serviceRole}>{role}</Text>

                <View style={styles.ratingRow}>
                    <Text style={styles.stars}>★★★★★</Text>
                    <Text style={styles.ratingText}>
                        {rating} ({reviews} reseñas)
                    </Text>
                </View>

                <View style={styles.availabilityRow}>
                    <Ionicons
                        name="time"
                        size={14}
                        color="#6b7280"
                        style={styles.availabilityIcon}
                    />
                    <Text style={styles.availabilityText}>{availability}</Text>
                </View>
            </View>
            <TouchableOpacity
                style={styles.contactButton}
                onPress={() => handleContact(name)}
            >
                <Text style={styles.contactButtonText}>Contactar</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <AppHeader title="Servicios" />

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.searchWrapper}>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Buscar servicio o proveedor..."
                            placeholderTextColor="#9ca3af"
                            value={query}
                            onChangeText={setQuery}
                        />
                    </View>

                    <View style={styles.chipsRow}>
                        {["Todos", "Plomería", "Jardinería"].map(renderChip)}
                    </View>

                    {renderService(
                        1,
                        "Carlos Mendoza",
                        "Plomería y Gasistería",
                        "5.0",
                        24,
                        "Disponible hoy",
                    )}
                    {renderService(
                        2,
                        "María González",
                        "Limpieza Profunda",
                        "4.8",
                        18,
                        "Disponible mañana",
                    )}
                    {renderService(
                        3,
                        "Jardines Verdes",
                        "Jardinería y Paisajismo",
                        "4.9",
                        31,
                        "Disponible esta semana",
                    )}
                    {renderService(
                        4,
                        "Roberto Silva",
                        "Electricista Certificado",
                        "4.7",
                        15,
                        "Disponible hoy",
                    )}
                    {renderService(
                        5,
                        "Reparaciones Express",
                        "Mantenimiento General",
                        "4.9",
                        42,
                        "Disponible 24/7",
                    )}
                    {renderService(
                        6,
                        "Ana Rodríguez",
                        "Pintura y Decoración",
                        "4.6",
                        22,
                        "Disponible próxima semana",
                    )}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {flex: 1, backgroundColor: "#f5f7fb"},
    container: {flex: 1, paddingHorizontal: 16, paddingTop: 0},
    scroll: {flex: 1},
    scrollContent: {paddingBottom: 120},
    searchWrapper: {
        marginTop: 4,
        marginBottom: 10,
    },
    searchInput: {
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: "#ffffff",
        fontSize: 14,
        color: "#111827",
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
    chipText: {
        fontSize: 13,
        color: "#374151",
        fontWeight: "500",
    },
    chipTextActive: {
        color: "#ffffff",
    },
    serviceCard: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
    },
    serviceLeft: {
        marginRight: 10,
    },
    avatar: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: "#e5e7eb",
        justifyContent: "center",
        alignItems: "center",
    },
    serviceCenter: {
        flex: 1,
    },
    serviceName: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
    },
    serviceRole: {
        fontSize: 13,
        color: "#6b7280",
        marginTop: 2,
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 6,
    },
    stars: {
        fontSize: 13,
        color: "#fbbf24",
        marginRight: 6,
    },
    ratingText: {
        fontSize: 12,
        color: "#6b7280",
    },
    availabilityRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 6,
    },
    availabilityIcon: {
        marginRight: 6,
    },
    availabilityText: {
        fontSize: 12,
        color: "#6b7280",
    },
    contactButton: {
        alignSelf: "center",
        marginLeft: 10,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: "#2563eb",
    },
    contactButtonText: {
        fontSize: 13,
        color: "#ffffff",
        fontWeight: "600",
    },
});