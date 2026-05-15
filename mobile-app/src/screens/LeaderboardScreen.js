import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { ScreenContainer } from "../components/ScreenContainer";
import { SurfaceCard } from "../components/SurfaceCard";
import { api } from "../services/api";
import { colors, spacing } from "../theme/tokens";

export function LeaderboardScreen() {
  const [loading, setLoading] = useState(true);
  const [board, setBoard] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    api
      .leaderboard()
      .then((res) => {
        setBoard(res.entries);
        setCurrentUser(res.currentUser);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <ScreenContainer>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>Leaderboard</Text>

          <View style={styles.podiumRow}>
            {board.slice(0, 3).map((entry) => (
              <SurfaceCard key={entry.rank} style={styles.podiumCard}>
                <Text style={styles.rank}>#{entry.rank}</Text>
                <Text style={styles.name}>{entry.name}</Text>
                <Text style={styles.points}>{entry.points} pts</Text>
              </SurfaceCard>
            ))}
          </View>

          <Text style={styles.subheading}>All Rankings</Text>
          {board.slice(3).map((entry) => (
            <SurfaceCard key={entry.rank} style={styles.rowCard}>
              <Text style={styles.rowRank}>{entry.rank}</Text>
              <View style={styles.rowContent}>
                <Text style={styles.rowName}>{entry.name}</Text>
                <Text style={styles.rowRole}>{entry.badge}</Text>
              </View>
              <Text style={styles.rowPoints}>{entry.points}</Text>
            </SurfaceCard>
          ))}

          {currentUser ? (
            <SurfaceCard style={styles.currentUserCard}>
              <Text style={styles.currentUserLabel}>You</Text>
              <Text style={styles.currentUserMeta}>
                Rank #{currentUser.rank} • {currentUser.points} pts
              </Text>
            </SurfaceCard>
          ) : null}
        </ScrollView>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { gap: spacing.sm, paddingBottom: spacing.xl },
  heading: { fontSize: 28, fontWeight: "700", color: colors.text },
  podiumRow: { flexDirection: "row", gap: spacing.xs },
  podiumCard: {
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.mint,
    gap: 4
  },
  rank: { fontWeight: "800", color: colors.primary },
  name: { fontWeight: "700", color: colors.text, textAlign: "center" },
  points: { color: colors.subtleText, fontSize: 12 },
  subheading: { fontSize: 20, fontWeight: "700", color: colors.text, marginTop: spacing.sm },
  rowCard: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  rowRank: { width: 30, fontWeight: "700", color: colors.subtleText },
  rowContent: { flex: 1 },
  rowName: { fontWeight: "700", color: colors.text },
  rowRole: { color: colors.subtleText, fontSize: 12 },
  rowPoints: { fontWeight: "700", color: colors.text },
  currentUserCard: {
    marginTop: spacing.md,
    backgroundColor: colors.warning,
    borderColor: "#f8d989"
  },
  currentUserLabel: { fontWeight: "800", color: colors.primaryDark },
  currentUserMeta: { marginTop: 4, color: colors.text }
});
