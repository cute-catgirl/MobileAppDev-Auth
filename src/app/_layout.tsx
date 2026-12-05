import { AuthProvider, useAuth } from "@/context/AuthContext";
import { JwtPayload } from "@supabase/supabase-js";
import { Stack } from "expo-router";
import { useState } from "react";

function Navigator() {
    const { user } = useAuth();
    return (
        <Stack>
            <Stack.Screen
                name="signIn"
                options={{
                    title: "Sign In",
                }}
            />
            <Stack.Screen
                name="signUp"
                options={{
                    title: "Sign Up",
                }}
            />
            <Stack.Protected guard={!!user}>
                <Stack.Screen
                    name="home"
                    options={{
                        title: "Home",
                    }}
                />
            </Stack.Protected>
        </Stack>
    );
}

export default function RootLayout() {
    const [claims, setClaims] = useState<JwtPayload | null>(null);

    return (
        <AuthProvider>
            <Navigator />
        </AuthProvider>
    );
}
