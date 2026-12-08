import { describe, expect, test } from 'vitest';
import { checkAddress } from './address';

// W5, W10: Spesifikasi Wallet v0.1 Bagian 4. TESTNET_0, MAINNET_0: Spesifikasi Format Bagian 8. Alamat testnet
// (W10) dipakai sebagai basis uji panjang/checksum/format/padding yang salah (mutasi string, pola sama dengan W5
// di varian regtest).
//
// Dipisah 1 Des 2026 malam: aplikasi ini TERKUNCI ke testnet saja (lib/address.ts WalletNetwork = 'testnet').
// Alamat regtest/mainnet di bawah dipakai untuk menguji deteksi "jaringan salah" (KNOWN_HRP tetap mengenali
// ketiga awalan) -- bukan untuk menguji wallet ini "menerima" alamat regtest/mainnet.
const W5 = 'rzvrg1qtfhjsfflxh307x4skzrt3jrlwvg4jes32ljmut9fsxyrd939mseq59qlxg';
const W10 = 'tzvrg1qtfhjsfflxh307x4skzrt3jrlwvg4jes32ljmut9fsxyrd939mseq4f4dkt';
const MAINNET_0 = 'zvrg1qlycg5qvjtrp3qjf5f7zl382j9x6nrjz9sdhenvyxq8c3808qxmush8h94g';

describe('alamat (varian testnet)', () => {
  test('menerima alamat sah jaringan sendiri (testnet)', () => {
    expect(checkAddress(W10, 'testnet')).toEqual({ ok: true, address: W10 });
    expect(checkAddress(` ${W10} `, 'testnet')).toEqual({ ok: true, address: W10 });
    expect(checkAddress(W10.toUpperCase(), 'testnet')).toEqual({ ok: true, address: W10 });
  });

  test('menolak alamat jaringan lain (dikenali namanya) dan awalan asing', () => {
    expect(checkAddress(W5, 'testnet')).toEqual({ ok: false, error: 'wrong_network', detected: 'regtest' });
    expect(checkAddress(MAINNET_0, 'testnet')).toEqual({ ok: false, error: 'wrong_network', detected: 'mainnet' });
    expect(checkAddress('bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq', 'testnet')).toEqual({
      ok: false,
      error: 'unknown_prefix',
    });
    expect(checkAddress('', 'testnet')).toEqual({ ok: false, error: 'empty' });
    expect(checkAddress('tzvrg1QLYCG5', 'testnet')).toEqual({ ok: false, error: 'mixed_case' });
    expect(checkAddress('1qlycg5', 'testnet')).toEqual({ ok: false, error: 'format' });
  });

  test('menolak panjang, simbol, dan checksum yang salah', () => {
    // Kasus "kind salah" dan "bit sisa salah" (REG_KIND2/REG_BAD_PADDING di varian regtest) butuh fixture
    // bech32m testnet yang valid untuk kind=2 dan padding salah -- belum dihitung ulang untuk HRP tzvrg (beda
    // checksum per HRP, tidak bisa sekadar menukar awalan). Dicatat sebagai pekerjaan menyusul; TIDAK dipalsukan
    // di sini agar tidak ada assert yang membohongi.
    expect(checkAddress(W10.slice(0, -5), 'testnet')).toEqual({ ok: false, error: 'length' });
    expect(checkAddress(W10.slice(0, -1) + (W10.endsWith('t') ? 'a' : 't'), 'testnet')).toEqual({
      ok: false,
      error: 'checksum',
    });
  });
});
