import { View } from 'react-native';

import { useTexts } from '@/i18n/useTexts';
import { AppText } from '@/shared/components/AppText';

/** Perfil na demonstração da web, que não tem conta: diz onde os dados ficam, sem login. */
export function GuestProfileCard() {
  const t = useTexts();
  return (
    <View className="gap-md rounded-lg bg-surface-muted p-lg-plus">
      <AppText variant="heading" accessibilityRole="header">
        {t.settings.guest.title}
      </AppText>
      <AppText variant="message" tone="secondary">
        {t.settings.guest.webMessage}
      </AppText>
    </View>
  );
}
