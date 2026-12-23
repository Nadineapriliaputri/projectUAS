# 03 — PRD Functional Requirements: SIAGA PLUS

> **Status dokumen:** Draft hasil penyelarasan **v0.6**. Belum final sampai diperiksa dan disetujui.
>
> Dokumen ini menjabarkan perilaku sistem. Seluruh requirement merupakan turunan dari `02-PRD-User-Requirements.md` dan keputusan D-01 sampai D-55 pada `01-PRD-Overview.md`.

## Kontrol Dokumen

| Atribut | Nilai |
|---|---|
| ID Dokumen | PRD-SIAGA-03 |
| Versi | 0.6 (Draft) |
| Tanggal | 22 Desember 2026 |
| Status | Draft hasil penyelarasan v0.6 |
| Acuan | `01-PRD-Overview.md`, `02-PRD-User-Requirements.md` |
| Dokumen Terkait | `04-PRD-Non-Functional-Requirements.md`, `05-PRD-Database-Requirements.md`, `06-PRD-Implementation-Roadmap.md` |

## Riwayat Revisi

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1 | 13 Desember 2026 | Penyusunan awal kebutuhan fungsional | Draft |
| 0.2 | 13 Desember 2026 | Rekonsiliasi: FR-ADM-007 soft delete laporan; FR-CMT-004/005 penghapusan komentar; penghapusan tingkat keparahan; aturan bisnis dan AC diperbarui | Draft |
| 0.3 | 13 Desember 2026 | Penambahan FR-REP-009 (Warga tidak dapat menghapus laporan) dan FR-ADM-008 (pemulihan laporan); balasan ikut tersembunyi saat induk di-soft delete | Draft |
| 0.4 | 13 Desember 2026 | Standardisasi konvensi status Pending dan penyesuaian judul bagian Pending | Draft |
| 0.5 | 15 Desember 2026 | Penambahan D-30–D-40: batas bukti laporan, visibilitas laporan aktif, marker bencana dan Riwayat Bencana, transisi Diproses→Terverifikasi dan riwayat status, notifikasi aktivitas/pop-up BMKG/preferensi, balasan tanpa batas dan pemulihan komentar, aktivasi/nonaktivasi akun, peta Admin, bookmark, serta data demo | Draft |
| 0.6 | 22 Desember 2026 | Revisi v0.6: penerapan W-01–W-10 dan keputusan marker D-41–D-55; FR baru FR-REP-012…014, FR-ADM-011…012, FR-CMT-007; tabel transisi marker; alur lokasi dan pin peta + kegagalan geocoding; aturan pemulihan komentar (W-02), komentar Riwayat Bencana (W-03), persetujuan setelah kedaluwarsa (W-04), marker saat soft delete/Diproses→Terverifikasi (W-05), kelayakan/duplikasi/pembatalan (W-06), notifikasi semua Admin aktif (W-07), Activity Log (W-08), larangan hard delete rutin (W-09), detail waktu pengakhiran marker (W-10), riwayat marker, peta Admin, skenario pengujian wajib; PD-27 ditutup | Draft |

## 1. Konvensi

- **FR-***: kebutuhan fungsional.
- **BR-***: aturan bisnis lintas modul.
- **AC-***: kriteria penerimaan.
- Prioritas: **Must**, **Should**, **Could**.
- Status: **Disepakati** atau **Pending**; item Pending dapat disertai keterangan “menunggu konfirmasi”.
- Istilah status ditulis konsisten: `Menunggu Verifikasi`, `Terverifikasi`, `Diproses`, `Ditolak`.
- Tidak ada requirement baru di luar keputusan dan UR yang telah ditetapkan.

---

## 2. Ringkasan Requirement Fungsional

| Modul | ID | Jumlah | Status Dominan |
|---|---|---|---|
| Autentikasi dan peran | FR-AUTH-001…007 | 7 | 6 Disepakati, 1 Pending |
| Profil Warga | FR-PRF-001…002 | 2 | Disepakati |
| Pelaporan | FR-REP-001…014 | 14 | Disepakati |
| Verifikasi Admin | FR-ADM-001…012 | 12 | Disepakati |
| Komentar | FR-CMT-001…007 | 7 | Disepakati |
| Notifikasi | FR-NTF-001…004 | 4 | Disepakati |
| Peta | FR-MAP-001…002 | 2 | Disepakati |
| Cuaca BMKG | FR-WTH-001…003 | 3 | Pending |
| Bookmark | FR-BKM-001…002 | 2 | Disepakati |
| Pengelolaan akun Warga | FR-USR-001…003 | 3 | Disepakati |
| Dashboard | FR-DASH-001…002 | 2 | Disepakati |
| Aturan status | FR-STS-001…003 | 3 | Disepakati |

---

## 3. Autentikasi dan Otorisasi

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-AUTH-001 | Sistem mengizinkan akses baca publik tanpa login pada daftar laporan terverifikasi aktif, peta terverifikasi aktif, detail laporan terverifikasi, komentar, Riwayat Bencana, dan cuaca jika aktif. | Pengunjung | Must | Disepakati | UR-AUTH-001 |
| FR-AUTH-002 | Sistem menyediakan pendaftaran publik yang hanya membuat akun berperan `warga`. | Calon Warga | Must | Disepakati | UR-AUTH-002 |
| FR-AUTH-003 | Sistem menyediakan login dan logout untuk Warga dan Admin. | Warga, Admin | Must | Disepakati | UR-AUTH-003, UR-AUTH-004 |
| FR-AUTH-004 | Sistem menegakkan otorisasi berbasis peran di server untuk setiap aksi terlindungi. | Sistem | Must | Disepakati | UR-AUTH-005 |
| FR-AUTH-005 | Sistem mendukung lebih dari satu akun Admin dengan hak akses yang sama. | Admin | Must | Disepakati | UR-AUTH-006 |
| FR-AUTH-006 | Sistem menyediakan pemulihan akun melalui lupa password. | Warga | Could | **Pending** | UR-AUTH-007, PD-04 |
| FR-AUTH-007 | Sistem menolak login akun Warga nonaktif dan menampilkan pesan bahwa akun dinonaktifkan oleh Admin; akun nonaktif tidak dapat membuat laporan atau komentar. | Sistem | Must | Disepakati | UR-AUTH-008, UR-USR-002, D-37 |

### 3.1 Ketentuan Registrasi (FR-AUTH-002)

1. Form meminta nama, email, password, dan konfirmasi password.
2. Email dinormalisasi (huruf kecil, tanpa spasi) dan harus unik.
3. Peran akun **selalu** `warga`; nilai peran tidak boleh dikirim atau diubah dari client.
4. Password disimpan sebagai hash, tidak pernah sebagai teks biasa.
5. Kebijakan panjang/kompleksitas password mengikuti **PD-03**; baseline minimal 8 karakter.
6. Registrasi yang berhasil tidak langsung memberikan peran Admin.

**Pengecualian:** email duplikat, format email tidak valid, password tidak cocok, atau password tidak memenuhi kebijakan → tampilkan pesan validasi dan tidak membuat akun.

**AC:** Akun baru memiliki peran `warga`; percobaan membuat peran `admin` melalui payload registrasi ditolak atau diabaikan.

### 3.2 Ketentuan Login dan Logout (FR-AUTH-003, FR-AUTH-007)

1. Login memakai email dan password.
2. Setelah login, sistem membuat sesi server-side dan mengarahkan pengguna sesuai peran.
3. Logout mengakhiri sesi dan membuat sesi lama tidak dapat digunakan.
4. Pesan gagal login tidak boleh membocorkan apakah email terdaftar.
5. Akun Warga nonaktif tidak dapat login dan menerima pesan bahwa akun dinonaktifkan oleh Admin (D-37).
6. Data akun nonaktif tetap tersimpan; akun nonaktif tidak dapat membuat laporan atau komentar.
7. Perlakuan sesi aktif milik akun yang dinonaktifkan mengikuti **PD-03**.

**AC:** Sesi berakhir setelah logout; akses ulang ke aksi terlindungi ditolak; akun nonaktif ditolak saat login dengan pesan yang ditetapkan.

### 3.3 Otorisasi (FR-AUTH-004)

- Seluruh pemeriksaan peran dilakukan di server/API/server action.
- Menyembunyikan tombol di antarmuka bukan kontrol keamanan.
- Route panel Admin hanya dapat diakses peran `admin`.
- Aksi berikut hanya untuk peran `warga`: membuat laporan, menulis komentar/balasan, bookmark, mengajukan perpanjangan marker, mengubah profil, mengubah preferensi notifikasi.
- Aksi berikut hanya untuk peran `admin`: verifikasi, penolakan, penandaan Diproses/pengembalian ke Terverifikasi, pengelolaan marker, pengelolaan akun Warga, pemulihan komentar.
- Akun Warga nonaktif ditolak untuk login dan tidak dapat membuat laporan atau komentar; laporan Terverifikasi miliknya tetap tampil kepada publik selama marker aktif dan belum dihapus.

**AC:** Matriks peran pada dokumen 02 diuji untuk setiap endpoint dan aksi.

### 3.4 Multi-Admin (FR-AUTH-005)

- Basis data mengizinkan banyak baris pengguna dengan peran `admin`.
- Mekanisme pembuatan akun Admin, batas operasional, dan prosedur audit berstatus **Pending (PD-05)**; dukungan multi-admin sendiri sudah disepakati (D-02).
- Akun Admin tidak dapat dibuat melalui pendaftaran publik.

### 3.5 Lupa Password (FR-AUTH-006 — Pending)

- Belum ada keputusan apakah fitur termasuk MVP.
- Jika disetujui: sistem membuat token sekali pakai, masa berlaku, dan mekanisme reset yang aman.
- Dokumen ini tidak menetapkan tabel atau alur final sebelum **PD-04** diselesaikan.

---

## 4. Profil Warga

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-PRF-001 | Warga dapat mengubah nama dan foto profil. | Warga | Must | Disepakati | UR-PRF-001 |
| FR-PRF-002 | Sistem menolak perubahan email akun Warga. | Sistem | Must | Disepakati | UR-PRF-002 |

**Ketentuan:**

1. Nama wajib diisi dan memiliki batas panjang yang ditetapkan pada validasi.
2. Foto menerima format yang disepakati; format/ukuran final **Pending (PD-28)**.
3. Email ditampilkan sebagai read-only dan tidak memiliki endpoint perubahan.
4. Perubahan profil hanya berlaku untuk akun yang sedang login.
5. Perubahan nama/foto tidak mengubah identitas pelapor pada laporan lama; laporan terhubung melalui `user_id`.

**AC:** Perubahan nama/foto tersimpan setelah login ulang; permintaan ubah email ditolak di server.

---

## 5. Pelaporan Bencana

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-REP-001 | Warga dapat membuat laporan baru dengan jenis `Banjir`, `Kebakaran`, atau `Longsor`. | Warga | Must | Disepakati | UR-REP-001 |
| FR-REP-002 | Sistem memvalidasi deskripsi, lokasi, jenis, media, dan waktu kejadian sebelum menyimpan laporan. | Sistem | Must | Disepakati | UR-REP-001, UR-REP-002 |
| FR-REP-003 | Warga dapat mengisi lokasi manual atau memakai Gunakan Lokasi Saya/GPS; sistem menyimpan alamat serta latitude/longitude bila tersedia; jika geocoding lokasi manual gagal, alamat tetap dipertahankan, koordinat tidak dipalsukan, dan pin tidak ditempatkan sembarangan. | Warga | Must | Disepakati | UR-REP-003, D-06, D-55 |
| FR-REP-004 | Laporan wajib memiliki minimal satu bukti media berupa foto atau video dengan maksimal 5 file per laporan, maksimal 5 MB per file, foto JPG/JPEG/PNG, video MP4/MOV, dan durasi video maksimal 60 detik per file. | Warga | Must | Disepakati | UR-REP-002, D-31 |
| FR-REP-005 | Sistem mencatat waktu kejadian dari Warga dan waktu pengiriman secara otomatis. | Sistem | Must | Disepakati | UR-REP-002 |
| FR-REP-006 | Warga dapat melihat daftar seluruh laporan miliknya beserta status terbaru, tanpa aksi menghapus. | Warga | Must | Disepakati | UR-REP-004 |
| FR-REP-007 | Daftar laporan publik aktif hanya menampilkan laporan berstatus `Terverifikasi` dengan marker aktif yang belum di-soft delete. | Pengunjung, Warga | Must | Disepakati | UR-REP-005, D-30 |
| FR-REP-008 | Detail laporan menampilkan data laporan, status, media, lokasi, waktu, komentar, tanggal mulai dan tanggal berakhir dijadwalkan penayangan marker (`marker_expires_at`), serta waktu pengakhiran aktual (`marker_ended_at`) hanya bila marker diakhiri lebih awal; keduanya dibedakan dan waktu pengakhiran aktual tidak ditampilkan bila marker tidak diakhiri lebih awal. | Pengunjung, Warga | Must | Disepakati | UR-REP-006, D-40, D-50 |
| FR-REP-009 | Sistem menolak penghapusan laporan oleh Warga; Warga hanya dapat melihat riwayat laporan miliknya. | Warga, Sistem | Must | Disepakati | UR-REP-004, UR-REP-008, D-27 |
| FR-REP-010 | Sistem memberikan masa berlaku penayangan marker pada setiap laporan Terverifikasi, menyembunyikannya dari peta/daftar aktif saat kedaluwarsa atau diakhiri, menyimpannya di halaman publik Riwayat Bencana, tanpa mengubah status verifikasi; soft delete laporan tidak menjeda masa berlaku marker; pemulihan laporan dengan marker kedaluwarsa masuk Riwayat Bencana tanpa mengaktifkan kembali marker; laporan soft-deleted tidak tampil di peta publik, daftar publik, daftar Warga, maupun Riwayat Bencana. | Sistem | Must | Disepakati | UR-REP-009, D-30, D-40, D-45, D-49 |
| FR-REP-011 | Warga pemilik laporan Terverifikasi dengan marker aktif dapat mengajukan perpanjangan masa berlaku marker dengan menyertakan informasi kondisi terbaru. | Warga | Must | Disepakati | UR-REP-010, D-40, D-46 |
| FR-REP-012 | Warga pemilik laporan dapat melihat riwayat pengelolaan marker laporannya sendiri; Warga tidak boleh melihat riwayat marker laporan Warga lain melalui akses khusus riwayat marker. | Warga | Must | Disepakati | UR-REP-013, D-51 |
| FR-REP-013 | Warga pemilik dapat membatalkan permintaan perpanjangan marker selama permintaan belum diputuskan Admin; pembatalan dicatat pada riwayat permintaan dan aktivitas yang berlaku. | Warga | Must | Disepakati | UR-REP-012, D-46, D-53 |
| FR-REP-014 | Sistem membatasi pengajuan perpanjangan: hanya pemilik laporan, laporan berstatus `Terverifikasi`, marker masih aktif, dan maksimal satu permintaan aktif (berstatus `menunggu`) per laporan; permintaan yang disetujui, ditolak, atau dibatalkan tidak dianggap aktif; setelah dibatalkan Warga dapat mengajukan baru bila syarat pengajuan terpenuhi. | Sistem | Must | Disepakati | UR-REP-010, D-46, D-54 |

