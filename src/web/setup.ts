import './web.css';

import { cssInterop } from 'nativewind';
import Animated from 'react-native-reanimated';

import { ignoreClickAfterDrag } from './ignoreClickAfterDrag';
import { keepEscapeInApp } from './keepEscapeInApp';
import { keepPagesInPlace } from './keepPagesInPlace';

// Na web, o NativeWind só entende className nos componentes do React Native: o animado precisa ser
// registrado aqui, senão perde o estilo.
cssInterop(Animated.View, { className: 'style' });

ignoreClickAfterDrag();
keepEscapeInApp();
keepPagesInPlace();
