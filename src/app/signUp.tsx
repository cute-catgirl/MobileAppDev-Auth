import { SignUpForm, signUpSchema } from "@/schema/signUpSchema";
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

export default function SignUp() {
    const router = useRouter();
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<SignUpForm>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        },
        mode: "onChange",
    });

    const onSubmit = async (data: SignUpForm) => {
        const showError = (message: string, error: string) => {
            Alert.alert(message, error);
        };

        if (data.password != data.confirmPassword) {
            showError("Passwords do not match", "");
            return;
        }

        try {
            const { error: signUpError } = await supabase.auth.signUp({
                email: data.email,
                password: data.password,
            });
            if (signUpError) {
                showError("Could not sign up.", signUpError.message);
                return;
            }

            router.replace("/home");
        } catch {
            Alert.alert("Unable to sign up right now");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sign up</Text>
            <Text style={styles.label}>First name</Text>
            <Controller
                control={control}
                name="firstName"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        value={value}
                        onChangeText={onChange}
                        placeholder="John"
                        style={styles.field}
                    />
                )}
            />
            {errors.firstName && (
                <Text style={styles.error}>{errors.firstName.message}</Text>
            )}
            <Text style={styles.label}>Last name</Text>
            <Controller
                control={control}
                name="lastName"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        value={value}
                        onChangeText={onChange}
                        placeholder="Doe"
                        style={styles.field}
                    />
                )}
            />
            {errors.lastName && (
                <Text style={styles.error}>{errors.lastName.message}</Text>
            )}
            <Text style={styles.label}>Email address</Text>
            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        value={value}
                        onChangeText={onChange}
                        placeholder="johndoe@example.com"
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
                        placeholder="Correct-Horse-Battery-Staple"
                        style={styles.field}
                    />
                )}
            />
            {errors.password && (
                <Text style={styles.error}>{errors.password.message}</Text>
            )}
            <Text style={styles.label}>Confirm Password</Text>
            <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        secureTextEntry={true}
                        value={value}
                        onChangeText={onChange}
                        placeholder="Correct-Horse-Battery-Staple"
                        style={styles.field}
                    />
                )}
            />
            {errors.confirmPassword && (
                <Text style={styles.error}>
                    {errors.confirmPassword.message}
                </Text>
            )}
            <Pressable
                onPress={() => void handleSubmit(onSubmit)()}
                style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                ]}
            >
                <Text style={styles.buttonText}>Sign up</Text>
            </Pressable>
            <Link href="/signIn" style={styles.link} replace>
                Already have an account? Sign in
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
