/**
 * Copyright IBM Corp. 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

// Imported through the entry point so the real Temporal implementation is
// used. The shared mock does not implement `overflow`.
import { parseDateString, parseDateToPlainDate } from '../../index.js';

describe('temporal-utils', () => {
  describe('parseDateToPlainDate', () => {
    it('parses valid ISO and slash dates', () => {
      expect(parseDateToPlainDate('2026-02-28')?.toString()).toBe('2026-02-28');
      expect(parseDateToPlainDate('02/28/2026')?.toString()).toBe('2026-02-28');
    });

    it('returns null for an impossible ISO date', () => {
      expect(parseDateToPlainDate('2026-02-31')).toBeNull();
    });

    it('returns null for impossible slash dates instead of clamping', () => {
      expect(parseDateToPlainDate('02/31/2026')).toBeNull();
      expect(parseDateToPlainDate('13/45/2026')).toBeNull();
    });
  });

  describe('parseDateString', () => {
    it('parses valid dates', () => {
      expect(parseDateString('02/28/2026', 'm/d/Y')?.toString()).toBe(
        '2026-02-28'
      );
      expect(parseDateString('2026-02-28', 'Y-m-d')?.toString()).toBe(
        '2026-02-28'
      );
    });

    it('returns null for impossible dates instead of clamping', () => {
      expect(parseDateString('02/31/2026', 'm/d/Y')).toBeNull();
      expect(parseDateString('13/45/2026', 'm/d/Y')).toBeNull();
      expect(parseDateString('2026-02-31', 'Y-m-d')).toBeNull();
    });
  });
});
