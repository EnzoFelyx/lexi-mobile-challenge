import { type ComponentRef, useLayoutEffect, useRef } from 'react';
import type { Text } from 'react-native';

import { AppText } from '@/shared/components/AppText';
import type { FittedTextProps } from '@/shared/components/FittedText';

// Quanto o texto encolhe a cada tentativa, em relação ao tamanho da variante.
const SCALE_STEP = 0.05;

function fitFontSize(element: HTMLElement, minimumScale: number) {
  element.style.fontSize = '';
  const baseSize = parseFloat(getComputedStyle(element).fontSize);
  let scale = 1;
  while (element.scrollHeight > element.clientHeight && scale - SCALE_STEP >= minimumScale) {
    scale -= SCALE_STEP;
    element.style.fontSize = `${baseSize * scale}px`;
  }
}

/** O React Native Web ignora `adjustsFontSizeToFit`: aqui o texto encolhe até caber nas linhas. */
export function FittedText({ minimumFontScale, ...props }: FittedTextProps) {
  const textRef = useRef<ComponentRef<typeof Text>>(null);

  useLayoutEffect(() => {
    // Na web, a ref do Text é o próprio elemento da página.
    const element = textRef.current as unknown as HTMLElement | null;
    if (element) fitFontSize(element, minimumFontScale);
  }, [props.children, minimumFontScale]);

  return <AppText ref={textRef} {...props} />;
}