### 5.1 Alur Utama Membuat Laporan (FR-REP-001, FR-REP-002)

1. Warga terautentikasi membuka form laporan.
2. Warga memilih jenis: `Banjir`, `Kebakaran`, atau `Longsor`.
3. Warga mengisi deskripsi dan lokasi kejadian secara manual atau memakai fitur Gunakan Lokasi Saya/GPS; sistem menyimpan alamat/teks lokasi serta koordinat latitude/longitude bila tersedia (FR-REP-003).
4. Warga mengisi waktu kejadian.
5. Warga melampirkan minimal satu dan maksimal lima foto atau video sesuai ketentuan D-31.
6. Sistem memvalidasi seluruh field dan hak akses.
7. Sistem menyimpan laporan dengan status awal `Menunggu Verifikasi`.
8. Sistem mencatat `created_at` sebagai waktu pengiriman dan membuat entri riwayat status.
9. Sistem menampilkan konfirmasi bahwa laporan menunggu verifikasi.

**Pengecualian:**

- Jenis di luar tiga nilai → ditolak.
- Deskripsi/lokasi/waktu kejadian kosong → ditolak.
- Tidak ada media valid → ditolak.
- Media lebih dari 5 file, berkas melebihi 5 MB, format foto di luar JPG/JPEG/PNG, format video di luar MP4/MOV, atau durasi video melebihi 60 detik per file → ditolak.
- Koordinat tidak tersedia → laporan tetap dapat disimpan; latitude/longitude bernilai `NULL`, bukan `0`.
- Geocoding lokasi manual gagal/tidak tersedia → alamat yang diinput Warga tetap disimpan; laporan tetap dapat disimpan dengan `latitude`/`longitude` `NULL`; sistem tidak membuat koordinat palsu atau menempatkan pin sembarangan; kegagalan diberi pesan yang jelas.
- Pengguna tidak login atau akun Warga nonaktif → ditolak.

**AC:** Laporan tersimpan lengkap, berstatus `Menunggu Verifikasi`, dan tidak muncul di daftar/peta publik.

### 5.2 Lokasi, Koordinat, dan Pin Peta (FR-REP-003, FR-MAP-001)

**Alur hubungan lokasi laporan dan pin peta (D-55):**

1. Warga mengisi lokasi kejadian secara manual atau menggunakan fitur Gunakan Lokasi Saya.
2. Sistem memperoleh atau menyimpan alamat serta koordinat geografis latitude dan longitude.
3. Lokasi laporan disimpan dan dikaitkan dengan laporan yang dibuat (`location_text`, `address`, `latitude`, `longitude`).
4. Admin memeriksa laporan dan lokasi yang dilaporkan.
5. Setelah laporan berstatus `Terverifikasi`, pin lokasi kejadian muncul pada peta publik selama marker masih aktif dan laporan tidak di-soft-delete.
6. Pengunjung dapat memilih pin untuk melihat detail laporan.
7. Jika marker kedaluwarsa atau diakhiri lebih awal, laporan tidak lagi muncul sebagai marker aktif di peta publik dan masuk ke Riwayat Bencana sesuai aturan.

**Pembedaan istilah:**

| Istilah | Makna |
|---|---|
| Pin peta | Penanda geografis lokasi kejadian pada peta berdasarkan latitude/longitude laporan. |
| Masa berlaku marker | Periode waktu selama pin laporan ditampilkan pada peta publik sebagai kejadian aktif (`marker_starts_at` sampai `marker_expires_at` atau `marker_ended_at`). |

**Aturan:**

1. Lokasi teks (`location_text`) wajib diisi.
2. GPS/Gunakan Lokasi Saya bersifat opsional dan bergantung pada izin perangkat.
3. Jika GPS berhasil, sistem menyimpan `latitude` dan `longitude` beserta alamat/teks lokasi.
4. Untuk lokasi manual, sistem dapat melakukan geocoding alamat ke koordinat bila penyedia tersedia; penyedia peta/geocoding mengikuti **PD-14** dan belum final.
5. Jika geocoding gagal atau tidak tersedia: alamat yang diinput Warga tetap disimpan; `latitude`/`longitude` bernilai `NULL`; sistem tidak membuat koordinat palsu atau menempatkan pin sembarangan; laporan tetap dapat disimpan dan tidak tampil di peta sampai koordinat valid tersedia; kegagalan ditampilkan dengan pesan yang jelas.
6. Koordinat hanya valid jika keduanya terisi dan berada pada rentang yang benar.
7. Koordinat tidak boleh diisi `0` sebagai pengganti nilai yang tidak tersedia.
8. Penempatan pin peta hanya memakai koordinat latitude/longitude; teks alamat saja tidak cukup untuk menempatkan pin.
9. Peta publik hanya menampilkan laporan `Terverifikasi`, tidak di-soft-delete, dan marker aktif; peta Admin dapat menampilkan marker kedaluwarsa dengan pembeda visual (FR-MAP-002, D-52).

### 5.3 Bukti Media (FR-REP-004)

1. Minimal satu media per laporan dan maksimal 5 file per laporan.
2. Jenis media: `foto` atau `video`.
3. Foto menerima format JPG, JPEG, dan PNG; video menerima format MP4 dan MOV.
4. Maksimal 5 MB per file dan durasi video maksimal 60 detik per file.
5. Berkas disimpan di penyimpanan objek; basis data menyimpan URL/path dan metadata.
6. Validasi tipe MIME, ukuran, dan durasi dilakukan di server, bukan hanya di client.
7. Media laporan Ditolak tetap tersimpan untuk audit Admin dan tidak ditampilkan publik.

### 5.4 Waktu (FR-REP-005)

- `incident_at` (waktu kejadian) diisi Warga dan wajib.
- `created_at` (waktu pengiriman) dihasilkan server dan tidak dapat diubah client.
- Waktu disimpan dalam UTC dan ditampilkan dalam WITA.
- Waktu kejadian tidak boleh melebihi waktu pengiriman; toleransi selisih mengikuti validasi teknis.

### 5.5 Daftar Laporan Milik Warga (FR-REP-006)

- Hanya menampilkan laporan dengan `user_id` milik Warga yang login dan belum di-soft delete.
- Menampilkan seluruh status, termasuk `Ditolak` beserta alasan penolakan dan laporan Terverifikasi yang marker-nya sudah tidak aktif; status verifikasi tidak berubah karena kedaluwarsa marker.
- Menampilkan riwayat perubahan status laporan sesuai FR-STS-003.
- Tidak menampilkan laporan Warga lain, kecuali laporan publik Terverifikasi yang boleh diakses melalui daftar aktif atau Riwayat Bencana.

### 5.6 Daftar Laporan Publik (FR-REP-007)

- Query daftar aktif publik selalu memfilter `status = 'Terverifikasi'`, `deleted_at IS NULL`, dan marker masih aktif (belum kedaluwarsa dan belum diakhiri lebih awal).
- Laporan `Menunggu Verifikasi`, `Ditolak`, `Diproses`, laporan yang di-soft delete, dan laporan Terverifikasi dengan marker tidak aktif tidak tampil pada daftar aktif publik.
- Laporan Terverifikasi dengan marker tidak aktif tetap tersimpan dan dapat diakses melalui halaman publik **Riwayat Bencana** (FR-REP-010).
- Urutan default: waktu pengiriman terbaru.
- Filter/pencarian tambahan tidak menjadi requirement wajib; jika tersedia, tidak boleh mengubah aturan visibilitas.

### 5.7 Detail Laporan (FR-REP-008)

- Pengunjung hanya dapat membuka laporan `Terverifikasi` yang belum di-soft delete, baik marker aktif maupun yang dapat diakses melalui Riwayat Bencana.
- Warga dapat membuka laporan publik `Terverifikasi` dan laporan miliknya yang belum di-soft delete.
- Admin dapat membuka seluruh laporan; laporan soft-deleted dibuka melalui daftar arsip Admin (FR-ADM-008).
- Laporan yang tidak boleh diakses mengembalikan respons tidak ditemukan/terlarang.
- Detail menampilkan tanggal mulai dan tanggal berakhir dijadwalkan penayangan marker (`marker_expires_at`) untuk laporan Terverifikasi; jika Admin mengakhiri marker sebelum tanggal kedaluwarsa, detail juga menampilkan waktu pengakhiran aktual (`marker_ended_at`) dengan pembedaan yang jelas; `marker_ended_at` tidak ditampilkan bila marker tidak diakhiri lebih awal (D-50).
- Detail menampilkan alasan penolakan hanya kepada pemilik dan Admin.
- Warga pemilik dan Admin dapat melihat riwayat perubahan status sesuai FR-STS-003.
- Warga pemilik dapat melihat riwayat pengelolaan marker laporannya sendiri sesuai FR-REP-012; Admin dapat melihat riwayat marker seluruh laporan sesuai FR-ADM-011.

### 5.8 Larangan Penghapusan Laporan oleh Warga (FR-REP-009)

- Warga tidak memiliki aksi atau endpoint untuk menghapus laporan.
- Permintaan hapus laporan dari sesi Warga ditolak di server.
- Warga hanya dapat melihat daftar dan detail riwayat laporan miliknya.
- Penghapusan laporan hanya dapat dilakukan Admin melalui soft delete (FR-ADM-007).

### 5.9 Masa Berlaku Marker, Riwayat Bencana, dan Tabel Transisi (FR-REP-010)

1. Setiap laporan yang berstatus `Terverifikasi` memiliki masa berlaku penayangan marker di peta publik.
2. Masa berlaku awal ditetapkan berdasarkan jenis bencana; durasi spesifik per jenis mengikuti **PD-24** dan tidak boleh diisi dengan angka karangan sebelum diputuskan.
3. Marker aktif hanya tampil pada daftar dan peta publik jika status `Terverifikasi`, belum di-soft delete, belum kedaluwarsa, dan belum diakhiri lebih awal.
4. Admin dapat memperpanjang masa berlaku marker atau mengakhiri penayangan lebih awal dengan alasan wajib (FR-ADM-009, D-41).
5. Ketika masa berlaku habis, marker otomatis hilang dari peta aktif; laporan tetap tersimpan dan masuk ke halaman publik **Riwayat Bencana**.
6. Kedaluwarsa marker tidak mengubah status verifikasi laporan.
7. Detail laporan publik menampilkan tanggal mulai dan tanggal berakhir dijadwalkan marker (`marker_expires_at`), serta waktu pengakhiran aktual (`marker_ended_at`) hanya bila marker diakhiri lebih awal dan dibedakan dari tanggal berakhir dijadwalkan (D-50).
8. Halaman publik Riwayat Bencana menampilkan laporan Terverifikasi yang marker-nya kedaluwarsa atau diakhiri lebih awal; komentar pada halaman ini tetap dapat dibaca Pengunjung dan Warga, serta ditulis/dibalas oleh Warga yang login (FR-CMT-007, D-43).
9. Laporan yang di-soft delete tidak tampil pada peta publik, daftar laporan publik, daftar laporan Warga, Riwayat Bencana, maupun daftar default Admin.
10. Soft delete laporan tidak menghentikan atau menjeda perhitungan masa berlaku marker; jika marker kedaluwarsa selama laporan di-soft delete, laporan yang dipulihkan masuk ke Riwayat Bencana dan marker yang sudah kedaluwarsa tidak diaktifkan kembali (D-45).
11. Transisi `Diproses`→`Terverifikasi` memakai masa berlaku marker yang lama dan tidak membuat masa berlaku baru secara otomatis; jika masa berlaku sudah kedaluwarsa laporan tetap masuk Riwayat Bencana; jika masih aktif tampil di peta publik sesuai ketentuan (D-45).
12. Tidak ada hard delete laporan sebagai tindakan pengelolaan rutin Admin; hard delete laporan hanya terjadi sebagai bagian penghapusan permanen akun Warga (D-49).
13. Riwayat Bencana memakai pagination/lazy loading sesuai NFR-PERF-004; pencarian/filter tambahan tidak menjadi requirement wajib yang baru.

#### 5.9a Tabel Transisi Marker (Saran Audit 1)

Tabel ini memakai field yang sudah ada (`marker_starts_at`, `marker_expires_at`, `marker_ended_at`) pada `reports` serta riwayat `report_marker_history` dan `marker_extension_requests`; tidak diperlukan field tambahan untuk transisi di bawah ini.

