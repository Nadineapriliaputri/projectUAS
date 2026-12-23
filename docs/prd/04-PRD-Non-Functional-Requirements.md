# 04 — PRD Non-Functional Requirements: SIAGA PLUS

> **Status dokumen:** Draft hasil penyelarasan **v0.6**. Belum final sampai diperiksa dan disetujui.
>
> Target kuantitatif pada dokumen ini berstatus **Draft/Pending — menunggu konfirmasi (PD-11)** sampai divalidasi oleh Tim Teknis dan BPBD. Requirement kualitatif yang bersifat wajib tetap berlaku.

## Kontrol Dokumen

| Atribut | Nilai |
|---|---|
| ID Dokumen | PRD-SIAGA-04 |
| Versi | 0.6 (Draft) |
| Tanggal | 22 Desember 2026 |
| Status | Draft hasil penyelarasan v0.6 |
| Acuan | `01-PRD-Overview.md`, `03-PRD-Functional-Requirements.md` |
| Dokumen Terkait | `05-PRD-Database-Requirements.md`, `06-PRD-Implementation-Roadmap.md` |

## Riwayat Revisi

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1 | 13 Desember 2026 | Penyusunan awal kebutuhan non-fungsional | Draft |
| 0.2 | 13 Desember 2026 | Penambahan NFR-PRIV-005 tentang soft delete/hard delete; audit dan pengujian penghapusan diperbarui | Draft |
| 0.3 | 13 Desember 2026 | Pemulihan laporan oleh Admin, penyembunyian balasan saat induk di-soft delete, dan larangan hapus laporan Warga dimasukkan ke audit/pengujian | Draft |
| 0.4 | 13 Desember 2026 | Standardisasi status Pending dan pemetaan NFR-PRIV-004/NFR-AVAIL-003/NFR-COMP-001 ke PD-21–PD-23 | Draft |
| 0.5 | 15 Desember 2026 | Penyesuaian batas media D-31, privasi penghapusan akun beralasan/log aktivitas, pemulihan komentar, preferensi notifikasi, marker bencana, data demo, dan Pending baru PD-24–PD-28 | Draft |
| 0.6 | 22 Desember 2026 | Revisi v0.6: Activity Log (W-08) — retensi satu tahun, penghapusan otomatis, anonimisasi, akses Admin berwenang, larangan kredensial (NFR-SEC-011, NFR-OBS-004); penyesuaian privasi untuk pemulihan komentar (W-02), komentar Riwayat Bencana (W-03), marker saat soft delete/transisi status (W-05), larangan hard delete rutin (W-09), detail waktu pengakhiran marker (W-10); penanganan kegagalan geocoding; skenario pengujian wajib TS-01…TS-22; PD-27 ditutup | Draft |

## 1. Konvensi

- **NFR-***: kebutuhan non-fungsional.
- Setiap NFR memiliki cara verifikasi.
- Angka target yang belum disetujui ditandai **Pending**; item yang masih menunggu persetujuan dapat disertai keterangan “menunggu konfirmasi”.
- NFR tidak boleh menambah fitur pengguna baru.

---

## 2. Ringkasan Kategori

| Kategori | ID | Status |
|---|---|---|
| Keamanan | NFR-SEC-001…011 | Wajib; detail mekanisme sebagian Pending |
| Privasi dan data pribadi | NFR-PRIV-001…005 | Wajib; kepatuhan final Pending |
| Kinerja | NFR-PERF-001…005 | Target angka Pending |
| Ketersediaan | NFR-AVAIL-001…003 | Target angka Pending |
| Skalabilitas | NFR-SCALE-001…002 | Target angka Pending |
| Usability | NFR-USE-001…004 | Wajib |
| Aksesibilitas | NFR-A11Y-001…002 | Wajib |
| Kompatibilitas | NFR-COMP-001…003 | Wajib; daftar final Pending (PD-23) |
| Maintainability | NFR-MAINT-001…004 | Wajib |
| Observability | NFR-OBS-001…004 | Wajib; retensi Activity Log final (D-48) |
| Backup dan pemulihan | NFR-BACKUP-001…002 | Kebijakan Pending |
| Lokalisasi | NFR-LOC-001…002 | Wajib |
| Kepatuhan | NFR-COMPL-001…002 | Sebagian Pending |
| Pengujian | NFR-TEST-001…005 | Wajib |
| Dokumentasi | NFR-DOC-001 | Wajib |

