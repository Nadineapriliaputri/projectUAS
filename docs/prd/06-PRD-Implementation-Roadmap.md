# 06 — PRD Implementation Roadmap: SIAGA PLUS

> **Status dokumen:** Draft hasil revisi audit **v0.7**. Belum final sampai diperiksa dan disetujui.
>
> Roadmap ini menetapkan **urutan fase dan gate keputusan**, bukan estimasi waktu. Fase tidak boleh dimulai sebelum dependensi dan keputusan Pending terkait diselesaikan.

## Kontrol Dokumen

| Atribut | Nilai |
|---|---|
| ID Dokumen | PRD-SIAGA-06 |
| Versi | 0.7 (Draft) |
| Tanggal | 22 Desember 2026 |
| Status | Draft hasil revisi audit v0.7 |
| Acuan | `01-PRD-Overview.md`, `02-PRD-User-Requirements.md`, `03-PRD-Functional-Requirements.md`, `04-PRD-Non-Functional-Requirements.md`, `05-PRD-Database-Requirements.md` |
| Dokumen Terkait | Seluruh dokumen PRD |

## Riwayat Revisi

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1 | 13 Desember 2026 | Penyusunan awal roadmap | Draft |
| 0.2 | 13 Desember 2026 | Penempatan FR soft delete/hard delete pada fase; gate dan kriteria rilis diperbarui; PD-09 ditutup | Draft |
| 0.3 | 13 Desember 2026 | Penempatan FR-REP-009 dan FR-ADM-008; penutupan PD-07/PD-20; gate dan kriteria rilis diperbarui | Draft |
| 0.4 | 13 Desember 2026 | Standardisasi status Pending, PD-21–PD-23 pada gate rilis, dan perjelas REL-007 | Draft |
| 0.5 | 15 Desember 2026 | Penambahan FR/D-30–D-40 pada fase, penutupan PD-06/08/10/13/15/16/17/18/19, Pending baru PD-24–PD-28, milestone, dependensi, risiko, gate, dan kriteria rilis | Draft |
| 0.6 | 22 Desember 2026 | Revisi v0.6: penempatan FR baru (FR-REP-012…014, FR-ADM-011…012, FR-CMT-007), keputusan W-01–W-10 dan D-41–D-55 pada fase; penutupan PD-27 (D-42); penyesuaian gate/dependensi/risiko (Activity Log, marker, geocoding); penyesuaian kriteria rilis; pemetaan skenario pengujian wajib TS-01…TS-22 per fase | Draft |
| 0.7 | 22 Desember 2026 | Revisi audit v0.6: koreksi klaim penambahan ID kriteria rilis baru yang tidak memiliki definisi pada dokumen acuan; pembersihan sisa PD-27; kelengkapan matriks FR/NFR dan pemetaan TS-01…TS-22 per fase; penambahan layanan notifikasi inti PH4, pembagian tanggung jawab marker PH3/PH4, halaman Riwayat Bencana, pemisahan gate masuk/keluar, pelacakan PD-25/PD-14/PD-24/PD-28, dependensi teknis, serta aktivitas keamanan/migrasi/peluncuran | Draft |

## 1. Prinsip Roadmap

1. Implementasi dilakukan bertahap berdasarkan dependensi, bukan berdasarkan tanggal.
2. Requirement **Must** yang telah disepakati menjadi jalur kritis.
3. Requirement **Pending** tidak masuk jalur kritis dan tidak boleh diimplementasikan sebelum keputusan tercatat.
4. **Integrasi BMKG tidak dianggap disetujui.** Fase cuaca terpisah dan terblokir sampai izin resmi kampus diperoleh.
5. Tidak ada fitur baru di luar dokumen 01–05.
6. Setiap fase memiliki kriteria keluar yang dapat diuji.
7. Prototype saat ini tidak boleh dijadikan produksi tanpa migrasi ke basis data dan autentikasi nyata.
8. Durasi spesifik masa berlaku awal marker per jenis bencana tidak boleh dikarang; implementasi menunggu **PD-24**.
9. Data demo wajib dibersihkan sebelum peluncuran resmi dan tidak dicampur dengan laporan nyata (D-39).
10. Retensi Activity Log maksimal satu tahun, penghapusan otomatis, dan anonimisasi saat akun Warga dihapus permanen (D-48) masuk jalur implementasi dan pengujian; aturan ini bukan pernyataan kepatuhan hukum dan tidak menyelesaikan PD-12/PD-21.
11. Tidak ada hard delete laporan sebagai tindakan rutin Admin (D-49); laporan hanya di-soft-delete dan dipulihkan.
12. Alur lokasi/pin dan kegagalan geocoding (D-55) diuji tanpa membuat koordinat palsu; penyedia peta/geocoding tetap PD-14.
13. Setiap fase memiliki **gate masuk** (prasyarat sebelum fase dimulai) dan **gate keluar** (kriteria penyelesaian fase). Keputusan Pending yang menjadi prasyarat harus selesai tercatat sebelum fase dimulai dan tidak boleh dianggap disetujui secara implisit.
14. Layanan notifikasi inti yang dibutuhkan alur Admin dibangun pada RM-PH4; penyelesaian modul FR-NTF (tampilan daftar/baca, preferensi, dan pemicu aktivitas lainnya) dilakukan pada RM-PH5.
15. Skema dan kontrak filter marker disiapkan di RM-PH3; aturan lengkap marker aktif pada daftar/peta publik diselesaikan dan diuji setelah penetapan marker dan soft delete tersedia di RM-PH4 (FR-REP-010, FR-REP-007, FR-MAP-001, FR-ADM-007).

---

## 2. Fase Implementasi

| ID | Fase | Fokus | Requirement Utama | Prasyarat Masuk (lihat 8.1) | Status |
|---|---|---|---|---|---|
| RM-PH0 | Penetapan dan Pengesahan | Menutup keputusan Pending yang menghambat, menyetujui PRD | D-01…D-55, PD terkait | Pemangku kepentingan | **Pending** |
| RM-PH1 | Fondasi Teknis | DBMS, migrasi, indeks, seed Admin awal, autentikasi arsitektur, CI, environment, observability, job retensi Activity Log, backup pra-migrasi kondisional | NFR-SEC-*, NFR-MAINT-*, NFR-OBS-*, NFR-SCALE-002, NFR-TEST-001…002, DR-MIG-001, DR-* (skema inti), DR-IDX-001, DR-SEC-001…003, DR-USR-001, DR-LOG-001 | PD-02, PD-03; DEP-004 (teknis) | Pending — menunggu konfirmasi dan gate masuk |
| RM-PH2 | Autentikasi, Peran, Profil | Registrasi Warga, login/logout, RBAC, multi-admin, profil, penolakan login/aksi tulis akun nonaktif, CSRF, mekanisme rate limiting | FR-AUTH-001…007, FR-PRF-001…002, NFR-SEC-001…011, NFR-A11Y-*, NFR-USE-*, NFR-COMP-*, NFR-LOC-* | RM-PH1, PD-05; PD-04 dan PD-28 kondisional | Belum Dimulai — menunggu gate masuk |
| RM-PH3 | Pelaporan Inti | Buat laporan, media sesuai D-31, lokasi/GPS/geocoding + pin, privasi, waktu, daftar publik/milik, detail, kerangka peta publik, larangan hapus oleh Warga | FR-REP-001…009, FR-STS-001…002, FR-MAP-001, DR-REP-001, DR-MED-001, DR-HIS-001, NFR-PRIV-001…002, NFR-PERF-004…005, NFR-AVAIL-002 | RM-PH2, PD-14 | Belum Dimulai — menunggu gate masuk |
| RM-PH4 | Verifikasi Admin, Marker, dan Pengelolaan Akun | Layanan notifikasi inti, antrean, verifikasi, penolakan + alasan, Diproses/pengembalian ke Terverifikasi, riwayat status, marker bencana (W-01–W-07, W-10), soft delete/pemulihan laporan, halaman publik Riwayat Bencana, peta Admin, aktivasi/nonaktivasi dan penghapusan akun Warga, Activity Log + retensi/anonimisasi | FR-ADM-001…012, FR-USR-001…003, FR-STS-001…003, FR-REP-010…014, FR-MAP-002, FR-NTF-001 (inti notifikasi status laporan), DR-CAS-001, DR-MKR-001, DR-MER-001, DR-LOG-001, NFR-OBS-003…004 | RM-PH3, PD-12, PD-24, PD-25 | Belum Dimulai — menunggu gate masuk |
| RM-PH5 | Komentar, Notifikasi, Bookmark, Dashboard | Komentar/balasan tanpa batas, soft delete komentar Warga (balasan ikut tersembunyi), pemulihan/hard delete komentar Admin (W-02), komentar pada Riwayat Bencana (W-03), penyelesaian notifikasi aktivitas dan preferensi, perilaku notifikasi PD-25, bookmark, dashboard | FR-CMT-001…007, FR-NTF-001…004, FR-BKM-001…002, FR-DASH-001…002 | RM-PH4, PD-25, PD-26 | Belum Dimulai — menunggu gate masuk |
| RM-PH6 | Cuaca dan Peringatan BMKG | Adapter BMKG, cache, peringatan, pop-up, fallback, atribusi | FR-WTH-001…003, DR-WTH-001, NFR-COMPL-002, NFR-AVAIL-002 | **PD-01 izin resmi**, RM-PH5 | **Pending — terblokir** |
| RM-PH7 | Hardening, UAT, dan Rilis | Keamanan, aksesibilitas, usability, kompatibilitas, kinerja, backup kondisional, UAT termasuk TS-01…TS-22, pembersihan data demo, kesiapan kepatuhan/pemeliharaan, rilis | NFR-*, AC-* | RM-PH4, RM-PH5; RM-PH6 kondisional; PD-11, PD-12, PD-21, PD-22, PD-23; DEP-006 | Belum Dimulai — menunggu gate masuk |

