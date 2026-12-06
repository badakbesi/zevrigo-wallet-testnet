import { describe, expect, test } from 'vitest';
import { explorerTxUrl } from './explorer';

describe('tautan explorer', () => {
  test('testnet belum punya explorer publik; txid tidak sah selalu null', () => {
    const txid = 'ab'.repeat(32);
    expect(explorerTxUrl('testnet', txid)).toBeNull();
    for (const bad of ['', 'AB'.repeat(32), 'ab'.repeat(31), `${txid}a`, `${'a'.repeat(63)}?`, ` ${'a'.repeat(63)}`]) {
      expect(explorerTxUrl('testnet', bad), bad).toBeNull();
    }
  });
});
