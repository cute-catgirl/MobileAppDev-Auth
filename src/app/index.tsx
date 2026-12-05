// import { supabase } from "@/utils/supabase";
// import { JwtPayload } from "@supabase/supabase-js";
// import { useRouter } from "expo-router";
// import { useEffect, useState } from "react";
// import { Pressable, StyleSheet, Text, View } from "react-native";

// export default function Index() {
//     const router = useRouter();
//     const [claims, setClaims] = useState<JwtPayload | null>(null);
//     useEffect(() => {
//         supabase.auth.getClaims().then(({ data }) => {
//             setClaims(data?.claims ?? null);
//         });
//         supabase.auth.onAuthStateChange(() => {
//             supabase.auth.getClaims().then(({ data }) => {
//                 setClaims(data?.claims ?? null);
//             });
//         });
//     }, []);
//     return (
//         <View style={styles.container}>
//             {claims && <Text>{claims.sub}</Text>}
//             <View style={styles.linksContainer}>
//                 <Pressable
//                     onPress={() => router.push("/signIn")}
//                     style={({ pressed }) => [
//                         styles.button,
//                         pressed && styles.buttonPressed,
//                     ]}
//                 >
//                     <Text style={styles.buttonText}>Sign in</Text>
//                 </Pressable>
//                 <Pressable
//                     onPress={() => router.push("/signUp")}
//                     style={({ pressed }) => [
//                         styles.button,
//                         pressed && styles.buttonPressed,
//                     ]}
//                 >
//                     <Text style={styles.buttonText}>Sign up</Text>
//                 </Pressable>
//             </View>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "center",
//         marginHorizontal: "15%",
//     },
//     linksContainer: {
//         width: "100%",
//         alignItems: "center",
//     },
//     button: {
//         backgroundColor: "blue",
//         borderRadius: 8,
//         padding: 8,
//         marginTop: 12,
//         width: "100%",
//         alignItems: "center",
//     },
//     buttonPressed: {
//         backgroundColor: "lightskyblue",
//     },
//     buttonText: {
//         color: "white",
//         fontWeight: "bold",
//     },
// });

import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useAuth } from "@/context/AuthContext";

export default function IndexScreen() {
    const { session, isLoading } = useAuth();
    if (isLoading) {
        return (
            <View>
                <ActivityIndicator size="large" color="#2563EB" />
            </View>
        );
    }

    return <Redirect href={session ? "/home" : "/signIn"} />;
}
