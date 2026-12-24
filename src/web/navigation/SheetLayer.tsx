import { type ReactNode, useEffect } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';

import { SCREEN_TRANSITION_MS } from '@/constants/animation';
import { radius } from '@/core/theme/theme';

import { useInert } from './useInert';

// Numa janela larga, a folha não estica além da largura de um celular grande.
const MAX_WIDTH = 520;

interface SheetLayerProps {
  isFront: boolean;
  /** Altura da folha, em fração da tela. */
  heightFraction: number;
  onClose: () => void;
  children: ReactNode;
}

/** Folha na web, no lugar do `formSheet`: sobe de baixo e fecha ao tocar fora ou com Esc. */
export function SheetLayer({ isFront, heightFraction, onClose, children }: SheetLayerProps) {
  const ref = useInert(!isFront);

  useEffect(() => {
    if (!isFront) {
      return;
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keyup', closeOnEscape);
    return () => document.removeEventListener('keyup', closeOnEscape);
  }, [isFront, onClose]);

  const height: ViewStyle = { height: `${heightFraction * 100}%` };

  return (
    <View ref={ref} style={StyleSheet.absoluteFill} className="items-center justify-end">
      <Animated.View
        entering={FadeIn.duration(SCREEN_TRANSITION_MS)}
        exiting={FadeOut.duration(SCREEN_TRANSITION_MS)}
        style={StyleSheet.absoluteFill}
      >
        <Pressable
          accessibilityElementsHidden
          tabIndex={-1}
          onPress={onClose}
          style={StyleSheet.absoluteFill}
          className="bg-scrim/50"
        />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        role="dialog"
        entering={SlideInDown.duration(SCREEN_TRANSITION_MS)}
        exiting={SlideOutDown.duration(SCREEN_TRANSITION_MS)}
        style={[styles.sheet, height]}
      >
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    overflow: 'hidden',
  },
});
