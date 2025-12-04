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

const ABSENCE_DETAIL_SCREEN = null;

export default function AbsenceScreen() {
    const navigation = useNavigation();
    const [departureDate, setDepartureDate] = useState("2024-11-15");
    const [returnDate, setReturnDate] = useState("2024-11-20");
    const [contactName, setContactName] = useState("");
    const [contactPhone, setContactPhone] = useState("");
    const [notifyTo, setNotifyTo] = useState("Seguridad del condominio");
    const [sendCopy, setSendCopy] = useState(false);

    const navOrAlert = (screenConst, label) => {
        if (!screenConst) {
            Alert.alert("Navigation", `Navigate to ${label} screen`);
            return;
        }
        navigation.navigate(screenConst);
    };

    const handlePickDepartureDate = () => {
        Alert.alert("Acción", "Abrir selector de fecha de salida");
    };

    const handlePickReturnDate = () => {
        Alert.alert("Acción", "Abrir selector de fecha de regreso");
    };

    const handleNotifyTo = () => {
        Alert.alert("Acción", "Seleccionar destinatario para notificación");
    };

    const handleToggleCopy = () => {
        setSendCopy(!sendCopy);
        Alert.alert("Acción", "Cambiar opción de enviar copia al correo");
    };

    const handleSend = () => {
        const msg =
            `Enviar notificación de ausencia:\n` +
            `Salida: ${departureDate}\nRegreso: ${returnDate}\n` +
            `Contacto: ${contactName || "(sin nombre)"} - ${
                contactPhone || "(sin teléfono)"
            }\n` +
            `Notificar a: ${notifyTo}\n` +
            `Enviar copia: ${sendCopy ? "Sí" : "No"}`;
        Alert.alert("Enviar notificación", msg);
    };

    const handleHistoryPress = range => {
        navOrAlert(ABSENCE_DETAIL_SCREEN, `Detalle ausencia ${range}`);
    };

    const renderHistory = (id, range, statusLabel, statusType, contact, notified) => (
        <TouchableOpacity
            key={id}
            style={styles.historyCard}
            onPress={() => handleHistoryPress(range)}
        >
            <View style={styles.historyHeaderRow}>
                <Text style={styles.historyRange}>{range}</Text>
                <View
                    style={[
                        styles.statusBadge,
                        statusType === "active" ? styles.statusBadgeActive : styles.statusBadgeDone,
                    ]}
                >
                    <Text
                        style={[
                            styles.statusText,
                            statusType === "active" ? styles.statusTextActive : styles.statusTextDone,
                        ]}
                    >
                        {statusLabel}
                    </Text>
                </View>
            </View>
            <Text style={styles.historyLine}>{contact}</Text>
            <Text style={styles.historySubLine}>{notified}</Text>
        </TouchableOpacity>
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
                        <Text style={styles.screenTitle}>Notificar Ausencia</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.label}>Fecha de salida</Text>
                        <TouchableOpacity
                            style={styles.inputRow}
                            onPress={handlePickDepartureDate}
                        >
                            <Text style={styles.valueText}>{departureDate}</Text>
                            <View style={styles.calendarIcon}/>
                        </TouchableOpacity>

                        <Text style={[styles.label, styles.labelSpacing]}>
                            Fecha de regreso
                        </Text>
                        <TouchableOpacity
                            style={styles.inputRow}
                            onPress={handlePickReturnDate}
                        >
                            <Text style={styles.valueText}>{returnDate}</Text>
                            <View style={styles.calendarIcon}/>
                        </TouchableOpacity>

                        <Text style={[styles.label, styles.sectionSpacing]}>
                            Contacto de emergencia
                        </Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nombre completo"
                            placeholderTextColor="#9ca3af"
                            value={contactName}
                            onChangeText={setContactName}
                        />
                        <TextInput
                            style={[styles.input, styles.inputTopSpacing]}
                            placeholder="Número de teléfono"
                            placeholderTextColor="#9ca3af"
                            keyboardType="phone-pad"
                            value={contactPhone}
                            onChangeText={setContactPhone}
                        />

                        <Text style={[styles.label, styles.sectionSpacing]}>
                            Notificar a
                        </Text>
                        <TouchableOpacity
                            style={styles.selectRow}
                            onPress={handleNotifyTo}
                        >
                            <Text style={styles.valueText}>{notifyTo}</Text>
                            <View style={styles.chevronDown}/>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.copyRow}
                            onPress={handleToggleCopy}
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    sendCopy && styles.checkboxChecked,
                                ]}
                            >
                                {sendCopy && <View style={styles.checkboxInner}/>}
                            </View>
                            <Text style={styles.copyText}>
                                Enviar copia al correo registrado
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.sendButton}
                            onPress={handleSend}
                        >
                            <Text style={styles.sendButtonText}>Enviar notificación</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.historyHeader}>
                        <View style={styles.historyIcon}/>
                        <Text style={styles.historyTitle}>Ausencias anteriores</Text>
                    </View>

                    {renderHistory(
                        1,
                        "Oct 15 - Oct 22, 2024",
                        "Finalizada",
                        "done",
                        "Contacto: María González - +52 555 123 4567",
                        "Notificado a: Seguridad del condominio",
                    )}
                    {renderHistory(
                        2,
                        "Nov 10 - Nov 25, 2024",
                        "Vigente",
                        "active",
                        "Contacto: Carlos Ruiz - +52 555 987 6543",
                        "Notificado a: Ambos",
                    )}
                    {renderHistory(
                        3,
                        "Sep 5 - Sep 12, 2024",
                        "Finalizada",
                        "done",
                        "Contacto: Ana López - +52 555 456 7890",
                        "Notificado a: Administrador",
                    )}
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
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 18,
        padding: 16,
        marginBottom: 18,
    },
    label: {
        fontSize: 13,
        color: "#6b7280",
        marginBottom: 4,
    },
    labelSpacing: {
        marginTop: 14,
    },
    sectionSpacing: {
        marginTop: 18,
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        backgroundColor: "#f9fafb",
        paddingHorizontal: 12,
        paddingVertical: 10,
        justifyContent: "space-between",
    },
    calendarIcon: {
        width: 20,
        height: 20,
        borderRadius: 6,
        backgroundColor: "#d1d5db",
    },
    input: {
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        backgroundColor: "#f9fafb",
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: "#111827",
    },
    inputTopSpacing: {
        marginTop: 8,
    },
    valueText: {
        fontSize: 14,
        color: "#111827",
    },
    selectRow: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        backgroundColor: "#f9fafb",
        paddingHorizontal: 12,
        paddingVertical: 10,
        justifyContent: "space-between",
    },
    chevronDown: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1.5,
        borderColor: "#9ca3af",
    },
    copyRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 14,
        marginBottom: 6,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: "#d1d5db",
        marginRight: 10,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
    },
    checkboxChecked: {
        borderColor: "#2563eb",
    },
    checkboxInner: {
        width: 12,
        height: 12,
        borderRadius: 2,
        backgroundColor: "#2563eb",
    },
    copyText: {
        fontSize: 14,
        color: "#111827",
    },
    sendButton: {
        marginTop: 10,
        borderRadius: 999,
        backgroundColor: "#2563eb",
        paddingVertical: 14,
        alignItems: "center",
    },
    sendButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: "#ffffff",
    },
    historyHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    historyIcon: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: "#2563eb",
        marginRight: 8,
    },
    historyTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
    },
    historyCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
    },
    historyHeaderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 6,
    },
    historyRange: {
        fontSize: 14,
        fontWeight: "500",
        color: "#111827",
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    statusBadgeDone: {
        backgroundColor: "#e5e7eb",
    },
    statusBadgeActive: {
        backgroundColor: "#dcfce7",
    },
    statusText: {
        fontSize: 11,
        fontWeight: "600",
    },
    statusTextDone: {
        color: "#4b5563",
    },
    statusTextActive: {
        color: "#15803d",
    },
    historyLine: {
        fontSize: 13,
        color: "#4b5563",
        marginTop: 2,
    },
    historySubLine: {
        fontSize: 12,
        color: "#9ca3af",
        marginTop: 2,
    },
});