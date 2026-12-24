import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { SlideInRight, SlideOutRight } from 'react-native-reanimated';

import { SCREEN_TRANSITION_MS } from '@/constants/animation';

import { useInert } from './useInert';

interface StackLayerProps {
  /** Na frente: recebe toques e teclado. As de trás ficam montadas, sem foco. */
  isFront: boolean;
  isHidden: boolean;
  /** A primeira tela não entra deslizando. */
  isAnimated: boolean;
  children: ReactNode;
}

/** Uma tela da pilha na web: entra da direita e sai por onde veio, como no iOS. */
export function StackLayer({ isFront, isHidden, isAnimated, children }: StackLayerProps) {
  const ref = useInert(!isFront);

  return (
    <Animated.View
      ref={ref}
      entering={isAnimated ? SlideInRight.duration(SCREEN_TRANSITION_MS) : undefined}
      exiting={isAnimated ? SlideOutRight.duration(SCREEN_TRANSITION_MS) : undefined}
      style={[StyleSheet.absoluteFill, isHidden ? styles.hidden : null]}
    >
      {/* Sem barra de status na web: uma margem no lugar da área segura do celular. */}
      <View className="flex-1 bg-background pt-md">{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hidden: { display: 'none' },
});
