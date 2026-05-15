import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { ScreenContainer } from "../components/ScreenContainer";
import { SurfaceCard } from "../components/SurfaceCard";
import { api } from "../services/api";
import { colors, radii, spacing } from "../theme/tokens";

export function LoginScreen({ auth }) {
  const [email, setEmail] = useState("student@university.edu");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await api.login(trimmedEmail, trimmedPassword);
      auth.login(response);
    } catch (e) {
      setError(e?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.root}>
        <Text style={styles.brand}>CampusPulse</Text>
        <Text style={styles.tagline}>Ignite Your Campus Impact</Text>

        <SurfaceCard style={styles.formCard}>
          <Text style={styles.label}>College Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={styles.input}
            placeholder="student@university.edu"
          />

          <Text style={[styles.label, { marginTop: spacing.md }]}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
            placeholder="Enter password"
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable style={styles.primaryButton} onPress={handleSubmit} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryButtonText}>Sign In</Text>
            )}
          </Pressable>
        </SurfaceCard>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    gap: spacing.sm
  },
  brand: {
    fontSize: 40,
    lineHeight: 44,
    fontWeight: "800",
    color: colors.primary,
    textAlign: "center"
  },
  tagline: {
    textAlign: "center",
    color: colors.subtleText,
    marginBottom: spacing.md
  },
  formCard: {
    padding: spacing.lg,
    borderRadius: radii.xl
  },
  label: {
    color: colors.text,
    marginBottom: spacing.xs,
    fontWeight: "600"
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: "#fff",
    paddingHorizontal: spacing.sm,
    paddingVertical: 12
  },
  primaryButton: {
    marginTop: spacing.lg,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center"
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700"
  },
  errorText: {
    color: "#b03030",
    marginTop: spacing.sm
  }
});