---

## 3. Keamanan

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-SEC-001 | Password disimpan sebagai hash dengan algoritma modern (Argon2id atau bcrypt dengan cost yang disepakati); tidak ada password teks biasa. | Disepakati | Audit skema dan uji login |
| NFR-SEC-002 | Sesi dikelola di server dengan cookie `HttpOnly`, `Secure`, dan `SameSite`; masa berlaku, rotasi, dan perlakuan sesi akun nonaktif mengikuti PD-03. | Disepakati; detail **Pending PD-03** | Uji sesi dan inspeksi konfigurasi |
| NFR-SEC-003 | Otorisasi berbasis peran ditegakkan di server untuk seluruh endpoint dan aksi. | Disepakati | Uji matriks peran |
| NFR-SEC-004 | Validasi input dilakukan di server; query basis data memakai parameter binding untuk mencegah SQL injection; output di-escape untuk mencegah XSS. | Disepakati | Code review dan uji penetrasi dasar |
| NFR-SEC-005 | Upload media divalidasi tipe MIME, ukuran, dan isi berkas di server sesuai batas bukti laporan D-31 (maksimal 5 file, 5 MB/file, foto JPG/JPEG/PNG, video MP4/MOV, durasi video maksimal 60 detik/file); berkas tidak dieksekusi dan disimpan di penyimpanan objek. Batas foto profil mengikuti PD-28. | Disepakati; foto profil **Pending PD-28** | Uji unggah berkas berbahaya dan pelanggaran batas |
| NFR-SEC-006 | Seluruh trafik produksi menggunakan HTTPS. | Disepakati | Audit konfigurasi |
| NFR-SEC-007 | Login dan endpoint tulis memiliki pembatasan laju (rate limiting) untuk mencegah brute force/abuse. | Disepakati; ambang **Pending PD-11** | Uji beban dan uji percobaan berulang |
| NFR-SEC-008 | Form/aksi yang mengubah data terlindungi dari CSRF sesuai mekanisme sesi. | Disepakati | Uji CSRF |
| NFR-SEC-009 | Rahasia, kredensial, dan konfigurasi sensitif tidak disimpan di kode client atau repositori; memakai environment/secret manager. | Disepakati | Audit repositori dan build |
| NFR-SEC-010 | Dependensi diperbarui dan diperiksa kerentanannya sebelum rilis. | Disepakati | Audit dependensi |
| NFR-SEC-011 | Activity Log hanya dapat diakses Admin berwenang dan tidak menyimpan password, token autentikasi, atau informasi rahasia lainnya. | Disepakati (D-48) | Uji otorisasi, audit isi log |

**Catatan:** kredensial admin hardcoded pada prototype saat ini **tidak boleh** dibawa ke produksi.

---