### 2.1 Requirement Pending yang Tidak Masuk Jalur Kritis

| ID | Requirement | Fase Jika Disetujui | Gate |
|---|---|---|---|
| FR-AUTH-006 | Lupa password | RM-PH2 | PD-04 |
| FR-PRF-001 (bagian format/ukuran foto profil) | Foto profil Warga | RM-PH2 | PD-28 |
| FR-REP-010, FR-REP-011, FR-ADM-009, FR-ADM-010 (bagian durasi marker) | Durasi masa berlaku awal/perpanjangan marker | RM-PH4 | PD-24 |
| FR-ADM-007, FR-ADM-008, FR-NTF-001…003 (perilaku notifikasi terkait laporan yang di-soft delete/dipulihkan) | Perlakuan notifikasi terkait laporan soft delete/pemulihan; bukan notifikasi pengajuan perpanjangan yang sudah final (D-47) | RM-PH4, RM-PH5 | PD-25 |
| FR-NTF-003 (bagian penerima/pemicu rinci) | Penerima dan pemicu rinci notifikasi aktivitas (pengiriman laporan, komentar, balasan); penerima notifikasi pengajuan perpanjangan sudah final (D-47) | RM-PH5 | PD-26 |
| FR-REP-003, FR-MAP-001, FR-MAP-002 (penyedia geocoding/peta) | Geocoding lokasi manual dan penyedia peta/atribusi | RM-PH3, RM-PH4 | PD-14 |
| FR-WTH-001…003 | Cuaca, peringatan, dan pop-up BMKG | RM-PH6 | PD-01 |

---

## 3. Detail Fase dan Kriteria Keluar

### RM-PH0 — Penetapan dan Pengesahan

**Tujuan:** memastikan dokumen PRD dan keputusan yang menghambat telah disetujui.

**Prasyarat masuk:** tidak ada; dokumen 01–06 berstatus Draft untuk direview.

**Aktivitas:**

1. Review enam dokumen PRD Draft v0.7.
2. Menetapkan dan mencatat keputusan yang menghambat fase awal (PD-02, PD-03, PD-05) sebelum gate keluar RM-PH0; keputusan lain dijadwalkan sebagai prasyarat masuk fase yang membutuhkan (lihat Bagian 8.1).
3. Mencatat status izin BMKG (PD-01) tanpa menganggapnya disetujui.
4. Menunjuk penanggung jawab produk dan teknis.
5. Menetapkan mekanisme persetujuan perubahan requirement.
6. Memastikan keputusan v0.6 (D-41–D-55, W-01–W-10) tercatat dan diselaraskan ke seluruh dokumen; PD-27 tercatat ditutup oleh D-42.

**Kriteria keluar (G0):**

- Dokumen 01–06 disetujui atau diberi catatan revisi resmi.
- PD-02, PD-03, dan PD-05 telah diputuskan dan tercatat (bukan berstatus Pending).
- Penanggung jawab produk/teknis ditunjuk dan mekanisme persetujuan perubahan requirement ditetapkan.
- PD-01 tetap berstatus Pending dan tercantum pada rencana rilis.
- Keputusan v0.6 (D-41–D-55) tercatat; PD-12 dan PD-21 tetap Pending terpisah dari D-48.
- PD-27 tercatat ditutup oleh D-42 dan tidak diperlakukan sebagai Pending/kondisional.

### RM-PH1 — Fondasi Teknis

**Tujuan:** menyiapkan basis data, migrasi, autentikasi, dan pipeline.

**Prasyarat masuk:** G0 selesai; PD-02 dan PD-03 telah diputuskan; DEP-004 (penyimpanan objek) tersedia/ditetapkan secara teknis.

**Aktivitas:**

1. Menerapkan DBMS/hosting sesuai keputusan RM-PH0 (PD-02).
2. Membuat migrasi tabel inti: `users`, `reports`, `report_media`, `report_status_history`, `comments`, `saved_reports`, `notifications`, `report_marker_history`, `marker_extension_requests`, `activity_logs` (DR-*), termasuk kolom `anonymized_at`, enum `dibatalkan`/`pembatalan_perpanjangan`, partial unique index satu permintaan aktif per laporan, constraint alasan wajib dan reviewer/decision fields (D-41, D-46, D-48, D-53), serta indeks DR-IDX-001. Tabel kondisional `sessions` (DR-SES-001) mengikuti PD-03; `password_reset_tokens` (DR-PWD-001) hanya jika PD-04 disetujui; `weather_snapshots` (DR-WTH-001) tidak dibuat sebelum PD-01.
3. Menerapkan mekanisme autentikasi/sesi sesuai keputusan RM-PH0 (PD-03) dan tabel kondisional jika diperlukan.
4. Menyiapkan environment, secret management, koneksi TLS, konfigurasi HTTPS produksi (NFR-SEC-006), dan akun basis data dengan hak minimum (DR-SEC-002…003); tidak ada akses langsung dari client.
5. Menyiapkan CI: typecheck, lint, uji unit, uji integrasi, dan audit ketergantungan/kerentanan (NFR-SEC-010).
6. Menyiapkan logging terstruktur dan error tracking dasar (NFR-OBS-001…002).
7. Menyiapkan penyimpanan objek untuk media sesuai batas D-31, bergantung pada DEP-004.
8. Menyiapkan job terjadwal/otomatis untuk penghapusan Activity Log setelah retensi satu tahun dan memastikan alur anonimisasi saat akun Warga dihapus permanen (D-48).
9. Menyiapkan seed akun Admin awal sesuai PD-05 dan DR-MIG-001.
10. Menyiapkan backup sebelum migrasi destruktif sesuai kebijakan PD-12 yang berlaku (kondisional; tidak menetapkan frekuensi atau retensi baru).
11. Menyiapkan konvensi penyimpanan waktu UTC dan utilitas format tampilan WITA/format tanggal Indonesia (NFR-LOC-001, BR-013).

**Kriteria keluar (G1):**

- Migrasi dapat dijalankan dan di-rollback di staging; indeks DR-IDX-001 tersedia.
- Tidak ada kredensial di repositori; konfigurasi HTTPS produksi dan akun basis data hak minimum tersedia.
- Skema inti tersedia dan lulus uji constraint, termasuk constraint marker, media D-31, Activity Log (`anonymized_at`, retensi), partial unique permintaan perpanjangan aktif, dan constraint alasan wajib (D-41, D-46, D-48); tabel kondisional hanya dibuat sesuai keputusan masing-masing.
- CI berjalan pada pull request dan audit ketergantungan berjalan.
- Job retensi Activity Log teruji pada staging (penghapusan otomatis log > 1 tahun).
- Seed akun Admin awal dapat dijalankan sesuai prosedur provisioning PD-05.
- Backup pra-migrasi tersedia untuk migrasi destruktif sesuai PD-12 (kondisional; tidak menetapkan frekuensi/retensi).

### RM-PH2 — Autentikasi, Peran, dan Profil

**Tujuan:** mengganti simulasi login/registrasi dengan autentikasi nyata.

**Prasyarat masuk:** G1 selesai; PD-05 telah diputuskan. PD-04 hanya diperlukan jika lupa password dipilih; PD-28 hanya diperlukan jika foto profil diimplementasikan. Perubahan nama tetap dapat dikerjakan tanpa menunggu PD-28.

