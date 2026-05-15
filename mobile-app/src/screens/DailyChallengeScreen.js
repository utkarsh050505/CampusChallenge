import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ScreenContainer } from "../components/ScreenContainer";
import { SurfaceCard } from "../components/SurfaceCard";
import { api } from "../services/api";
import { colors, spacing } from "../theme/tokens";

export function DailyChallengeScreen() {
  const navigation = useNavigation();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .dashboard()
      .then((res) => setDashboard(res))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Daily Challenge</Text>
          <Text style={styles.points}>{dashboard.user.points} PTS</Text>
        </View>

        <View style={styles.metricsRow}>
          <SurfaceCard style={styles.metricCard}>
            <Text style={styles.metricLabel}>Current Streak</Text>
            <Text style={styles.metricValue}>{dashboard.user.streak} days</Text>
          </SurfaceCard>
          <SurfaceCard style={[styles.metricCard, { backgroundColor: colors.info }]}>
            <Text style={styles.metricLabel}>Campus Rank</Text>
            <Text style={styles.metricValue}>#{dashboard.user.rank}</Text>
          </SurfaceCard>
        </View>

        <SurfaceCard style={styles.challengeCard}>
          <Text style={styles.challengeType}>Eco Warrior</Text>
          <Text style={styles.challengeTitle}>{dashboard.dailyChallenge.title}</Text>
          <Text style={styles.challengeDesc}>{dashboard.dailyChallenge.description}</Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => navigation.navigate("ChallengeDetail")}
          >
            <Text style={styles.primaryButtonText}>Open Challenge</Text>
          </Pressable>
        </SurfaceCard>

        <Text style={styles.subheading}>Your Tasks</Text>
        {dashboard.tasks.map((task) => (
          <SurfaceCard key={task.id} style={styles.taskCard}>
            <View style={styles.taskTop}>
              <Text style={styles.taskTitle}>{task.title}</Text>
              <Text style={styles.taskReward}>+{task.reward} PTS</Text>
            </View>
            <Text style={styles.taskSubtitle}>{task.subtitle}</Text>
          </SurfaceCard>
        ))}
      </ScrollView>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text
  },
  points: {
    fontWeight: "700",
    color: colors.primary,
    backgroundColor: colors.mint,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999
  },
  metricsRow: {
    flexDirection: "row",
    gap: spacing.sm
  },
  metricCard: {
    flex: 1,
    minHeight: 110,
    justifyContent: "center"
  },
  metricLabel: {
    color: colors.subtleText,
    marginBottom: 6
  },
  metricValue: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text
  },
  challengeCard: {
    backgroundColor: colors.card,
    padding: spacing.lg
  },
  challengeType: {
    color: colors.primary,
    fontWeight: "700",
    textTransform: "uppercase",
    marginBottom: 6
  },
  challengeTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 8
  },
  challengeDesc: {
    color: colors.subtleText,
    marginBottom: spacing.md
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center"
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700"
  },
  subheading: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text
  },
  taskCard: {
    gap: 4
  },
  taskTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm
  },
  taskTitle: {
    flex: 1,
    fontWeight: "700",
    color: colors.text
  },
  taskReward: {
    color: colors.secondary,
    fontWeight: "700"
  },
  taskSubtitle: {
    color: colors.subtleText
  }
});