## 4. Privasi dan Data Pribadi

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-PRIV-001 | Sistem menampilkan pemberitahuan privasi dan tujuan penggunaan data sebelum Warga mengirim laporan. | Disepakati | Uji UI dan dokumentasi |
| NFR-PRIV-002 | Data lokasi hanya dapat diakses sesuai matriks visibilitas; koordinat laporan non-`Terverifikasi` tidak pernah tampil publik. | Disepakati | Uji endpoint publik |
| NFR-PRIV-003 | Penghapusan akun Warga menghapus data pribadi dan seluruh data terkait secara permanen sesuai D-17 dan D-32, termasuk data yang sebelumnya di-soft delete (D-26); alasan penghapusan wajib dan tindakan Admin dicatat pada log aktivitas; informasi yang dapat mengidentifikasi Warga dalam Activity Log dianonimkan, dan catatan yang sudah tidak mengidentifikasi Warga dipertahankan sampai masa retensi berakhir lalu dihapus permanen otomatis (D-48). | Disepakati | Uji cascade, anonimisasi, dan log aktivitas |
| NFR-PRIV-004 | Kepatuhan terhadap UU PDP dan kebijakan kampus ditinjau sebelum rilis produksi; aturan retensi Activity Log satu tahun (D-48) adalah keputusan desain proyek dan bukan pernyataan bahwa kepatuhan hukum telah diverifikasi. | **Pending (PD-21)** | Review kepatuhan |
| NFR-PRIV-005 | Data yang di-soft delete (laporan oleh Admin, komentar oleh Warga) tetap tersimpan tetapi tidak ditampilkan kepada publik/Warga; laporan dapat dipulihkan Admin; soft delete komentar induk menyembunyikan seluruh balasannya; Admin dapat memulihkan komentar dan pemulihan komentar induk memperlihatkan balasan yang sebelumnya aktif, tetapi balasan yang di-soft-delete sendiri tetap tersembunyi (D-42); bookmark tetap tersimpan saat laporan di-soft delete, kembali saat laporan dipulihkan, dan terhapus saat laporan dihapus permanen; data yang di-hard delete (komentar oleh Admin, akun Warga) dihapus permanen; akun nonaktif tetap menyimpan datanya dan laporan Terverifikasinya tetap tampil publik selama marker aktif dan belum dihapus; laporan soft-deleted tidak tampil di peta publik, daftar publik, daftar Warga, maupun Riwayat Bencana; tidak ada hard delete laporan rutin (D-49); soft delete laporan tidak menjeda masa berlaku marker dan pemulihan laporan dengan marker kedaluwarsa masuk Riwayat Bencana (D-45). | Disepakati | Uji basis data, endpoint, dan visibilitas |

**Catatan:** kebijakan backup (NFR-BACKUP-001) tidak boleh membuat data yang telah dihapus tetap dapat dipulihkan di luar kebijakan retensi yang disetujui (PD-12). Retensi Activity Log satu tahun dan penghapusan otomatis (D-48) wajib dihormati oleh prosedur backup, tetapi rincian backup/recovery tetap **Pending PD-12**. Selain itu, D-43 memastikan komentar pada Riwayat Bencana tetap dapat dibaca/ditulis/dibalas sesuai ketentuan komentar.

---

## 5. Kinerja

| ID | Requirement | Target Awal | Status | Verifikasi |
|---|---|---|---|---|
| NFR-PERF-001 | Waktu muat halaman publik utama pada jaringan seluler standar. | p95 ≤ 3 detik | Pending — menunggu konfirmasi (PD-11) | Lighthouse/WebPageTest |
| NFR-PERF-002 | Waktu respons API internal (tanpa layanan eksternal) untuk operasi baca/tulis umum. | p95 ≤ 500 ms | Pending — menunggu konfirmasi (PD-11) | APM/uji beban |
| NFR-PERF-003 | Waktu tampil awal peta setelah data tersedia. | ≤ 2,5 detik | Pending — menunggu konfirmasi (PD-11) | Uji perangkat |
| NFR-PERF-004 | Daftar laporan/komentar/notifikasi memakai pagination atau lazy loading; tidak memuat seluruh data sekaligus. | Wajib | Disepakati | Code review dan uji data besar |
| NFR-PERF-005 | Media dioptimasi (kompresi/thumbnail) dan tidak menghambat render halaman. | Wajib | Disepakati | Audit media dan Lighthouse |

---

## 6. Ketersediaan

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-AVAIL-001 | Ketersediaan layanan produksi ditetapkan dalam SLA. | **Pending — menunggu konfirmasi (PD-11)** | Laporan monitoring |
| NFR-AVAIL-002 | Kegagalan layanan eksternal (BMKG, geocoding) tidak boleh merusak alur pelaporan inti; sistem menampilkan status tidak tersedia/fallback berlabel jelas; kegagalan geocoding lokasi manual tidak boleh membuat koordinat palsu atau menempatkan pin sembarangan, dan alamat yang diinput Warga tetap dipertahankan. | Disepakati | Uji simulasi kegagalan |
| NFR-AVAIL-003 | Jendela pemeliharaan dan pemberitahuan gangguan ditetapkan sebelum rilis. | **Pending (PD-22)** | Dokumen operasional |

