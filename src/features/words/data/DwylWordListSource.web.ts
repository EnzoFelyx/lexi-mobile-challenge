import { injectable } from 'tsyringe';

import type { WordListSource } from '../domain/WordListSource';
import { COMMON_WORD_TIERS } from './commonWordTiers';

/**
 * Na web, só as ~9 mil palavras do dwyl que abrem a lista (já vêm no app): a demonstração abre na
 * hora, sem baixar 7 MB nem gravar 370 mil linhas no navegador de quem só quer conhecer o app.
 */
@injectable()
export class DwylWordListSource implements WordListSource {
  async fetchWords(): Promise<string[]> {
    return [...new Set(COMMON_WORD_TIERS.flatMap((tier) => [...tier]))];
  }
}