| No | Kondisi Awal | Tindakan/Peristiwa | Perubahan Field | Status Marker Setelah Tindakan | Dampak Peta Publik | Dampak Riwayat Bencana | Riwayat Tindakan yang Harus Disimpan |
|---|---|---|---|---|---|---|---|
| 1 | Laporan `Menunggu Verifikasi`; belum ada marker | Admin memverifikasi laporan (`Terverifikasi`) dan menetapkan masa berlaku awal | `marker_starts_at` = waktu verifikasi; `marker_expires_at` = tanggal akhir sesuai durasi jenis (**PD-24**); `marker_ended_at` = `NULL` | Marker aktif | Tampil jika koordinat valid dan belum di-soft delete | Tidak tampil | `report_marker_history` aksi `penetapan_awal` (pelaku, waktu, expiry) |
| 2 | Marker aktif | Waktu melewati `marker_expires_at` (kedaluwarsa otomatis) | Tidak ada perubahan field (`marker_ended_at` tetap `NULL`) | Marker kedaluwarsa | Hilang dari peta aktif | Tampil | Tidak ada tindakan Admin; kedaluwarsa dihitung dari `marker_expires_at` (tanpa aksi riwayat baru) |
| 3 | Marker aktif | Admin mengakhiri marker sebelum tanggal kedaluwarsa dengan alasan wajib (D-41) | `marker_ended_at` = waktu pengakhiran; `marker_starts_at` dan `marker_expires_at` tidak berubah | Marker diakhiri lebih awal | Hilang dari peta aktif | Tampil | `report_marker_history` aksi `pengakhiran_lebih_awal` (pelaku, waktu, alasan `note` wajib) |
| 4 | Marker aktif, laporan `Terverifikasi`, Warga pemilik sah | Warga mengajukan perpanjangan (D-46) | Field marker pada `reports` tidak berubah; insert `marker_extension_requests` status `menunggu`; notifikasi ke seluruh Admin aktif (D-47) | Marker tetap aktif; permintaan aktif berstatus menunggu | Tetap tampil selama marker aktif | Tidak tampil | `report_marker_history` aksi `pengajuan_perpanjangan` (pelaku Warga, waktu) dan baris permintaan (pemohon, waktu, kondisi) |
| 5 | Marker aktif; permintaan perpanjangan menunggu | Admin menyetujui permintaan dengan alasan wajib (D-41) dan catatan kondisi terbaru | `marker_starts_at` tetap; `marker_expires_at` = tanggal akhir baru; `marker_ended_at` tetap `NULL`; permintaan `disetujui`, `reviewed_by`, `reviewed_at`, `admin_note` | Marker aktif dengan `marker_expires_at` baru | Tetap tampil | Tidak tampil | `report_marker_history` aksi `persetujuan_perpanjangan` (pelaku, waktu, alasan, sebelumnya/baru expiry); catatan keputusan pada permintaan |
| 6 | Marker kedaluwarsa; permintaan perpanjangan yang sudah masuk masih menunggu | Admin menyetujui permintaan setelah marker kedaluwarsa (D-44) | `marker_starts_at` tetap tanggal mulai lama (tidak diatur ulang ke tanggal persetujuan); `marker_expires_at` = tanggal akhir baru yang disetujui; `marker_ended_at` tetap `NULL`; permintaan `disetujui` + field keputusan | Marker aktif kembali dengan tanggal mulai lama dan expiry baru | Tampil kembali bila `Terverifikasi`, belum di-soft delete, dan koordinat valid | Tidak tampil (keluar dari Riwayat Bencana) | `report_marker_history` aksi `persetujuan_perpanjangan` (pelaku, waktu, alasan, sebelumnya/baru expiry); catatan keputusan pada permintaan |
| 7 | Permintaan perpanjangan menunggu; marker aktif atau kedaluwarsa | Admin menolak permintaan dengan alasan wajib (D-41) | Field marker tidak berubah; permintaan `ditolak`, `reviewed_by`, `reviewed_at`, `rejection_reason` | Tidak berubah (aktif tetap aktif; kedaluwarsa tetap kedaluwarsa) | Sesuai status marker sebelumnya | Sesuai status marker sebelumnya | `report_marker_history` aksi `penolakan_perpanjangan` (pelaku, waktu, alasan); alasan penolakan pada permintaan |
| 8 | Permintaan perpanjangan menunggu | Warga membatalkan permintaan sebelum Admin memutuskan (D-53) | Permintaan `dibatalkan`, `cancelled_at` = waktu; `reviewed_by`/`reviewed_at` tetap `NULL`; field marker tidak berubah | Tidak berubah | Tidak berubah | Tidak berubah | `report_marker_history` aksi `pembatalan_perpanjangan` (pelaku Warga, waktu) dan baris permintaan; Warga dapat mengajukan baru bila syarat terpenuhi |
| 9 | Laporan `Terverifikasi`, marker aktif, belum di-soft delete | Admin me-soft delete laporan (D-23, D-49) | `deleted_at` dan `deleted_by` terisi; field marker tidak berubah; perhitungan masa berlaku tetap berjalan real time | Masa berlaku marker berlanjut (tidak dijeda); laporan tersembunyi | Hilang (tidak tampil) | Tidak tampil (laporan soft-deleted dikecualikan) | Audit soft delete laporan (Activity Log); tidak ada tindakan marker baru. Jika kedaluwarsa selama dihapus, berlaku baris 10 |
| 10 | Laporan soft-deleted; marker kedaluwarsa selama laporan dihapus | Admin memulihkan laporan (FR-ADM-008) | `deleted_at` dan `deleted_by` dikosongkan; field marker tidak berubah (tetap kedaluwarsa) | Marker tetap kedaluwarsa; tidak diaktifkan kembali | Tidak tampil | Tampil | Audit pemulihan laporan (Activity Log); tidak ada tindakan marker baru |

**Catatan tabel:**

- Jika laporan dipulihkan saat marker masih aktif, laporan kembali tampil di peta publik sesuai aturan marker aktif (FR-ADM-008); tidak mengubah field marker.
- W-04 (D-44) dan W-06 (D-46) tidak bertentangan: W-06 mengatur kelayakan saat pengajuan Warga (marker harus aktif), sedangkan D-44 mengatur keputusan Admin atas permintaan yang sudah terlanjur masuk dan masih menunggu setelah marker kedaluwarsa.
- Permintaan yang sudah disetujui, ditolak, atau dibatalkan tidak dianggap aktif; Warga tidak dapat membatalkan permintaan yang sudah diputuskan Admin (D-46, D-53).
- Semua tindakan Admin yang mengubah masa berlaku marker wajib memiliki alasan (D-41); riwayat marker dapat dilihat Admin untuk seluruh laporan dan Warga hanya untuk laporan miliknya (D-51).

### 5.10 Pengajuan, Pembatalan, dan Kelayakan Perpanjangan Marker (FR-REP-011, FR-REP-013, FR-REP-014)

1. Warga pemilik laporan `Terverifikasi` dapat mengajukan perpanjangan masa berlaku marker hanya ketika marker masih aktif, dengan menyertakan informasi kondisi terbaru (D-46).
2. Warga yang bukan pemilik laporan tidak dapat mengajukan; permintaan ditolak di server.
3. Satu laporan hanya boleh mempunyai satu permintaan perpanjangan aktif pada satu waktu; permintaan berstatus `menunggu` dianggap aktif; permintaan yang disetujui, ditolak, atau dibatalkan tidak dianggap aktif; pengajuan duplikat ditolak.
4. Pengajuan tidak otomatis memperpanjang masa berlaku marker.
5. Jika masa berlaku habis sebelum pengajuan diperiksa, marker tetap kedaluwarsa; namun Admin tetap boleh memproses permintaan yang masih berstatus menunggu setelah marker kedaluwarsa (D-44).
6. Warga dapat membatalkan permintaannya selama Admin belum memberikan keputusan; permintaan yang sudah diputuskan Admin tidak dapat dibatalkan melalui mekanisme pembatalan Warga (D-46, D-53).
7. Setelah permintaan dibatalkan, Warga dapat mengajukan permintaan baru selama laporan masih memenuhi persyaratan pengajuan (laporan `Terverifikasi`, marker masih aktif, dan pemilik laporan).
8. Keputusan menyetujui atau menolak pengajuan hanya dilakukan Admin melalui FR-ADM-010 dengan alasan wajib; jika disetujui setelah marker kedaluwarsa, `marker_starts_at` tetap tanggal mulai lama dan `marker_expires_at` diperbarui sesuai tanggal akhir baru (D-44).
9. Pengajuan tercatat pada riwayat pengelolaan marker (DR-MKR-001) dan `marker_extension_requests`; pengajuan memicu notifikasi kepada seluruh akun Admin aktif (D-47).
10. Riwayat permintaan mencatat identitas laporan, Warga pemohon, waktu pengajuan, status permintaan, waktu keputusan Admin, Admin pengambil keputusan, alasan keputusan, dan informasi pembatalan jika dibatalkan Warga (D-54).

---

