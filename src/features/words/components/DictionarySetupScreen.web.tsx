import { View } from 'react-native';

import { useTexts } from '@/i18n/useTexts';
import { MessageScreen } from '@/shared/components/MessageScreen';

interface DictionarySetupScreenProps {
  status: 'downloading' | 'saving' | 'error';
  progress: number;
  onRetry: () => void;
}

/** Na web a lista já vem no app e é gravada num instante: sem tela de progresso, só a de erro. */
export function DictionarySetupScreen({ status, onRetry }: DictionarySetupScreenProps) {
  const t = useTexts();

  return status === 'error' ? (
    <MessageScreen
      title={t.recoverableError.title}
      message={t.dictionarySetup.errorMessage}
      action={{ label: t.dictionarySetup.retry, onPress: onRetry }}
    />
  ) : (
    <View className="flex-1 bg-background" />
  );
}
