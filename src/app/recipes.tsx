import API_URL from '@/config'
import { Recipe } from '@/types'
import { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native'

export default function Recipes() {
    const [recipes, setRecipes] = useState<Recipe[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const loadRecipes = async () => {
        try {
            setLoading(true);
            const res = await fetch(API_URL);
            const data = await res.json();
            setRecipes(data.recipes);
            setError("");
        } catch (err) {
            setError("Loading Fail");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRecipes();
    }, []);

    if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
    if (error) return <Text style={styles.error}>{error}</Text>;

    return (
        <FlatList 
            data={recipes}
            keyExtractor={(item) => item.id.toString()}
           contentContainerStyle={styles.list}
           refreshing={loading}
              onRefresh={loadRecipes}
          renderItem={({ item }) => (
            <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.body}>
                    <Text style={styles.badge}>{item.cuisine}</Text>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.meal}>มื้อ {item.mealType.join(", ")}</Text>
                        <Text>{item.prepTimeMinutes * item.cookTimeMinutes}</Text>
                        <Text style={styles.rating}> ★ {item.rating}</Text>
                </View>
            </View>
        )}
        />
    )
}

const styles = StyleSheet.create({
    list: { padding: 16, gap: 16 },
    card: { backgroundColor: "#fff", borderRadius: 14, overflow: "hidden", elevation: 2 },
    image: { width: "100%", height: 160 },
    body: { padding: 14, gap: 4 },
    badge: {
        alignSelf: "flex-start",
        backgroundColor: "#dbeafe",
        color: "#1d4ed8",
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 10,
        fontSize: 12,
    },
    name: { fontSize: 18, fontWeight: "bold" },
    meal: { color: "#64748b" },
    footer: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
    rating: { color: "#d97706", fontWeight: "bold" },
    error: { margin: 24, color: "#dc2626", fontSize: 16 },
});