---

## 7. Skalabilitas

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-SCALE-001 | Sistem mendukung lebih dari satu Admin aktif; target kapasitas pertumbuhan Warga/laporan menunggu PD-11. | Disepakati; target **Pending — menunggu konfirmasi (PD-11)** | Uji beban |
| NFR-SCALE-002 | Struktur data dan indeks mendukung query daftar publik, peta, laporan milik Warga, komentar, dan notifikasi tanpa pemindaian penuh. | Disepakati | Review indeks dan uji query |

---

## 8. Usability

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-USE-001 | Antarmuka responsif dan dapat digunakan pada perangkat seluler maupun desktop. | Disepakati | Uji perangkat dan viewport |
| NFR-USE-002 | Seluruh teks antarmuka menggunakan Bahasa Indonesia formal; istilah status konsisten. | Disepakati | Review konten |
| NFR-USE-003 | Kesalahan validasi menjelaskan field yang bermasalah; kondisi kosong memiliki pesan yang jelas. | Disepakati | Uji skenario validasi |
| NFR-USE-004 | Warna dan label status konsisten: `Menunggu Verifikasi`, `Terverifikasi`, `Diproses`, `Ditolak`. | Disepakati | Review desain |

---

## 9. Aksesibilitas

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-A11Y-001 | Antarmuka memenuhi target WCAG 2.1 Level AA untuk kontras, navigasi keyboard, label form, dan fokus. | Disepakati | Audit aksesibilitas |
| NFR-A11Y-002 | Gambar memiliki teks alternatif; ikon penting memiliki label aksesibel; status tidak hanya dibedakan dengan warna. | Disepakati | Audit manual dan otomatis |

---

## 10. Kompatibilitas

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-COMP-001 | Mendukung versi terbaru Chrome, Edge, Firefox, dan Safari. | Disepakati; daftar versi final **Pending (PD-23)** | Uji lintas browser |
| NFR-COMP-002 | Mendukung perangkat Android dan iOS melalui browser; aplikasi native tidak termasuk lingkup. | Disepakati | Uji perangkat |
| NFR-COMP-003 | Fitur GPS menangani izin ditolak/tidak tersedia dan menyediakan input lokasi manual. | Disepakati | Uji izin perangkat |

---

## 11. Maintainability

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-MAINT-001 | Kode menggunakan TypeScript `strict`, lint bersih, dan struktur modul yang konsisten. | Disepakati | CI lint/typecheck |
| NFR-MAINT-002 | Perubahan basis data memakai migrasi berversi dan dapat di-rollback. | Disepakati | Review migrasi |
| NFR-MAINT-003 | Logika bisnis status, visibilitas, dan penghapusan terpusat; tidak diduplikasi di banyak halaman. | Disepakati | Code review |
| NFR-MAINT-004 | Dokumentasi API, skema, dan operasional diperbarui bersama setiap rilis. | Disepakati | Review rilis |

---

