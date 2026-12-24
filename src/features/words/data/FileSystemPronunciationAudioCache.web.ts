import { injectable } from 'tsyringe';

import type { PronunciationAudioCache } from '../domain/PronunciationAudio';

/**
 * Na web, o navegador guarda o mp3: aqui ele só começa a carregar. Se o servidor de áudio falhar,
 * o erro chega na hora e a voz do navegador assume, sem esperar o tempo limite do player.
 */
@injectable()
export class FileSystemPronunciationAudioCache implements PronunciationAudioCache {
  private readonly loads = new Map<string, Promise<string>>();

  resolve(url: string): Promise<string> {
    const started = this.loads.get(url);
    if (started) {
      return started;
    }
    const load = new Promise<string>((resolve, reject) => {
      const audio = new Audio();
      audio.preload = 'metadata';
      audio.onloadedmetadata = () => resolve(url);
      audio.onerror = () => reject(new Error(`Could not load the pronunciation audio: ${url}`));
      audio.src = url;
    });
    this.loads.set(url, load);
    return load;
  }
}
