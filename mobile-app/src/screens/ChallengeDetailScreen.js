import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { ScreenContainer } from "../components/ScreenContainer";
import { SurfaceCard } from "../components/SurfaceCard";
import { api } from "../services/api";
import { colors, spacing } from "../theme/tokens";

export function ChallengeDetailScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api
      .challengeDetail()
      .then((res) => setDetail(res))
      .finally(() => setLoading(false));
  }, []);

  const submitProof = async () => {
    setSubmitting(true);
    try {
      const res = await api.submitProof(note);
      Alert.alert("Submitted", res.message);
      navigation.goBack();
    } catch (e) {
      Alert.alert("Submission failed", "Backend is unavailable. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <SurfaceCard style={styles.heroCard}>
            <Text style={styles.badge}>+{detail.reward} PTS</Text>
            <Text style={styles.title}>{detail.title}</Text>
            <Text style={styles.description}>{detail.description}</Text>
          </SurfaceCard>

          <View style={styles.statsRow}>
            <SurfaceCard style={styles.statCard}>
              <Text style={styles.statLabel}>Impact</Text>
              <Text style={styles.statValue}>{detail.impact}</Text>
            </SurfaceCard>
            <SurfaceCard style={styles.statCard}>
              <Text style={styles.statLabel}>Joined</Text>
              <Text style={styles.statValue}>{detail.joined} students</Text>
            </SurfaceCard>
          </View>

          <Text style={styles.sectionTitle}>Add Note</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Where did you refill today?"
            multiline
            numberOfLines={3}
            style={styles.input}
          />

          <Pressable style={styles.submitButton} onPress={submitProof} disabled={submitting}>
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>Submit Proof</Text>
            )}
          </Pressable>
        </ScrollView>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  content: {
    gap: spacing.md,
    paddingBottom: spacing.xl
  },
  heroCard: {
    backgroundColor: colors.mint,
    gap: 8
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#cafadf",
    color: colors.primaryDark,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 999,
    fontWeight: "700"
  },
  title: {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: "800",
    color: colors.text
  },
  description: {
    color: colors.subtleText
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff"
  },
  statLabel: {
    color: colors.subtleText
  },
  statValue: {
    marginTop: 6,
    fontWeight: "700",
    color: colors.text
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text
  },
  input: {
    minHeight: 90,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: "#fff"
  },
  submitButton: {
    minHeight: 46,
    borderRadius: 999,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center"
  },
  submitButtonText: {
    color: "#fff",
    fontWeight: "700"
  }
});