**Aktivitas:**

1. Implementasi registrasi Warga (peran dipaksa server-side; kebijakan password mengikuti PD-03).
2. Implementasi login/logout dan sesi.
3. Implementasi RBAC server-side dan penegakan akses baca publik tanpa login serta penolakan aksi tulis tanpa sesi untuk seluruh aksi (FR-AUTH-001, FR-AUTH-004).
4. Implementasi provisioning multi-admin sesuai keputusan PD-05.
5. Implementasi penolakan login akun nonaktif dengan pesan dinonaktifkan oleh Admin, penolakan aksi tulis, dan penanganan sesi aktif sesuai kebijakan PD-03 (FR-AUTH-007).
6. Implementasi profil: ubah nama selalu tersedia; email read-only; perubahan foto profil hanya jika PD-28 disetujui (batas format/ukuran mengikuti PD-28).
7. Implementasi lupa password hanya jika PD-04 disetujui.
8. Implementasi perlindungan CSRF sesuai mekanisme sesi dan mekanisme rate limiting pada login/aksi tulis; ambang rate limit mengikuti PD-11 (mekanisme dapat disiapkan sebelum ambang final).
9. Menyusun UI autentikasi/profil mengikuti NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC.

**Kriteria keluar (G2):**

- Registrasi publik tidak dapat membuat Admin.
- Akses baca publik tanpa login diizinkan; aksi tulis tanpa sesi ditolak.
- Route dan aksi Admin menolak peran non-Admin.
- Minimal dua Admin dapat digunakan.
- Akun nonaktif ditolak login dengan pesan yang ditetapkan; aksi tulis ditolak; sesi aktif akun yang dinonaktifkan ditolak/diakhiri sesuai kebijakan PD-03.
- Perubahan nama tersimpan; perubahan email ditolak; perubahan foto profil diuji hanya jika PD-28 disetujui.
- Sesi berakhir setelah logout.
- Perlindungan CSRF dan rate limiting berfungsi; ambang final mengikuti PD-11.
- Lupa password hanya diuji jika PD-04 disetujui.
- UI memenuhi prinsip NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC (audit final di RM-PH7).

### RM-PH3 — Pelaporan Inti

**Tujuan:** memindahkan seluruh alur laporan dari memori/localStorage ke basis data.

**Prasyarat masuk:** G2 selesai; PD-14 telah diputuskan.

**Aktivitas:**

1. Implementasi pembuatan laporan dengan tiga jenis.
2. Implementasi validasi server-side.
3. Implementasi input lokasi manual/Gunakan Lokasi Saya/GPS, penyimpanan alamat serta koordinat opsional, dan penanganan kegagalan geocoding lokasi manual (alamat tetap, koordinat `NULL`, tanpa koordinat palsu/pin sembarangan; D-55, PD-14 untuk penyedia).
4. Implementasi unggah media foto/video ke penyimpanan objek sesuai batas D-31, termasuk validasi server, optimasi kompresi/thumbnail, dan metadata media (NFR-PERF-005, NFR-SEC-005).
5. Implementasi `incident_at` dan `created_at`.
6. Implementasi daftar laporan milik Warga.
7. Implementasi daftar publik yang hanya `Terverifikasi`, belum di-soft delete, dan koordinat valid, dengan pagination/lazy loading (NFR-PERF-004).
8. Implementasi detail laporan sesuai visibilitas.
9. Implementasi kerangka peta publik dengan filter status `Terverifikasi`, belum di-soft delete, dan koordinat valid; pin diletakkan berdasarkan latitude/longitude dan dapat dipilih untuk melihat detail. Kontrak/filter marker aktif (FR-REP-007, FR-MAP-001) disiapkan di PH3 dan **diselesaikan serta diuji penuh di RM-PH4** setelah FR-REP-010 dan FR-ADM-007 tersedia; PH3 tidak menetapkan durasi marker (PD-24).
10. Implementasi pencatatan riwayat status awal.
11. Implementasi penolakan operasi hapus laporan dari sesi Warga (FR-REP-009).
12. Implementasi pemberitahuan privasi dan tujuan penggunaan data sebelum pengiriman laporan (NFR-PRIV-001) serta penegakan visibilitas data lokasi (NFR-PRIV-002).
13. Menerapkan tampilan waktu WITA/format tanggal Indonesia (NFR-LOC-001) dan prinsip NFR-A11Y, NFR-USE, NFR-COMP pada UI pelaporan.
14. Menangani data prototipe/localStorage sesuai D-39: data demo tidak dijadikan data produksi dan tidak dicampur dengan laporan nyata; pembersihan final diaudit pada RM-PH7.

**Kriteria keluar (G3):**

- Laporan tetap ada setelah reload dan login ulang.
- Laporan baru berstatus `Menunggu Verifikasi` dan tidak tampil publik; akun Warga nonaktif ditolak membuat laporan.
- Laporan tanpa koordinat tidak tampil di peta; geocoding gagal tidak membuat koordinat palsu/pin sembarangan dan alamat tetap tersimpan.
- Tidak ada endpoint publik yang mengembalikan status non-`Terverifikasi`; aturan marker aktif dan soft delete pada daftar/peta publik difinalkan pengujiannya bersama RM-PH4.
- Permintaan hapus laporan dari Warga ditolak.
- Media tervalidasi di server sesuai D-31 (maksimal 5 file, 5 MB/file, format dan durasi video sesuai), dioptimasi/di-thumbnail, dan daftar memakai pagination.
- Pemberitahuan privasi tampil sebelum pengiriman laporan; data lokasi non-`Terverifikasi` tidak pernah tampil publik.
- Data demo tidak dimigrasikan sebagai laporan nyata; tidak ada data produksi di `localStorage`.
- UI memenuhi prinsip NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC (audit final di RM-PH7).

### RM-PH4 — Verifikasi Admin, Marker, dan Pengelolaan Akun

**Tujuan:** menyelesaikan alur operasional Admin, marker bencana, dan pengelolaan akun.

**Prasyarat masuk:** G3 selesai; PD-12, PD-24, dan PD-25 telah diputuskan.

**Aktivitas:**

