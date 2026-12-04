import { supabase } from "@/utils/supabase";
import { JwtPayload } from "@supabase/supabase-js";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
    const [claims, setClaims] = useState<JwtPayload | null>(null);
    useEffect(() => {
        supabase.auth.getClaims().then(({ data }) => {
            setClaims(data?.claims ?? null);
        });
        supabase.auth.onAuthStateChange(() => {
            supabase.auth.getClaims().then(({ data }) => {
                setClaims(data?.claims ?? null);
            });
        });
    }, []);
    return (
        <View style={styles.container}>
            {claims && <Text>{claims.sub}</Text>}
            <Link href="/signIn">Sign in</Link>
            <Link href="/signUp">Sign up</Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});
