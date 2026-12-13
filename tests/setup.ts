import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// React Testing Library hanya auto-cleanup saat globals aktif; bersihkan manual.
afterEach(() => {
  cleanup();
});
