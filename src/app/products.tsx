import API_URL from '@/config'
import { products } from '@/types'
import { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native'

export default function ProductsScreen() {
    const [productList, setProductList] = useState<products[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const loadProducts = async () => {
        try {
            setLoading(true);
            const res = await fetch(API_URL);
            const data = await res.json();
            setProductList(data.products ?? data);
            setError("");
        } catch (err) {
            setError("Loading Fail");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
    if (error) return <Text style={styles.error}>{error}</Text>;

    return (
        <FlatList
            data={productList}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            refreshing={loading}
            onRefresh={loadProducts}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Image
                        source={{ uri: item.thumbnail }}
                        style={styles.image}
                    />
                    <View style={styles.body}>
                        <Text style={styles.badge}>{item.category}</Text>
                        <Text style={styles.name}>{item.title}</Text>
                        <View style={styles.footer}>
                            <Text style={styles.price}>฿{item.price.toLocaleString()}</Text>
                            <Text style={styles.rating}>★ {item.rating}</Text>
                        </View>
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
    price: { fontSize: 16, fontWeight: "600", color: "#0f172a" },
    footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 6 },
    rating: { color: "#d97706", fontWeight: "bold" },
    error: { margin: 24, color: "#dc2626", fontSize: 16 },
});