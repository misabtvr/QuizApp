import React from "react";
import { ActivityIndicator, Button, StyleSheet, Text, View } from "react-native";

const PaymentScreen = ({ loading, onPay }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dummy Payment</Text>
      <Text style={styles.subtitle}>Click to complete your participation payment.</Text>
      {loading ? <ActivityIndicator size="large" /> : <Button title="Pay Now" onPress={onPay} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, gap: 12 },
  title: { fontSize: 24, fontWeight: "bold" },
  subtitle: { fontSize: 16, color: "#444" },
});

export default PaymentScreen;
