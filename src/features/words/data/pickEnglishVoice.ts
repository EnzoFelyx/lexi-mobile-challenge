/** O que importa de uma voz do navegador (`SpeechSynthesisVoice`). */
export interface BrowserVoice {
  name: string;
  lang: string;
}

// Vozes naturais de cada sistema, da preferida para a reserva. Os nomes vêm com complementos
// ("Samantha (Enhanced)", "Microsoft Aria Online (Natural) - English…"), então vale o começo.
const PREFERRED_VOICES = [
  'Microsoft Aria',
  'Microsoft Jenny',
  'Samantha',
  'Google US English',
  'Microsoft Zira',
  'Daniel',
  'Karen',
];

// O Android escreve o idioma com sublinhado ("en_US").
const languageOf = (voice: BrowserVoice) => voice.lang.replace('_', '-').toLowerCase();

/**
 * Escolhe uma voz natural em inglês. Sem isso, o navegador usa a primeira da lista, que no Mac é
 * uma voz de efeito ("Albert").
 */
export function pickEnglishVoice<Voice extends BrowserVoice>(
  voices: readonly Voice[],
): Voice | undefined {
  const english = voices.filter((voice) => languageOf(voice).startsWith('en'));
  for (const name of PREFERRED_VOICES) {
    const preferred = english.find((voice) => voice.name.startsWith(name));
    if (preferred) {
      return preferred;
    }
  }
  return english.find((voice) => languageOf(voice) === 'en-us') ?? english[0];
}
