import React from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import { colors } from "../theme/tokens";

export function ScreenContainer({ children }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8
  }
});
