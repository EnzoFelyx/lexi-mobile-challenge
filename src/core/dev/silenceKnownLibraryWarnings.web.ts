import { silenceKnownLibraryWarnings } from './knownLibraryWarnings';

// Na web não há o HMRClient do React Native: basta o filtro do console.
silenceKnownLibraryWarnings();
