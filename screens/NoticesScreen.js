import React, {useEffect, useState, useCallback, useMemo} from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    RefreshControl,
} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {SafeAreaView} from "react-native-safe-area-context";
import AppHeader from "../components/AppHeader";
import { Ionicons } from "@expo/vector-icons";
import AvisosController from "../controllers/AvisosController";
import AvisoFormModal from "../components/AvisoFormModal";

const NOTICE_DETAIL_SCREEN = "DetalleAviso";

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

export default function NoticesScreen() {
    const navigation = useNavigation();
    const [category, setCategory] = useState("Todos");
    const [avisos, setAvisos] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [formVisible, setFormVisible] = useState(false);

    useEffect(() => {
        const init = async () => {
            await AvisosController.initialize();
            setAvisos(AvisosController.getAll());
        };
        init();
        const listener = () => setAvisos([...AvisosController.getAll()]);
        AvisosController.addListener(listener);
        return () => AvisosController.removeListener(listener);
    }, []);

    const fetchAvisos = async () => {
        await AvisosController.fetchAvisos();
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchAvisos().then(() => setRefreshing(false));
    }, []);

    const handleNoticePress = avisoId => {
        navigation.navigate(NOTICE_DETAIL_SCREEN, { avisoId });
    };

    const handleCreateAviso = async payload => {
        await AvisosController.createAviso(payload);
        setFormVisible(false);
    };

    const categories = useMemo(() => {
        const dynamic = Array.from(
            new Set(avisos.map(item => item.categoria).filter(Boolean)),
        );
        return ["Todos", ...dynamic];
    }, [avisos]);

    const filteredAvisos = useMemo(() => (
        category === "Todos"
            ? avisos
            : avisos.filter(aviso => aviso.categoria === category)
    ), [avisos, category]);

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
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                >
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.chipsRow}
                    >
                        {categories.map(renderCategoryChip)}
                    </ScrollView>

                    {filteredAvisos.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Ionicons name="folder-open" size={28} color="#9ca3af" />
                            <Text style={styles.emptyTitle}>No hay avisos</Text>
                            <Text style={styles.emptySubtitle}>
                                Pulsa el botón + para crear un aviso.
                            </Text>
                        </View>
                    ) : (
                        filteredAvisos.map(aviso => {
                            const icon = categoryIcon(aviso.categoria);
                            return (
                                <TouchableOpacity
                                    key={aviso.id}
                                    style={styles.noticeCard}
                                    onPress={() => handleNoticePress(aviso.id)}
                                >
                                    <View style={styles.noticeHeaderRow}>
                                        <View style={[styles.noticeIcon, { backgroundColor: icon.bg }]}>
                                            <Ionicons name={icon.name} size={18} color={icon.color} />
                                        </View>
                                        <View style={styles.noticeHeaderText}>
                                            <Text style={styles.noticeTitle}>
                                                {aviso.titulo}
                                            </Text>
                                            <Text style={styles.noticeDate}>
                                                {new Date(aviso.fecha).toLocaleDateString()}
                                            </Text>
                                        </View>
                                        <View style={[styles.badge, priorityBadgeStyle(aviso.prioridad)]}>
                                            <Text style={[styles.badgeText, priorityBadgeText(aviso.prioridad)]}>
                                                {aviso.prioridad || "N/A"}
                                            </Text>
                                        </View>
                                    </View>
                                    <Text style={styles.noticeBody} numberOfLines={3}>
                                        {aviso.descripcion || "Sin descripción"}
                                    </Text>
                                    <View style={styles.noticeFooterRow}>
                                        <Text style={styles.noticeSource}>{aviso.categoria || "General"}</Text>
                                        <Text style={styles.noticeMore}>Ver más</Text>
                                    </View>
                                </TouchableOpacity>
                            );
                        })
                    )}
                </ScrollView>

                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => setFormVisible(true)}
                >
                    <Ionicons name="add" size={28} color="#ffffff" />
                </TouchableOpacity>

                <AvisoFormModal
                    visible={formVisible}
                    onClose={() => setFormVisible(false)}
                    onSubmit={handleCreateAviso}
                />
            </View>
        </SafeAreaView>
    );
}

const priorityBadgeStyle = prioridad => {
    switch (prioridad) {
        case "Alta":
            return styles.badgeRed;
        case "Media":
            return styles.badgeBlue;
        case "Baja":
            return styles.badgeYellow;
        default:
            return styles.badgeNeutral;
    }
};

const priorityBadgeText = prioridad => {
    switch (prioridad) {
        case "Alta":
            return styles.badgeTextRed;
        case "Media":
            return styles.badgeTextBlue;
        case "Baja":
            return styles.badgeTextYellow;
        default:
            return styles.badgeTextNeutral;
    }
};

const styles = StyleSheet.create({
    safeArea: {flex: 1, backgroundColor: "#f5f7fb"},
    container: {flex: 1, paddingHorizontal: 16, paddingTop: 0},
    scroll: {flex: 1},
    scrollContent: {paddingBottom: 120},
    chipsRow: {
        flexDirection: "row",
        paddingRight: 8,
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
    noticeIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        marginRight: 10,
        justifyContent: "center",
        alignItems: "center",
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
    badgeNeutral: {backgroundColor: "#e5e7eb"},
    badgeText: {
        fontSize: 11,
        fontWeight: "600",
    },
    badgeTextRed: {color: "#b91c1c"},
    badgeTextBlue: {color: "#1d4ed8"},
    badgeTextYellow: {color: "#b45309"},
    badgeTextNeutral: {color: "#374151"},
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
    fab: {
        position: "absolute",
        right: 24,
        bottom: 80,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#2563eb",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: {width: 0, height: 3},
    },
    emptyState: {
        marginTop: 40,
        alignItems: "center",
    },
    emptyTitle: {
        marginTop: 12,
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    emptySubtitle: {
        marginTop: 4,
        fontSize: 13,
        color: "#6b7280",
        textAlign: "center",
    },
});