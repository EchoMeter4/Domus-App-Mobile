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

const NOTICE_LIST_SCREEN = "Notices";

export default function NoticeDetailScreen() {
    const navigation = useNavigation();

    const navOrAlert = (screenConst, label) => {
        if (!screenConst) {
            Alert.alert("Navigation", `Navigate to ${label} screen`);
            return;
        }
        navigation.navigate(screenConst);
    };

    const handleShare = () => {
        Alert.alert("Acción", "Compartir este aviso");
    };

    const handleSave = () => {
        Alert.alert("Acción", "Guardar aviso para revisar más tarde");
    };

    const handlePrint = () => {
        Alert.alert("Acción", "Imprimir / generar versión para impresión");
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
                        <Text style={styles.screenTitle}>Detalle de Aviso</Text>
                    </View>

                    <View style={styles.metaCard}>
                        <View style={styles.metaHeaderRow}>
                            <View style={styles.metaIcon}/>
                            <View style={styles.metaTextWrapper}>
                                <Text style={styles.metaTitle}>
                                    Actualización de Políticas de Privacidad
                                </Text>
                                <View style={styles.metaDateRow}>
                                    <View style={styles.metaDateIcon}/>
                                    <Text style={styles.metaDateText}>
                                        15 de Marzo, 2024
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.metaBottomRow}>
                            <View style={styles.metaTimeRow}>
                                <View style={styles.metaTimeIcon}/>
                                <Text style={styles.metaTimeText}>10:30 AM</Text>
                            </View>
                            <View style={styles.metaBadge}>
                                <Text style={styles.metaBadgeText}>Importante</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.imagePlaceholder}/>

                    <View style={styles.bodyCard}>
                        <Text style={styles.bodyText}>
                            Estimados usuarios,
                        </Text>
                        <Text style={styles.bodyText}>
                            Les informamos que hemos actualizado nuestras políticas de
                            privacidad para mejorar la transparencia y protección de sus
                            datos personales. Estos cambios entrarán en vigencia a partir
                            del 1 de Abril de 2024.
                        </Text>

                        <Text style={styles.bodySubtitle}>Principales actualizaciones:</Text>

                        <View style={styles.bulletRow}>
                            <View style={styles.bulletDot}/>
                            <Text style={styles.bulletText}>
                                Mayor control sobre sus datos personales y preferencias de
                                privacidad.
                            </Text>
                        </View>

                        <View style={styles.bulletRow}>
                            <View style={styles.bulletDot}/>
                            <Text style={styles.bulletText}>
                                Nuevas opciones para gestionar el uso de cookies y
                                seguimiento.
                            </Text>
                        </View>

                        <View style={styles.bulletRow}>
                            <View style={styles.bulletDot}/>
                            <Text style={styles.bulletText}>
                                Información detallada sobre cómo procesamos y protegemos su
                                información.
                            </Text>
                        </View>

                        <View style={styles.bulletRow}>
                            <View style={styles.bulletDot}/>
                            <Text style={styles.bulletText}>
                                Procedimientos actualizados para solicitudes de acceso y
                                eliminación de datos.
                            </Text>
                        </View>

                        <Text style={styles.bodyText}>
                            Le recomendamos revisar detenidamente las nuevas políticas para
                            entender cómo estas actualizaciones pueden afectarle. Si tiene
                            alguna pregunta o inquietud, nuestro equipo de soporte está
                            disponible para ayudarle.
                        </Text>

                        <Text style={styles.bodyText}>
                            Puede acceder al documento completo de las políticas
                            actualizadas en la sección de configuración de su cuenta o a
                            través del enlace proporcionado en su correo electrónico.
                        </Text>

                        <Text style={styles.bodyText}>
                            Agradecemos su confianza y compromiso con nuestra plataforma.
                        </Text>

                        <Text style={styles.bodyText}>
                            Atentamente, Equipo de Administración
                        </Text>
                    </View>

                    <View style={styles.infoCard}>
                        <Text style={styles.infoTitle}>Información Adicional</Text>

                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Categoría</Text>
                            <Text style={styles.infoValue}>Políticas y Normativas</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Prioridad</Text>
                            <View style={styles.priorityWrapper}>
                                <View style={styles.priorityDot}/>
                                <Text style={styles.priorityText}>Alta</Text>
                            </View>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Publicado por</Text>
                            <Text style={styles.infoValue}>Admin Principal</Text>
                        </View>
                    </View>

                    <View style={styles.actionsCard}>
                        <Text style={styles.infoTitle}>Acciones Rápidas</Text>

                        <View style={styles.actionsRow}>
                            <TouchableOpacity
                                style={styles.actionItem}
                                onPress={handleShare}
                            >
                                <View style={styles.actionIcon}/>
                                <Text style={styles.actionText}>Compartir</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.actionItem}
                                onPress={handleSave}
                            >
                                <View style={styles.actionIcon}/>
                                <Text style={styles.actionText}>Guardar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.actionItem}
                                onPress={handlePrint}
                            >
                                <View style={styles.actionIcon}/>
                                <Text style={styles.actionText}>Imprimir</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navOrAlert(NOTICE_LIST_SCREEN, "Lista de avisos")}
                    >
                        <Text style={styles.backButtonText}>Volver a Lista</Text>
                    </TouchableOpacity>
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
    metaCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
    },
    metaHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    metaIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#dbeafe",
        marginRight: 10,
    },
    metaTextWrapper: {
        flex: 1,
    },
    metaTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
    },
    metaDateRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
    },
    metaDateIcon: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: "#e5e7eb",
        marginRight: 6,
    },
    metaDateText: {
        fontSize: 12,
        color: "#6b7280",
    },
    metaBottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
    },
    metaTimeRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    metaTimeIcon: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: "#e5e7eb",
        marginRight: 6,
    },
    metaTimeText: {
        fontSize: 12,
        color: "#6b7280",
    },
    metaBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: "#fee2e2",
    },
    metaBadgeText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#b91c1c",
    },
    imagePlaceholder: {
        height: 180,
        borderRadius: 16,
        backgroundColor: "#e5e7eb",
        marginBottom: 12,
    },
    bodyCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    bodyText: {
        fontSize: 13,
        color: "#4b5563",
        lineHeight: 20,
        marginBottom: 8,
    },
    bodySubtitle: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111827",
        marginTop: 4,
        marginBottom: 8,
    },
    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 6,
    },
    bulletDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#2563eb",
        marginTop: 7,
        marginRight: 8,
    },
    bulletText: {
        flex: 1,
        fontSize: 13,
        color: "#4b5563",
        lineHeight: 20,
    },
    infoCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    infoTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 10,
    },
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 6,
    },
    infoLabel: {
        fontSize: 13,
        color: "#6b7280",
    },
    infoValue: {
        fontSize: 13,
        color: "#111827",
    },
    priorityWrapper: {
        flexDirection: "row",
        alignItems: "center",
    },
    priorityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#ef4444",
        marginRight: 6,
    },
    priorityText: {
        fontSize: 13,
        color: "#b91c1c",
        fontWeight: "500",
    },
    actionsCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    actionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8,
    },
    actionItem: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 8,
    },
    actionIcon: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: "#e5e7eb",
        marginBottom: 6,
    },
    actionText: {
        fontSize: 12,
        color: "#111827",
    },
    backButton: {
        marginTop: 4,
        backgroundColor: "#2563eb",
        borderRadius: 999,
        paddingVertical: 14,
        alignItems: "center",
        marginBottom: 8,
    },
    backButtonText: {
        color: "#ffffff",
        fontSize: 15,
        fontWeight: "600",
    },
});