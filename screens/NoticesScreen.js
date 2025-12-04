import React, {useState} from "react";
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

const NOTICE_DETAIL_SCREEN = null;

export default function NoticesScreen() {
    const navigation = useNavigation();
    const [category, setCategory] = useState("Todos");

    const navOrAlert = (screenConst, label) => {
        if (!screenConst) {
            Alert.alert("Navigation", `Navigate to ${label} screen`);
            return;
        }
        navigation.navigate(screenConst);
    };

    const handleRefresh = () => {
        Alert.alert("Acción", "Refrescar avisos del condominio");
    };

    const handleNoticePress = title => {
        navOrAlert(NOTICE_DETAIL_SCREEN, `Detalle de aviso: ${title}`);
    };

    const renderCategoryChip = label => (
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

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <AppHeader title="Avisos" />

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.chipsRow}>
                        {["Todos", "Mantenimiento", "Eventos", "Seguridad"].map(
                            renderCategoryChip,
                        )}
                    </View>

                    <TouchableOpacity
                        style={styles.noticeCard}
                        onPress={() => handleNoticePress("Mantenimiento de Elevadores")}
                    >
                        <View style={styles.noticeHeaderRow}>
                            <View style={styles.noticeIconRed}>
                                <Ionicons name="alert-circle" size={18} color="#b91c1c" />
                            </View>
                            <View style={styles.noticeHeaderText}>
                                <Text style={styles.noticeTitle}>
                                    Mantenimiento de Elevadores
                                </Text>
                                <Text style={styles.noticeDate}>
                                    15 de Enero, 2025
                                </Text>
                            </View>
                            <View style={[styles.badge, styles.badgeRed]}>
                                <Text style={[styles.badgeText, styles.badgeTextRed]}>
                                    Urgente
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.noticeBody}>
                            Se realizará mantenimiento preventivo en todos los elevadores
                            del edificio. Servicio interrumpido de 9:00 AM a 2:00 PM.
                        </Text>
                        <View style={styles.noticeFooterRow}>
                            <Text style={styles.noticeSource}>Administración</Text>
                            <Text style={styles.noticeMore}>Ver más</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.noticeCard}
                        onPress={() =>
                            handleNoticePress("Asamblea General de Propietarios")
                        }
                    >
                        <View style={styles.noticeHeaderRow}>
                            <View style={styles.noticeIconBlue}>
                                <Ionicons name="calendar" size={18} color="#1d4ed8" />
                            </View>
                            <View style={styles.noticeHeaderText}>
                                <Text style={styles.noticeTitle}>
                                    Asamblea General de Propietarios
                                </Text>
                                <Text style={styles.noticeDate}>
                                    20 de Enero, 2025
                                </Text>
                            </View>
                            <View style={[styles.badge, styles.badgeBlue]}>
                                <Text style={[styles.badgeText, styles.badgeTextBlue]}>
                                    Evento
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.noticeBody}>
                            Convocatoria a asamblea general para discutir mejoras en áreas
                            comunes. Salón de eventos, 6:00 PM.
                        </Text>
                        <View style={styles.noticeFooterRow}>
                            <Text style={styles.noticeSource}>Junta Directiva</Text>
                            <Text style={styles.noticeMore}>Ver más</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.noticeCard}
                        onPress={() =>
                            handleNoticePress("Actualización de Seguridad")
                        }
                    >
                        <View style={styles.noticeHeaderRow}>
                            <View style={styles.noticeIconYellow}>
                                <Ionicons name="shield" size={18} color="#92400e" />
                            </View>
                            <View style={styles.noticeHeaderText}>
                                <Text style={styles.noticeTitle}>
                                    Actualización de Seguridad
                                </Text>
                                <Text style={styles.noticeDate}>
                                    12 de Enero, 2025
                                </Text>
                            </View>
                            <View style={[styles.badge, styles.badgeYellow]}>
                                <Text style={[styles.badgeText, styles.badgeTextYellow]}>
                                    Seguridad
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.noticeBody}>
                            Nuevo sistema de cámaras de seguridad instalado en áreas
                            comunes. Mayor cobertura y calidad de imagen.
                        </Text>
                        <View style={styles.noticeFooterRow}>
                            <Text style={styles.noticeSource}>Seguridad</Text>
                            <Text style={styles.noticeMore}>Ver más</Text>
                        </View>
                    </TouchableOpacity>
                </ScrollView>

                <TouchableOpacity
                    style={styles.refreshFab}
                    onPress={handleRefresh}
                >
                    <Ionicons name="refresh" size={24} color="#ffffff" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {flex: 1, backgroundColor: "#f5f7fb"},
    container: {flex: 1, paddingHorizontal: 16, paddingTop: 0},
    scroll: {flex: 1},
    scrollContent: {paddingBottom: 32},
    chipsRow: {
        flexDirection: "row",
        marginBottom: 16,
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
    noticeCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
    },
    noticeHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    noticeIconRed: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#fee2e2",
        marginRight: 10,
    },
    noticeIconBlue: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#dbeafe",
        marginRight: 10,
    },
    noticeIconYellow: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#fef3c7",
        marginRight: 10,
    },
    noticeHeaderText: {
        flex: 1,
    },
    noticeTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
    },
    noticeDate: {
        fontSize: 12,
        color: "#6b7280",
        marginTop: 2,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    badgeRed: {backgroundColor: "#fee2e2"},
    badgeBlue: {backgroundColor: "#dbeafe"},
    badgeYellow: {backgroundColor: "#fef3c7"},
    badgeText: {
        fontSize: 11,
        fontWeight: "600",
    },
    badgeTextRed: {color: "#b91c1c"},
    badgeTextBlue: {color: "#1d4ed8"},
    badgeTextYellow: {color: "#b45309"},
    noticeBody: {
        fontSize: 13,
        color: "#4b5563",
        marginTop: 6,
        lineHeight: 18,
    },
    noticeFooterRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
    },
    noticeSource: {
        fontSize: 12,
        color: "#6b7280",
    },
    noticeMore: {
        fontSize: 13,
        color: "#2563eb",
        fontWeight: "500",
    },
    refreshFab: {
        position: "absolute",
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#2563eb",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    refreshIcon: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: "#ffffff",
    },
});