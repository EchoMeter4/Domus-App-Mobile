import React from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const HOME_SCREEN = "App";
const FORGOT_PASSWORD_SCREEN = null;
const REGISTER_SCREEN = null;

export default function LoginScreen() {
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
            <View style={styles.content}>
                {/* Logo */}
                <View style={styles.logoWrapper}>
                    <View style={styles.logo} />
                    <Text style={styles.title}>Domus App</Text>
                    <Text style={styles.subtitle}>Administración de Condominios</Text>
                </View>

                {/* Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Iniciar Sesión</Text>

                    <Text style={styles.label}>Correo Electrónico</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="tu@email.com"
                        placeholderTextColor="#9aa1b2"
                    />

                    <Text style={styles.label}>Contraseña</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="••••••••"
                        secureTextEntry
                        placeholderTextColor="#9aa1b2"
                    />

                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={() => navOrAlert(HOME_SCREEN, "Home")}
                    >
                        <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() =>
                            navOrAlert(FORGOT_PASSWORD_SCREEN, "Forgot Password")
                        }
                    >
                        <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <Text style={styles.accountText}>¿No tienes cuenta?</Text>

                    <TouchableOpacity
                        onPress={() => navOrAlert(REGISTER_SCREEN, "Register")}
                    >
                        <Text style={styles.registerText}>Registrarse</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: "#f2f4f7" },
    content: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 0,
    },
    logoWrapper: { alignItems: "center", marginBottom: 30 },
    logo: {
        width: 70,
        height: 70,
        backgroundColor: "#2563eb",
        borderRadius: 20,
        marginBottom: 10,
    },
    title: { fontSize: 28, fontWeight: "bold", color: "#1f2937" },
    subtitle: { fontSize: 14, color: "#6b7280" },
    card: {
        width: "85%",
        backgroundColor: "white",
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 10,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#1f2937",
    },
    label: {
        marginTop: 10,
        fontSize: 14,
        fontWeight: "500",
        color: "#1f2937",
    },
    input: {
        backgroundColor: "#f3f4f6",
        borderRadius: 10,
        padding: 12,
        marginTop: 5,
        fontSize: 16,
        color: "#111827",
    },
    loginButton: {
        backgroundColor: "#2563eb",
        padding: 14,
        borderRadius: 10,
        marginTop: 25,
        alignItems: "center",
    },
    loginButtonText: {
        fontSize: 16,
        color: "white",
        fontWeight: "600",
    },
    forgotText: {
        textAlign: "center",
        marginTop: 15,
        color: "#2563eb",
        fontSize: 14,
    },
    divider: {
        marginTop: 20,
        height: 1,
        backgroundColor: "#e5e7eb",
        width: "100%",
    },
    accountText: {
        textAlign: "center",
        marginTop: 15,
        color: "#6b7280",
        fontSize: 14,
    },
    registerText: {
        textAlign: "center",
        marginTop: 5,
        color: "#2563eb",
        fontSize: 15,
        fontWeight: "600",
    },
});