## 12. Observability

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-OBS-001 | Sistem menulis log terstruktur untuk error, login, perubahan status, dan penghapusan akun tanpa mencatat password/token. | Disepakati | Audit log |
| NFR-OBS-002 | Error produksi dapat dilacak beserta `request_id`/konteks yang cukup. | Disepakati | Simulasi error |
| NFR-OBS-003 | Aksi Admin (verifikasi, penolakan, proses, pengembalian ke Terverifikasi, soft delete laporan, pemulihan laporan, perpanjangan/pengakhiran marker beserta alasan wajib, keputusan pengajuan perpanjangan beserta alasan, pemulihan komentar, hard delete komentar, aktivasi/nonaktivasi akun, penghapusan akun beserta alasan wajib, dan tindakan terkait marker) tercatat untuk audit; log aktivitas penghapusan akun tetap tersimpan setelah data akun dihapus, tetapi informasi yang mengidentifikasi Warga dianonimkan (D-48). | Disepakati | Audit basis data/log |
| NFR-OBS-004 | Activity Log disimpan maksimal satu tahun sejak aktivitas dicatat, dihapus secara permanen dan otomatis setelah melewati masa retensi, hanya dapat diakses Admin berwenang, mencatat jenis aktivitas/waktu/informasi audit, dan tidak menyimpan password/token/rahasia; saat akun Warga dihapus permanen, informasi Warga pada log dianonimkan dan catatan non-identifying dipertahankan sampai retensi berakhir. | Disepakati (D-48, Final) | Uji retensi, penghapusan otomatis, anonimisasi, dan otorisasi |

---

## 13. Backup dan Pemulihan

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-BACKUP-001 | Basis data dicadangkan secara berkala; frekuensi, retensi, dan lokasi mengikuti PD-12; prosedur backup tidak boleh menyimpan data melewati kebijakan retensi yang disetujui, termasuk retensi Activity Log satu tahun (D-48). | **Pending** | Dokumen operasional |
| NFR-BACKUP-002 | Prosedur pemulihan diuji sebelum rilis produksi. | Disepakati; jadwal **Pending** | Uji restore |

---

## 14. Lokalisasi

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-LOC-001 | Zona waktu penyimpanan UTC dan tampilan WITA; format tanggal menggunakan lokal Indonesia. | Disepakati | Uji tampilan |
| NFR-LOC-002 | Bahasa utama Bahasa Indonesia; tidak ada requirement multi-bahasa. | Disepakati | Review konten |

---

## 15. Kepatuhan

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-COMPL-001 | Sistem mematuhi UU Perlindungan Data Pribadi, kebijakan kampus, dan ketentuan BPBD; kepatuhan ini masih **Pending — menunggu kajian**, dan aturan retensi Activity Log satu tahun (D-48) tidak boleh dianggap sebagai hasil kajian kepatuhan. | **Pending — menunggu kajian** | Review kepatuhan |
| NFR-COMPL-002 | Penggunaan data BMKG hanya dilakukan setelah izin resmi, dengan atribusi dan batasan yang disepakati. | **Pending — PD-01** | Audit izin dan atribusi |

---

## 16. Pengujian

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-TEST-001 | Tersedia uji unit untuk aturan status, visibilitas, validasi, dan cascade. | Disepakati | Laporan cakupan uji |
| NFR-TEST-002 | Tersedia uji integrasi untuk autentikasi, penolakan login akun nonaktif, pelaporan, batas media D-31, kegagalan geocoding lokasi manual, verifikasi/penolakan, transisi Diproses→Terverifikasi dan riwayat status, komentar bertingkat tanpa batas, komentar pada Riwayat Bencana, soft delete/pemulihan laporan (tanpa penjedaan marker), soft delete/hard delete/pemulihan komentar termasuk aturan W-02/W-03, penyembunyian balasan, notifikasi aktivitas dan preferensi notifikasi, notifikasi seluruh Admin aktif, marker dan pengajuan perpanjangan termasuk W-04/W-05/W-06/W-07/W-10, riwayat marker Admin/pemilik, peta publik/Admin (marker kedaluwarsa dibedakan), bookmark, penghapusan akun beralasan, anonimisasi dan retensi Activity Log, serta aktivasi/nonaktivasi akun. | Disepakati | Pipeline CI |
| NFR-TEST-003 | Tersedia uji end-to-end untuk alur Pengunjung, Warga, dan Admin pada lingkungan staging. | Disepakati | Skenario UAT |
| NFR-TEST-004 | Audit pra-rilis memverifikasi seluruh data demo telah dibersihkan dan tidak tercampur dengan laporan nyata masyarakat. | Disepakati | Audit data pra-rilis |
| NFR-TEST-005 | Skenario pengujian wajib TS-01…TS-22 pada dokumen 03 (dan ringkasan fase pada dokumen 06) tercakup dalam uji unit/integrasi/UAT, termasuk edge case marker, komentar, notifikasi, Activity Log, dan geocoding. | Disepakati | Laporan cakupan uji |

