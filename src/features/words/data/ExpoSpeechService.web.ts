import * as Speech from 'expo-speech';
import { injectable } from 'tsyringe';

import { logger } from '@/shared/utils/logger';

import type { SpeechService } from '../domain/PronunciationAudio';
import { pickEnglishVoice } from './pickEnglishVoice';

const SPEECH_LANGUAGE = 'en-US';

/** Na web, a voz é escolhida aqui: a que o navegador usa por padrão pode ser uma voz de efeito. */
@injectable()
export class ExpoSpeechService implements SpeechService {
  constructor() {
    // O Chrome carrega a lista depois do primeiro pedido: pedir já deixa as vozes prontas no toque.
    window.speechSynthesis?.getVoices();
  }

  speak(text: string, onFinish: () => void): void {
    const voice = pickEnglishVoice(window.speechSynthesis?.getVoices() ?? []);
    Speech.speak(text, {
      language: voice?.lang ?? SPEECH_LANGUAGE,
      voice: voice?.voiceURI,
      onDone: onFinish,
      onStopped: onFinish,
      onError: (error) => {
        logger.warn('words', `The browser voice could not read "${text}".`, error);
        onFinish();
      },
    });
  }

  stop(): void {
    void Speech.stop();
  }
}
