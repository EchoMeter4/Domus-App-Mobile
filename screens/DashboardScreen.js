import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {SafeAreaView} from "react-native-safe-area-context";
import AppHeader from "../components/AppHeader";
import { Ionicons } from "@expo/vector-icons";


const PAYMENTS_SCREEN = "Payments";
const RESERVATIONS_SCREEN = null;
const NOTICES_SCREEN = "Notices";
const AMENITIES_SCREEN = "Amenities";
const PROFILE_SCREEN = "Profile";
const QUICK_RESERVE_AMENITY_SCREEN = null;
const QUICK_SCHEDULE_VISIT_SCREEN = null;
const QUICK_SCHEDULE_SERVICE_SCREEN = null;
const QUICK_REPORT_ABSENCE_SCREEN = null;

export default function HomeScreen() {
    const navigation = useNavigation();

    const navOrAlert = (screenConst, label) => {
        if (!screenConst) {
            Alert.alert("Navigation", `Navigate to ${label} screen`);
            return;
        }
        navigation.navigate(screenConst);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <AppHeader
                    showGreeting
                    title="Hola, Gael"
                    subtitle="Bienvenido de vuelta"
                />

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.card}>
                        <View style={styles.cardRow}>
                            <View>
                                <Text style={styles.cardTitleRed}>Cuota mensual
                                                                  pendiente</Text>
                                <Text style={styles.cardSubtitle}>Vence el 15 de
                                                                  enero</Text>
                            </View>
                            <View style={styles.redIconCircle}>
                                <Ionicons name="alert-circle" size={18} color="#b91c1c" />
                            </View>
                        </View>
                        <View style={styles.paymentRow}>
                            <View>
                                <Text style={styles.amount}>$2,450</Text>
                                <Text style={styles.currency}>MXN</Text>
                            </View>
                            <TouchableOpacity
                                style={styles.payButton}
                                onPress={() => navOrAlert(PAYMENTS_SCREEN, "Payments")}
                            >
                                <Text style={styles.payButtonText}>Pagar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.cardRow}>
                            <View>
                                <Text style={styles.cardTitleGreen}>Próxima
                                                                    reserva</Text>
                                <Text
                                    style={styles.cardSubtitle}
                                >Confirmada</Text>
                            </View>
                            <View style={styles.greenIconCircle}>
                                <Ionicons name="calendar" size={18} color="#15803d" />
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.innerCard}
                            onPress={() => navOrAlert(RESERVATIONS_SCREEN, "Reservations")}
                        >
                            <View>
                                <Text style={styles.innerTitle}>Salón de
                                                                fiestas</Text>
                                <Text style={styles.innerSubtitle}>Sábado, 20 de
                                                                   enero</Text>
                                <Text style={styles.innerSubtitle}>14:00 -
                                                                   18:00</Text>
                            </View>
                            <View style={styles.innerIcon}>
                                <Ionicons name="time" size={20} color="#1d4ed8" />
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.cardRow}>
                            <View>
                                <Text style={styles.cardTitle}>Último aviso
                                                               publicado</Text>
                                <Text style={styles.cardSubtitle}>Hace 2
                                                                  días</Text>
                            </View>
                            <View style={styles.blueIconCircle}>
                                <Ionicons name="megaphone" size={18} color="#1d4ed8" />
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.noticeCard}
                            onPress={() => navOrAlert(NOTICES_SCREEN, "Notices")}
                        >
                            <Text style={styles.noticeTitle}>Mantenimiento de
                                                             elevadores</Text>
                            <Text style={styles.noticeBody}>
                                Se realizará mantenimiento preventivo en los
                                elevadores A y B el
                                próximo lunes de 9:00 a 13:00 hrs.
                            </Text>
                            <Text style={styles.noticeLink}>Ver completo</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.quickTitle}>Accesos rápidos</Text>

                    <View style={styles.quickGrid}>
                        <TouchableOpacity
                            style={[styles.quickItem, styles.quickPurple]}
                            onPress={() =>
                                navOrAlert(QUICK_RESERVE_AMENITY_SCREEN, "Reservar amenidad")
                            }
                        >
                            <View style={styles.quickIcon}>
                                <Ionicons name="calendar" size={18} color="#4c1d95" />
                            </View>
                            <Text style={styles.quickText}>Reservar
                                                           amenidad</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.quickItem, styles.quickOrange]}
                            onPress={() =>
                                navOrAlert(QUICK_SCHEDULE_VISIT_SCREEN, "Agendar visita")
                            }
                        >
                            <View style={styles.quickIcon}>
                                <Ionicons name="people" size={18} color="#9a3412" />
                            </View>
                            <Text style={styles.quickText}>Agendar Visita</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.quickItem, styles.quickPurple]}
                            onPress={() =>
                                navOrAlert(QUICK_SCHEDULE_SERVICE_SCREEN, "Agendar servicio")
                            }
                        >
                            <View style={styles.quickIcon}>
                                <Ionicons name="construct" size={18} color="#4c1d95" />
                            </View>
                            <Text style={styles.quickText}>Agendar
                                                           Servicio</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.quickItem, styles.quickOrange]}
                            onPress={() =>
                                navOrAlert(QUICK_REPORT_ABSENCE_SCREEN, "Reportar ausencia")
                            }
                        >
                            <View style={styles.quickIcon}>
                                <Ionicons name="shield-checkmark" size={18} color="#9a3412" />
                            </View>
                            <Text style={styles.quickText}>Reportar
                                                           Ausencia</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {flex: 1, backgroundColor: "#f5f7fb"},
    container: {flex: 1, paddingHorizontal: 16, paddingTop: 0},
    scroll: {flex: 1, marginTop: 8},
    scrollContent: {paddingBottom: 90},
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 8,
    },
    cardRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    cardTitleRed: {fontSize: 15, fontWeight: "600", color: "#b91c1c"},
    cardTitleGreen: {fontSize: 15, fontWeight: "600", color: "#15803d"},
    cardTitle: {fontSize: 15, fontWeight: "600", color: "#111827"},
    cardSubtitle: {fontSize: 13, color: "#6b7280", marginTop: 2},
    redIconCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#fee2e2",
        justifyContent: "center",
        alignItems: "center",
    },
    greenIconCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#dcfce7",
        justifyContent: "center",
        alignItems: "center",
    },
    blueIconCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#dbeafe",
        justifyContent: "center",
        alignItems: "center",
    },
    paymentRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 14,
    },
    amount: {fontSize: 28, fontWeight: "700", color: "#111827"},
    currency: {fontSize: 13, color: "#6b7280", marginTop: 2},
    payButton: {
        backgroundColor: "#2563eb",
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 999,
    },
    payButtonText: {color: "#ffffff", fontSize: 15, fontWeight: "600"},
    innerCard: {
        backgroundColor: "#f9fafb",
        borderRadius: 14,
        padding: 14,
        marginTop: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    innerTitle: {fontSize: 15, fontWeight: "600", color: "#111827"},
    innerSubtitle: {fontSize: 13, color: "#6b7280", marginTop: 2},
    innerIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#dbeafe",
        justifyContent: "center",
        alignItems: "center",
    },
    noticeCard: {
        backgroundColor: "#f9fafb",
        borderRadius: 14,
        padding: 14,
        marginTop: 14,
    },
    noticeTitle: {fontSize: 15, fontWeight: "600", color: "#111827"},
    noticeBody: {
        fontSize: 13,
        color: "#4b5563",
        marginTop: 6,
        lineHeight: 18,
    },
    noticeLink: {
        fontSize: 13,
        color: "#2563eb",
        marginTop: 8,
        fontWeight: "500",
    },
    quickTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 12,
        marginTop: 4,
    },
    quickGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginBottom: 16,
    },
    quickItem: {
        width: "48%",
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 12,
        marginBottom: 12,
    },
    quickPurple: {backgroundColor: "#f5f3ff"},
    quickOrange: {backgroundColor: "#fff7ed"},
    quickIcon: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: "rgba(0,0,0,0.08)",
        marginBottom: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    quickText: {fontSize: 14, fontWeight: "500", color: "#111827"},
});