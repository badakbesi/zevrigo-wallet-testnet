# Zevrigo Wallet — TESTNET (folder duplikat, lihat catatan arsitektur di bawah)

> **Tujuan jaringan `testnet`** — lihat [`ai_advisory_hub/TUJUAN_PEMISAHAN_JARINGAN.md`](../../ai_advisory_hub/TUJUAN_PEMISAHAN_JARINGAN.md).

> **Temuan arsitektur penting (1 Des 2026 malam, Quick) — dicek langsung di kode
> `src-tauri/src/commands/mod.rs`:** wallet Zevrigo **BUKAN** aplikasi per-jaringan. Satu binary memakai enum
> `Network` (Regtest/Testnet/Mainnet) yang dipilih PENGGUNA saat pakai, bukan saat build:
> `wallet_default_rpc_url(network)` — regtest memakai gerbang RPC publik demo (`DEMO_RPC_URL`,
> `demo-gerbang-rpc.zevrigo.online`), sedangkan testnet dan mainnet memakai node milik pengguna sendiri di
> `localhost` (`default_rpc_url`). Alamat node tetap bisa diganti pengguna di Pengaturan. Jadi **folder
> `zevrigo-wallet-testnet` ini pada dasarnya salinan kode SUMBER yang sama** dengan
> `regtest/zevrigo-wallet-regtest` — satu wallet melayani ketiga jaringan sekaligus, bukan tiga wallet berbeda.
>
> Ini pertanyaan terbuka #2 AGENDA A16 yang sama seperti explorer (lihat README testnet explorer untuk detail).
> Sampai pencipta menjawab apakah wallet harus benar-benar dipecah jadi 3 aplikasi independen atau tetap satu
> aplikasi dengan pemilihan jaringan, Quick **tidak mengubah kode** di folder ini — dibiarkan identik dengan
> regtest supaya tidak ada dua versi kode yang diam-diam berbeda tanpa keputusan pencipta.

**Keputusan yang perlu pencipta:**
1. Satu wallet untuk ketiga jaringan (desain saat ini) → folder ini sebaiknya **dihapus**, sumber tetap di
   `regtest/zevrigo-wallet-regtest` (atau dipindah ke lokasi netral `zevrigo_lab/zevrigo-wallet/`).
2. Tiga wallet independen per jaringan (identifier aplikasi, ikon, default RPC berbeda, rilis terpisah) → folder
   ini baru perlu diisi kode yang benar-benar berbeda dari regtest.