**Target cakupan pengujian:** **Pending (PD-11)**.

---

## 17. Dokumentasi

| ID | Requirement | Status | Verifikasi |
|---|---|---|---|
| NFR-DOC-001 | Dokumentasi PRD, skema data, API, dan prosedur operasional tersedia serta diperbarui. | Disepakati | Review dokumentasi |

---

## 18. Kriteria Verifikasi Non-Fungsional

| ID | Kriteria | Terkait |
|---|---|---|
| AC-NFR-001 | Tidak ada kredensial atau rahasia di kode/repositori. | NFR-SEC-009 |
| AC-NFR-002 | Seluruh aksi terlindungi lulus uji peran. | NFR-SEC-003 |
| AC-NFR-003 | Uji cascade penghapusan akun lulus dan informasi Warga dalam Activity Log dianonimkan. | NFR-PRIV-003 |
| AC-NFR-004 | Tidak ada endpoint publik yang membocorkan laporan non-`Terverifikasi`. | NFR-PRIV-002 |
| AC-NFR-005 | Audit aksesibilitas tidak menemukan pelanggaran Level AA yang kritis. | NFR-A11Y-001 |
| AC-NFR-006 | Kegagalan layanan eksternal tidak menghentikan pembuatan laporan; kegagalan geocoding mempertahankan alamat dan tidak membuat koordinat palsu/pin sembarangan. | NFR-AVAIL-002 |
| AC-NFR-007 | Integrasi BMKG tidak aktif sebelum izin tercatat. | NFR-COMPL-002 |
| AC-NFR-008 | Migrasi dapat di-rollback dan pemulihan backup diuji. | NFR-MAINT-002, NFR-BACKUP-002 |
| AC-NFR-009 | Data yang di-soft delete tidak dapat diakses melalui endpoint publik/Warga, tidak tampil di Riwayat Bencana untuk laporan, tidak mengubah status laporan, dan laporan dapat dipulihkan Admin; masa berlaku marker tidak dijeda. | NFR-PRIV-005, D-45, D-49 |
| AC-NFR-010 | Hard delete komentar Admin menghapus seluruh balasan; hard delete akun Warga menghapus seluruh data terkait, termasuk komentar/balasan yang dibuat akun tersebut. | NFR-PRIV-003, NFR-PRIV-005 |
| AC-NFR-011 | Permintaan Warga untuk menghapus laporan ditolak; Warga hanya dapat melihat riwayat. | NFR-PRIV-005 |
| AC-NFR-012 | Validasi upload menolak media di luar ketentuan D-31 (lebih dari 5 file, lebih dari 5 MB, format atau durasi video tidak sesuai). | NFR-SEC-005 |
| AC-NFR-013 | Penghapusan akun Warga memerlukan alasan wajib, tindakan Admin tercatat pada log aktivitas, dan informasi Warga pada Activity Log dianonimkan; cascade menghapus seluruh data terkait termasuk balasan Warga lain pada thread komentar akun tersebut. | NFR-PRIV-003, NFR-OBS-003, NFR-OBS-004 |
| AC-NFR-014 | Pemulihan komentar oleh Admin berjalan sesuai D-36 dan D-42 (balasan aktif terlihat, balasan yang di-soft-delete sendiri tetap tersembunyi); perilaku bookmark sesuai D-38. | NFR-PRIV-005 |
| AC-NFR-015 | Audit pra-rilis membuktikan data demo telah dibersihkan dan tidak tercampur dengan laporan nyata. | NFR-TEST-004 |
| AC-NFR-016 | Activity Log disimpan maksimal satu tahun, dihapus permanen otomatis setelah retensi, dan tidak menyimpan password/token/rahasia. | NFR-OBS-004, NFR-SEC-011 |
| AC-NFR-017 | Activity Log hanya dapat diakses Admin berwenang; percobaan akses non-Admin ditolak. | NFR-SEC-011, NFR-OBS-004 |
| AC-NFR-018 | Anonimisasi informasi Warga pada Activity Log terjadi saat akun Warga dihapus permanen dan catatan non-identifying tetap bertahan sampai retensi berakhir. | NFR-PRIV-003, NFR-OBS-004 |
| AC-NFR-019 | Soft delete laporan tidak menjeda masa berlaku marker; transisi Diproses→Terverifikasi memakai masa berlaku lama; laporan yang dipulihkan dengan marker kedaluwarsa masuk Riwayat Bencana tanpa reaktivasi. | NFR-PRIV-005 |
| AC-NFR-020 | Skenario pengujian wajib TS-01…TS-22 tercakup dan lulus pada lingkungan uji yang ditetapkan. | NFR-TEST-002, NFR-TEST-005 |
| AC-NFR-021 | Riwayat marker hanya dapat dilihat Admin untuk seluruh laporan dan Warga hanya untuk laporan miliknya sendiri. | NFR-PRIV-002, NFR-SEC-003 |

