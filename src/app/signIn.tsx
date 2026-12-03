import { SignInForm, signInSchema } from "@/schema/signInSchema";
import { supabase } from "@/utils/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function signIn() {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<SignInForm>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onChange",
    });

    let emailValue = "";
    let passwordValue = "";

    const onSubmit = async () => {
        // Alert.alert("Welcome back!");
        try {
            const { error: signInError } =
                await supabase.auth.signInWithPassword({
                    email: emailValue,
                    password: passwordValue,
                });
            if (signInError) {
                Alert.alert(signInError.message);
                return;
            }
        } catch {
            Alert.alert("Unable to sign in right now");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Email address</Text>
            <Controller
                control={control}
                name="email"
                render={({ field: { value } }) => (
                    <TextInput
                        value={value}
                        onChangeText={(value) => (emailValue = value)}
                        placeholder="your@email.com"
                        style={styles.field}
                    />
                )}
            />
            {errors.email && (
                <Text style={styles.error}>{errors.email.message}</Text>
            )}
            <Text style={styles.label}>Password</Text>
            <Controller
                control={control}
                name="password"
                render={({ field: { value } }) => (
                    <TextInput
                        secureTextEntry={true}
                        value={value}
                        onChangeText={(value) => (passwordValue = value)}
                        placeholder="Passw0rd"
                        style={styles.field}
                    />
                )}
            />
            {errors.password && (
                <Text style={styles.error}>{errors.password.message}</Text>
            )}
            <Pressable
                onPress={() => void handleSubmit(onSubmit)()}
                style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                ]}
            >
                <Text style={styles.buttonText}>Sign in</Text>
            </Pressable>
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
    label: {
        alignSelf: "flex-start",
        marginTop: 12,
    },
    field: {
        backgroundColor: "white",
        width: "100%",
        borderRadius: 8,
        borderColor: "lightsteelblue",
        borderWidth: 2,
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
    error: {
        color: "red",
    },
});
