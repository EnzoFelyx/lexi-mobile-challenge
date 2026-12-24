import type { ReactNode } from 'react';
import { View } from 'react-native';

import { DialogHost } from '../dialogs/DialogHost';
import { SheetLayer } from './SheetLayer';
import { StackLayer } from './StackLayer';

interface StackDescriptor {
  options: { presentation?: string; sheetAllowedDetents?: 'fitToContents' | number[] };
  navigation: { goBack: () => void };
  render: () => ReactNode;
}

interface NativeStackViewProps {
  state: { index: number; routes: readonly { key: string }[] };
  descriptors: Readonly<Record<string, StackDescriptor>>;
  isPreloaded: (key: string) => boolean;
}

const SHEET = 'formSheet';
const FULL_HEIGHT = 1;

function sheetHeight({ sheetAllowedDetents }: StackDescriptor['options']): number {
  return Array.isArray(sheetAllowedDetents) ? (sheetAllowedDetents[0] ?? FULL_HEIGHT) : FULL_HEIGHT;
}

/**
 * Pilha de telas do Expo Router na web (o metro.config.js troca a original por esta). A original não
 * tem folhas nem animação no navegador; esta faz as duas coisas com as mesmas opções do
 * app/_layout.tsx. Cada tela desenha o próprio topo, então não há cabeçalho aqui.
 */
export function NativeStackView({ state, descriptors, isPreloaded }: NativeStackViewProps) {
  const isSheet = (key: string) => descriptors[key]?.options.presentation === SHEET;
  // A tela cheia mais de cima e a de baixo dela (que aparece durante a animação) ficam à vista.
  const screenIndexes = state.routes.flatMap(({ key }, index) =>
    !isSheet(key) && !isPreloaded(key) ? [index] : [],
  );
  const firstVisible = screenIndexes.at(-2) ?? 0;

  return (
    <>
      <View className="flex-1 overflow-hidden bg-background">
        {state.routes.map(({ key }, index) => {
          const descriptor = descriptors[key];
          if (!descriptor) {
            return null;
          }
          const isFront = index === state.index;
          return isSheet(key) ? (
            <SheetLayer
              key={key}
              isFront={isFront}
              heightFraction={sheetHeight(descriptor.options)}
              onClose={descriptor.navigation.goBack}
            >
              {descriptor.render()}
            </SheetLayer>
          ) : (
            <StackLayer
              key={key}
              isFront={isFront}
              isHidden={index < firstVisible || isPreloaded(key)}
              isAnimated={index > 0}
            >
              {descriptor.render()}
            </StackLayer>
          );
        })}
      </View>
      <DialogHost />
    </>
  );
}
