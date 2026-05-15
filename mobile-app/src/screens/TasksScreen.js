import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { ScreenContainer } from "../components/ScreenContainer";
import { SurfaceCard } from "../components/SurfaceCard";
import { api } from "../services/api";
import { colors, spacing } from "../theme/tokens";

export function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .dashboard()
      .then((res) => setTasks(res.tasks))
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
          <Text style={styles.heading}>Your Tasks</Text>
          {tasks.map((task) => (
            <SurfaceCard key={task.id}>
              <View style={styles.taskTop}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.reward}>+{task.reward} PTS</Text>
              </View>
              <Text style={styles.subtitle}>{task.subtitle}</Text>
              <Text style={styles.progress}>Progress: {task.progress}%</Text>
            </SurfaceCard>
          ))}
        </ScrollView>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { gap: spacing.sm, paddingBottom: spacing.xl },
  heading: { fontSize: 28, fontWeight: "700", color: colors.text, marginBottom: spacing.xs },
  taskTop: { flexDirection: "row", justifyContent: "space-between", gap: spacing.sm },
  taskTitle: { flex: 1, fontWeight: "700", color: colors.text },
  reward: { color: colors.primary, fontWeight: "700" },
  subtitle: { color: colors.subtleText, marginTop: 6 },
  progress: { color: colors.secondary, marginTop: 8, fontWeight: "600" }
});