---

## 19. Hal yang Masih Pending

| ID | Terkait | Hal Pending |
|---|---|---|
| PD-01 | NFR-COMPL-002, FR-WTH-001…003 | Izin resmi BMKG, termasuk pop-up peringatan |
| PD-02 | NFR-AVAIL-001, NFR-BACKUP-001 | DBMS dan hosting produksi |
| PD-03 | NFR-SEC-002 | Mekanisme sesi, kebijakan password, dan perlakuan sesi aktif akun nonaktif |
| PD-04 | FR-AUTH-006 | Lupa password |
| PD-05 | FR-AUTH-005, NFR-SCALE-001 | Provisioning dan batas operasional Admin |
| PD-11 | NFR-PERF-001…003, NFR-AVAIL-001, NFR-SCALE-001, NFR-SEC-007, NFR-TEST-001…003 | Target kuantitatif dan SLA |
| PD-12 | NFR-BACKUP-001, NFR-PRIV-003 | Retensi data lain, backup, dan pemulihan; retensi Activity Log sudah final (D-48) tetapi prosedur backup/recovery masih Pending |
| PD-14 | FR-MAP-001, FR-MAP-002, FR-REP-003 | Penyedia peta, geocoding, dan atribusi |
| PD-21 | NFR-PRIV-004, NFR-COMPL-001 | Kajian kepatuhan UU PDP dan kebijakan kampus; D-48 bukan pernyataan kepatuhan hukum |
| PD-22 | NFR-AVAIL-003 | Jendela pemeliharaan dan pemberitahuan gangguan |
| PD-23 | NFR-COMP-001 | Daftar versi browser dan perangkat yang didukung final |
| PD-24 | FR-REP-010, FR-REP-011, FR-ADM-009, FR-ADM-010 | Durasi spesifik masa berlaku awal marker per jenis bencana dan ketentuan perpanjangan |
| PD-25 | NFR-PRIV-005, FR-ADM-007, FR-ADM-008 | Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan |
| PD-26 | FR-NTF-003 | Penerima dan aturan pemicu rinci notifikasi aktivitas (pengiriman laporan, komentar, balasan); penerima notifikasi pengajuan perpanjangan sudah final (D-47) |
| PD-28 | NFR-SEC-005, FR-PRF-001 | Format dan ukuran foto profil Warga |

> **PD-07, PD-09, PD-20, PD-06, PD-08, PD-10, PD-13, PD-15, PD-16, PD-17, PD-18, PD-19, dan PD-27 telah ditutup.** PD-27 ditutup oleh D-42 (W-02). Seluruh target angka pada dokumen ini tidak boleh dianggap sebagai SLA final sampai PD-11 disetujui. Retensi Activity Log satu tahun (D-48) adalah keputusan desain dan tidak otomatis menyelesaikan PD-12 atau PD-21.
