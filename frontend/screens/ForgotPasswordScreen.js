import React, { useState } from "react";
import { Alert, Button, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const ForgotPasswordScreen = ({ onSendOtp, onResetPassword, onBackToSignin }) => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const sendOtp = async () => {
    if (!email.trim()) {
      Alert.alert("Validation", "Enter your email.");
      return;
    }
    await onSendOtp({ email });
  };

  const doReset = async () => {
    if (!email.trim() || !otp.trim() || !newPassword.trim()) {
      Alert.alert("Validation", "Email, OTP and new password are required.");
      return;
    }
    await onResetPassword({ email, otp, new_password: newPassword });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <Button title="Send OTP" onPress={sendOtp} />
      <TextInput style={styles.input} placeholder="OTP" value={otp} onChangeText={setOtp} keyboardType="number-pad" maxLength={6} />
      <View style={styles.passwordRow}>
        <TextInput
          style={[styles.input, styles.passwordInput]}
          placeholder="New Password"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry={!showPassword}
        />
        <Pressable style={styles.toggleBtn} onPress={() => setShowPassword((prev) => !prev)}>
          <Text style={styles.toggleText}>{showPassword ? "Hide" : "Show"}</Text>
        </Pressable>
      </View>
      <Button title="Reset Password" onPress={doReset} />
      <Text style={styles.link} onPress={onBackToSignin}>
        Back to Sign In
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, gap: 10 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, backgroundColor: "#fff" },
  passwordRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  passwordInput: { flex: 1 },
  toggleBtn: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8, backgroundColor: "#dde6f8" },
  toggleText: { color: "#1e4d9c", fontWeight: "700" },
  link: { color: "#1976d2", marginTop: 10 },
});

export default ForgotPasswordScreen;