## 6. Verifikasi dan Pengelolaan Laporan oleh Admin

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-ADM-001 | Admin dapat melihat daftar/antrean laporan beserta status dan detailnya. | Admin | Must | Disepakati | UR-ADM-001 |
| FR-ADM-002 | Admin dapat memverifikasi laporan `Menunggu Verifikasi` menjadi `Terverifikasi`. | Admin | Must | Disepakati | UR-ADM-002 |
| FR-ADM-003 | Admin dapat menolak laporan dengan alasan wajib. | Admin | Must | Disepakati | UR-ADM-003 |
| FR-ADM-004 | Admin dapat menandai laporan `Terverifikasi` menjadi `Diproses` dan mengembalikan `Diproses` menjadi `Terverifikasi`; pengembalian ke `Terverifikasi` memakai masa berlaku marker lama dan tidak membuat masa berlaku baru secara otomatis. | Admin | Must | Disepakati | UR-ADM-004, D-33, D-45 |
| FR-ADM-005 | Sistem tidak menampilkan laporan `Ditolak` kepada publik. | Sistem | Must | Disepakati | UR-ADM-003 |
| FR-ADM-006 | Admin dapat melihat riwayat perubahan status laporan. | Admin | Must | Disepakati | UR-ADM-005, D-33 |
| FR-ADM-007 | Admin dapat menghapus laporan dengan soft delete tanpa mengubah status laporan; tidak ada hard delete laporan sebagai tindakan pengelolaan rutin. | Admin | Must | Disepakati | UR-ADM-006, D-23, D-49 |
| FR-ADM-008 | Admin dapat melihat laporan yang di-soft delete dan memulihkannya kembali; pemulihan laporan dengan marker kedaluwarsa masuk Riwayat Bencana tanpa mengaktifkan kembali marker. | Admin | Must | Disepakati | UR-ADM-007, D-29, D-45, D-49 |
| FR-ADM-009 | Admin dapat memperpanjang masa berlaku marker atas inisiatif sendiri dan mengakhiri penayangan lebih awal dengan alasan wajib; semua tindakan dicatat dalam riwayat pengelolaan marker. | Admin | Must | Disepakati | UR-ADM-008, D-40, D-41 |
| FR-ADM-010 | Admin menerima notifikasi pengajuan perpanjangan marker (seluruh Admin aktif) dan dapat menyetujui dengan catatan kondisi terbaru serta alasan atau menolak dengan alasan; Admin dapat memproses permintaan menunggu setelah marker kedaluwarsa; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` lama dan memperbarui `marker_expires_at`; semua tindakan dicatat dalam riwayat pengelolaan marker. | Admin | Must | Disepakati | UR-ADM-009, D-40, D-41, D-44, D-47 |
| FR-ADM-011 | Admin dapat melihat riwayat pengelolaan marker seluruh laporan sesuai kewenangannya tanpa membocorkan data internal yang tidak boleh dilihat Warga. | Admin | Must | Disepakati | UR-ADM-010, D-51 |
| FR-ADM-012 | Sistem menyediakan Activity Log yang hanya dapat diakses Admin berwenang, mencatat jenis aktivitas, waktu kejadian, dan informasi yang diperlukan untuk audit; tidak menyimpan password, token autentikasi, atau informasi rahasia; Activity Log disimpan maksimal satu tahun sejak dicatat dan dihapus permanen otomatis setelahnya; saat akun Warga dihapus permanen, informasi yang dapat mengidentifikasi Warga dalam Activity Log dianonimkan dan catatan yang sudah tidak mengidentifikasi Warga dipertahankan sampai retensi berakhir. | Sistem, Admin | Must | Disepakati (Final) | UR-USR-003, UR-ADM-010, D-48 |

### 6.1 Alur Verifikasi (FR-ADM-002)

1. Admin membuka antrean `Menunggu Verifikasi`.
2. Admin memeriksa detail, media, lokasi yang dilaporkan (alamat/koordinat), waktu kejadian, dan waktu pengiriman.
3. Admin memilih **Verifikasi**.
4. Sistem mengubah status menjadi `Terverifikasi`, mencatat Admin dan waktu tinjauan, menambah riwayat status, dan menetapkan masa berlaku awal marker sesuai jenis bencana (durasi mengikuti **PD-24**): `marker_starts_at` = waktu verifikasi, `marker_expires_at` = tanggal akhir, `marker_ended_at` = `NULL`.
5. Sistem membuat notifikasi in-app untuk pemilik laporan.
6. Laporan memenuhi syarat tampil di daftar dan peta publik selama marker aktif, belum di-soft delete, dan untuk peta memiliki koordinat valid; laporan tanpa koordinat tidak ditempatkan pin-nya secara sembarangan.

**Pengecualian:** status bukan `Menunggu Verifikasi` → aksi ditolak; Admin non-aktif/tidak berwenang → ditolak.

### 6.2 Alur Penolakan (FR-ADM-003)

1. Admin memilih **Tolak**.
2. Sistem mewajibkan alasan penolakan yang tidak kosong.
3. Sistem mengubah status menjadi `Ditolak`, menyimpan alasan, mencatat Admin dan waktu tinjauan, serta menambah riwayat.
4. Sistem membuat notifikasi in-app untuk pemilik laporan.
5. Laporan tidak muncul pada daftar atau peta publik.

**Pengecualian:** alasan kosong → aksi ditolak dan status tidak berubah. Alasan tidak boleh dihapus dari data selama laporan ada.

**AC:** 100% laporan `Ditolak` memiliki `rejection_reason`; pemilik dapat melihat alasan pada daftar/detail miliknya.

### 6.3 Alur Diproses dan Pengembalian ke Terverifikasi (FR-ADM-004)

1. Admin membuka laporan `Terverifikasi`.
2. Admin memilih **Tandai Diproses**.
3. Sistem mengubah status menjadi `Diproses` dan mencatat waktu proses serta riwayat.
4. Sistem membuat notifikasi in-app untuk pemilik laporan.
5. Admin dapat memilih **Kembalikan ke Terverifikasi** pada laporan `Diproses`; sistem mengubah status menjadi `Terverifikasi`, mencatat perubahan pada riwayat status, dan membuat notifikasi in-app untuk pemilik laporan (D-33).
6. Pengembalian `Diproses`→`Terverifikasi` memakai masa berlaku marker yang lama dan **tidak membuat masa berlaku marker baru secara otomatis** (D-45): `marker_starts_at`, `marker_expires_at`, dan `marker_ended_at` tidak diubah; jika masa berlaku sudah kedaluwarsa laporan tetap masuk Riwayat Bencana; jika masih aktif laporan tampil di peta publik sesuai ketentuan.
7. Transisi lain dari `Diproses` tidak diizinkan.

**Pengecualian:** laporan `Ditolak` tidak dapat ditandai Diproses; laporan `Menunggu Verifikasi` harus diverifikasi terlebih dahulu; permintaan pengembalian dari status selain `Diproses` ditolak.

### 6.4 Daftar Laporan Admin (FR-ADM-001)

- Menampilkan seluruh status, kecuali laporan yang di-soft delete pada daftar default.
- Menampilkan laporan `Ditolak` beserta alasannya.
- Aksi yang tersedia mengikuti status dan matriks peran.
- Admin dapat menghapus laporan dengan soft delete (FR-ADM-007) dan memulihkannya melalui daftar arsip (FR-ADM-008).
- Tidak ada aksi hard delete laporan sebagai tindakan pengelolaan rutin Admin (D-49); hard delete laporan hanya terjadi sebagai bagian penghapusan permanen akun Warga (FR-USR-003).
- Warga tidak memiliki aksi menghapus laporan (FR-REP-009); **PD-07 telah ditutup** oleh D-27.
- Admin dapat melihat riwayat marker seluruh laporan (FR-ADM-011) dan Activity Log sesuai kewenangan (FR-ADM-012).

### 6.5 Riwayat Status (FR-ADM-006)

- Setiap perubahan status wajib tercatat pada basis data (lihat DR-HIS-001), termasuk transisi `Diproses`→`Terverifikasi`.
- Riwayat dapat dilihat oleh Admin dan Warga pemilik laporan melalui FR-STS-003.
- Riwayat menampilkan status sebelumnya, status terbaru, waktu, dan pelaku perubahan.
- Tampilan riwayat tidak lagi menunggu **PD-18**; PD-18 ditutup oleh D-33.

### 6.6 Soft Delete Laporan oleh Admin (FR-ADM-007)

1. Hanya Admin yang dapat menghapus laporan; hard delete laporan bukan tindakan pengelolaan rutin (D-49).
2. Admin memilih **Hapus** dan mengonfirmasi tindakan.
3. Sistem mengisi `deleted_at` dan `deleted_by` pada laporan.
4. **Status laporan tidak berubah**; soft delete bukan status kelima.
5. Laporan yang di-soft delete tidak ditampilkan pada peta publik, daftar laporan publik, daftar laporan Warga, Riwayat Bencana, maupun daftar default Admin.
6. Data laporan, media, komentar, riwayat status, bookmark, dan notifikasi **tidak dihapus** oleh soft delete.
7. Soft delete tidak menghapus komentar atau balasan.
8. Pemulihan dilakukan melalui FR-ADM-008; laporan kembali tampil sesuai statusnya.
9. Bookmark tetap tersimpan saat laporan di-soft delete dan muncul kembali di daftar Tersimpan setelah laporan dipulihkan (D-38). Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan mengikuti **PD-25**.
10. Soft delete tidak menghentikan atau menjeda perhitungan masa berlaku marker; masa berlaku tetap berjalan berdasarkan waktu sebenarnya (D-45). Jika marker kedaluwarsa selama laporan di-soft delete, laporan yang dipulihkan masuk Riwayat Bencana dan marker tidak diaktifkan kembali.
11. Penghapusan akun Warga tetap hard delete dan mengesampingkan soft delete (D-26).

**AC:** Status laporan tetap salah satu dari empat status; laporan tidak tampil pada endpoint publik/Warga maupun Riwayat Bencana; data tetap tersimpan dan dapat dipulihkan Admin; masa berlaku marker tidak dijeda.

### 6.7 Pemulihan Laporan oleh Admin (FR-ADM-008)

1. Admin membuka daftar arsip laporan yang di-soft delete.
2. Admin memilih **Pulihkan** dan mengonfirmasi tindakan.
3. Sistem mengosongkan `deleted_at` dan `deleted_by`.
4. **Status laporan tidak berubah**; laporan kembali tampil sesuai statusnya.
5. Jika status `Terverifikasi`, laporan kembali tampil pada daftar/peta publik sesuai aturan marker aktif; jika marker sudah kedaluwarsa/diakhiri selama laporan di-soft delete, laporan masuk ke Riwayat Bencana dan tidak tampil di peta aktif; marker yang sudah kedaluwarsa tidak diaktifkan kembali hanya karena pemulihan (D-45).
6. Jika status `Menunggu Verifikasi`, `Diproses`, atau `Ditolak`, laporan kembali pada daftar Admin/Warga sesuai matriks visibilitas.
7. Pemulihan dicatat untuk audit.
8. Pemulihan tidak mengubah komentar, media, bookmark, atau notifikasi yang sudah ada; bookmark kembali muncul di daftar Tersimpan (D-38).
9. Pemulihan tidak mengubah field marker (`marker_starts_at`, `marker_expires_at`, `marker_ended_at`).

**AC:** Laporan yang dipulihkan kembali memiliki `deleted_at = NULL`, status sama seperti sebelum dihapus, dan tampil sesuai aturan visibilitas; bookmark terkait kembali muncul di daftar Tersimpan.

### 6.8 Perpanjangan dan Pengakhiran Penayangan Marker oleh Admin (FR-ADM-009)

1. Admin dapat memperpanjang masa berlaku marker laporan Terverifikasi atas inisiatif Admin; ketentuan durasi perpanjangan mengikuti **PD-24**.
2. Admin dapat mengakhiri penayangan marker lebih awal dengan alasan wajib yang tidak kosong.
3. Setiap tindakan Admin yang mengubah masa berlaku marker wajib memiliki alasan yang tersimpan dalam riwayat tindakan marker dan dapat diperiksa melalui riwayat tersebut (D-41).
4. Pengakhiran lebih awal mengisi `marker_ended_at` tanpa mengubah `marker_starts_at`/`marker_expires_at`, membuat marker tidak lagi tampil di peta aktif; laporan tetap tersimpan dan masuk Riwayat Bencana; status verifikasi tidak berubah.
5. Setiap tindakan perpanjangan dan pengakhiran lebih awal dicatat dalam riwayat pengelolaan marker (DR-MKR-001) beserta pelaku, waktu, dan alasan/catatan.

**AC:** Perpanjangan memperbarui tanggal berakhir marker dan memiliki alasan tercatat; pengakhiran lebih awal dengan alasan mengisi `marker_ended_at`, tercatat, dan menghilangkan marker dari peta aktif tanpa mengubah status laporan.

### 6.9 Keputusan Pengajuan Perpanjangan Marker (FR-ADM-010)

1. Setiap pengajuan perpanjangan marker dari Warga mengirim notifikasi in-app kepada **seluruh akun Admin yang masih aktif**, bukan hanya satu Admin atau Admin yang sedang login (D-47).
2. Admin dapat menyetujui atau menolak pengajuan; keputusan hanya dapat dilakukan Admin.
3. Persetujuan wajib disertai catatan kondisi terbaru yang tidak kosong dan alasan persetujuan (D-41), serta menetapkan masa berlaku baru.
4. Jika pengajuan disetujui setelah marker kedaluwarsa: `marker_starts_at` tetap mempertahankan tanggal mulai lama, `marker_expires_at` diperbarui sesuai tanggal akhir baru yang disetujui, tanggal mulai tidak diatur ulang menjadi tanggal persetujuan, dan riwayat perubahan marker mencatat keputusan serta alasan Admin (D-44).
5. Penolakan wajib disertai alasan yang tidak kosong.
6. Pengajuan tidak otomatis memperpanjang; jika masa berlaku habis sebelum diperiksa, marker tetap kedaluwarsa, tetapi Admin tetap boleh memproses permintaan yang masih berstatus menunggu (D-44).
7. Admin dapat memproses permintaan yang masih berstatus menunggu setelah marker kedaluwarsa; ketentuan W-06 mengatur kelayakan pengajuan oleh Warga dan tidak bertentangan dengan D-44.
8. Persetujuan, penolakan, dan seluruh tindakan perpanjangan dicatat dalam riwayat pengelolaan marker (DR-MKR-001); riwayat permintaan mencatat identitas laporan, Warga pemohon, waktu pengajuan, status, waktu keputusan, Admin pengambil keputusan, alasan keputusan, dan informasi pembatalan bila dibatalkan Warga (D-54).
9. Permintaan yang sudah disetujui atau ditolak tidak dapat dibatalkan melalui mekanisme pembatalan Warga.

**AC:** Pengajuan tidak mengubah masa berlaku sebelum diputuskan; semua Admin aktif menerima notifikasi; persetujuan tanpa catatan kondisi terbaru/alasan atau penolakan tanpa alasan ditolak; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` lama; semua tindakan tercatat.

### 6.10 Riwayat Marker (FR-REP-012, FR-ADM-011)

- Admin dapat melihat riwayat perubahan marker seluruh laporan sesuai kewenangannya (DR-MKR-001, DR-MER-001).
- Warga hanya dapat melihat riwayat marker laporan miliknya sendiri.
- Warga tidak boleh melihat riwayat marker milik laporan Warga lain melalui akses khusus riwayat marker; permintaan ditolak di server.
- Informasi riwayat yang ditampilkan kepada Warga tidak membocorkan data internal yang tidak boleh dilihat Warga (misalnya catatan internal Admin yang tidak relevan).
- Riwayat menampilkan tindakan marker, pelaku, waktu, serta alasan/catatan yang sesuai hak akses.

### 6.11 Activity Log dan Retensi (FR-ADM-012)

1. Activity Log mencatat jenis aktivitas, waktu kejadian, dan informasi yang diperlukan untuk audit.
2. Password, token autentikasi, dan informasi rahasia lainnya tidak boleh disimpan di Activity Log.
3. Activity Log hanya dapat diakses oleh Admin yang berwenang; tidak diekspos ke publik atau Warga.
4. Activity Log disimpan maksimal satu tahun sejak aktivitas dicatat.
5. Setelah melewati masa penyimpanan satu tahun, Activity Log dihapus secara permanen secara otomatis.
6. Ketika akun Warga dihapus secara permanen, informasi yang dapat mengidentifikasi Warga dalam Activity Log dianonimkan; catatan yang sudah tidak mengidentifikasi Warga dipertahankan sampai masa retensinya berakhir.
7. Aksi Admin yang dicatat antara lain verifikasi, penolakan, proses/pengembalian, soft delete/pemulihan laporan, tindakan marker beserta alasannya, keputusan pengajuan perpanjangan, pemulihan/hard delete komentar, aktivasi/nonaktivasi akun, dan penghapusan akun Warga beserta alasan wajib.
8. Aturan satu tahun adalah keputusan desain proyek (D-48), bukan klaim verifikasi kepatuhan hukum; PD-12 dan PD-21 tetap ditinjau terpisah.

**AC:** Log tidak menyimpan kredensial/rahasia; hanya Admin berwenang dapat mengakses; log lebih dari satu tahun terhapus otomatis; data identitas Warga pada log dianonimkan saat akun dihapus permanen.

---

## 7. Aturan Status Laporan

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-STS-001 | Sistem hanya mengizinkan transisi status yang ditetapkan. | Sistem | Must | Disepakati | D-07, D-08, D-33 |
| FR-STS-002 | Sistem menentukan visibilitas laporan berdasarkan status, peran, dan status marker. | Sistem | Must | Disepakati | D-09, D-10, D-30, D-40 |
| FR-STS-003 | Admin dan Warga pemilik dapat melihat riwayat perubahan status laporan yang menampilkan status sebelumnya, status terbaru, waktu, dan pelaku perubahan. | Admin, Warga | Must | Disepakati | UR-REP-011, UR-ADM-005, D-33 |

### 7.1 Matriks Transisi (FR-STS-001)

| Status Asal | Aksi | Status Tujuan | Aktor | Alasan Wajib |
|---|---|---|---|---|
| (baru) | Kirim laporan | `Menunggu Verifikasi` | Warga | Tidak |
| `Menunggu Verifikasi` | Verifikasi | `Terverifikasi` | Admin | Tidak |
| `Menunggu Verifikasi` | Tolak | `Ditolak` | Admin | **Ya** |
| `Terverifikasi` | Tandai Diproses | `Diproses` | Admin | Tidak |
| `Diproses` | Kembalikan ke Terverifikasi | `Terverifikasi` | Admin | Tidak |
| `Ditolak` | — | Tidak ada transisi | — | — |

Aturan tambahan:

- Transisi ke status yang sama ditolak.
- Setiap transisi dicatat pada `report_status_history`.
- Hanya Admin yang dapat melakukan transisi selain pembuatan laporan.
- Status awal selalu `Menunggu Verifikasi`.
- Transisi `Diproses`→`Terverifikasi` tercatat dalam riwayat dan memicu notifikasi in-app kepada pemilik laporan.
- Transisi `Diproses`→`Terverifikasi` memakai masa berlaku marker lama dan tidak membuat masa berlaku baru secara otomatis (D-45).
- Kedaluwarsa atau pengakhiran marker tidak mengubah status verifikasi laporan.

### 7.2 Matriks Visibilitas (FR-STS-002)

| Status / Kondisi | Pengunjung | Warga Pemilik | Warga Lain | Admin |
|---|---:|---:|---:|---:|
| `Menunggu Verifikasi` | — | ✓ | — | ✓ |
| `Terverifikasi` dengan marker aktif | ✓ | ✓ | ✓ | ✓ |
| `Terverifikasi` dengan marker tidak aktif (kedaluwarsa/diakhiri) | ✓ melalui Riwayat Bencana | ✓ | ✓ melalui Riwayat Bencana | ✓ |
| `Ditolak` | — | ✓ + alasan | — | ✓ + alasan |
| `Diproses` | — | ✓ | — | ✓ |
| Laporan di-soft delete | — | — | — | ✓ melalui daftar arsip Admin |

- Peta publik hanya menampilkan laporan `Terverifikasi` dengan marker aktif yang memiliki koordinat valid (latitude/longitude menjadi dasar penempatan pin; D-55).
- Laporan `Menunggu Verifikasi` dan `Ditolak` tidak boleh muncul pada endpoint publik, peta publik, maupun pencarian publik.
- Laporan Terverifikasi dengan marker tidak aktif tidak tampil di peta/daftar aktif publik, tetapi dapat diakses melalui halaman Riwayat Bencana; komentar pada Riwayat Bencana tetap dapat dibaca dan ditulis/dibalas Warga login sesuai FR-CMT-007 (D-43).
- Laporan yang di-soft delete tidak muncul pada peta publik, daftar laporan publik, daftar laporan Warga, Riwayat Bencana, maupun daftar default Admin, tanpa mengubah statusnya (FR-ADM-007, D-49).

### 7.3 Riwayat Perubahan Status (FR-STS-003)

1. Setiap transisi status wajib tercatat pada `report_status_history` beserta status asal, status tujuan, waktu, dan pelaku perubahan.
2. Riwayat dapat dilihat Admin untuk semua laporan dan Warga pemilik untuk laporannya sendiri.
3. Warga lain dan Pengunjung tidak dapat melihat riwayat perubahan status.
4. Riwayat menampilkan status sebelumnya, status terbaru, waktu, dan pelaku perubahan.

**AC:** Perubahan status `Menunggu Verifikasi`→`Terverifikasi`/`Ditolak`, `Terverifikasi`→`Diproses`, dan `Diproses`→`Terverifikasi` semuanya tercatat dan tampil pada riwayat sesuai hak akses.

---

## 8. Komentar dan Balasan

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-CMT-001 | Komentar dapat dibaca tanpa login pada laporan yang dapat diakses publik. | Pengunjung | Must | Disepakati | UR-CMT-001 |
| FR-CMT-002 | Penulisan komentar memerlukan login Warga. | Warga | Must | Disepakati | UR-CMT-002 |
| FR-CMT-003 | Warga dapat membalas komentar Warga lain melalui relasi komentar induk secara bertingkat tanpa batas. | Warga | Must | Disepakati | UR-CMT-002, D-36 |
| FR-CMT-004 | Warga dapat menghapus komentarnya sendiri dengan soft delete; seluruh balasan di bawahnya ikut tersembunyi dari publik. | Warga | Must | Disepakati | UR-CMT-003, D-24, D-28 |
| FR-CMT-005 | Admin dapat menghapus komentar apa pun secara hard delete, termasuk seluruh balasannya. | Admin | Must | Disepakati | UR-CMT-004, D-25 |
| FR-CMT-006 | Admin dapat memulihkan komentar yang di-soft-delete; pemulihan komentar utama memperlihatkan kembali balasan yang sebelumnya aktif, sedangkan balasan yang telah di-soft-delete sendiri oleh penulisnya tetap tersembunyi dan status soft delete-nya tidak dibatalkan; tanpa notifikasi khusus. | Admin | Must | Disepakati | UR-CMT-005, D-36, D-42 |
| FR-CMT-007 | Pada halaman Riwayat Bencana, komentar dapat dibaca Pengunjung dan Warga; Warga yang sudah login dapat menulis komentar dan membalas komentar; hak akses dan aturan penghapusan komentar mengikuti ketentuan komentar yang berlaku. | Pengunjung, Warga | Must | Disepakati | UR-CMT-006, D-43 |

**Ketentuan:**

1. Komentar tersedia pada laporan `Terverifikasi` yang tampil publik — termasuk halaman **Riwayat Bencana** — dan belum di-soft delete; ketentuan khusus Riwayat Bencana diatur pada FR-CMT-007.
2. Pengunjung dapat membaca komentar dan balasan yang tidak dihapus, kecuali balasan yang berada di bawah komentar induk yang di-soft delete.
3. Aksi tulis tanpa sesi Warga → ditolak server. Admin tidak memiliki hak menulis komentar.
4. Warga nonaktif tidak dapat menulis komentar; Warga nonaktif juga tidak dapat menulis/membalas komentar pada Riwayat Bencana.
5. Komentar wajib memiliki isi yang tidak kosong.
6. Balasan menyimpan `parent_id` dan wajib berada pada laporan yang sama dengan komentar induk.
7. Balasan komentar boleh bertingkat tanpa batas (D-36).
8. Edit dan moderasi komentar di luar mekanisme penghapusan dan pemulihan **di luar ruang lingkup**.
9. Komentar milik Warga yang dihapus melalui penghapusan akun ikut hard delete permanen (D-17, D-26).
10. Hak akses dan aturan penghapusan komentar pada Riwayat Bencana sama dengan laporan publik lain; Riwayat Bencana tidak menonaktifkan fitur diskusi (D-43).

### 8.1 Soft Delete Komentar oleh Warga (FR-CMT-004)

1. Warga hanya dapat menghapus komentarnya sendiri.
2. Sistem mengisi `deleted_at` dan `deleted_by`; body komentar tetap tersimpan.
3. Komentar yang di-soft delete tidak ditampilkan pada pembacaan publik.
4. Seluruh balasan di bawah komentar induk yang di-soft delete **ikut disembunyikan dari tampilan publik** (D-28).
5. Data komentar dan seluruh balasan **tetap tersimpan secara internal**, tidak dihapus.
6. Warga tidak dapat menghapus komentar Warga lain.
7. Warga tidak memiliki akses hard delete.
8. Pemulihan komentar yang di-soft delete dilakukan Admin melalui FR-CMT-006.
9. Penghapusan akun Warga tetap hard delete seluruh komentar/balasan miliknya (D-17, D-26).

**AC:** Aksi hapus hanya berhasil pada komentar milik sendiri; komentar dan seluruh balasan di bawahnya hilang dari tampilan publik; seluruh data tetap tersimpan.

### 8.2 Hard Delete Komentar oleh Admin (FR-CMT-005)

1. Admin dapat menghapus komentar mana pun, termasuk komentar yang sudah di-soft delete.
2. Penghapusan menghapus baris komentar dan **seluruh balasan turunannya**.
3. Tindakan bersifat permanen dan tidak memiliki mekanisme pemulihan.
4. Admin wajib mengonfirmasi tindakan.
5. Aksi Admin dicatat untuk audit (NFR-OBS-003).
6. Penghapusan komentar tidak mengubah status laporan atau notifikasi status laporan.

**AC:** Menghapus komentar induk menghapus seluruh balasan; tidak ada baris balasan yang tersisa; aksi tercatat.

### 8.3 Pemulihan Komentar oleh Admin (FR-CMT-006)

1. Admin dapat memulihkan komentar yang di-soft delete dengan mengosongkan penanda soft delete (`deleted_at`, `deleted_by`).
2. Jika komentar induk dipulihkan oleh Admin: balasan yang sebelumnya masih aktif kembali terlihat (D-42).
3. Balasan yang telah dihapus secara soft delete oleh penulisnya sendiri tetap tersembunyi; pemulihan komentar induk tidak boleh membatalkan status soft delete pada balasan secara otomatis (D-42).
4. Tidak ada notifikasi khusus yang dikirim ketika komentar dipulihkan.
5. Tindakan pemulihan dicatat untuk audit (NFR-OBS-003).
6. Penghapusan komentar oleh Admin tetap mengikuti FR-CMT-005 (hard delete).
7. **PD-27 telah ditutup** oleh D-42 (W-02); tidak ada lagi sub-aspek Pending untuk perlakuan balasan yang di-soft-delete sendiri.

**AC:** Komentar yang dipulihkan tampil kembali; balasan yang sebelumnya aktif kembali terlihat; balasan yang di-soft-delete sendiri tetap tersembunyi; tidak ada notifikasi khusus yang dibuat.

### 8.4 Komentar pada Riwayat Bencana (FR-CMT-007)

1. Halaman Riwayat Bencana tetap menampilkan komentar yang dapat dibaca oleh Pengunjung dan Warga (D-43).
2. Warga yang sudah login tetap dapat menulis komentar pada laporan Riwayat Bencana.
3. Warga yang sudah login tetap dapat membalas komentar pada laporan Riwayat Bencana.
4. Hak akses dan aturan penghapusan komentar (soft delete Warga, hard delete Admin, pemulihan Admin) tetap mengikuti ketentuan komentar yang berlaku.
5. Warga nonaktif tidak dapat menulis komentar atau membalas di Riwayat Bencana.
6. Riwayat Bencana bukan berarti fitur diskusi otomatis dinonaktifkan.

**AC:** Komentar pada Riwayat Bencana dapat dibaca tanpa login; Warga login dapat menulis dan membalas; aturan penghapusan/pemulihan sama dengan komentar pada laporan publik.

---

## 9. Notifikasi

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-NTF-001 | Sistem membuat notifikasi in-app saat status laporan berubah. | Sistem | Must | Disepakati | UR-NTF-001 |
| FR-NTF-002 | Warga dapat melihat daftar notifikasi, jumlah belum dibaca, dan menandai sudah dibaca. | Warga | Must | Disepakati | UR-NTF-002 |
| FR-NTF-003 | Sistem membuat notifikasi aktivitas untuk pengiriman laporan, perubahan status laporan, komentar, dan balasan. | Sistem | Must | Disepakati | UR-NTF-003, D-34 |
| FR-NTF-004 | Warga dapat mengaktifkan atau menonaktifkan seluruh notifikasi, termasuk pop-up BMKG; jika dinonaktifkan, peringatan BMKG tetap dapat dilihat melalui halaman informasi cuaca. | Warga | Must | Disepakati | UR-NTF-004, D-34, D-35 |

**Ketentuan:**

1. Notifikasi minimum dibuat untuk transisi `Terverifikasi`, `Ditolak`, `Diproses`, dan pengembalian `Diproses`→`Terverifikasi`.
2. Notifikasi aktivitas mencakup pengiriman laporan, perubahan status laporan, komentar, dan balasan (D-34).
3. Notifikasi hanya tampil di dalam aplikasi; tidak ada push/email/SMS.
4. Notifikasi memiliki status belum dibaca/sudah dibaca.
5. Notifikasi terkait laporan harus ikut terhapus bila laporan dihapus permanen atau akun Warga dihapus.
6. Preferensi Warga mengaktifkan/menonaktifkan seluruh notifikasi, termasuk pop-up BMKG; jika dinonaktifkan, halaman informasi cuaca tetap menampilkan peringatan BMKG (D-34, D-35).
7. Penerima dan aturan pemicu rinci untuk notifikasi pengiriman laporan, komentar, dan balasan mengikuti **PD-26**.
8. Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan mengikuti **PD-25**.
9. Notifikasi pengajuan perpanjangan marker dikirim kepada seluruh akun Admin aktif dan diatur pada FR-ADM-010 (D-47); penerima ini sudah final dan tidak menunggu PD-26.

---

## 10. Peta

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-MAP-001 | Peta publik hanya menampilkan laporan `Terverifikasi` aktif dengan marker aktif yang belum di-soft delete dan memiliki koordinat valid; pin diletakkan berdasarkan latitude/longitude. | Pengunjung, Warga | Must | Disepakati | UR-MAP-001, UR-REP-003, D-30, D-40, D-55 |
| FR-MAP-002 | Peta panel Admin menampilkan seluruh status laporan yang belum dihapus: Menunggu Verifikasi, Terverifikasi, Diproses, dan Ditolak; peta Admin dapat menampilkan marker aktif dan marker kedaluwarsa dengan tampilan visual berbeda untuk marker kedaluwarsa. | Admin | Must | Disepakati | UR-MAP-002, D-38, D-52 |

**Ketentuan FR-MAP-001:**

1. Sumber data sama dengan daftar laporan publik aktif.
2. Laporan tanpa `latitude`/`longitude` tidak ditampilkan pada peta; koordinat latitude/longitude menjadi dasar penempatan pin peta (D-55).
3. Marker tidak boleh menampilkan laporan non-`Terverifikasi`.
4. Marker laporan Terverifikasi yang kedaluwarsa atau diakhiri lebih awal tidak tampil di peta aktif dan laporan masuk Riwayat Bencana.
5. Pengunjung dapat memilih pin untuk melihat detail laporan yang boleh diakses publik.
6. Laporan yang di-soft delete tidak tampil pada peta publik.
7. Penyedia peta, geocoding, dan atribusi final mengikuti **PD-14**.

**Ketentuan FR-MAP-002:**

1. Peta Admin menampilkan laporan berstatus `Menunggu Verifikasi`, `Terverifikasi`, `Diproses`, dan `Ditolak` yang belum dihapus.
2. Peta Admin dapat menampilkan marker aktif dan marker kedaluwarsa; marker kedaluwarsa wajib memiliki tampilan visual yang berbeda dari marker aktif agar Admin dapat membedakan statusnya (D-52).
3. Laporan yang di-soft delete tidak ditampilkan pada peta Admin.
4. Peta publik tetap hanya menampilkan laporan aktif berstatus `Terverifikasi`.

