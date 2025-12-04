import React, {useState} from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    Switch,
} from "react-native";
import {useNavigation} from "@react-navigation/native";
import {SafeAreaView} from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const EDIT_PROFILE_SCREEN = null;
const CHANGE_PHOTO_SCREEN = null;

export default function ProfileScreen() {
    const navigation = useNavigation();
    const [pushEnabled, setPushEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(false);

    const navOrAlert = (screenConst, label) => {
        if (!screenConst) {
            Alert.alert("Navigation", `Navigate to ${label} screen`);
            return;
        }
        navigation.navigate(screenConst);
    };

    const handleTogglePush = () => {
        setPushEnabled(!pushEnabled);
        Alert.alert("Acción", "Cambiar preferencias de notificaciones push");
    };

    const handleToggleEmail = () => {
        setEmailEnabled(!emailEnabled);
        Alert.alert("Acción", "Cambiar preferencias de notificaciones por email");
    };

    const handleLogout = () => {
        Alert.alert("Cerrar Sesión", "Esta acción cerraría la sesión del usuario");
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="chevron-back" size={22} color="#111827" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Mi Perfil</Text>
                </View>

                <ScrollView
                    style={styles.scroll}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.profileCard}>
                        <View style={styles.avatarWrapper}>
                            <View style={styles.avatar}/>
                            <TouchableOpacity
                                style={styles.cameraBadge}
                                onPress={() => navOrAlert(CHANGE_PHOTO_SCREEN, "Cambiar foto")}
                            >
                                <View style={styles.cameraInner}/>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.profileName}>María González</Text>
                        <Text style={styles.profileRole}>Residente</Text>
                    </View>

                    <View style={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>Información Personal</Text>

                        <View style={styles.infoRow}>
                            <View style={styles.infoIcon}/>
                            <View style={styles.infoTextWrapper}>
                                <Text style={styles.infoLabel}>Nombre completo</Text>
                                <Text style={styles.infoValue}>
                                    María Fernanda González López
                                </Text>
                            </View>
                        </View>

                        <View style={styles.infoRow}>
                            <View style={styles.infoIcon}/>
                            <View style={styles.infoTextWrapper}>
                                <Text style={styles.infoLabel}>Departamento</Text>
                                <Text style={styles.infoValue}>Recursos Humanos</Text>
                            </View>
                        </View>

                        <View style={styles.infoRow}>
                            <View style={styles.infoIcon}/>
                            <View style={styles.infoTextWrapper}>
                                <Text style={styles.infoLabel}>Correo electrónico</Text>
                                <Text style={styles.infoValue}>
                                    maria.gonzalez@empresa.com
                                </Text>
                            </View>
                        </View>

                        <View style={styles.infoRow}>
                            <View style={styles.infoIcon}/>
                            <View style={styles.infoTextWrapper}>
                                <Text style={styles.infoLabel}>Teléfono</Text>
                                <Text style={styles.infoValue}>+52 55 1234 5678</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>Notificaciones</Text>

                        <View style={styles.notifyRow}>
                            <View style={styles.infoIcon}/>
                            <View style={styles.notifyTextWrapper}>
                                <Text style={styles.notifyTitle}>Notificaciones push</Text>
                                <Text style={styles.notifySubtitle}>
                                    Recibir alertas en tiempo real
                                </Text>
                            </View>
                            <Switch
                                value={pushEnabled}
                                onValueChange={handleTogglePush}
                            />
                        </View>

                        <View style={styles.separator}/>

                        <View style={styles.notifyRow}>
                            <View style={styles.infoIcon}/>
                            <View style={styles.notifyTextWrapper}>
                                <Text style={styles.notifyTitle}>Notificaciones por email</Text>
                                <Text style={styles.notifySubtitle}>
                                    Recibir resúmenes semanales
                                </Text>
                            </View>
                            <Switch
                                value={emailEnabled}
                                onValueChange={handleToggleEmail}
                            />
                        </View>
                    </View>

                    <View style={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>Métodos de Pago</Text>
                        <Text style={styles.sectionSubtitle}>
                            Próximamente disponible
                        </Text>

                        <View style={styles.paymentPlaceholderWrapper}>
                            <View style={styles.paymentIcon}/>
                            <Text style={styles.paymentText}>
                                Esta función estará disponible pronto
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => navOrAlert(EDIT_PROFILE_SCREEN, "Editar perfil")}
                    >
                        <Text style={styles.editButtonText}>Editar Perfil</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={handleLogout}
                    >
                        <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {flex: 1, backgroundColor: "#ffffff"},
    container: {flex: 1, paddingHorizontal: 0, paddingTop: 0, backgroundColor: "#f5f7fb"},
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingTop: 16,
        paddingBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: "#ffffff",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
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
        marginRight: 32, // balance visual centering vs back button
    },
    scroll: {flex: 1},
    scrollContent: {paddingBottom: 32, paddingHorizontal: 16, paddingTop: 16},
    profileCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        paddingVertical: 24,
        paddingHorizontal: 16,
        alignItems: "center",
        marginBottom: 16,
    },
    avatarWrapper: {
        width: 110,
        height: 110,
        borderRadius: 55,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: "#e5e7eb",
    },
    cameraBadge: {
        position: "absolute",
        bottom: 8,
        right: 10,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#2563eb",
        justifyContent: "center",
        alignItems: "center",
    },
    cameraInner: {
        width: 18,
        height: 18,
        borderRadius: 4,
        backgroundColor: "#ffffff",
    },
    profileName: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        marginTop: 4,
    },
    profileRole: {
        fontSize: 13,
        color: "#6b7280",
        marginTop: 4,
    },
    sectionCard: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 12,
    },
    sectionSubtitle: {
        fontSize: 13,
        color: "#6b7280",
    },
    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: "#f3f4f6",
    },
    infoIcon: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: "#e5edff",
        marginRight: 12,
    },
    infoTextWrapper: {flex: 1},
    infoLabel: {fontSize: 12, color: "#6b7280"},
    infoValue: {
        fontSize: 14,
        color: "#111827",
        marginTop: 2,
        flexShrink: 1,
    },
    notifyRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
    },
    notifyTextWrapper: {flex: 1, marginLeft: 12},
    notifyTitle: {fontSize: 14, fontWeight: "500", color: "#111827"},
    notifySubtitle: {fontSize: 12, color: "#6b7280", marginTop: 2},
    separator: {
        height: 1,
        backgroundColor: "#f3f4f6",
        marginHorizontal: -16,
    },
    paymentPlaceholderWrapper: {
        marginTop: 24,
        paddingVertical: 24,
        justifyContent: "center",
        alignItems: "center",
    },
    paymentIcon: {
        width: 60,
        height: 60,
        borderRadius: 16,
        backgroundColor: "#f3f4f6",
        marginBottom: 12,
    },
    paymentText: {
        fontSize: 13,
        color: "#6b7280",
        textAlign: "center",
    },
    editButton: {
        marginTop: 8,
        backgroundColor: "#2563eb",
        borderRadius: 999,
        paddingVertical: 14,
        alignItems: "center",
    },
    editButtonText: {
        color: "#ffffff",
        fontSize: 15,
        fontWeight: "600",
    },
    logoutButton: {
        marginTop: 12,
        borderRadius: 999,
        paddingVertical: 14,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#fecaca",
        marginBottom: 8,
        backgroundColor: "#fff7f7",
    },
    logoutButtonText: {
        color: "#dc2626",
        fontSize: 15,
        fontWeight: "600",
    },
});