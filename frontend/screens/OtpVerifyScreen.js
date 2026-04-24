import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const OtpVerifyScreen = ({ email, onVerify }) => {
  const [otp, setOtp] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>{`Enter the OTP sent to ${email}`}</Text>
      <TextInput
        style={styles.input}
        placeholder="6-digit OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
        maxLength={6}
      />
      <Button title="Verify & Continue" onPress={() => onVerify({ email, otp })} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, gap: 10 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 15, color: "#444" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, backgroundColor: "#fff" },
});

export default OtpVerifyScreen;
