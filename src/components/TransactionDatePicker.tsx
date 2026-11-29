import React, {
  useMemo,
  useState,
} from 'react';

import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import { CalendarDays } from 'lucide-react-native';

import {
  type ThemeColors,
  radius,
  spacing,
  typography,
} from '../constants/theme';

import { useAppTheme } from '../context/ThemeContext';

interface TransactionDatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
}

// Example: 15 Nov 2026
function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Example: 2026-11-15
function toLocalDateString(date: Date): string {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, '0');

  const day = String(
    date.getDate()
  ).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export default function TransactionDatePicker({
  value,
  onChange,
}: TransactionDatePickerProps) {
  const { colors, isDark } = useAppTheme();

  const styles = useMemo(
    () => createStyles(colors),
    [colors]
  );

  const [showPicker, setShowPicker] =
    useState(false);

  const [webFocused, setWebFocused] = useState(false);

  const today = new Date();

  const handleNativeChange = (
    _event: unknown,
    selectedDate?: Date
  ) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }

    if (
      selectedDate &&
      !Number.isNaN(selectedDate.getTime()) &&
      toLocalDateString(selectedDate) <=
      toLocalDateString(new Date())
    ) {
      onChange(selectedDate);
    }
  };

  const handleWebDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const dateString = event.currentTarget.value;

    if (!dateString) {
      return;
    }

    const [year, month, day] = dateString
      .split('-')
      .map(Number);

    const selected = new Date(
      year,
      month - 1,
      day
    );

    if (
      !Number.isNaN(selected.getTime()) &&
      toLocalDateString(selected) === dateString &&
      dateString <= toLocalDateString(new Date())
    ) {
      onChange(selected);
    }
  };

  const openWebCalendar = (event: React.MouseEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    // A real tap focuses the input and opens the iOS picker. showPicker()
    // is only an enhancement for desktop browsers; on iOS it can be a no-op.
    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
      } catch {
        // Keep the input's normal click/focus behavior when unsupported.
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Date
      </Text>

      {Platform.OS === 'web' ? (
        <View style={styles.webContainer}>
          <View
            style={[styles.webField, webFocused && { borderColor: colors.primary }]}
            aria-hidden={true}
            pointerEvents="none"
          >
            <CalendarDays
              size={20}
              color={colors.textSecondary}
            />

            <Text style={styles.dateText}>
              {formatDate(value)}
            </Text>
          </View>

          {React.createElement('input', {
            type: 'date',
            value: toLocalDateString(value),
            max: toLocalDateString(today),
            'aria-label': 'Choose transaction date',
            onChange: handleWebDateChange,
            onClick: openWebCalendar,
            onFocus: () => setWebFocused(true),
            onBlur: () => setWebFocused(false),
            style: {
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              minWidth: 0,
              boxSizing: 'border-box',
              opacity: 0,
              border: 'none',
              padding: 0,
              margin: 0,
              // Avoid iPhone's focus zoom without changing the visible text.
              fontSize: 16,
              cursor: 'pointer',
              colorScheme: isDark ? 'dark' : 'light',
            },
          })}
        </View>
      ) : (
        <>
          <Pressable
            style={styles.dateField}
            onPress={() => setShowPicker(true)}
            accessibilityRole="button"
            accessibilityLabel={
              `Transaction date ${formatDate(value)}`
            }
          >
            <CalendarDays
              size={20}
              color={colors.textSecondary}
            />

            <Text style={styles.dateText}>
              {formatDate(value)}
            </Text>
          </Pressable>

          {showPicker && (
            <DateTimePicker
              value={value}
              mode="date"
              display={
                Platform.OS === 'ios'
                  ? 'spinner'
                  : 'default'
              }
              maximumDate={today}
              themeVariant={
                isDark ? 'dark' : 'light'
              }
              onChange={handleNativeChange}
            />
          )}

          {showPicker &&
            Platform.OS === 'ios' && (
              <Pressable
                onPress={() =>
                  setShowPicker(false)
                }
                accessibilityRole="button"
                style={styles.doneButton}
              >
                <Text style={styles.doneText}>
                  Done
                </Text>
              </Pressable>
            )}
        </>
      )}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: {
      width: '100%',
    },

    label: {
      fontFamily: typography.fontFamily,
      fontSize: typography.sizes.body,
      fontWeight: typography.weights.medium,
      color: colors.text,
      marginBottom: spacing.sm,
    },

    webContainer: {
      width: '100%',
      position: 'relative',
    },

    webField: {
      minHeight: 56,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.medium,
      paddingHorizontal: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      backgroundColor: colors.surface,
    },

    dateField: {
      minHeight: 56,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.medium,
      paddingHorizontal: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      backgroundColor: colors.surface,
    },

    dateText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.sizes.body,
      color: colors.text,
    },

    doneButton: {
      alignSelf: 'flex-end',
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
    },

    doneText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.sizes.body,
      fontWeight: typography.weights.semibold,
      color: colors.primary,
    },
  });
}
