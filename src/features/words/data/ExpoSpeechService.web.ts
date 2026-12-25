import * as Speech from 'expo-speech';
import { injectable } from 'tsyringe';

import { logger } from '@/shared/utils/logger';

import type { SpeechService } from '../domain/PronunciationAudio';
import { loadBrowserVoices } from './browserVoices';
import { pickEnglishVoice } from './pickEnglishVoice';

const SPEECH_LANGUAGE = 'en-US';

// Pedida ao abrir o app, para a lista já estar pronta no primeiro toque.
void loadBrowserVoices(window.speechSynthesis);

// As vozes do Google são geradas na internet: sem conexão, ficam só as instaladas no aparelho.
const availableVoices = (voices: SpeechSynthesisVoice[]) =>
  navigator.onLine ? voices : voices.filter((voice) => voice.localService);

/** Na web, a voz é escolhida aqui: a que o navegador usa por padrão pode ser uma voz de efeito. */
@injectable()
export class ExpoSpeechService implements SpeechService {
  /** Encerra a leitura que ainda espera a lista de vozes. */
  private cancelPending: (() => void) | null = null;

  speak(text: string, onFinish: () => void): void {
    let isCancelled = false;
    this.cancelPending = () => {
      isCancelled = true;
      onFinish();
    };
    void loadBrowserVoices(window.speechSynthesis).then((voices) => {
      if (isCancelled) {
        return;
      }
      this.cancelPending = null;
      this.speakNow(text, pickEnglishVoice(availableVoices(voices)), onFinish);
    });
  }

  private speakNow(
    text: string,
    voice: SpeechSynthesisVoice | undefined,
    onFinish: () => void,
  ): void {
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
    this.cancelPending?.();
    this.cancelPending = null;
    void Speech.stop();
  }
}
