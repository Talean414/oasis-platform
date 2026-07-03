import React, { useEffect, useRef } from 'react';
import { Animated, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fontSize, radii, spacing } from '../theme';
import {
  AlertButton,
  dismissAlert,
  dismissToast,
  ToastTone,
  useAlertHostStore,
} from '../services/alert.service';

const toneStyles: Record<ToastTone, { bg: string; border: string; text: string }> = {
  success: { bg: colors.greenDim, border: colors.greenBorder, text: colors.green },
  error: { bg: colors.redDim, border: colors.redBorder, text: '#fda4af' },
  warning: { bg: colors.amberDim, border: colors.amberBorder, text: colors.amber },
  info: { bg: colors.accentDim, border: colors.accentBorder, text: colors.text },
};

function buttonTextColor(style: AlertButton['style']) {
  if (style === 'destructive') return colors.red;
  if (style === 'cancel') return colors.textMid;
  return colors.accent;
}

export function AppAlert() {
  const current = useAlertHostStore((s) => s.current);
  const toast = useAlertHostStore((s) => s.toast);

  return (
    <>
      {current && (
        <Modal transparent animationType="fade" onRequestClose={dismissAlert}>
          <View style={styles.backdrop}>
            <View style={styles.card}>
              <Text style={styles.title}>{current.title}</Text>
              {!!current.message && <Text style={styles.message}>{current.message}</Text>}
              <View style={styles.actions}>
                {current.buttons.map((btn, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[styles.actionBtn, i > 0 && styles.actionBtnDivider]}
                    onPress={() => {
                      dismissAlert();
                      btn.onPress?.();
                    }}
                  >
                    <Text style={[styles.actionText, { color: buttonTextColor(btn.style) }]}>
                      {btn.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </Modal>
      )}
      {toast && <ToastBanner key={toast.id} message={toast.message} tone={toast.tone} durationMs={toast.durationMs} />}
    </>
  );
}

function ToastBanner({ message, tone, durationMs }: { message: string; tone: ToastTone; durationMs: number }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }).start();
    const timer = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => {
        dismissToast();
      });
    }, durationMs);
    return () => clearTimeout(timer);
  }, [durationMs, opacity]);

  const tones = toneStyles[tone];

  return (
    <View style={styles.toastWrap} pointerEvents="box-none">
      <Animated.View
        style={[
          styles.toast,
          { backgroundColor: tones.bg, borderColor: tones.border, opacity },
        ]}
      >
        <Text style={[styles.toastText, { color: tones.text }]}>{message}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  title: { color: colors.text, fontSize: fontSize.title, fontWeight: '700' },
  message: { color: colors.textMid, fontSize: fontSize.bodyLg - 1, lineHeight: 20 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  actionBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
  actionBtnDivider: { marginLeft: spacing.xs },
  actionText: { fontSize: fontSize.bodyLg - 1, fontWeight: '700' },
  toastWrap: {
    position: 'absolute',
    top: spacing.xl + 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 999,
  },
  toast: {
    maxWidth: '92%',
    borderRadius: radii.md,
    borderWidth: 1,
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.lg,
  },
  toastText: { fontSize: fontSize.body, fontWeight: '600' },
});
