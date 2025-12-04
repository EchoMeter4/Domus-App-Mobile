import React, {useEffect, useState, useMemo} from "react";
import {useRoute} from "@react-navigation/native";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {Ionicons} from "@expo/vector-icons";
import AvisosController from "../controllers/AvisosController";
import AvisoFormModal from "../components/AvisoFormModal";

const NOTICE_LIST_SCREEN = "Notices";

const categoryIcon = categoria => {
    switch (categoria) {
        case "Mantenimiento":
            return { name: "construct", bg: "#f0f9ff", color: "#0369a1" };
        case "Eventos":
            return { name: "balloon", bg: "#fff1f2", color: "#be123c" };
        case "Seguridad":
            return { name: "shield-checkmark", bg: "#ecfccb", color: "#3f6212" };
        default:
            return { name: "information-circle", bg: "#ede9fe", color: "#5b21b6" };
    }
};

export default function NoticeDetailScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const {avisoId} = route.params || {};
    const [aviso, setAviso] = useState(null);
    const [formVisible, setFormVisible] = useState(false);

    useEffect(() => {
        const init = async () => {
            await AvisosController.initialize();
            const existing = AvisosController.getById(avisoId);
            if (existing) {
                setAviso(existing);
            } else {
                const fetched = await AvisosController.fetchAvisoById(avisoId);
                if (!fetched) {
                    Alert.alert('Aviso', 'No se encontró el aviso.', [
                        {text: 'Aceptar', onPress: () => navigation.goBack()},
                    ]);
                }
            }
        };
        init();
        const listener = () => {
            const updated = AvisosController.getById(avisoId);
            if (updated) setAviso({...updated});
        };
        AvisosController.addListener(listener);
        return () => AvisosController.removeListener(listener);
    }, [avisoId, navigation]);

    if (!aviso) {
        return (
            <View style={styles.container}>
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons
                            name="chevron-back" size={22} color="#111827"
                        />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Detalle de Aviso</Text>
                </View>
                <View style={styles.loadingState}>
                    <Text style={styles.loadingText}>Cargando...</Text>
                </View>
            </View>
        );
    }

    const handleDelete = () => {
        Alert.alert(
            'Eliminar aviso',
            'Esta acción no se puede deshacer. ¿Deseas continuar?',
            [
                {text: 'Cancelar', style: 'cancel'},
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: async () => {
                        await AvisosController.deleteAviso(aviso.id);
                        navigation.goBack();
                    },
                },
            ],
        );
    };

    const handleEdit = async payload => {
        await AvisosController.updateAviso(aviso.id, payload);
        setFormVisible(false);
    };

    const iconInfo = categoryIcon(aviso?.categoria);

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="chevron-back" size={22} color="#111827"/>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Detalle de Aviso</Text>
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* meta + body cards use aviso data */}
                <View style={styles.metaCard}>
                    <View style={styles.metaHeaderRow}>
                        <View style={[styles.metaIcon, { backgroundColor: iconInfo.bg }]}>
                            <Ionicons name={iconInfo.name} size={20} color={iconInfo.color} />
                        </View>
                        <View style={styles.metaTextWrapper}>
                            <Text style={styles.metaTitle}>
                                {aviso.titulo}
                            </Text>
                            <View style={styles.metaDateRow}>
                                <Ionicons
                                    name="calendar" size={14} color="#6b7280"
                                    style={styles.metaDateIcon}
                                />
                                <Text style={styles.metaDateText}>
                                    {new Date(aviso.fecha).toLocaleDateString()}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.metaBottomRow}>
                        <View style={styles.metaBadge}>
                            <Ionicons
                                name="pricetag" size={14} color="#b91c1c"
                                style={{marginRight: 6}}
                            />
                            <Text
                                style={styles.metaBadgeText}
                            >{aviso.prioridad || 'Sin prioridad'}</Text>
                        </View>
                        <View style={styles.metaBadgeAlt}>
                            <Ionicons
                                name="folder" size={14} color="#1d4ed8"
                                style={{marginRight: 6}}
                            />
                            <Text
                                style={styles.metaBadgeAltText}
                            >{aviso.categoria || 'General'}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.bodyCard}>
                    <Text style={styles.bodyText}>
                        {aviso.descripcion || 'Sin descripción.'}
                    </Text>
                </View>

                <View style={styles.actionsCard}>
                    <Text style={styles.infoTitle}>Acciones Rápidas</Text>

                    <View style={styles.actionsRow}>
                        <TouchableOpacity
                            style={styles.actionItem}
                            onPress={() => setFormVisible(true)}
                        >
                            <Ionicons
                                name="create" size={18} color="#2563eb"
                                style={styles.actionIcon}
                            />
                            <Text style={styles.actionText}>Editar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.actionItem}
                            onPress={handleDelete}
                        >
                            <Ionicons
                                name="trash" size={18} color="#dc2626"
                                style={styles.actionIcon}
                            />
                            <Text
                                style={[styles.actionText, {color: '#dc2626'}]}
                            >Eliminar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            <AvisoFormModal
                visible={formVisible}
                onClose={() => setFormVisible(false)}
                onSubmit={handleEdit}
                initialValues={aviso}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    safeArea: {flex: 1, backgroundColor: "#ffffff"},
    container: {
        flex: 1,
        paddingHorizontal: 0,
        paddingTop: 0,
        backgroundColor: "#f5f7fb"
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingTop: 70,
        paddingBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: "#ffffff",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 2},
        elevation: 3,
    },
    backButton: {
        paddingRight: 8,
        paddingVertical: 4,
    },
    headerTitle: {
        flex: 1,
        textAlign: "center",
        fontSize: 18,
        fontWeight: "600",
        color: "#111827",
        marginRight: 32,
    },
    scroll: {flex: 1},
    scrollContent: {paddingBottom: 32, paddingHorizontal: 16, paddingTop: 16},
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
        marginRight: 10,
        justifyContent: "center",
        alignItems: "center",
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
    metaBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: '#fee2e2',
    },
    metaBadgeText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#b91c1c",
    },
    metaBadgeAlt: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: '#e0f2fe',
    },
    metaBadgeAltText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#1d4ed8",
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
        marginBottom: 6,
    },
    backButtonOutlined: {
        marginTop: 16,
        marginBottom: 24,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        paddingVertical: 12,
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    backButtonText: {
        color: "#2563eb",
        fontSize: 15,
        fontWeight: "600",
    },
    loadingState: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 20,
    },
    loadingText: {
        fontSize: 16,
        color: "#6b7280",
    },
});
