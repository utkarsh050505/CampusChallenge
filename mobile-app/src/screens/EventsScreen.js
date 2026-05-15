import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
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

export function EventsScreen() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .events()
      .then((res) => setEvents(res.events))
      .finally(() => setLoading(false));
  }, []);

  const filtered = events.filter((event) =>
    `${event.title} ${event.category} ${event.location}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <ScreenContainer>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>Discover Events</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            style={styles.searchInput}
            placeholder="Search events"
          />

          {filtered.map((event) => (
            <SurfaceCard key={event.id} style={styles.eventCard}>
              <View style={styles.eventTop}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.reward}>+{event.reward} PTS</Text>
              </View>
              <Text style={styles.metaText}>{event.date}</Text>
              <Text style={styles.metaText}>{event.location}</Text>
              <Text style={styles.desc}>{event.description}</Text>

              <Pressable style={styles.outlineButton}>
                <Text style={styles.outlineButtonText}>Join Event</Text>
              </Pressable>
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
  heading: { fontSize: 28, fontWeight: "700", color: colors.text },
  searchInput: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#fff",
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: 12
  },
  eventCard: {
    gap: 6
  },
  eventTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm
  },
  eventTitle: {
    flex: 1,
    fontWeight: "700",
    color: colors.text
  },
  reward: {
    fontWeight: "700",
    color: colors.primary
  },
  metaText: {
    color: colors.secondary,
    fontWeight: "600"
  },
  desc: {
    color: colors.subtleText
  },
  outlineButton: {
    marginTop: spacing.sm,
    minHeight: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: "center",
    alignItems: "center"
  },
  outlineButtonText: {
    color: colors.primary,
    fontWeight: "700"
  }
});
