import React from "react";

import { Platform, StyleSheet, Text, View } from "react-native";

import { AlertTriangle, ShieldCheck } from "lucide-react-native";

import { useAppTheme } from "../context/ThemeContext";

/**
 * Shavro V1 — Financial Data Safety Notice
 *
 * Inform users about local storage,
 * independent backups, and data loss.
 *
 * No financial data is read or modified.
 */

export default function FinancialDataSafetyNotice() {
  const { colors, isDark } = useAppTheme();

  const isWeb = Platform.OS === "web";

  const secondaryColor = colors.textSecondary;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
      accessibilityRole="summary"
    >
      <View style={styles.header}>
        <ShieldCheck size={22} color={colors.primary} />

        <Text style={[styles.title, { color: colors.text }]}>
          Protect your financial records
        </Text>
      </View>

      <Text style={[styles.description, { color: secondaryColor }]}>
        Shavro stores your financial records locally on this device. Your
        records are not automatically synchronized to another device.
      </Text>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Keep an independent backup
        </Text>

        <Text style={[styles.description, { color: secondaryColor }]}>
          Export a backup regularly and save another copy outside Shavro, in a
          location you control.
        </Text>
      </View>

      {isWeb && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Browser storage limitations
          </Text>

          <Text style={[styles.description, { color: secondaryColor }]}>
            Clearing website data, removing the installed app, or browser
            storage eviction may cause locally saved records to become
            unavailable.
          </Text>
        </View>
      )}

      <View
        style={[
          styles.warning,
          {
            backgroundColor: isDark ? "#392D1D" : "#FFFBEB",
            borderColor: isDark ? "#795522" : "#FDE68A",
          },
        ]}
      >
        <AlertTriangle size={20} color="#D97706" />

        <Text
          style={[
            styles.warningText,
            {
              color: isDark ? "#FDE68A" : "#92400E",
            },
          ]}
        >
          Backup files are not encrypted. Anyone with access to a backup file
          may be able to read your financial information. Store backups securely
          and never share them publicly.
        </Text>
      </View>

      <Text style={[styles.footer, { color: secondaryColor }]}>
        Exporting a backup does not remove your current financial records.
        Restoration may replace existing records when that feature is enabled.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 24,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
  },

  section: {
    gap: 6,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 21,
  },

  warning: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderRadius: 12,
  },

  warningText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 21,
  },

  footer: {
    fontSize: 12,
    lineHeight: 20,
  },
});
