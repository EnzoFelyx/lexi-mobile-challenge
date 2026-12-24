import { injectable } from 'tsyringe';

import type { AuthEntryStorage } from '../domain/AuthEntryStorage';

/** A demonstração na web não tem conta: abre direto na lista, como visitante. */
@injectable()
export class KvAuthEntryStorage implements AuthEntryStorage {
  hasChosenGuest(): boolean {
    return true;
  }

  async saveGuestChoice(): Promise<void> {}
}
