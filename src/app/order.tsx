import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function OrderScreen() {
  const [priceText, setPriceText] = useState("");
  const [quantity, setQuantity] = useState(1);

  const trimmedPrice = priceText.trim();
  const parsedPrice = Number(trimmedPrice);
  const isValidPrice =
    trimmedPrice !== "" && !Number.isNaN(parsedPrice) && Number.isFinite(parsedPrice);

  const subtotal = isValidPrice ? parsedPrice * quantity : 0;
  const discount = isValidPrice && subtotal >= 200 ? subtotal * 0.1 : 0;
  const netTotal = isValidPrice ? subtotal - discount : 0;

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>ราคาต่อชิ้น (บาท)</Text>
        <TextInput
          style={styles.input}
          placeholder="กรอกราคาต่อชิ้น"
          keyboardType="decimal-pad"
          value={priceText}
          onChangeText={setPriceText}
        />
        <Text style={styles.label}>จำนวน</Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={[
              styles.qtyButton,
              quantity <= 1 && styles.qtyButtonDisabled,
            ]}
            onPress={handleDecrease}
            disabled={quantity <= 1}
          >
            <Text style={styles.qtyButtonText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.qtyValue}>{quantity}</Text>

          <TouchableOpacity style={styles.qtyButton} onPress={handleIncrease}>
            <Text style={styles.qtyButtonText}>+</Text>
          </TouchableOpacity>
        </View>


        <View style={styles.summaryBox}>
          {!isValidPrice ? (
            <Text style={styles.warningText}>กรุณากรอกราคาสินค้า</Text>
          ) : (
            <>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>ยอดรวม</Text>
                <Text style={styles.summaryValue}>{subtotal.toFixed(2)} บาท</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>ส่วนลด (10% เมื่อครบ 200 บาท)</Text>
                <Text style={styles.discountValue}>-{discount.toFixed(2)} บาท</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.netLabel}>ยอดสุทธิ</Text>
                <Text style={styles.netValue}>{netTotal.toFixed(2)} บาท</Text>
              </View>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F4F7",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 18,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 17,
    backgroundColor: "#F9FAFB",
    marginBottom: 16,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    marginBottom: 20,
  },
  qtyButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  qtyButtonText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  qtyValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    minWidth: 32,
    textAlign: "center",
  },
  summaryBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  warningText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#DC2626",
    textAlign: "center",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#4B5563",
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  discountValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#16A34A",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 8,
  },
  netLabel: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
  },
  netValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563EB",
  },
});