---

## 11. Informasi Cuaca dan Peringatan BMKG

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-WTH-001 | Sistem menampilkan informasi cuaca dari BMKG. | Pengunjung, Warga, Admin | Must | **Pending — menunggu izin resmi kampus** | UR-WTH-001, D-13, PD-01 |
| FR-WTH-002 | Sistem menampilkan peringatan cuaca dari BMKG. | Pengunjung, Warga, Admin | Must | **Pending — menunggu izin resmi kampus** | UR-WTH-001, D-13, PD-01 |
| FR-WTH-003 | Sistem menampilkan peringatan cuaca BMKG sebagai pop-up saat peringatan baru diterima ketika aplikasi dibuka dan saat Warga membuka aplikasi selama peringatan masih aktif. | Warga | Must | **Pending — menunggu izin resmi kampus** | UR-WTH-002, D-35, PD-01 |

**Ketentuan jika izin diperoleh:**

1. Sumber data dan atribusi BMKG ditampilkan.
2. Data diambil melalui server/adapter; kredensial tidak boleh berada di client.
3. Kegagalan BMKG tidak boleh menampilkan data palsu dengan label BMKG; gunakan status tidak tersedia atau fallback yang diberi label jelas.
4. Waktu pembaruan data ditampilkan.
5. Cakupan wilayah mengikuti izin dan konfigurasi.
6. Peringatan harus berasal dari sumber peringatan resmi, bukan teks statis.
7. Pengirim peringatan cuaca wajib BMKG (D-35).
8. Pop-up muncul saat peringatan baru diterima ketika aplikasi sedang dibuka, dan ketika Warga membuka aplikasi selama peringatan masih aktif (D-35).
9. Jika Warga menonaktifkan notifikasi, pop-up tidak ditampilkan, tetapi informasinya tetap dapat dilihat melalui halaman informasi cuaca (D-34, D-35).

**Sebelum izin diperoleh:** fitur tidak diaktifkan untuk produksi; tidak ada klaim integrasi; tidak ada data BMKG yang dianggap resmi.

---

## 12. Bookmark

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-BKM-001 | Warga dapat menyimpan dan melepas bookmark laporan. | Warga | Must | Disepakati | UR-REP-007 |
| FR-BKM-002 | Warga dapat melihat daftar laporan tersimpan dan membukanya. | Warga | Must | Disepakati | UR-REP-007 |

**Ketentuan:**

1. Bookmark hanya untuk Warga yang login.
2. Laporan yang dapat disimpan adalah laporan yang boleh diakses Warga (publik `Terverifikasi` atau miliknya).
3. Bookmark bersifat idempoten: menyimpan dua kali tidak membuat duplikat.
4. Menghapus akun Warga atau laporan secara permanen (hard delete) menghapus bookmark terkait; soft delete laporan tidak menghapus bookmark (D-38).
5. Bookmark untuk laporan yang di-soft delete tidak ditampilkan sampai laporan dipulihkan; jika laporan dipulihkan, laporan muncul kembali di daftar Tersimpan (D-38).
6. Bookmark tidak mengubah status atau visibilitas laporan.

---

## 13. Pengelolaan Akun Warga oleh Admin

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-USR-001 | Admin dapat melihat daftar dan detail akun Warga. | Admin | Must | Disepakati | UR-USR-001 |
| FR-USR-002 | Admin dapat menonaktifkan dan mengaktifkan kembali akun Warga; akun nonaktif tidak dapat login, membuat laporan, atau berkomentar. | Admin | Must | Disepakati | UR-USR-002, D-37 |
| FR-USR-003 | Admin dapat menghapus akun Warga beserta seluruh data terkait secara permanen dengan alasan wajib, konfirmasi, pencatatan log aktivitas, dan anonimisasi informasi Warga pada Activity Log yang dipertahankan sampai retensi berakhir. | Admin | Must | Disepakati | UR-USR-003, D-17, D-32, D-48 |

### 13.1 Ketentuan Daftar/Direktori (FR-USR-001)

- Hanya menampilkan akun berperan `warga`.
- Menampilkan identitas dasar dan jumlah laporan.
- Tidak menampilkan password/hash.
- Status aktif/nonaktif akun ditampilkan dan dapat dikelola sesuai FR-USR-002.

### 13.1a Aktivasi dan Nonaktivasi Akun (FR-USR-002)

1. Admin dapat menonaktifkan akun Warga dan mengaktifkannya kembali.
2. Akun nonaktif tidak dapat login dan sistem menampilkan pesan bahwa akun dinonaktifkan oleh Admin.
3. Data akun nonaktif tetap tersimpan.
4. Warga nonaktif tidak dapat membuat laporan atau komentar.
5. Laporan Terverifikasi milik akun nonaktif tetap tampil kepada publik selama marker aktif dan belum dihapus.
6. Setiap perubahan status aktif/nonaktif dicatat untuk audit (NFR-OBS-003).

**AC:** Akun nonaktif gagal login dengan pesan yang ditetapkan; data tetap ada; aksi tulis ditolak; laporan Terverifikasi tetap tampil publik sesuai aturan aktif.

### 13.2 Penghapusan Permanen (FR-USR-003)

Alur:

1. Admin memilih akun Warga.
2. Admin wajib mengisi **alasan penghapusan** yang tidak kosong.
3. Sistem menampilkan konfirmasi yang menjelaskan bahwa seluruh data terkait akan dihapus permanen.
4. Admin mengonfirmasi.
5. Sistem menghapus akun dan seluruh data terkait dalam satu transaksi:
   - profil/akun,
   - laporan milik Warga, termasuk laporan yang sudah di-soft delete,
   - media laporan,
   - komentar dan balasan yang dibuat Warga, termasuk yang sudah di-soft delete; balasan Warga lain di bawah komentar tersebut ikut terhapus karena integritas thread,
   - permintaan dan riwayat pengelolaan marker terkait laporan,
   - bookmark,
   - notifikasi,
   - riwayat status laporan terkait.
6. Sistem mengakhiri sesi aktif akun tersebut.
7. Sistem mencatat tindakan Admin, alasan penghapusan, target, dan waktu dalam log aktivitas (DR-LOG-001).
8. Dalam transaksi/penanganan yang sama, sistem menganonimkan informasi yang dapat mengidentifikasi Warga dalam Activity Log (misalnya target_id dihapus/di-null-kan dan metadata identitas disaring); catatan yang sudah tidak mengidentifikasi Warga dipertahankan sampai masa retensi satu tahun berakhir, lalu dihapus permanen otomatis (D-48).
9. Sistem menampilkan hasil berhasil/gagal.

**Batasan:**

- Hanya akun berperan `warga` yang dapat dihapus melalui alur ini.
- Admin tidak dapat menghapus akun Admin melalui alur ini.
- Penghapusan bersifat hard delete, bukan sekadar menonaktifkan, dan mengesampingkan soft delete (D-26).
- Alasan penghapusan wajib diisi (D-32).
- Log aktivitas Admin tetap tersimpan sebagai catatan audit meskipun data akun dan data terkait telah dihapus, tetapi informasi yang mengidentifikasi Warga dianonimkan (D-48); actor Admin yang melakukan tindakan tetap tercatat untuk audit.
- Activity Log tidak boleh menyimpan password, token autentikasi, atau informasi rahasia lainnya (D-48).
- Kebijakan backup harus menghormati penghapusan sesuai **PD-12**; retensi Activity Log satu tahun (D-48) adalah keputusan desain dan tidak otomatis menyelesaikan PD-12 atau PD-21.

**AC:** Setelah penghapusan, tidak ada baris laporan, komentar, balasan, bookmark, atau notifikasi yang merujuk ke akun tersebut; alasan wajib dan tindakan Admin tercatat pada log aktivitas; informasi Warga dalam Activity Log dianonimkan dan catatan non-identifying dipertahankan sampai retensi berakhir.

---

## 14. Dashboard

| ID | Requirement | Aktor | Prioritas | Status | Sumber |
|---|---|---|---|---|---|
| FR-DASH-001 | Dashboard Warga menampilkan ringkasan laporan terverifikasi, peta terverifikasi, status laporan miliknya, dan cuaca jika aktif. | Warga | Should | Disepakati | UR-DASH-001 |
| FR-DASH-002 | Dashboard Admin menampilkan jumlah laporan per status, daftar laporan terbaru, dan akses ke antrean verifikasi. | Admin | Should | Disepakati | UR-DASH-002 |

**Ketentuan:**

- Seluruh angka dihitung dari basis data; dilarang memakai angka statis/demo di produksi.
- Seluruh data demo dibersihkan sebelum peluncuran resmi dan tidak boleh tercampur dengan laporan nyata masyarakat (D-39).
- Dashboard tidak menambahkan metrik atau fitur baru.
- Cuaca pada Dashboard Warga hanya tampil jika FR-WTH-001 aktif.
- Data yang ditampilkan mengikuti aturan visibilitas FR-STS-002.

---

## 15. Aturan Bisnis Lintas Modul

