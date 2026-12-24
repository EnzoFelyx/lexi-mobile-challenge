import { useSyncExternalStore } from 'react';
import { type AlertButton, Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppText, type TextTone } from '@/shared/components/AppText';

import { dialogStore } from './dialogStore';

type ButtonStyle = NonNullable<AlertButton['style']>;

const buttonTone: Record<ButtonStyle, TextTone> = {
  default: 'accent',
  cancel: 'secondary',
  destructive: 'error',
};

/** Janela dos alertas na web, no visual do app, no lugar do alerta do sistema. */
export function DialogHost() {
  const dialog = useSyncExternalStore(dialogStore.subscribe, dialogStore.get, dialogStore.get);
  if (!dialog) {
    return null;
  }

  const dismiss = () => {
    dialogStore.close();
    dialog.onDismiss?.();
  };
  const choose = (button: AlertButton) => {
    dialogStore.close();
    button.onPress?.();
  };

  return (
    <Modal transparent animationType="fade" onRequestClose={dismiss}>
      <View className="flex-1 justify-center px-xl">
        <Pressable
          accessibilityElementsHidden
          tabIndex={-1}
          onPress={dismiss}
          style={StyleSheet.absoluteFill}
          className="bg-scrim/50"
        />
        <View accessibilityRole="alert" className="gap-xl rounded-lg bg-surface p-xl">
          <View className="gap-sm">
            <AppText variant="heading" accessibilityRole="header">
              {dialog.title}
            </AppText>
            {dialog.message ? (
              <AppText variant="message" tone="secondary">
                {dialog.message}
              </AppText>
            ) : null}
          </View>
          <View className="flex-row justify-end gap-md">
            {dialog.buttons.map((button) => (
              <Pressable
                key={button.text}
                accessibilityRole="button"
                onPress={() => choose(button)}
                className="min-h-touch-target justify-center rounded-md px-lg active:bg-surface-muted"
              >
                <AppText variant="button" tone={buttonTone[button.style ?? 'default']}>
                  {button.text}
                </AppText>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}