1. Implementasi layanan notifikasi inti: persistensi notifikasi in-app dan pemicu untuk transisi status laporan (FR-ADM-002…004) serta pengajuan perpanjangan marker ke seluruh Admin aktif (D-47, FR-ADM-010); tampilan daftar/jumlah belum dibaca/preferensi lengkap diselesaikan pada RM-PH5.
2. Implementasi antrean/daftar laporan Admin (daftar default mengecualikan laporan di-soft delete; daftar arsip terpisah).
3. Implementasi verifikasi dan penetapan masa berlaku awal marker berdasarkan jenis bencana (durasi mengikuti **PD-24**).
4. Implementasi penolakan dengan alasan wajib.
5. Implementasi penandaan `Diproses` dan pengembalian `Diproses`→`Terverifikasi`; pengembalian tidak membuat masa berlaku marker baru (D-45).
6. Implementasi penyembunyian laporan `Ditolak` dan `Menunggu Verifikasi` dari publik.
7. Implementasi **soft delete laporan oleh Admin** tanpa mengubah status; bookmark tetap tersimpan; masa berlaku marker tetap berjalan/tidak dijeda (D-45, D-49); perilaku notifikasi terkait mengikuti PD-25.
8. Implementasi **daftar arsip dan pemulihan laporan** oleh Admin; bookmark kembali tampil; pemulihan setelah marker kedaluwarsa masuk Riwayat Bencana tanpa reaktivasi marker (D-45); perilaku notifikasi terkait mengikuti PD-25.
9. Implementasi direktori akun Warga dan aktivasi/nonaktivasi akun; pencatatan aksi ke Activity Log.
10. Implementasi penghapusan akun Warga permanen + cascade, alasan wajib, konfirmasi, termasuk komentar/balasan yang dibuat akun, balasan Warga lain pada thread, dan data yang di-soft delete; anonimisasi informasi Warga pada Activity Log dalam transaksi/penanganan yang sama (D-48).
11. Implementasi Activity Log: audit aksi Admin, akses hanya Admin berwenang, tidak menyimpan password/token/rahasia, retensi maksimal satu tahun, penghapusan permanen otomatis, dan anonimisasi saat akun Warga dihapus (NFR-OBS-003…004, FR-ADM-012, D-48), termasuk kontrak pencatatan aksi pengelolaan komentar yang diselesaikan pada RM-PH5.
12. Implementasi peta Admin seluruh status laporan yang belum dihapus, termasuk pembeda visual marker aktif dan marker kedaluwarsa (D-52).
13. Implementasi masa berlaku marker lengkap: perpanjangan atas inisiatif Admin dan pengakhiran lebih awal dengan alasan wajib (D-41); pengajuan Warga dengan syarat pemilik/Terverifikasi/marker aktif dan maksimal satu permintaan aktif (D-46); notifikasi pengajuan ke seluruh Admin aktif (D-47); keputusan persetujuan/penolakan dengan catatan/alasan; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` lama dan memperbarui `marker_expires_at` (D-44); pembatalan oleh Warga sebelum keputusan (D-53); riwayat pengelolaan/permintaan marker (D-54); detail `marker_expires_at`/`marker_ended_at` pada laporan publik (D-50).
14. Implementasi riwayat perubahan status untuk Admin dan Warga pemilik (FR-ADM-006, FR-STS-003).
15. Implementasi tampilan riwayat marker: Admin seluruh laporan, Warga hanya laporan miliknya (FR-REP-012, FR-ADM-011, D-51).
16. Implementasi geocoding/pin peta pada detail laporan bila memerlukan data koordinat (berkoordinasi dengan RM-PH3).
17. Implementasi halaman publik **Riwayat Bencana** untuk laporan Terverifikasi dengan marker kedaluwarsa/diakhiri, termasuk pagination/lazy loading (FR-REP-010, NFR-PERF-004); fitur komentar pada halaman ini diselesaikan pada RM-PH5 (FR-CMT-007).
18. Penyelesaian filter marker aktif dan soft delete pada daftar/peta publik setelah marker dan soft delete tersedia (melanjutkan RM-PH3 aktivitas 9; FR-REP-007, FR-REP-010, FR-MAP-001).
19. Menyusun UI Admin mengikuti NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC.

**Kriteria keluar (G4):**

- Setiap transisi status memiliki riwayat, termasuk `Diproses`→`Terverifikasi`, dan dapat dilihat Admin serta Warga pemilik dengan status sebelumnya, status terbaru, waktu, dan pelaku.
- Penolakan tanpa alasan gagal.
- Laporan `Ditolak` dan `Menunggu Verifikasi` tidak dapat diakses publik.
- Daftar default Admin tidak menampilkan laporan soft-deleted; daftar arsip terpisah tersedia.
- Laporan soft-deleted tidak tampil pada peta publik, daftar publik, daftar Warga, dan Riwayat Bencana; statusnya tidak berubah dan bookmark tetap tersimpan; masa berlaku marker tidak dijeda; perilaku notifikasi terkait mengikuti keputusan PD-25.
- Laporan soft-deleted dapat dipulihkan Admin dan kembali tampil sesuai status; bookmark muncul kembali; jika marker kedaluwarsa selama dihapus, masuk Riwayat Bencana tanpa reaktivasi marker; perilaku notifikasi terkait mengikuti PD-25.
- Halaman publik Riwayat Bencana menampilkan laporan Terverifikasi dengan marker kedaluwarsa/diakhiri, bukan laporan soft-deleted, dengan pagination.
- Setiap tindakan Admin yang mengubah masa berlaku marker memiliki alasan tersimpan di riwayat; penetapan durasi awal mengikuti PD-24; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` lama; pengajuan duplikat ditolak; pengajuan saat marker tidak aktif ditolak; pembatalan hanya sebelum keputusan Admin; notifikasi pengajuan dikirim ke seluruh Admin aktif.
- Marker aktif hanya laporan Terverifikasi yang belum kedaluwarsa/diakhiri; kedaluwarsa tidak mengubah status dan masuk Riwayat Bencana; pengajuan tidak otomatis memperpanjang; semua tindakan marker tercatat; riwayat marker hanya dapat dilihat Admin dan Warga pemilik.
- Detail laporan publik Terverifikasi menampilkan `marker_expires_at` dan waktu pengakhiran aktual `marker_ended_at` hanya bila marker diakhiri lebih awal, dengan pembedaan yang jelas (W-10, TS-19).
- Peta Admin menampilkan seluruh status yang belum dihapus dengan pembeda visual marker aktif dan kedaluwarsa; peta publik hanya laporan aktif Terverifikasi dengan marker aktif, belum di-soft delete, dan koordinat valid.
- Notifikasi in-app untuk transisi status laporan dibuat untuk pemilik laporan; notifikasi pengajuan perpanjangan diterima seluruh Admin aktif (layanan notifikasi inti).
- Akun nonaktif tidak dapat login/aksi tulis, datanya tetap tersimpan, dan laporan Terverifikasinya tetap tampil publik selama marker aktif dan belum dihapus.
- Uji cascade menunjukkan tidak ada data terkait yang tersisa, termasuk data soft-deleted, kecuali Activity Log audit yang telah dianonimkan; alasan penghapusan wajib tercatat; penghapusan akun Admin ditolak.
- Activity Log menyimpan jenis aktivitas/waktu/informasi audit; tidak menyimpan kredensial/rahasia; hanya Admin berwenang dapat mengakses; log > 1 tahun terhapus otomatis; informasi Warga dianonimkan saat akun dihapus permanen.
- Seluruh aksi Admin pada fase ini tercatat, termasuk kesiapan pencatatan aksi pengelolaan komentar pada RM-PH5.
- UI Admin memenuhi prinsip NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC (audit final di RM-PH7).

### RM-PH5 — Komentar, Notifikasi, Bookmark, Dashboard

**Tujuan:** menyelesaikan interaksi Warga dan penyajian ringkasan.

**Prasyarat masuk:** G4 selesai; RM-PH4 telah selesai; PD-25 sudah diputuskan sebelum RM-PH4; PD-26 telah diputuskan.

**Aktivitas:**

1. Implementasi baca komentar publik.
2. Implementasi tulis komentar/balasan antar-Warga dengan login, bertingkat tanpa batas, dengan pagination/lazy loading (NFR-PERF-004).
3. Implementasi **soft delete komentar oleh Warga** untuk komentar miliknya; seluruh balasan di bawah komentar induk ikut tersembunyi dari publik tetapi data tetap tersimpan.
4. Implementasi **hard delete komentar oleh Admin** beserta seluruh balasan dan pencatatan Activity Log (NFR-OBS-003, FR-ADM-012).
5. Implementasi **pemulihan komentar oleh Admin**; pemulihan komentar induk memperlihatkan balasan yang sebelumnya aktif, sedangkan balasan yang di-soft-delete sendiri tetap tersembunyi dan tidak dibatalkan status soft delete-nya (D-42); tanpa notifikasi khusus; pencatatan Activity Log (NFR-OBS-003, FR-ADM-012).
6. Implementasi penyelesaian modul notifikasi aktivitas (pengiriman laporan, perubahan status laporan, komentar, balasan) di atas layanan notifikasi inti RM-PH4, dan preferensi Warga untuk mengaktifkan/menonaktifkan seluruh notifikasi termasuk preferensi pop-up BMKG (implementasi pop-up BMKG tetap di RM-PH6 jika PD-01 disetujui).
7. Implementasi daftar notifikasi, jumlah belum dibaca, dan tandai dibaca, dengan pagination/lazy loading.
8. Implementasi bookmark idempoten, daftar tersimpan, perilaku saat soft delete/pemulihan/hard delete laporan.
9. Implementasi dashboard Warga (laporan terverifikasi aktif) dan Admin dari data basis data; tidak memakai data demo.
10. Implementasi komentar pada Riwayat Bencana: dapat dibaca Pengunjung dan Warga, Warga login dapat menulis dan membalas, aturan penghapusan sama (D-43, FR-CMT-007), di atas halaman Riwayat Bencana yang telah tersedia di RM-PH4.
11. Implementasi perilaku notifikasi terkait laporan yang di-soft delete/dipulihkan sesuai keputusan PD-25, termasuk kriteria pengujiannya.
12. Menyusun UI komentar/notifikasi/dashboard mengikuti NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC.

**Kriteria keluar (G5):**