| ID | Aturan | Status |
|---|---|---|
| BR-001 | Sistem hanya memiliki peran `Pengunjung`, `Warga`, dan `Admin`; peran disimpan pada akun. | Disepakati |
| BR-002 | Daftar dan peta publik aktif hanya menampilkan laporan `Terverifikasi` dengan marker aktif; laporan `Menunggu Verifikasi` dan `Ditolak` tidak ditampilkan kepada publik. | Disepakati (D-30) |
| BR-003 | Setiap laporan `Ditolak` wajib memiliki alasan yang tidak kosong. | Disepakati |
| BR-004 | Transisi status hanya mengikuti FR-STS-001; status awal selalu `Menunggu Verifikasi`; `Diproses` dapat dikembalikan menjadi `Terverifikasi`. | Disepakati |
| BR-005 | Koordinat disimpan sebagai pasangan `latitude`/`longitude` atau `NULL`; nilai `0` bukan pengganti. | Disepakati |
| BR-006 | Laporan wajib memiliki minimal satu dan maksimal lima media foto/video; maksimal 5 MB per file; foto JPG/JPEG/PNG; video MP4/MOV; durasi video maksimal 60 detik per file. | Disepakati (D-31) |
| BR-007 | Email akun Warga tidak dapat diubah melalui profil. | Disepakati |
| BR-008 | Admin dapat lebih dari satu dan tidak dibuat melalui pendaftaran publik. | Disepakati |
| BR-009 | Penghapusan akun Warga bersifat permanen, menghapus akun, profil, laporan, komentar, balasan, bookmark, dan notifikasi terkait, termasuk balasan Warga lain pada thread komentar akun tersebut, dan mengesampingkan soft delete pada laporan/komentar; alasan penghapusan wajib dan tindakan Admin dicatat dalam log aktivitas; informasi Warga dalam Activity Log dianonimkan dan catatan non-identifying dipertahankan sampai retensi berakhir. | Disepakati (D-17, D-26, D-32, D-48) |
| BR-010 | Notifikasi hanya tersedia di dalam aplikasi; notifikasi aktivitas mencakup pengiriman laporan, perubahan status laporan, komentar, dan balasan; Warga dapat mengaktifkan/menonaktifkan seluruh notifikasi termasuk pop-up BMKG. | Disepakati (D-34) |
| BR-011 | Integrasi BMKG hanya aktif setelah izin resmi tercatat. | **Pending** |
| BR-012 | Tidak ada fitur baru di luar dokumen ini. | Disepakati |
| BR-013 | Waktu disimpan UTC dan ditampilkan WITA. | Disepakati |
| BR-014 | Komentar publik dapat dibaca tanpa login; penulisan dan balasan hanya oleh Warga yang login. | Disepakati |
| BR-015 | Sistem **tidak memiliki tingkat keparahan laporan**; tidak ada field, input, atau tampilan keparahan. | Disepakati (D-22) |
| BR-016 | Admin menghapus laporan dengan soft delete; status laporan tidak berubah, data tetap tersimpan, laporan tidak tampil di peta publik, daftar publik, daftar Warga, maupun Riwayat Bencana, dan laporan dapat dipulihkan Admin; tidak ada hard delete laporan sebagai tindakan pengelolaan rutin. | Disepakati (D-23, D-29, D-49) |
| BR-017 | Warga hanya dapat soft delete komentarnya sendiri; seluruh balasan di bawahnya ikut tersembunyi dari publik dan data tetap tersimpan. | Disepakati (D-24, D-28) |
| BR-018 | Admin dapat hard delete komentar mana pun beserta seluruh balasan turunannya. | Disepakati (D-25) |
| BR-019 | Penghapusan laporan/komentar secara soft delete tidak mengubah status laporan dan tidak menghapus data terkait. | Disepakati (D-23, D-24) |
| BR-020 | Warga **tidak dapat menghapus laporan**; Warga hanya dapat melihat riwayat laporan miliknya. | Disepakati (D-27) |
| BR-021 | Akun Warga nonaktif tidak dapat login, membuat laporan, atau berkomentar; datanya tetap tersimpan; laporan Terverifikasi miliknya tetap tampil publik selama marker aktif dan belum dihapus. | Disepakati (D-37) |
| BR-022 | Setiap laporan Terverifikasi memiliki masa berlaku marker; masa berlaku awal mengikuti jenis bencana dengan durasi spesifik **Pending PD-24**; kedaluwarsa/pengakhiran marker tidak mengubah status verifikasi; laporan tetap tersimpan dan masuk Riwayat Bencana; soft delete laporan tidak menjeda masa berlaku marker; transisi Diproses→Terverifikasi memakai masa berlaku lama tanpa membuat masa berlaku baru. | Disepakati (D-40, D-45) |
| BR-023 | Balasan komentar boleh bertingkat tanpa batas; Warga hanya soft delete komentar sendiri; Admin dapat hard delete komentar beserta seluruh balasan atau memulihkan komentar yang di-soft-delete; pemulihan komentar induk memperlihatkan balasan yang sebelumnya aktif, tetapi balasan yang di-soft-delete sendiri tetap tersembunyi dan tidak dibatalkan status soft delete-nya; tanpa notifikasi khusus. | Disepakati (D-36, D-42) |
| BR-024 | Bookmark tetap tersimpan saat laporan di-soft-delete, muncul kembali saat laporan dipulihkan, dan terhapus bila laporan dihapus permanen. | Disepakati (D-38) |
| BR-025 | Peringatan cuaca BMKG menggunakan pop-up dengan pemicu sesuai D-35; pengirim wajib BMKG; integrasi tetap Pending sampai izin resmi diperoleh. | Disepakati; integrasi **Pending PD-01** |
| BR-026 | Seluruh data demo dibersihkan sebelum peluncuran resmi dan tidak boleh tercampur dengan laporan nyata masyarakat. | Disepakati (D-39) |
| BR-027 | Lokasi laporan Warga dan pin peta: Warga mengisi lokasi manual atau Gunakan Lokasi Saya; sistem menyimpan alamat serta latitude/longitude; koordinat menjadi dasar penempatan pin; pin publik hanya tampil untuk laporan Terverifikasi dengan marker aktif dan belum di-soft delete; jika geocoding gagal, alamat tetap dipertahankan dan tidak ada koordinat palsu/pin sembarangan. | Disepakati (D-55, PD-14 untuk penyedia) |
| BR-028 | Setiap tindakan Admin yang mengubah masa berlaku marker (menyetujui/menolak perpanjangan, memperpanjang atas inisiatif sendiri, mengakhiri lebih awal) wajib memiliki alasan yang tersimpan di riwayat marker. | Disepakati (D-41) |
| BR-029 | Pemulihan komentar induk oleh Admin memperlihatkan balasan yang sebelumnya aktif; balasan yang di-soft-delete sendiri oleh penulisnya tetap tersembunyi; pemulihan induk tidak membatalkan soft delete balasan. | Disepakati (D-42) |
| BR-030 | Komentar pada Riwayat Bencana dapat dibaca Pengunjung dan Warga, serta ditulis/dibalas oleh Warga yang login; hak akses dan aturan penghapusan mengikuti ketentuan komentar. | Disepakati (D-43) |
| BR-031 | Warga hanya dapat mengajukan perpanjangan saat marker aktif; Admin tetap boleh memproses permintaan menunggu setelah marker kedaluwarsa; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` lama dan memperbarui `marker_expires_at`. | Disepakati (D-44) |
| BR-032 | Soft delete laporan tidak menghentikan/menjeda masa berlaku marker; pemulihan laporan dengan marker kedaluwarsa masuk Riwayat Bencana tanpa reaktivasi; transisi Diproses→Terverifikasi memakai masa berlaku lama tanpa membuat masa berlaku baru. | Disepakati (D-45) |
| BR-033 | Pengajuan perpanjangan hanya oleh pemilik laporan Terverifikasi dengan marker aktif; maksimal satu permintaan aktif per laporan; Warga dapat membatalkan selama belum diputuskan Admin; setelah dibatalkan dapat mengajukan baru bila syarat terpenuhi; permintaan yang sudah diputuskan tidak dapat dibatalkan melalui mekanisme pembatalan Warga. | Disepakati (D-46, D-53) |
| BR-034 | Setiap pengajuan perpanjangan marker memberi notifikasi kepada seluruh akun Admin yang masih aktif. | Disepakati (D-47) |
| BR-035 | Activity Log disimpan maksimal satu tahun sejak dicatat dan dihapus permanen otomatis setelahnya; hanya dapat diakses Admin berwenang; mencatat jenis aktivitas, waktu, dan informasi audit; tidak menyimpan password/token/rahasia; saat akun Warga dihapus permanen, informasi Warga dianonimkan dan catatan non-identifying dipertahankan sampai retensi berakhir. | Disepakati (D-48, Final) |
| BR-036 | Tidak ada hard delete laporan oleh Admin sebagai tindakan pengelolaan rutin; hard delete laporan hanya terjadi sebagai bagian penghapusan permanen akun Warga; laporan soft-deleted tidak tampil di peta publik, daftar publik, daftar Warga, maupun Riwayat Bencana. | Disepakati (D-49) |
| BR-037 | Detail laporan publik Terverifikasi menampilkan tanggal berakhir dijadwalkan (`marker_expires_at`) dan waktu pengakhiran aktual (`marker_ended_at`) hanya bila diakhiri lebih awal; keduanya dibedakan. | Disepakati (D-50) |
| BR-038 | Riwayat marker dapat dilihat Admin untuk seluruh laporan dan Warga hanya untuk laporan miliknya sendiri; Warga tidak boleh mengakses riwayat marker laporan Warga lain melalui akses khusus riwayat marker. | Disepakati (D-51) |
| BR-039 | Peta Admin dapat menampilkan marker aktif dan marker kedaluwarsa; marker kedaluwarsa wajib memiliki tampilan visual berbeda. | Disepakati (D-52) |
| BR-040 | Pembatalan permintaan perpanjangan oleh Warga hanya dapat dilakukan selama belum diputuskan Admin dan dicatat pada riwayat permintaan/aktivitas. | Disepakati (D-53) |
| BR-041 | Riwayat permintaan perpanjangan mencatat identitas laporan, Warga pemohon, waktu pengajuan, status, waktu keputusan Admin, Admin pengambil keputusan, alasan keputusan, dan informasi pembatalan jika dibatalkan. | Disepakati (D-54) |

---

## 16. Traceability UR → FR

| UR | FR |
|---|---|
| UR-AUTH-001 | FR-AUTH-001 |
| UR-AUTH-002 | FR-AUTH-002 |
| UR-AUTH-003 | FR-AUTH-003 |
| UR-AUTH-004 | FR-AUTH-003, FR-AUTH-004 |
| UR-AUTH-005 | FR-AUTH-004 |
| UR-AUTH-006 | FR-AUTH-005 |
| UR-AUTH-007 | FR-AUTH-006 (Pending) |
| UR-AUTH-008 | FR-AUTH-007 |
| UR-PRF-001 | FR-PRF-001 |
| UR-PRF-002 | FR-PRF-002 |
| UR-REP-001 | FR-REP-001, FR-REP-002 |
| UR-REP-002 | FR-REP-002, FR-REP-004, FR-REP-005 |
| UR-REP-003 | FR-REP-003, FR-MAP-001 |
| UR-REP-004 | FR-REP-006, FR-REP-009 |
| UR-REP-005 | FR-REP-007 |
| UR-REP-006 | FR-REP-008, FR-REP-010 |
| UR-REP-007 | FR-BKM-001, FR-BKM-002 |
| UR-REP-008 | FR-REP-009 |
| UR-REP-009 | FR-REP-010, FR-CMT-007 |
| UR-REP-010 | FR-REP-011, FR-REP-014 |
| UR-REP-011 | FR-STS-003 |
| UR-REP-012 | FR-REP-013, FR-REP-014 |
| UR-REP-013 | FR-REP-012 |
| UR-CMT-001 | FR-CMT-001 |
| UR-CMT-002 | FR-CMT-002, FR-CMT-003 |
| UR-CMT-003 | FR-CMT-004 |
| UR-CMT-004 | FR-CMT-005 |
| UR-CMT-005 | FR-CMT-006 |
| UR-CMT-006 | FR-CMT-007 |
| UR-NTF-001 | FR-NTF-001, FR-NTF-002 |
| UR-NTF-002 | FR-NTF-002 |
| UR-NTF-003 | FR-NTF-003 |
| UR-NTF-004 | FR-NTF-004, FR-WTH-003 |
| UR-MAP-001 | FR-MAP-001 |
| UR-MAP-002 | FR-MAP-002 |
| UR-WTH-001 | FR-WTH-001, FR-WTH-002 (Pending) |
| UR-WTH-002 | FR-WTH-003 (Pending) |
| UR-ADM-001 | FR-ADM-001 |
| UR-ADM-002 | FR-ADM-002 |
| UR-ADM-003 | FR-ADM-003, FR-ADM-005 |
| UR-ADM-004 | FR-ADM-004 |
| UR-ADM-005 | FR-ADM-006, FR-STS-003 |
| UR-ADM-006 | FR-ADM-007 |
| UR-ADM-007 | FR-ADM-008 |
| UR-ADM-008 | FR-ADM-009 |
| UR-ADM-009 | FR-ADM-010 |
| UR-ADM-010 | FR-ADM-011, FR-ADM-012 |
| UR-USR-001 | FR-USR-001 |
| UR-USR-002 | FR-USR-002, FR-AUTH-007 |
| UR-USR-003 | FR-USR-003, FR-ADM-012 |
| UR-DASH-001 | FR-DASH-001 |
| UR-DASH-002 | FR-DASH-002 |

---

## 17. Hal yang Masih Pending

| ID | Terkait | Hal Pending | Dampak |
|---|---|---|---|
| PD-01 | FR-WTH-001, FR-WTH-002, FR-WTH-003, DR-WTH-001 | Izin API BMKG | Cuaca, peringatan, dan pop-up BMKG tidak diaktifkan produksi |
| PD-02 | Seluruh FR | DBMS dan hosting produksi | Implementasi data belum dapat dimulai |
| PD-03 | FR-AUTH-003, FR-AUTH-004, FR-AUTH-007, DR-SES-001 | Mekanisme sesi, kebijakan password, dan perlakuan sesi aktif akun nonaktif | Detail autentikasi dan sesi belum final |
| PD-04 | FR-AUTH-006, DR-SES-001 | Lupa password | Alur/tabel pemulihan belum final |
| PD-05 | FR-AUTH-005 | Provisioning dan batas operasional Admin | Dukungan multi-admin sudah disepakati; prosedur belum final |
| PD-11 | Seluruh NFR | Target kuantitatif NFR, SLA, ambang rate limit, cakupan uji | Kriteria uji dan SLA belum final |
| PD-12 | FR-USR-003, DR-LCY-001 | Retensi data lain, backup, dan pemulihan | Retensi Activity Log satu tahun dan anonimisasi sudah final (D-48); kebijakan backup, recovery, dan retensi data lain masih Pending |
| PD-14 | FR-MAP-001, FR-MAP-002, FR-REP-003 | Penyedia peta, geocoding, dan atribusi | Implementasi peta/geocoding belum final; tidak boleh mengklaim provider sebagai keputusan final |
| PD-21 | NFR-PRIV-004, NFR-COMPL-001 | Kajian kepatuhan UU PDP dan kebijakan kampus | Kewajiban privasi dan dasar pemrosesan data belum final; D-48 bukan klaim kepatuhan hukum |
| PD-22 | NFR-AVAIL-003 | Jendela pemeliharaan dan pemberitahuan gangguan | Prosedur operasional belum final |
| PD-23 | NFR-COMP-001 | Daftar versi browser dan perangkat final | Matriks kompatibilitas dan cakupan pengujian belum final |
| PD-24 | FR-REP-010, FR-REP-011, FR-ADM-009, FR-ADM-010, DR-REP-001 | Durasi spesifik masa berlaku awal marker per jenis bencana dan ketentuan durasi perpanjangan marker | Penentuan masa berlaku awal/perpanjangan belum dapat diimplementasikan final; tidak boleh mengarang angka |
| PD-25 | FR-ADM-007, FR-ADM-008, FR-NTF-001…003, DR-NTF-001 | Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan | Perilaku notifikasi pada laporan soft-deleted/dipulihkan belum final |
| PD-26 | FR-NTF-003, DR-NTF-001 | Penerima dan aturan pemicu rinci notifikasi aktivitas (pengiriman laporan, komentar, balasan) | Jenis event sudah diputuskan; pemetaan penerima/pemicu belum final; penerima notifikasi pengajuan perpanjangan sudah final (D-47) |
| PD-28 | FR-PRF-001, DR-USR-001 | Format dan ukuran foto profil Warga | Validasi foto profil belum final; tidak menggugurkan perubahan nama |

> **PD-07, PD-09, PD-20, PD-06, PD-08, PD-10, PD-13, PD-15, PD-16, PD-17, PD-18, PD-19, dan PD-27 telah ditutup.** PD-09 oleh D-22; PD-07 oleh D-27; PD-20 oleh D-28; PD-06 oleh D-31 (batas bukti laporan); PD-08 oleh D-33 (Diproses dapat dikembalikan ke Terverifikasi); PD-10 oleh D-34 (event notifikasi aktivitas); PD-13 oleh D-37 (aktivasi/nonaktivasi akun); PD-15 oleh D-39 (pembersihan data demo); PD-16 oleh D-38 (peta Admin seluruh status); PD-17 oleh D-36 (balasan bertingkat tanpa batas); PD-18 oleh D-33 (riwayat status dapat dilihat Admin dan Warga pemilik); PD-19 oleh D-36/D-38, dengan sisa sub-aspek notifikasi menjadi PD-25; dan PD-27 oleh D-42 (W-02: balasan yang di-soft-delete sendiri tetap tersembunyi saat komentar induk dipulihkan). Pemulihan laporan diatur FR-ADM-008.
>
> Aturan retensi Activity Log (D-48) tidak otomatis menyelesaikan PD-12 dan PD-21.

---

## 18. Kriteria Penerimaan Rilis Fungsional

| ID | Kriteria | Terkait |
|---|---|---|
| AC-FUN-001 | Seluruh FR Must berstatus Disepakati lulus uji, kecuali FR-WTH-001/002/003 yang tetap Pending sampai PD-01 | Semua; PD-01 |
| AC-FUN-002 | Tidak ada endpoint publik yang mengembalikan laporan non-`Terverifikasi` atau laporan dengan marker tidak aktif pada daftar/peta aktif | FR-REP-007, FR-REP-010, FR-MAP-001, FR-STS-002 |
| AC-FUN-003 | Penolakan tanpa alasan selalu gagal dan tidak mengubah status | FR-ADM-003 |
| AC-FUN-004 | Setiap perubahan status memiliki entri riwayat, termasuk transisi `Diproses`→`Terverifikasi`, dan riwayat dapat dilihat Admin serta Warga pemilik | FR-STS-001, FR-STS-003, DR-HIS-001 |
| AC-FUN-005 | Penghapusan akun Warga lulus uji cascade, memerlukan alasan wajib, tindakan Admin tercatat dalam log aktivitas, dan informasi Warga dalam Activity Log dianonimkan | FR-USR-003, DR-CAS-001, DR-LOG-001, FR-ADM-012 |
| AC-FUN-006 | Komentar tanpa login ditolak di server | FR-CMT-002 |
| AC-FUN-007 | Integrasi BMKG tidak aktif sebelum izin, termasuk pop-up | FR-WTH-001, FR-WTH-002, FR-WTH-003 |
| AC-FUN-008 | Seluruh requirement Pending tetap ditandai Pending pada dokumen 01–06 | Konsistensi dokumen |
| AC-FUN-009 | Soft delete laporan oleh Admin menyembunyikan laporan dari peta publik, daftar publik, daftar Warga, dan Riwayat Bencana tanpa mengubah status atau menghapus data, serta dapat dipulihkan Admin; tidak ada hard delete laporan rutin | FR-ADM-007, FR-ADM-008, D-49 |
| AC-FUN-010 | Warga hanya dapat soft delete komentarnya sendiri; komentar dan seluruh balasan di bawahnya disembunyikan dari publik, data tetap tersimpan | FR-CMT-004 |
| AC-FUN-011 | Admin dapat hard delete komentar beserta seluruh balasan turunannya | FR-CMT-005 |
| AC-FUN-012 | Tidak ada field, input, atau tampilan tingkat keparahan laporan | BR-015, D-22 |
| AC-FUN-013 | Warga tidak dapat menghapus laporan; permintaan hapus ditolak | FR-REP-009 |
| AC-FUN-014 | Laporan yang dipulihkan Admin kembali tampil sesuai status dan `deleted_at = NULL` | FR-ADM-008 |
| AC-FUN-015 | Bukti laporan memenuhi batas minimal 1 dan maksimal 5 file, maksimal 5 MB per file, foto JPG/JPEG/PNG, video MP4/MOV, durasi video maksimal 60 detik per file; pelanggaran ditolak di server | FR-REP-004, BR-006 |
| AC-FUN-016 | Marker aktif memenuhi syarat status `Terverifikasi`, belum di-soft delete, belum kedaluwarsa, dan belum diakhiri; kedaluwarsa menghilangkan marker dari peta aktif tanpa mengubah status dan menampilkan laporan di Riwayat Bencana; detail publik menampilkan `marker_expires_at` dan `marker_ended_at` hanya bila diakhiri lebih awal dengan pembedaan jelas | FR-REP-007, FR-REP-008, FR-REP-010, FR-MAP-001, FR-STS-002, D-50 |
| AC-FUN-017 | Pengajuan perpanjangan Warga tidak otomatis memperpanjang; seluruh Admin aktif menerima notifikasi; persetujuan wajib catatan kondisi terbaru dan alasan; penolakan dan pengakhiran lebih awal wajib alasan; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` lama dan memperbarui `marker_expires_at`; semua tindakan tercatat dalam riwayat pengelolaan marker | FR-REP-011, FR-REP-014, FR-ADM-009, FR-ADM-010, DR-MKR-001, DR-MER-001 |
| AC-FUN-018 | Akun nonaktif gagal login dengan pesan dinonaktifkan oleh Admin, tidak dapat membuat laporan/komentar, datanya tetap tersimpan, dan laporan Terverifikasinya tetap tampil publik selama marker aktif dan belum dihapus | FR-AUTH-007, FR-USR-002 |
| AC-FUN-019 | Notifikasi aktivitas mencakup pengiriman laporan, perubahan status, komentar, dan balasan; preferensi Warga menonaktifkan seluruh notifikasi termasuk pop-up BMKG; halaman informasi cuaca tetap menampilkan peringatan | FR-NTF-003, FR-NTF-004, FR-WTH-003 |
| AC-FUN-020 | Balasan komentar bertingkat tanpa batas; Admin dapat memulihkan komentar soft-deleted; pemulihan komentar utama memperlihatkan balasan yang sebelumnya aktif, tetapi balasan yang di-soft-delete sendiri tetap tersembunyi dan tidak dibatalkan status soft delete-nya; tidak ada notifikasi khusus saat pemulihan | FR-CMT-003, FR-CMT-006, D-42 |
| AC-FUN-021 | Peta Admin menampilkan seluruh status laporan yang belum dihapus dengan pembeda visual marker aktif dan kedaluwarsa; peta publik hanya laporan Terverifikasi aktif berkoordinat valid; bookmark tetap tersimpan saat soft delete, kembali saat dipulihkan, dan terhapus saat laporan dihapus permanen | FR-MAP-002, FR-MAP-001, FR-BKM-001, FR-BKM-002 |
| AC-FUN-022 | Data demo dibersihkan sebelum peluncuran resmi dan tidak tercampur dengan laporan nyata | FR-DASH-001, FR-DASH-002, BR-026 |
| AC-FUN-023 | Setiap tindakan Admin yang mengubah masa berlaku marker memiliki alasan tersimpan di riwayat marker dan dapat diperiksa melalui riwayat tersebut | FR-ADM-009, FR-ADM-010, D-41 |
| AC-FUN-024 | Pemulihan komentar induk tidak membatalkan soft delete balasan yang dihapus sendiri oleh penulisnya | FR-CMT-006, D-42 |
| AC-FUN-025 | Komentar pada Riwayat Bencana dapat dibaca Pengunjung dan Warga; Warga login dapat menulis dan membalas; hak akses dan aturan penghapusan berlaku sama | FR-CMT-007, D-43 |
| AC-FUN-026 | Persetujuan perpanjangan setelah marker kedaluwarsa mempertahankan `marker_starts_at` lama, memperbarui `marker_expires_at`, tidak mengatur ulang tanggal mulai, dan mencatat keputusan/alasan Admin | FR-ADM-010, D-44 |
| AC-FUN-027 | Soft delete laporan tidak menjeda masa berlaku marker; pemulihan laporan dengan marker kedaluwarsa masuk Riwayat Bencana tanpa reaktivasi; transisi Diproses→Terverifikasi memakai masa berlaku lama tanpa membuat masa berlaku baru | FR-REP-010, FR-ADM-004, FR-ADM-007, FR-ADM-008, D-45 |
| AC-FUN-028 | Hanya pemilik laporan Terverifikasi dengan marker aktif dapat mengajukan; maksimal satu permintaan aktif per laporan; Warga dapat membatalkan selama belum diputuskan Admin dan dapat mengajukan baru bila syarat terpenuhi; permintaan yang sudah diputuskan tidak dapat dibatalkan melalui pembatalan Warga | FR-REP-011, FR-REP-013, FR-REP-014, D-46, D-53 |
| AC-FUN-029 | Pengajuan perpanjangan marker memberi notifikasi kepada seluruh akun Admin aktif | FR-REP-011, FR-ADM-010, D-47 |
| AC-FUN-030 | Activity Log disimpan maksimal satu tahun, dihapus permanen otomatis setelahnya, dianonimkan untuk informasi Warga saat akun Warga dihapus permanen, hanya diakses Admin berwenang, dan tidak menyimpan password/token/rahasia | FR-ADM-012, FR-USR-003, D-48 |
| AC-FUN-031 | Tidak ada hard delete laporan oleh Admin sebagai tindakan rutin; hard delete laporan hanya terjadi melalui penghapusan permanen akun Warga | FR-ADM-007, FR-USR-003, D-49 |
| AC-FUN-032 | Riwayat marker dapat dilihat Admin untuk seluruh laporan dan Warga hanya untuk laporan miliknya; akses Warga ke riwayat marker laporan Warga lain ditolak | FR-REP-012, FR-ADM-011, D-51 |
| AC-FUN-033 | Peta Admin dapat menampilkan marker aktif dan marker kedaluwarsa dengan tampilan visual berbeda | FR-MAP-002, D-52 |
| AC-FUN-034 | Detail laporan publik Terverifikasi menampilkan `marker_expires_at` dan waktu pengakhiran aktual `marker_ended_at` hanya bila diakhiri lebih awal, dengan pembedaan yang jelas | FR-REP-008, D-50 |
| AC-FUN-035 | Alur lokasi laporan hingga pin peta: lokasi manual/Gunakan Lokasi Saya -> alamat/koordinat -> pemeriksaan Admin -> pin publik hanya untuk Terverifikasi dengan marker aktif dan belum soft delete -> pilih pin melihat detail; kegagalan geocoding mempertahankan alamat, tidak membuat koordinat palsu/pin sembarangan | FR-REP-003, FR-MAP-001, FR-MAP-002, D-55 |

