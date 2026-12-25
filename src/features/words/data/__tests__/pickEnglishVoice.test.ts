import { pickEnglishVoice } from '../pickEnglishVoice';

const voice = (name: string, lang = 'en-US') => ({ name, lang });

describe('pickEnglishVoice', () => {
  it('skips the macOS novelty voices that come first in the list', () => {
    const voices = [voice('Luciana', 'pt-BR'), voice('Albert'), voice('Bells'), voice('Samantha')];

    expect(pickEnglishVoice(voices)?.name).toBe('Samantha');
  });

  it('prefers the Google voice, because a Mac in Portuguese may read Samantha as Luciana', () => {
    const voices = [voice('Daniel', 'en-GB'), voice('Samantha'), voice('Google US English')];

    expect(pickEnglishVoice(voices)?.name).toBe('Google US English');
  });

  it('accepts the enhanced version of a preferred voice', () => {
    expect(pickEnglishVoice([voice('Albert'), voice('Samantha (Enhanced)')])?.name).toBe(
      'Samantha (Enhanced)',
    );
  });

  it('falls back to an American voice, even with the Android language format', () => {
    const voices = [voice('English India', 'en_IN'), voice('English United States', 'en_US')];

    expect(pickEnglishVoice(voices)?.name).toBe('English United States');
  });

  it('returns nothing when there is no English voice', () => {
    expect(pickEnglishVoice([voice('Luciana', 'pt-BR')])).toBeUndefined();
  });
});
