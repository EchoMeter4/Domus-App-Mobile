import React, {useEffect, useState} from "react";
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    ScrollView,
    Alert,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import {Ionicons} from "@expo/vector-icons";

const CATEGORIES = ["Mantenimiento", "Eventos", "Seguridad", "General"];
const PRIORITIES = ["Alta", "Media", "Baja"];

const getISODate = value => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        return null;
    }
    return date.toISOString();
};

export default function AvisoFormModal({
                                           visible,
                                           onClose,
                                           onSubmit,
                                           initialValues
                                       }) {
    const [titulo, setTitulo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [categoria, setCategoria] = useState(CATEGORIES[0]);
    const [prioridad, setPrioridad] = useState(PRIORITIES[0]);
    const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));

    useEffect(() => {
        setTitulo(initialValues?.titulo ?? "");
        setDescripcion(initialValues?.descripcion ?? "");
        setCategoria(initialValues?.categoria ?? CATEGORIES[0]);
        setPrioridad(initialValues?.prioridad ?? PRIORITIES[0]);
        setFecha(
            initialValues?.fecha
                ? new Date(initialValues.fecha).toISOString().slice(0, 10)
                : new Date().toISOString().slice(0, 10),
        );
    }, [visible, initialValues]);

    const handleSubmit = () => {
        if (!titulo.trim()) {
            Alert.alert("Validación", "El aviso necesita un título.");
            return;
        }
        const isoDate = getISODate(fecha);
        if (!isoDate) {
            Alert.alert("Validación", "Ingresa una fecha válida (YYYY-MM-DD). ");
            return;
        }
        onSubmit({
            titulo: titulo.trim(),
            descripcion: descripcion.trim(),
            categoria,
            prioridad,
            fecha: isoDate,
        });
    };

    const renderDatePicker = () => (
        <DateTimePicker
            value={new Date(fecha)}
            mode="date"
            display="default"
            style={{marginBottom: 12}}
            onChange={(event, selectedDate) => {
                if (selectedDate) {
                    setFecha(selectedDate.toISOString().slice(0, 10));
                }
            }}
        />
    );

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <View style={styles.dragHandle}/>
                        <Text style={styles.modalTitle}>
                            {initialValues ? "Editar aviso" : "Nuevo aviso"}
                        </Text>
                        <Text style={styles.scrollHint}>Desliza hacia abajo para
                                                        ver todas las
                                                        opciones</Text>
                    </View>
                    <ScrollView
                        style={styles.form}
                        contentContainerStyle={styles.formContent}
                        showsVerticalScrollIndicator
                    >
                        <Text style={styles.label}>Título</Text>
                        <TextInput
                            style={styles.input}
                            value={titulo}
                            onChangeText={setTitulo}
                            placeholder="Reunión mensual"
                        />

                        <Text style={styles.label}>Descripción</Text>
                        <TextInput
                            style={[styles.input, styles.multiline]}
                            value={descripcion}
                            onChangeText={setDescripcion}
                            multiline
                            numberOfLines={4}
                            placeholder="Detalles del aviso"
                        />

                        <Text style={styles.label}>Fecha</Text>
                        {renderDatePicker()}

                        <Text style={styles.label}>Categoría</Text>
                        <View style={styles.chipRow}>
                            {CATEGORIES.map(item => (
                                <TouchableOpacity
                                    key={item}
                                    style={[
                                        styles.chip,
                                        categoria === item && styles.chipActive,
                                    ]}
                                    onPress={() => setCategoria(item)}
                                >
                                    <Text
                                        style={[
                                            styles.chipText,
                                            categoria === item && styles.chipTextActive,
                                        ]}
                                    >
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <Text style={styles.label}>Prioridad</Text>
                        <View style={styles.chipRow}>
                            {PRIORITIES.map(item => (
                                <TouchableOpacity
                                    key={item}
                                    style={[
                                        styles.chip,
                                        prioridad === item && styles.chipActive,
                                    ]}
                                    onPress={() => setPrioridad(item)}
                                >
                                    <Text
                                        style={[
                                            styles.chipText,
                                            prioridad === item && styles.chipTextActive,
                                        ]}
                                    >
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>

                    <View style={styles.actionsRow}>
                        <TouchableOpacity
                            style={styles.secondaryButton} onPress={onClose}
                        >
                            <Text style={styles.secondaryText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.primaryButton} onPress={handleSubmit}
                        >
                            <Text style={styles.primaryText}>Guardar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        paddingHorizontal: 16,
    },
    modalContent: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        maxHeight: "90%",
    },
    modalHeader: {
        alignItems: "center",
        marginBottom: 12,
    },
    dragHandle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: "#d1d5db",
        marginBottom: 8,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#111827",
        textAlign: "center",
    },
    scrollHint: {
        fontSize: 12,
        color: "#6b7280",
        marginTop: 4,
    },
    form: {
        maxHeight: 420,
    },
    formContent: {
        paddingBottom: 24,
    },
    label: {
        fontSize: 13,
        fontWeight: "600",
        color: "#4b5563",
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        color: "#111827",
        marginBottom: 14,
    },
    multiline: {
        height: 100,
        textAlignVertical: "top",
    },
    dateButton: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 14,
        justifyContent: "center",
    },
    dateButtonText: {
        fontSize: 14,
        color: "#111827",
        marginLeft: 8,
    },
    chipRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 14,
    },
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: "#e5e7eb",
        marginRight: 8,
        marginBottom: 8,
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
    actionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 4,
    },
    secondaryButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 10,
        paddingVertical: 12,
        marginRight: 8,
        alignItems: "center",
    },
    secondaryText: {
        color: "#111827",
        fontWeight: "600",
    },
    primaryButton: {
        flex: 1,
        backgroundColor: "#2563eb",
        borderRadius: 10,
        paddingVertical: 12,
        marginLeft: 8,
        alignItems: "center",
    },
    primaryText: {
        color: "#ffffff",
        fontWeight: "600",
    },
});