---

## 19. Skenario Pengujian Wajib (v0.6)

| ID | Skenario | FR Terkait | Hasil yang Diharapkan |
|---|---|---|---|
| TS-01 | Pengajuan perpanjangan ketika marker aktif | FR-REP-011, FR-REP-014 | Pengajuan diterima, tercatat, notifikasi ke seluruh Admin aktif |
| TS-02 | Penolakan pengajuan oleh Admin | FR-ADM-010 | Status `ditolak`, alasan wajib tersimpan, riwayat marker tercatat |
| TS-03 | Persetujuan ketika marker masih aktif | FR-ADM-010 | `marker_expires_at` diperbarui, `marker_starts_at` tetap, alasan tersimpan |
| TS-04 | Persetujuan setelah marker kedaluwarsa | FR-ADM-010, D-44 | `marker_starts_at` tetap lama, `marker_expires_at` diperbarui, tanggal mulai tidak direset, keputusan/alasan tercatat |
| TS-05 | Permintaan dibatalkan Warga sebelum keputusan Admin | FR-REP-013 | Status `dibatalkan`, `cancelled_at` terisi, reviewer null, Warga dapat mengajukan baru bila syarat terpenuhi |
| TS-06 | Penolakan pembatalan setelah Admin memutuskan permintaan | FR-REP-013 | Pembatalan Warga ditolak; permintaan yang sudah diputuskan tidak dapat dibatalkan |
| TS-07 | Pengajuan duplikat saat permintaan lain masih aktif | FR-REP-014 | Pengajuan kedua ditolak; hanya satu permintaan aktif per laporan |
| TS-08 | Pengajuan oleh Warga yang bukan pemilik laporan | FR-REP-011, FR-REP-014 | Ditolak di server |
| TS-09 | Pengajuan ketika marker sudah kedaluwarsa | FR-REP-011, FR-REP-014 | Ditolak; W-06 tidak mengizinkan pengajuan baru saat marker tidak aktif |
| TS-10 | Pengakhiran marker lebih awal oleh Admin | FR-ADM-009, D-41 | `marker_ended_at` terisi, alasan wajib tersimpan, marker hilang dari peta publik, masuk Riwayat Bencana |
| TS-11 | Admin memperpanjang marker atas inisiatif sendiri | FR-ADM-009, D-41 | `marker_expires_at` diperbarui, alasan wajib tersimpan di riwayat marker |
| TS-12 | Laporan soft-delete ketika marker masih aktif | FR-ADM-007, D-45 | Laporan hilang dari peta/daftar/Riwayat; masa berlaku marker tetap berjalan (tidak dijeda) |
| TS-13 | Laporan dipulihkan setelah marker kedaluwarsa | FR-ADM-008, D-45 | `deleted_at` null, marker tetap kedaluwarsa, laporan masuk Riwayat Bencana, tidak muncul di peta aktif |
| TS-14 | Transisi Diproses menjadi Terverifikasi setelah marker kedaluwarsa | FR-ADM-004, D-45 | Status `Terverifikasi`, masa berlaku lama dipertahankan, laporan masuk Riwayat Bencana (tidak membuat masa berlaku baru) |
| TS-15 | Visibilitas komentar dan balasan di Riwayat Bencana | FR-CMT-007, D-43 | Pengunjung/Warga dapat membaca; Warga login dapat menulis dan membalas; hapus mengikuti ketentuan komentar |
| TS-16 | Pemulihan komentar induk dengan balasan yang sebelumnya di-soft-delete | FR-CMT-006, D-42 | Balasan yang sebelumnya aktif kembali terlihat; balasan yang di-soft-delete sendiri tetap tersembunyi; soft delete balasan tidak dibatalkan |
| TS-17 | Notifikasi kepada seluruh Admin aktif | FR-ADM-010, D-47 | Semua akun Admin aktif menerima notifikasi pengajuan, bukan hanya satu Admin/Admin yang login |
| TS-18 | Visibilitas riwayat marker antara Admin dan pemilik laporan | FR-REP-012, FR-ADM-011, D-51 | Admin melihat riwayat seluruh laporan; Warga melihat riwayat laporan sendiri; akses Warga lain ditolak |
| TS-19 | Informasi tanggal kedaluwarsa dan waktu pengakhiran aktual pada detail laporan | FR-REP-008, D-50 | `marker_expires_at` tampil; `marker_ended_at` hanya tampil bila diakhiri lebih awal; keduanya dibedakan |
| TS-20 | Retensi Activity Log satu tahun | FR-ADM-012, D-48 | Activity Log disimpan maksimal satu tahun sejak dicatat |
| TS-21 | Anonimisasi Activity Log saat akun Warga dihapus permanen | FR-USR-003, FR-ADM-012, D-48 | Informasi identitas Warga dianonimkan; actor Admin tetap tercatat; catatan non-identifying dipertahankan sampai retensi |
| TS-22 | Penghapusan Activity Log setelah melewati masa retensi | FR-ADM-012, D-48 | Log lebih dari satu tahun dihapus permanen secara otomatis |