- Pengunjung dapat membaca komentar; penulisan tanpa login ditolak.
- Balasan terhubung ke komentar induk dan bertingkat tanpa batas.
- Warga hanya dapat soft delete komentarnya sendiri.
- Balasan di bawah komentar induk yang di-soft delete tidak tampil publik, tetapi data tetap tersimpan.
- Admin dapat hard delete komentar beserta seluruh balasan dan memulihkan komentar soft-deleted; pemulihan komentar induk memperlihatkan balasan yang sebelumnya aktif, sedangkan balasan yang di-soft-delete sendiri tetap tersembunyi (D-42); tanpa notifikasi khusus; kedua aksi tercatat pada Activity Log.
- Komentar pada Riwayat Bencana dapat dibaca/ditulis/dibalas sesuai ketentuan (D-43).
- Notifikasi aktivitas mencakup pengiriman laporan, perubahan status, komentar, dan balasan; preferensi dapat menonaktifkan seluruh notifikasi termasuk preferensi pop-up BMKG. Perilaku pop-up BMKG dan halaman cuaca diuji hanya pada RM-PH6 jika PD-01 disetujui, bukan syarat keluar G5.
- Perilaku notifikasi terkait laporan yang di-soft delete/dipulihkan sesuai keputusan PD-25 dan tercakup dalam pengujian.
- Bookmark tetap konsisten setelah login ulang; tetap tersimpan saat laporan soft-deleted, kembali saat dipulihkan, terhapus saat laporan dihapus permanen.
- Dashboard tidak memakai angka statis/demo.
- Daftar komentar/notifikasi/dashboard memakai pagination/lazy loading.
- UI memenuhi prinsip NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC (audit final di RM-PH7).

### RM-PH6 — Cuaca dan Peringatan BMKG (Terblokir)

**Tujuan:** mengaktifkan integrasi BMKG **hanya setelah izin resmi**.

**Prasyarat masuk:** G5 selesai; PD-01 disetujui dan bukti izin tercatat; atribusi, batas penggunaan, dan cakupan wilayah disepakati; mekanisme cache dan fallback disetujui.

**Aktivitas jika disetujui:**

1. Implementasi adapter server-side.
2. Implementasi cache (`weather_snapshots`) dan masa berlaku.
3. Implementasi tampilan cuaca dan peringatan resmi.
4. Implementasi pop-up peringatan BMKG sesuai pemicu D-35 dan preferensi Warga.
5. Implementasi fallback berlabel jelas saat layanan tidak tersedia.
6. Implementasi atribusi BMKG.
7. Menyusun UI cuaca/peringatan mengikuti NFR-A11Y, NFR-USE, NFR-COMP, dan NFR-LOC.

**Kriteria keluar (G6):**

- Tidak ada data BMKG produksi sebelum izin tercatat.
- Data yang ditampilkan berasal dari sumber resmi BMKG.
- Pop-up muncul saat peringatan baru diterima ketika aplikasi dibuka dan saat Warga membuka aplikasi selama peringatan aktif; tidak muncul jika notifikasi dinonaktifkan; halaman informasi cuaca tetap dapat diakses.
- Kegagalan BMKG tidak menampilkan data palsu dengan label BMKG.

**Jika PD-01 belum disetujui:** fase ini tidak dimulai; fitur tetap nonaktif. Tidak ada penjadwalan yang dianggap komitmen rilis.

### RM-PH7 — Hardening, UAT, dan Rilis

**Tujuan:** memastikan sistem aman, dapat diakses, teruji, dan siap rilis.

**Prasyarat masuk:** G4 dan G5 selesai; PD-11, PD-21, PD-22, dan PD-23 telah diputuskan; PD-12 telah diputuskan dan digunakan sesuai ruang lingkupnya; PD-01 tetap Pending atau telah disetujui (jika disetujui, RM-PH6 telah selesai); DEP-006 ketersediaan BPBD untuk UAT telah dikonfirmasi.

**Aktivitas:**

1. Uji keamanan: RBAC, sesi (termasuk penolakan sesi aktif akun nonaktif sesuai PD-03), upload sesuai D-31, injection/XSS, CSRF, rate limit dengan ambang sesuai PD-11, HTTPS produksi, dan audit kerentanan dependensi.
2. Audit aksesibilitas WCAG 2.1 AA, usability, kompatibilitas browser/perangkat sesuai PD-23, serta tampilan waktu WITA dan format tanggal Indonesia.
3. Uji kinerja dan beban sesuai target PD-11.
4. Uji backup dan pemulihan secara kondisional mengikuti kebijakan PD-12; restore diuji setelah kebijakan tersedia tanpa menetapkan frekuensi/retensi baru.
5. UAT bersama BPBD untuk alur Pengunjung, Warga, dan Admin, termasuk marker, akun nonaktif, notifikasi, pemulihan komentar, perilaku PD-25, dan TS-01…TS-22 sesuai pemetaan Bagian 5.1; skenario BMKG hanya dijalankan jika PD-01 disetujui.
6. Audit tidak adanya data demo di produksi dan pembersihan seluruh data demo, termasuk data prototipe/localStorage, sebelum peluncuran resmi (D-39).
7. Penyusunan dokumentasi operasional dan rilis, termasuk prosedur pemeliharaan dan pemberitahuan gangguan sesuai PD-22 dan rencana rollback.
8. Persiapan dan pelaksanaan kajian kepatuhan privasi/UU PDP dan kebijakan kampus sesuai PD-21 tanpa menganggap kajian telah disetujui sebelum keputusan tercatat (D-48 bukan pernyataan kepatuhan hukum).
9. Finalisasi dokumentasi target layanan/target NFR sesuai PD-11 dan matriks browser/perangkat sesuai PD-23.

**Kriteria keluar (G7):**

- Seluruh FR Must yang tidak bergantung pada PD-01 dan AC-FUN-* lulus sesuai AC-FUN-001; FR cuaca BMKG tetap Pending.
- Seluruh AC-NFR-* lulus atau memiliki risiko yang disetujui; bagian yang bergantung pada PD-01 tetap mengikuti ketentuan PD-01.
- UAT disetujui BPBD, termasuk TS-01…TS-22 sesuai pemetaan Bagian 5.1; skenario BMKG hanya relevan jika PD-01 disetujui.
- Data demo, termasuk data prototipe/localStorage, telah dibersihkan dan tidak tercampur laporan nyata.
- Rencana rollback dan pemulihan tersedia; restore backup diuji setelah kebijakan PD-12 tersedia.
- PD-01 tetap Pending atau telah disetujui secara eksplisit; jika disetujui, G6 harus lulus.
- Mekanisme HTTPS, CSRF, rate limiting, audit ketergantungan, dan least-privilege basis data teruji.
- Prosedur pemeliharaan (PD-22), matriks browser/perangkat (PD-23), kajian kepatuhan (PD-21), dan target layanan/NFR (PD-11) terdokumentasi; hasil kajian tidak dianggap disetujui sebelum keputusan tercatat.
- Audit aksesibilitas, usability, dan kompatibilitas selesai.

---

## 4. Milestone

| ID | Milestone | Fase | Bukti | Status |
|---|---|---|---|---|
| M-01 | PRD disetujui | RM-PH0 | Tanda persetujuan dokumen 01–06 | **Pending** |
| M-02 | Fondasi data dan CI siap | RM-PH1 | Migrasi, indeks DR-IDX-001, pipeline + audit dependensi, environment/HTTPS, constraint marker/Activity Log, job retensi, seed Admin awal, backup pra-migrasi kondisional | Belum Dimulai — menunggu gate masuk |
| M-03 | Autentikasi dan RBAC siap | RM-PH2 | Uji peran, sesi, sesi akun nonaktif (PD-03), CSRF, dan mekanisme rate limiting; foto/lupa password kondisional | Belum Dimulai — menunggu gate masuk |
| M-04 | Pelaporan inti siap | RM-PH3 | Uji laporan, media D-31, lokasi/geocoding gagal, privacy notice, pagination/optimasi media, kerangka peta publik/pin, penolakan hapus oleh Warga | Belum Dimulai — menunggu gate masuk |
| M-05 | Alur Admin, marker, dan cascade siap | RM-PH4 | Uji verifikasi, Diproses→Terverifikasi, riwayat status, marker (W-01–W-07, W-10), riwayat marker, soft delete/pemulihan laporan (W-09), notifikasi inti + PD-25, halaman Riwayat Bencana, peta Admin, aktivasi/nonaktivasi, penghapusan akun beralasan, Activity Log + retensi/anonimisasi (W-08) | Belum Dimulai — menunggu gate masuk |
| M-06 | Interaksi Warga siap | RM-PH5 | Uji komentar bertingkat, soft delete/pemulihan (W-02)/hard delete komentar beserta Activity Log, komentar Riwayat Bencana (W-03), notifikasi aktivitas dan preferensi, perilaku PD-25, bookmark, dashboard | Belum Dimulai — menunggu gate masuk |
| M-07 | Integrasi BMKG (kondisional) | RM-PH6 | Izin dan uji integrasi termasuk pop-up | **Pending — PD-01** |
| M-08 | Rilis produksi | RM-PH7 | UAT (termasuk TS-01…TS-22 sesuai Bagian 5.1), audit aksesibilitas/usability/kompatibilitas, pembersihan data demo, verifikasi retensi Activity Log, backup/restore kondisional PD-12, dan sign-off | Belum Dimulai — menunggu gate masuk |

