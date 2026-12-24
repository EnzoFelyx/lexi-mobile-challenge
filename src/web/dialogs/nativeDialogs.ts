import type { AlertButton, AlertOptions } from 'react-native';

import { dialogStore } from './dialogStore';

// Alert para a web, com a mesma chamada do React Native (o do react-native-web não faz nada).
// Quem desenha é o DialogHost.
export const Alert = {
  alert(title: string, message?: string, buttons?: AlertButton[], options?: AlertOptions) {
    dialogStore.open({
      title,
      message,
      buttons: buttons ?? [{ text: 'OK' }],
      onDismiss: options?.onDismiss,
    });
  },
};
