// Tempo máximo de espera pela lista de vozes; sem ela, o navegador escolhe a voz.
const VOICES_TIMEOUT_MS = 1000;

/**
 * Vozes do navegador. O Chrome devolve uma lista vazia no primeiro pedido e avisa quando ela
 * chega: aqui a espera acontece uma vez, com tempo limite.
 */
export function loadBrowserVoices(
  synthesis: SpeechSynthesis | undefined,
): Promise<SpeechSynthesisVoice[]> {
  const voices = synthesis?.getVoices() ?? [];
  if (!synthesis || voices.length > 0) {
    return Promise.resolve(voices);
  }
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timeout);
      synthesis.removeEventListener('voiceschanged', finish);
      resolve(synthesis.getVoices());
    };
    const timeout = setTimeout(finish, VOICES_TIMEOUT_MS);
    synthesis.addEventListener('voiceschanged', finish);
  });
}