---

## 5. Matriks Cakupan Requirement per Fase

| Modul FR | PH1 | PH2 | PH3 | PH4 | PH5 | PH6 | PH7 |
|---|---:|---:|---:|---:|---:|---:|---:|
| FR-AUTH-001…005, FR-AUTH-007 | — | ✓ | — | — | — | — | ✓ |
| FR-AUTH-006 (Pending PD-04) | — | (✓) | — | — | — | — | — |
| FR-PRF-001 (nama), FR-PRF-002 | — | ✓ | — | — | — | — | ✓ |
| FR-PRF-001 (foto profil, Pending PD-28) | — | (✓) | — | — | — | — | — |
| FR-REP-001…009 | — | — | ✓ | — | — | — | ✓ |
| FR-REP-010…014 | — | — | — | ✓ | — | — | ✓ |
| FR-REP-010/011 (durasi marker, Pending PD-24) | — | — | — | (✓) | — | — | — |
| FR-STS-001…002 | — | — | ✓ | ✓ | — | — | ✓ |
| FR-STS-003 | — | — | — | ✓ | — | — | ✓ |
| FR-ADM-001…012 | — | — | — | ✓ | — | — | ✓ |
| FR-CMT-001…007 | — | — | — | — | ✓ | — | ✓ |
| FR-NTF-001 (layanan inti notifikasi status laporan; dipakai RM-PH4) | — | — | — | ✓ | ✓ | — | ✓ |
| FR-NTF-002…004 | — | — | — | — | ✓ | — | ✓ |
| FR-ADM-007, FR-ADM-008, FR-NTF-001…003 (perilaku notifikasi laporan soft delete/pulihkan, Pending PD-25) | — | — | — | (✓) | (✓) | — | — |
| FR-NTF-003 (penerima rinci, Pending PD-26) | — | — | — | — | (✓) | — | — |
| FR-MAP-001 | — | — | ✓ | — | — | — | ✓ |
| FR-MAP-002 | — | — | — | ✓ | — | — | ✓ |
| FR-WTH-001…003 (Pending PD-01) | — | — | — | — | — | (✓) | — |
| FR-BKM-001…002 | — | — | — | — | ✓ | — | ✓ |
| FR-USR-001…003 | — | — | — | ✓ | — | — | ✓ |
| FR-DASH-001…002 | — | — | — | — | ✓ | — | ✓ |
| NFR-SEC-* | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-PRIV-* | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-PERF-* | — | — | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-AVAIL-* | — | — | ✓ | — | — | ✓ | ✓ |
| NFR-SCALE-* | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| NFR-USE-* | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-A11Y-* | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-COMP-* | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-MAINT-* | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-OBS-* | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-LOC-* | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-COMPL-* | — | — | — | — | — | (✓) | (✓) |
| NFR-BACKUP-* | — | — | — | — | — | — | (✓) |
| NFR-TEST-* | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| NFR-DOC-* | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

Keterangan: `✓` = dicakup/diterapkan pada fase; `(✓)` = hanya berlaku setelah keputusan Pending terkait disetujui atau hanya untuk sub-aspek yang bergantung pada keputusan tersebut, bukan komitmen rilis.

Catatan penempatan:

- FR-REP-007 dan FR-MAP-001: kerangka, filter status, koordinat, dan soft delete disiapkan di RM-PH3; ketentuan marker aktif lengkap diselesaikan dan diuji penuh di RM-PH4 setelah FR-REP-010 dan FR-ADM-007 tersedia.
- FR-REP-003, FR-MAP-001, FR-MAP-002: penyedia peta/geocoding/atribusi final mengikuti PD-14 (Pending).
- FR-ADM-007/008 dan FR-NTF-001…003: sub-aspek perilaku notifikasi terkait laporan soft delete/pemulihan mengikuti PD-25 (Pending); aspek lain tetap dijadwalkan PH4/PH5.
- NFR-COMPL-* mengikuti PD-01/PD-21; NFR-PRIV-004 mengikuti PD-21; NFR-BACKUP-* mengikuti PD-12; NFR-AVAIL-003 mengikuti PD-22; NFR-COMP-001 mengikuti PD-23; NFR-SEC-002 mengikuti PD-03; target angka NFR-PERF/AVAIL/SCALE dan ambang rate limit NFR-SEC-007 mengikuti PD-11.
- FR-WTH-001…003 hanya diimplementasikan pada RM-PH6 jika PD-01 disetujui.

### 5.1 Pemetaan Skenario Pengujian Wajib TS-01…TS-22 per Fase

Skenario TS-01…TS-22 didefinisikan pada dokumen 03; tabel ini hanya memetakan fase pengujian utama dan tidak membuat skenario baru.

| TS | Ringkasan Skenario (dokumen 03) | Fase Uji Utama | Gate/Bukti |
|---|---|---|---|
| TS-01 | Pengajuan perpanjangan saat marker aktif | RM-PH4 | G4 |
| TS-02 | Penolakan pengajuan oleh Admin | RM-PH4 | G4 |
| TS-03 | Persetujuan saat marker masih aktif | RM-PH4 | G4 |
| TS-04 | Persetujuan setelah marker kedaluwarsa | RM-PH4 | G4 |
| TS-05 | Pembatalan Warga sebelum keputusan Admin | RM-PH4 | G4 |
| TS-06 | Penolakan pembatalan setelah Admin memutuskan | RM-PH4 | G4 |
| TS-07 | Pengajuan duplikat saat permintaan aktif | RM-PH4 | G4 |
| TS-08 | Pengajuan oleh Warga bukan pemilik | RM-PH4 | G4 |
| TS-09 | Pengajuan saat marker sudah kedaluwarsa | RM-PH4 | G4 |
| TS-10 | Pengakhiran marker lebih awal oleh Admin | RM-PH4 | G4 |
| TS-11 | Admin memperpanjang marker atas inisiatif sendiri | RM-PH4 | G4 |
| TS-12 | Soft delete laporan saat marker masih aktif | RM-PH4 | G4 |
| TS-13 | Pemulihan laporan setelah marker kedaluwarsa | RM-PH4 | G4 |
| TS-14 | `Diproses`→`Terverifikasi` setelah marker kedaluwarsa | RM-PH4 | G4 |
| TS-15 | Visibilitas komentar dan balasan di Riwayat Bencana | RM-PH5 | G5 |
| TS-16 | Pemulihan komentar induk dengan balasan yang sebelumnya di-soft-delete | RM-PH5 | G5 |
| TS-17 | Notifikasi kepada seluruh Admin aktif | RM-PH4 | G4 |
| TS-18 | Visibilitas riwayat marker Admin dan pemilik | RM-PH4 | G4 |
| TS-19 | Tanggal kedaluwarsa dan waktu pengakhiran aktual pada detail laporan | RM-PH4 | G4 |
| TS-20 | Retensi Activity Log satu tahun | RM-PH1 (job retensi), RM-PH4 (log aktif) | G1, G4 |
| TS-21 | Anonimisasi Activity Log saat akun Warga dihapus permanen | RM-PH4 | G4 |
| TS-22 | Penghapusan Activity Log setelah melewati masa retensi | RM-PH1 (job retensi), RM-PH4 (log aktif) | G1, G4 |

Catatan: seluruh TS-01…TS-22 wajib termasuk dalam UAT RM-PH7; skenario yang menyentuh BMKG hanya relevan setelah PD-01 disetujui. TS-20/TS-22 diuji mekanisme retensinya pada RM-PH1 dan log aktifnya pada RM-PH4; TS-21 pada RM-PH4.

---

## 6. Dependensi

