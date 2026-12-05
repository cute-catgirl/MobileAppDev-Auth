import { SignInForm, signInSchema } from "@/schema/signInSchema";
import { supabase } from "@/utils/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useRouter } from "expo-router";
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
    const router = useRouter();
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

    const onSubmit = async (data: SignInForm) => {
        try {
            const { error: signInError } =
                await supabase.auth.signInWithPassword({
                    email: data.email,
                    password: data.password,
                });
            if (signInError) {
                Alert.alert(signInError.message);
                return;
            }

            router.replace("/home");
        } catch {
            Alert.alert("Unable to sign in right now");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sign in</Text>
            <Text style={styles.label}>Email address</Text>
            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        value={value}
                        onChangeText={onChange}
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
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        secureTextEntry={true}
                        value={value}
                        onChangeText={onChange}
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
            <Link href="/signUp" style={styles.link} replace>
                Don't have an account? Sign up
            </Link>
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
    title: {
        fontSize: 24,
        fontWeight: "bold",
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
    link: {
        color: "blue",
        fontSize: 16,
        paddingTop: 8,
    },
});
