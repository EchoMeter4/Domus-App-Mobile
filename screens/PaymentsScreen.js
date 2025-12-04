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

const PAYMENT_SUCCESS_SCREEN = null;
const PAYMENT_HISTORY_DETAIL_SCREEN = null;

export default function PaymentsScreen() {
    const navigation = useNavigation();
    const [method, setMethod] = useState("card");

    const navOrAlert = (screenConst, label) => {
        if (!screenConst) {
            Alert.alert("Navigation", `Navigate to ${label} screen`);
            return;
        }
        navigation.navigate(screenConst);
    };

    const selectMethod = newMethod => {
        setMethod(newMethod);
        Alert.alert("Acción", `Seleccionar método de pago: ${newMethod}`);
    };

    const handlePayNow = () => {
        if (!PAYMENT_SUCCESS_SCREEN) {
            Alert.alert("Acción", "Procesar pago ahora");
            return;
        }
        navigation.navigate(PAYMENT_SUCCESS_SCREEN);
    };

    const handleHistoryPress = month => {
        navOrAlert(PAYMENT_HISTORY_DETAIL_SCREEN, `Detalle de pago (${month})`);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <AppHeader title="Pagos" />

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.sectionHeader}>
                        <Text style={styles.mainTitle}>Cuota del Mes</Text>
                        <Text style={styles.mainSubtitle}>
                            Gestiona tu pago mensual
                        </Text>
                    </View>

                    <View style={styles.amountCard}>
                        <View style={styles.amountHeaderRow}>
                            <View>
                                <Text style={styles.amountLabel}>Monto a Pagar</Text>
                            </View>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>Pendiente</Text>
                            </View>
                        </View>

                        <View style={styles.amountValueWrapper}>
                            <Text style={styles.amountValue}>$450.00</Text>
                            <Text style={styles.amountCurrency}>USD</Text>
                        </View>

                        <View style={styles.amountFooterRow}>
                            <View>
                                <Text style={styles.dateLabel}>Fecha Límite</Text>
                                <Text style={styles.dateValue}>15 Enero, 2025</Text>
                            </View>
                            <View style={styles.calendarIcon}>
                                <Ionicons name="calendar" size={20} color="#ffffff" />
                            </View>
                        </View>
                    </View>

                    <View style={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>Detalles del Pago</Text>

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Concepto</Text>
                            <Text style={styles.detailValue}>Cuota Mensual</Text>
                        </View>

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Período</Text>
                            <Text style={styles.detailValue}>Enero 2025</Text>
                        </View>

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Recargo por mora</Text>
                            <Text style={styles.detailValue}>$0.00</Text>
                        </View>

                        <View style={styles.detailRowTotal}>
                            <Text style={styles.detailTotalLabel}>Total</Text>
                            <Text style={styles.detailTotalValue}>$450.00</Text>
                        </View>
                    </View>

                    <Text style={styles.methodTitle}>Método de Pago</Text>

                    <TouchableOpacity
                        style={[
                            styles.methodCard,
                            method === "card" && styles.methodCardActive,
                        ]}
                        onPress={() => selectMethod("card")}
                    >
                        <View style={styles.methodRow}>
                            <View style={styles.methodRadioOuter}>
                                {method === "card" && <View style={styles.methodRadioInner}/>}
                            </View>
                            <View style={styles.methodTextWrapper}>
                                <Text style={styles.methodName}>
                                    Tarjeta de Crédito/Débito
                                </Text>
                                <Text style={styles.methodDetail}>
                                    Visa, Mastercard, Amex
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.methodCard,
                            method === "transfer" && styles.methodCardActive,
                        ]}
                        onPress={() => selectMethod("transfer")}
                    >
                        <View style={styles.methodRow}>
                            <View style={styles.methodRadioOuter}>
                                {method === "transfer" && (
                                    <View style={styles.methodRadioInner}/>
                                )}
                            </View>
                            <View style={styles.methodTextWrapper}>
                                <Text style={styles.methodName}>
                                    Transferencia Bancaria
                                </Text>
                                <Text style={styles.methodDetail}>
                                    Procesamiento 1-2 días
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.payButton}
                        onPress={handlePayNow}
                    >
                        <Text style={styles.payButtonText}>Pagar Ahora</Text>
                    </TouchableOpacity>

                    <View style={styles.securityRow}>
                        <Ionicons
                            name="shield-checkmark"
                            size={16}
                            color="#10b981"
                            style={styles.securityIcon}
                        />
                        <Text style={styles.securityText}>
                            Pago seguro y encriptado
                        </Text>
                    </View>

                    <Text style={styles.historyTitle}>Historial de Pagos</Text>

                    <TouchableOpacity
                        style={styles.historyCard}
                        onPress={() => handleHistoryPress("Diciembre 2024")}
                    >
                        <View style={styles.historyLeft}>
                            <View style={styles.historyStatusIcon}>
                                <Ionicons name="checkmark-circle" size={16} color="#16a34a" />
                            </View>
                            <View style={styles.historyTextWrapper}>
                                <Text style={styles.historyMonth}>Diciembre 2024</Text>
                                <Text style={styles.historySubtitle}>
                                    Pagado el 10 Dic, 2024
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.historyAmount}>$450.00</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.historyCard}
                        onPress={() => handleHistoryPress("Noviembre 2024")}
                    >
                        <View style={styles.historyLeft}>
                            <View style={styles.historyStatusIcon}>
                                <Ionicons name="checkmark-circle" size={16} color="#16a34a" />
                            </View>
                            <View style={styles.historyTextWrapper}>
                                <Text style={styles.historyMonth}>Noviembre 2024</Text>
                                <Text style={styles.historySubtitle}>
                                    Pagado el 08 Nov, 2024
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.historyAmount}>$450.00</Text>
                    </TouchableOpacity>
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
    sectionHeader: {
        marginBottom: 12,
        marginTop: 4,
    },
    mainTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111827",
    },
    mainSubtitle: {
        fontSize: 13,
        color: "#6b7280",
        marginTop: 2,
    },
    amountCard: {
        borderRadius: 18,
        padding: 18,
        backgroundColor: "#2563eb",
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 10,
    },
    amountHeaderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    amountLabel: {
        fontSize: 14,
        color: "#e5e7eb",
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: "#facc15",
    },
    badgeText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#92400e",
    },
    amountValueWrapper: {
        marginTop: 16,
    },
    amountValue: {
        fontSize: 32,
        fontWeight: "700",
        color: "#ffffff",
    },
    amountCurrency: {
        fontSize: 13,
        color: "#d1d5db",
        marginTop: 2,
    },
    amountFooterRow: {
        marginTop: 18,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "rgba(255,255,255,0.25)",
        paddingTop: 12,
    },
    dateLabel: {
        fontSize: 12,
        color: "#e5e7eb",
    },
    dateValue: {
        fontSize: 14,
        color: "#ffffff",
        marginTop: 2,
        fontWeight: "600",
    },
    calendarIcon: {
        width: 40,
        height: 40,
        borderRadius: 14,
        backgroundColor: "rgba(255,255,255,0.25)",
        justifyContent: "center",
        alignItems: "center",
    },
    sectionCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 10,
    },
    detailRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 6,
    },
    detailRowTotal: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: "#e5e7eb",
        marginTop: 4,
    },
    detailLabel: {
        fontSize: 13,
        color: "#6b7280",
    },
    detailValue: {
        fontSize: 13,
        color: "#111827",
    },
    detailTotalLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
    },
    detailTotalValue: {
        fontSize: 14,
        fontWeight: "700",
        color: "#2563eb",
    },
    methodTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 10,
    },
    methodCard: {
        backgroundColor: "#ffffff",
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        marginBottom: 10,
    },
    methodCardActive: {
        borderColor: "#2563eb",
    },
    methodRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    methodRadioOuter: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#9ca3af",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    methodRadioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#2563eb",
    },
    methodTextWrapper: {
        flex: 1,
    },
    methodName: {
        fontSize: 14,
        fontWeight: "500",
        color: "#111827",
    },
    methodDetail: {
        fontSize: 12,
        color: "#6b7280",
        marginTop: 2,
    },
    payButton: {
        marginTop: 12,
        backgroundColor: "#2563eb",
        borderRadius: 999,
        paddingVertical: 14,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 8,
    },
    payButtonText: {
        color: "#ffffff",
        fontSize: 15,
        fontWeight: "600",
    },
    securityRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 8,
        marginBottom: 16,
    },
    securityIcon: {
        marginRight: 6,
    },
    securityText: {
        fontSize: 12,
        color: "#6b7280",
    },
    historyTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 10,
    },
    historyCard: {
        backgroundColor: "#ffffff",
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    historyLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        marginRight: 8,
    },
    historyStatusIcon: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "#dcfce7",
        marginRight: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    historyTextWrapper: {
        flex: 1,
    },
    historyMonth: {
        fontSize: 14,
        fontWeight: "500",
        color: "#111827",
    },
    historySubtitle: {
        fontSize: 12,
        color: "#6b7280",
        marginTop: 2,
    },
    historyAmount: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
    },
});