| ID | Dependensi | Mempengaruhi | Status |
|---|---|---|---|
| DEP-001 | **Izin resmi integrasi BMKG dari kampus** | FR-WTH-001…003, DR-WTH-001, RM-PH6 | **Pending** |
| DEP-002 | Penetapan DBMS dan hosting produksi | RM-PH1, NFR-AVAIL, NFR-BACKUP (PD-02) | Pending — menunggu konfirmasi |
| DEP-003 | Penetapan mekanisme autentikasi/sesi, termasuk sesi akun nonaktif | FR-AUTH-003, FR-AUTH-007, DR-SES-001, RM-PH1 (PD-03) | Pending — menunggu konfirmasi |
| DEP-004 | Penyimpanan objek untuk media | FR-REP-004, DR-MED-001, NFR-SEC-005, RM-PH1 aktivitas 7, RM-PH3 | Pending — dependensi teknis; tidak memiliki ID PD pada dokumen 01–05 |
| DEP-005 | Kajian privasi/UU PDP dan kebijakan kampus | NFR-PRIV-004, NFR-COMPL-001, RM-PH7 | Pending (PD-21) |
| DEP-006 | Ketersediaan BPBD untuk UAT dan verifikasi | RM-PH0, RM-PH7 | Pending — dependensi organisasi; tidak memiliki ID PD pada dokumen 01–05 |
| DEP-007 | Prosedur provisioning dan batas operasional akun Admin | FR-AUTH-005, RM-PH2 | Pending (PD-05) |
| DEP-008 | Kebijakan retensi data lain dan backup/pemulihan; retensi Activity Log sudah final (D-48) tetapi prosedur backup/recovery masih Pending | FR-USR-003, NFR-BACKUP-001, PD-12 | Pending |
| DEP-009 | Durasi spesifik masa berlaku awal/perpanjangan marker | FR-REP-010, FR-REP-011, FR-ADM-009, FR-ADM-010, RM-PH4 | Pending (PD-24) |
| DEP-010 | Penerima dan pemicu rinci notifikasi aktivitas (pengiriman laporan, komentar, balasan); penerima notifikasi pengajuan perpanjangan sudah final (D-47) | FR-NTF-003, RM-PH5 | Pending (PD-26) |
| DEP-011 | Format dan ukuran foto profil Warga | FR-PRF-001, RM-PH2 | Pending (PD-28) |
| DEP-012 | Penyedia peta dan geocoding/atribusi final | FR-MAP-001, FR-MAP-002, FR-REP-003, RM-PH3, RM-PH4 | Pending (PD-14) |
| DEP-013 | Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan | FR-ADM-007, FR-ADM-008, FR-NTF-001…003, RM-PH4, RM-PH5 | Pending (PD-25) |
| DEP-014 | Keputusan cakupan dan mekanisme lupa password | FR-AUTH-006, RM-PH2 | Pending (PD-04) |
| DEP-015 | Target kuantitatif NFR, SLA, ambang rate limit, dan cakupan uji | RM-PH7, NFR-PERF-*, NFR-AVAIL-001, NFR-SEC-007, NFR-TEST-* | Pending (PD-11) |
| DEP-016 | Jendela pemeliharaan dan pemberitahuan gangguan | NFR-AVAIL-003, RM-PH7 | Pending (PD-22) |
| DEP-017 | Daftar versi browser dan perangkat yang didukung final | NFR-COMP-001, RM-PH7 | Pending (PD-23) |

---

## 7. Risiko dan Mitigasi

| ID | Risiko | Dampak | Mitigasi | Status |
|---|---|---|---|---|
| RSK-001 | Penambahan fitur di luar ruang lingkup | Scope creep dan ketidaksesuaian PRD | Gate perubahan requirement; BR-012 | Terkendali |
| RSK-002 | Izin BMKG tertunda/tidak diperoleh | Fase cuaca tidak berjalan | Pisahkan RM-PH6; jangan jadikan dependensi rilis inti | **Pending** |
| RSK-003 | Data produksi masih memakai localStorage/seed | Kehilangan data dan data palsu | Migrasi wajib pada RM-PH1/RM-PH3; pembersihan data demo D-39; penanganan data prototipe di RM-PH3/RM-PH7 | Terkendali |
| RSK-004 | Autentikasi/otorisasi tidak memadai | Akses tidak sah | NFR-SEC-*, uji peran, code review | Terkendali |
| RSK-005 | Penghapusan akun tidak menghapus seluruh data | Pelanggaran D-17/D-32 | Uji cascade wajib sebelum rilis; alasan dan log aktivitas | Terkendali |
| RSK-006 | Backup mempertahankan data yang telah dihapus | Konflik dengan penghapusan permanen | Kebijakan retensi PD-12; uji restore kondisional setelah keputusan tersedia | **Pending** |
| RSK-007 | Media besar membebani penyimpanan/kinerja | Biaya dan performa | Batas media D-31 (maks. 5 file, 5 MB/file, durasi 60 detik); kompresi/thumbnail; pagination | Terkendali |
| RSK-008 | Keputusan Pending menghambat fase | Fase berikutnya tertunda | Gate masuk/keluar (Bagian 8); daftar keputusan eksplisit | Terkendali |
| RSK-009 | Peta/geocoding bergantung layanan eksternal | Gangguan tampilan | Fallback NFR-AVAIL-002; input manual | Terkendali |
| RSK-010 | Data demo dianggap data nyata | Kesalahan informasi publik | Pembersihan wajib D-39; audit pra-rilis | Terkendali |
| RSK-011 | Durasi marker dikarang sebelum diputuskan | Marker kedaluwarsa/aktif tidak sesuai kebijakan | Tunggu PD-24; gate masuk RM-PH4 | **Pending** |
| RSK-012 | Pop-up/notifikasi berlebihan atau tetap muncul saat dinonaktifkan | Gangguan pengguna | Preferensi Warga D-34; halaman cuaca tetap tersedia; uji G5/G6 dengan bagian BMKG kondisional PD-01 | Terkendali |

---

## 8. Gate Masuk dan Gate Keluar Fase

Gate masuk adalah **prasyarat sebelum fase dimulai**; gate keluar G0–G7 pada Bagian 3 dan 8.2 adalah **kriteria penyelesaian fase**. Keputusan Pending yang menjadi prasyarat harus selesai dan tercatat sebelum fase dimulai.

### 8.1 Gate Masuk Fase

| Fase | Prasyarat Masuk | Jika Belum Terpenuhi |
|---|---|---|
| RM-PH0 | Tidak ada; dokumen 01–06 berstatus Draft untuk direview. | RM-PH0 tidak dimulai. |
| RM-PH1 | G0 selesai; PD-02 dan PD-03 telah diputuskan; DEP-004 (penyimpanan objek) tersedia/ditetapkan secara teknis. | RM-PH1 tidak dimulai. |
| RM-PH2 | G1 selesai; PD-05 telah diputuskan; PD-04 diputuskan jika lupa password dipilih; PD-28 diputuskan jika foto profil diimplementasikan (perubahan nama tetap dapat berjalan tanpa menunggu PD-28). | RM-PH2 atau aktivitas kondisional terkait tidak dimulai. |
| RM-PH3 | G2 selesai; PD-14 telah diputuskan. | RM-PH3 tidak dimulai. |
| RM-PH4 | G3 selesai; PD-12, PD-24, dan PD-25 telah diputuskan. | RM-PH4 tidak dimulai; perilaku yang bergantung pada keputusan tersebut tidak boleh dianggap final. |
| RM-PH5 | G4 selesai; RM-PH4 telah selesai; PD-25 sudah diputuskan sebelum RM-PH4; PD-26 telah diputuskan. | RM-PH5 tidak dimulai. |
| RM-PH6 | G5 selesai; PD-01 disetujui dengan bukti izin; atribusi, batas penggunaan, cakupan wilayah, serta mekanisme cache dan fallback disepakati. | RM-PH6 tidak dimulai; fitur BMKG tetap nonaktif. |
| RM-PH7 | G4 dan G5 selesai; PD-11, PD-21, PD-22, dan PD-23 telah diputuskan; PD-12 telah diputuskan dan digunakan sesuai ruang lingkupnya; PD-01 tetap Pending atau disetujui (jika disetujui, G6 telah lulus); DEP-006 (ketersediaan BPBD untuk UAT) telah dikonfirmasi. | Rilis produksi ditunda. |

### 8.2 Gate Keluar Fase (G0–G7)

