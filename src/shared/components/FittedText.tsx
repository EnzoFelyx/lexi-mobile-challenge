import type { ComponentProps } from 'react';

import { AppText } from '@/shared/components/AppText';

export interface FittedTextProps extends Omit<ComponentProps<typeof AppText>, 'children'> {
  children: string;
  numberOfLines: number;
  /** Menor tamanho aceito, em relação ao da variante. */
  minimumFontScale: number;
}

/** Texto que encolhe quando não cabe nas linhas. Na web a conta é nossa (`FittedText.web.tsx`). */
export function FittedText(props: FittedTextProps) {
  return <AppText adjustsFontSizeToFit {...props} />;
}
