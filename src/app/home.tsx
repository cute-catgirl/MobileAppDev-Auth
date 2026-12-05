import { supabase } from "@/utils/supabase";
import { useRouter } from "expo-router";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
    const router = useRouter();

    const onSignOut = async () => {
        try {
            const { error: signOutError } = await supabase.auth.signOut();
            if (signOutError) {
                Alert.alert(signOutError.message);
                return;
            }

            router.replace("/");
        } catch {
            Alert.alert("Unable to sign out right now");
        }
    };

    return (
        <View style={styles.container}>
            <Text>Home Page</Text>
            <View style={styles.buttonContainer}>
                <Pressable
                    onPress={() => router.replace("/")}
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                    ]}
                >
                    <Text style={styles.buttonText}>Back to Index</Text>
                </Pressable>
                <Pressable
                    onPress={() => void onSignOut()}
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                    ]}
                >
                    <Text style={styles.buttonText}>Sign out</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: "15%",
    },
    buttonContainer: {
        width: "100%",
        alignItems: "center",
    },
    button: {
        backgroundColor: "blue",
        borderRadius: 8,
        padding: 8,
        marginTop: 12,
        width: "100%",
        alignItems: "center",
    },
    buttonPressed: {
        backgroundColor: "lightskyblue",
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
});
