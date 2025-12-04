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

const VISIT_LIST_SCREEN = null;

export default function VisitorRegisterScreen() {
    const navigation = useNavigation();
    const [name, setName] = useState("");
    const [date, setDate] = useState("2025-11-06");
    const [time, setTime] = useState("03:43");
    const [notes, setNotes] = useState("");
    const [recurring, setRecurring] = useState(false);

    const navOrAlert = (screenConst, label) => {
        if (!screenConst) {
            Alert.alert("Navigation", `Navigate to ${label} screen`);
            return;
        }
        navigation.navigate(screenConst);
    };

    const handlePickDate = () => {
        Alert.alert("Acción", "Abrir selector de fecha para la visita");
    };

    const handlePickTime = () => {
        Alert.alert("Acción", "Abrir selector de hora para la visita");
    };

    const handleToggleRecurring = () => {
        setRecurring(!recurring);
        Alert.alert("Acción", "Cambiar opción de visita recurrente");
    };

    const handleSubmit = () => {
        const message = `Registrar visitante:\nNombre: ${name || "(sin nombre)"}\nFecha: ${date}\nHora: ${time}\nRecurrente: ${
            recurring ? "Sí" : "No"
        }`;
        Alert.alert("Registrar visitante", message);
        navOrAlert(VISIT_LIST_SCREEN, "Lista de visitas");
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.titleWrapper}>
                        <Text style={styles.screenTitle}>Registro de Visitante</Text>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.avatarWrapper}>
                            <View style={styles.avatarIcon}/>
                        </View>
                        <Text style={styles.cardTitle}>Nuevo Visitante</Text>
                        <Text style={styles.cardSubtitle}>
                            Complete la información del visitante
                        </Text>

                        <View style={styles.fieldGroup}>
                            <Text style={styles.label}>Nombre del visitante</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ingrese el nombre completo"
                                placeholderTextColor="#9ca3af"
                                value={name}
                                onChangeText={setName}
                            />
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.fieldGroup, styles.rowItem]}>
                                <Text style={styles.label}>Fecha</Text>
                                <TouchableOpacity
                                    style={styles.input}
                                    onPress={handlePickDate}
                                >
                                    <Text style={styles.valueText}>{date}</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={[styles.fieldGroup, styles.rowItem]}>
                                <Text style={styles.label}>Hora</Text>
                                <TouchableOpacity
                                    style={styles.input}
                                    onPress={handlePickTime}
                                >
                                    <Text style={styles.valueText}>{time}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.fieldGroup}>
                            <Text style={styles.label}>Notas opcionales</Text>
                            <TextInput
                                style={[styles.input, styles.notesInput]}
                                placeholder="Agregar información adicional sobre la visita..."
                                placeholderTextColor="#9ca3af"
                                multiline
                                value={notes}
                                onChangeText={setNotes}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.recurringRow}
                            onPress={handleToggleRecurring}
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    recurring && styles.checkboxChecked,
                                ]}
                            >
                                {recurring && <View style={styles.checkboxInner}/>}
                            </View>
                            <Text style={styles.recurringText}>Visita recurrente</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={handleSubmit}
                        >
                            <Text style={styles.submitButtonText}>
                                Registrar visitante
                            </Text>
                        </TouchableOpacity>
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
    scrollContent: {paddingBottom: 24},
    titleWrapper: {
        alignItems: "center",
        paddingVertical: 8,
        marginBottom: 8,
    },
    screenTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#111827",
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 18,
        padding: 18,
        marginTop: 4,
    },
    avatarWrapper: {
        alignItems: "center",
        marginBottom: 12,
    },
    avatarIcon: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: "#e0ebff",
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        textAlign: "center",
        marginTop: 8,
    },
    cardSubtitle: {
        fontSize: 13,
        color: "#6b7280",
        textAlign: "center",
        marginTop: 4,
        marginBottom: 16,
    },
    fieldGroup: {
        marginBottom: 14,
    },
    label: {
        fontSize: 13,
        color: "#6b7280",
        marginBottom: 4,
    },
    input: {
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: "#f9fafb",
        fontSize: 14,
        color: "#111827",
    },
    valueText: {
        fontSize: 14,
        color: "#111827",
    },
    notesInput: {
        minHeight: 80,
        textAlignVertical: "top",
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    rowItem: {
        flex: 1,
    },
    recurringRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        paddingHorizontal: 4,
        marginTop: 4,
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
    recurringText: {
        fontSize: 14,
        color: "#111827",
    },
    submitButton: {
        marginTop: 12,
        borderRadius: 999,
        backgroundColor: "#2563eb",
        paddingVertical: 14,
        alignItems: "center",
    },
    submitButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: "#ffffff",
    },
});