| Gate Keluar | Fase | Kriteria Keluar | Jika Belum Lulus |
|---|---|---|---|
| G0 | RM-PH0 | Kriteria G0 Bagian 3: dokumen 01–06 disetujui/catatan resmi; penanggung jawab ditunjuk; PD-02, PD-03, PD-05 diputuskan; status PD-01 dicatat Pending; D-41–D-55 dan W-01–W-10 tercatat; PD-12/PD-21 tetap Pending; PD-27 tercatat ditutup D-42. | RM-PH1/RM-PH2 tidak dimulai. |
| G1 | RM-PH1 | Kriteria G1 Bagian 3: migrasi/rollback staging, indeks DR-IDX-001, skema dan constraint, CI + audit dependensi, job retensi Activity Log, seed Admin awal, HTTPS/least privilege, backup pra-migrasi kondisional PD-12. | RM-PH2 tidak dimulai. |
| G2 | RM-PH2 | Kriteria G2 Bagian 3: registrasi Warga, RBAC, multi-admin, akun nonaktif (sesi dan aksi tulis), profil nama/email, foto dan lupa password kondisional, CSRF/rate limiting, UI memenuhi NFR terkait. | RM-PH3 tidak dimulai. |
| G3 | RM-PH3 | Kriteria G3 Bagian 3: laporan, media D-31/optimasi/pagination, lokasi/geocoding, privasi, penolakan hapus, data demo/localStorage; aturan marker dan soft delete difinalkan bersama RM-PH4. | RM-PH4 tidak dimulai. |
| G4 | RM-PH4 | Kriteria G4 Bagian 3: verifikasi/marker/W-10/riwayat, halaman Riwayat Bencana, soft delete/pemulihan + PD-25, peta Admin, akun/cascade, Activity Log, layanan notifikasi inti, UI memenuhi NFR terkait. | RM-PH5 tidak dimulai. |
| G5 | RM-PH5 | Kriteria G5 Bagian 3: komentar, notifikasi aktivitas dan preferensi, perilaku PD-25, bookmark, dashboard, audit Activity Log; bagian BMKG tidak diwajibkan pada G5. | RM-PH7 tidak dimulai; RM-PH6 tetap menunggu PD-01. |
| G6 | RM-PH6 | Kriteria G6 Bagian 3 hanya jika PD-01 disetujui: data resmi BMKG, pop-up, fallback, atribusi. | Fitur BMKG tidak diaktifkan; PD-01 tetap Pending dan rilis mengikuti ketentuan G7. |
| G7 | RM-PH7 | Kriteria G7 Bagian 3: FR Must non-PD-01/AC, AC-NFR, UAT TS-01…TS-22 sesuai Bagian 5.1, data demo bersih, rollback, keamanan, kepatuhan operasional; status PD-01 jelas. | Rilis produksi ditunda. |

**Aturan:** keputusan Pending tidak boleh dianggap disetujui secara implisit karena fase lain telah berjalan. Gate keluar tidak boleh dipakai untuk menunda keputusan yang seharusnya sudah menjadi prasyarat masuk fase.

---

## 9. Definition of Done

Sebuah requirement dianggap selesai jika:

1. Implementasi sesuai FR/DR/NFR terkait.
2. Kriteria penerimaan (AC) lulus.
3. Uji unit/integrasi tersedia dan lulus.
4. Tidak ada data produksi di `localStorage`.
5. Otorisasi server-side diuji.
6. Dokumentasi dan migrasi diperbarui.
7. Tidak menambah fitur di luar PRD.
8. Requirement Pending tetap ditandai Pending dan tidak diaktifkan diam-diam.

---

## 10. Kriteria Rilis Produksi

| ID | Kriteria | Status |
|---|---|---|
| REL-001 | Dokumen PRD 01–06 disetujui | **Pending** |
| REL-002 | Seluruh FR Must yang tidak bergantung pada PD-01 dan AC-FUN-* lulus | Belum Dimulai |
| REL-003 | Seluruh NFR wajib lulus atau risiko disetujui | Belum Dimulai |
| REL-004 | UAT BPBD disetujui | Belum Dimulai |
| REL-005 | Tidak ada kredensial di client/repositori | Belum Dimulai |
| REL-006 | Uji cascade penghapusan akun lulus, termasuk balasan Warga lain pada thread komentar akun, data yang sebelumnya di-soft delete, alasan wajib, dan log aktivitas | Belum Dimulai |
| REL-007 | Restore backup diuji setelah kebijakan PD-12 tersedia | Belum Dimulai — kondisional PD-12 |
| REL-008 | Status BMKG jelas: nonaktif atau izin tercatat | **Pending PD-01** |
| REL-009 | Tidak ada data demo di produksi; seluruh data demo telah dibersihkan sebelum peluncuran resmi | Belum Dimulai |
| REL-010 | Rencana rollback tersedia | Belum Dimulai |
| REL-011 | Uji soft delete/pemulihan laporan, soft delete komentar Warga (balasan tersembunyi), pemulihan komentar Admin, hard delete komentar Admin beserta balasan, penolakan hapus laporan oleh Warga, dan pencatatan Activity Log untuk aksi pengelolaan komentar Admin lulus | Belum Dimulai |
| REL-012 | Tidak ada field, input, atau tampilan tingkat keparahan | Belum Dimulai |
| REL-013 | Uji marker bencana lulus: masa berlaku awal sesuai jenis (PD-24), perpanjangan/pengakhiran Admin, pengajuan Warga, kedaluwarsa masuk Riwayat Bencana tanpa mengubah status, tanggal mulai/berakhir tampil, `marker_ended_at` hanya tampil bila diakhiri lebih awal (W-10/D-50), dan riwayat pengelolaan marker tercatat | Belum Dimulai — bergantung PD-24 |
| REL-014 | Uji akun nonaktif dan penghapusan akun lulus: akun nonaktif ditolak login/aksi tulis dengan pesan, sesi aktif ditolak/diakhiri sesuai PD-03, data tetap tersimpan, laporan Terverifikasi tetap tampil publik selama marker aktif dan belum dihapus, penghapusan memerlukan alasan, hanya untuk akun Warga, dan tercatat di log aktivitas | Belum Dimulai |
| REL-015 | Uji notifikasi aktivitas, preferensi, dan perilaku PD-25 lulus; pengujian pop-up BMKG dan halaman cuaca bersifat kondisional mengikuti izin/PD-01 dan preferensi Warga | Belum Dimulai — bagian BMKG Pending PD-01 |
| REL-016 | Uji bukti laporan D-31, privasi lokasi, pagination/optimasi media, dan peta Admin seluruh status lulus | Belum Dimulai |

---

## 11. Pengendalian Perubahan

1. Perubahan keputusan D-* harus disetujui pemilik produk dan dicatat pada `01-PRD-Overview.md`.
2. Perubahan requirement harus memperbarui UR, FR, NFR, DR, dan roadmap terkait.
3. Requirement baru hanya boleh masuk melalui persetujuan eksplisit; bukan melalui implementasi langsung.
4. Setiap revisi menambah entri pada riwayat revisi masing-masing dokumen.
5. Status **Pending** tidak boleh diubah menjadi **Disepakati** tanpa bukti keputusan.

---

## 12. Ringkasan Hal yang Masih Pending

| ID | Hal Pending | Menghambat |
|---|---|---|
| PD-01 | **Izin resmi integrasi BMKG** | RM-PH6, FR-WTH-001…003 |
| PD-02 | DBMS/hosting | RM-PH1 |
| PD-03 | Mekanisme autentikasi/sesi dan sesi akun nonaktif | RM-PH1, FR-AUTH-003, FR-AUTH-007 |
| PD-04 | Lupa password | FR-AUTH-006 (opsional) |
| PD-05 | Provisioning/batas operasional Admin | FR-AUTH-005 |
| PD-11 | Target NFR/SLA | RM-PH7 |
| PD-12 | Retensi/backup | FR-USR-003, RM-PH4, RM-PH7 |
| PD-14 | Penyedia peta dan atribusi | FR-MAP-001, FR-MAP-002, FR-REP-003, RM-PH3, RM-PH4 |
| PD-21 | Kajian kepatuhan UU PDP dan kebijakan kampus | NFR-PRIV-004, RM-PH7 |
| PD-22 | Jendela pemeliharaan dan pemberitahuan gangguan | NFR-AVAIL-003, RM-PH7 |
| PD-23 | Daftar versi browser dan perangkat final | NFR-COMP-001, RM-PH7 |
| PD-24 | Durasi spesifik masa berlaku awal marker per jenis bencana dan ketentuan perpanjangan | FR-REP-010, FR-REP-011, FR-ADM-009, FR-ADM-010, RM-PH4 |
| PD-25 | Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan | FR-ADM-007, FR-ADM-008, FR-NTF-001…003, RM-PH4, RM-PH5 |
| PD-26 | Penerima dan aturan pemicu rinci notifikasi aktivitas | FR-NTF-003, RM-PH5 |
| PD-28 | Format dan ukuran foto profil Warga | FR-PRF-001, RM-PH2 |

> PD-07, PD-09, PD-20, PD-06, PD-08, PD-10, PD-13, PD-15, PD-16, PD-17, PD-18, PD-19, dan PD-27 telah ditutup. PD-27 ditutup oleh D-42 (W-02: pemulihan komentar induk memperlihatkan balasan aktif, tetapi balasan yang di-soft-delete sendiri tetap tersembunyi). Roadmap ini tidak memuat estimasi waktu. Urutan fase, gate, dan kriteria keluar bersifat mengikat setelah dokumen disetujui; integrasi BMKG tetap berstatus **Pending** sampai izin resmi kampus diperoleh.
