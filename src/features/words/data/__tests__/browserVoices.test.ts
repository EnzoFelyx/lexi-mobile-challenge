import { loadBrowserVoices } from '../browserVoices';

const samantha = { name: 'Samantha', lang: 'en-US' } as SpeechSynthesisVoice;

/** Imita o Chrome: a lista começa vazia e chega depois, com o aviso `voiceschanged`. */
function createSynthesis() {
  let voices: SpeechSynthesisVoice[] = [];
  let listener: (() => void) | null = null;
  return {
    synthesis: {
      getVoices: () => voices,
      addEventListener: (_event: string, callback: () => void) => (listener = callback),
      removeEventListener: () => (listener = null),
    } as unknown as SpeechSynthesis,
    deliver: (loaded: SpeechSynthesisVoice[]) => {
      voices = loaded;
      listener?.();
    },
  };
}

describe('loadBrowserVoices', () => {
  afterEach(() => jest.useRealTimers());

  it('waits for the list that arrives after the first request', async () => {
    const { synthesis, deliver } = createSynthesis();
    const loading = loadBrowserVoices(synthesis);

    deliver([samantha]);

    expect(await loading).toEqual([samantha]);
  });

  it('gives up when the list never arrives', async () => {
    jest.useFakeTimers();
    const loading = loadBrowserVoices(createSynthesis().synthesis);

    jest.runAllTimers();

    expect(await loading).toEqual([]);
  });

  it('returns nothing when the browser has no speech', async () => {
    expect(await loadBrowserVoices(undefined)).toEqual([]);
  });
});
