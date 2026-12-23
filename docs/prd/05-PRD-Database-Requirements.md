# 05 — PRD Database Requirements: SIAGA PLUS

> **Status dokumen:** Draft hasil penyelarasan **v0.6**. Belum final sampai diperiksa dan disetujui.
>
> Skema pada dokumen ini dirancang agar mendukung seluruh FR pada `03-PRD-Functional-Requirements.md`. **DBMS final belum ditetapkan (PD-02)**; contoh tipe data menggunakan PostgreSQL. Jika DBMS berubah, tipe data disesuaikan tanpa mengubah relasi dan aturan bisnis.

## Kontrol Dokumen

| Atribut | Nilai |
|---|---|
| ID Dokumen | PRD-SIAGA-05 |
| Versi | 0.6 (Draft) |
| Tanggal | 22 Desember 2026 |
| Status | Draft hasil penyelarasan v0.6 |
| Acuan | `01-PRD-Overview.md`, `03-PRD-Functional-Requirements.md` |
| Dokumen Terkait | `04-PRD-Non-Functional-Requirements.md`, `06-PRD-Implementation-Roadmap.md` |

## Riwayat Revisi

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1 | 13 Desember 2026 | Penyusunan awal skema data | Draft |
| 0.2 | 13 Desember 2026 | Penambahan kolom soft delete laporan/komentar; aturan hard delete Admin; cascade dan query diperbarui; penghapusan tingkat keparahan | Draft |
| 0.3 | 13 Desember 2026 | Penambahan aturan pemulihan laporan Admin; visibilitas balasan di bawah komentar terhapus; larangan hapus laporan Warga; penegasan cascade akun Warga | Draft |
| 0.4 | 13 Desember 2026 | Standardisasi status Pending; indeks/query arsip FR-ADM-008; filter dashboard; pemetaan PD-21 | Draft |
| 0.5 | 15 Desember 2026 | Penambahan kolom marker laporan, is_active/notifications_enabled, batas media D-31, tabel riwayat marker/pengajuan perpanjangan/log aktivitas, pemulihan komentar, peta Admin, bookmark, dan data demo | Draft |
| 0.6 | 22 Desember 2026 | Revisi v0.6: perluasan `marker_extension_requests` (status `dibatalkan`, `cancelled_at`, unique partial satu permintaan aktif, constraint reviewer/alasan/kelayakan), aksi `pembatalan_perpanjangan` pada riwayat marker, constraint alasan wajib (W-01), aturan pemulihan komentar (W-02), aturan marker pada soft delete/transisi status (W-04/W-05), Activity Log (`anonymized_at`, retensi satu tahun, penghapusan otomatis, akses, tanpa kredensial, W-08), larangan hard delete laporan rutin (W-09), detail waktu pengakhiran marker (W-10), riwayat marker/peta Admin, alur koordinat/geocoding/pin, constraint dan transaksi baru; PD-27 ditutup | Draft |

## 1. Prinsip Basis Data

1. Basis data relasional dengan transaksi ACID.
2. Seluruh data laporan, akun, komentar, bookmark, notifikasi, dan riwayat status disimpan di basis data; tidak ada data produksi yang hanya berada di `localStorage` atau memori.
3. Integritas dijaga melalui primary key, foreign key, unique constraint, check constraint, dan indeks.
4. Penghapusan akun Warga bersifat **hard delete** dengan cascade (D-17, D-26, D-32); alasan penghapusan wajib; tindakan Admin dicatat pada Activity Log; informasi yang dapat mengidentifikasi Warga dalam Activity Log dianonimkan dan catatan non-identifying dipertahankan sampai masa retensinya berakhir (D-48).
5. Penghapusan laporan oleh Admin memakai **soft delete** melalui `deleted_at`/`deleted_by`; status laporan tidak berubah dan laporan dapat dipulihkan dengan mengosongkan kedua kolom tersebut (D-23, D-29); tidak ada hard delete laporan sebagai tindakan pengelolaan rutin; hard delete laporan hanya terjadi sebagai bagian penghapusan permanen akun Warga (D-49); soft delete tidak menjeda masa berlaku marker (D-45).
6. Penghapusan komentar oleh Warga memakai **soft delete**; jika komentar induk dihapus, seluruh balasan di bawahnya disembunyikan dari tampilan publik tetapi datanya tetap tersimpan. Admin dapat memulihkan komentar yang di-soft-delete; pemulihan komentar induk memperlihatkan balasan yang sebelumnya aktif, tetapi balasan yang di-soft-delete sendiri oleh penulisnya tetap tersembunyi dan status soft delete-nya tidak dibatalkan (D-42); penghapusan komentar oleh Admin memakai **hard delete** beserta seluruh balasan (D-24, D-25, D-28, D-36).
7. Warga tidak memiliki operasi penghapusan laporan; hanya Admin yang dapat melakukan soft delete dan pemulihan (D-27).
8. Waktu disimpan dalam UTC (`timestamptz`) dan ditampilkan WITA.
9. Koordinat disimpan sebagai `NULL` bila tidak tersedia; bukan `0`.
10. Akses basis data hanya dari server dengan hak minimum; tidak ada kredensial di client.
11. Seluruh perubahan skema memakai migrasi berversi (DR-MIG-001).
12. Akun Warga memiliki status aktif/nonaktif; data akun nonaktif tetap tersimpan; akun nonaktif tidak dapat login, membuat laporan, atau menulis komentar (D-37).
13. Setiap laporan Terverifikasi memiliki masa berlaku marker di peta publik; durasi spesifik per jenis bencana **Pending PD-24**; kedaluwarsa tidak mengubah status verifikasi (D-40).
14. Bukti laporan memenuhi batas D-31: maksimal 5 file per laporan, maksimal 5 MB per file, foto JPG/JPEG/PNG, video MP4/MOV, durasi video maksimal 60 detik per file.
15. Data demo dibersihkan sebelum peluncuran resmi dan tidak dicampur dengan laporan nyata masyarakat (D-39).
16. Activity Log disimpan maksimal satu tahun sejak aktivitas dicatat, dihapus permanen otomatis setelahnya, hanya dapat diakses Admin berwenang, tidak menyimpan password/token/rahasia, dan dianonimkan untuk informasi Warga saat akun Warga dihapus permanen (D-48).
17. Pengajuan perpanjangan marker dibatasi maksimal satu permintaan aktif (`status = 'menunggu'`) per laporan; Warga pemohon harus pemilik laporan; Warga dapat membatalkan selama belum diputuskan Admin (D-46, D-53).
18. Koordinat latitude/longitude menjadi dasar penempatan pin peta; kegagalan geocoding lokasi manual tidak boleh membuat koordinat palsu, alamat tetap disimpan (D-55, PD-14).

### 1.1 Rekomendasi DBMS (Pending PD-02)

| Opsi | Kelebihan | Catatan |
|---|---|---|
| PostgreSQL 16+ | Dukungan constraint, enum, JSONB, transaksi, dan indeks yang lengkap | **Rekomendasi awal**, belum disetujui |
| MySQL/MariaDB | Umum digunakan | Perlu penyesuaian enum/JSON |
| DBMS lain | Mengikuti kebijakan kampus/BPBD | Belum dievaluasi |

**Status:** **Pending — menunggu konfirmasi (PD-02)**. Pemilihan final tidak boleh dianggap telah disetujui.

---

## 2. Enumerasi

| Enum | Nilai | Keterangan |
|---|---|---|
| `user_role` | `warga`, `admin` | Pengunjung bukan baris pengguna |
| `report_type` | `banjir`, `kebakaran`, `longsor` | Sesuai D-04 |
| `report_status` | `menunggu_verifikasi`, `terverifikasi`, `ditolak`, `diproses` | Sesuai D-07; `diproses` dapat kembali ke `terverifikasi` |
| `media_type` | `foto`, `video` | Bukti media laporan |
| `notification_type` | `pengiriman_laporan`, `perubahan_status_laporan`, `komentar`, `balasan`, `pengajuan_perpanjangan_marker` | Sesuai D-34 dan D-40; penerima rinci aktivitas **Pending PD-26** |
| `marker_action` | `penetapan_awal`, `pengajuan_perpanjangan`, `persetujuan_perpanjangan`, `penolakan_perpanjangan`, `pembatalan_perpanjangan`, `perpanjangan_admin`, `pengakhiran_lebih_awal` | Riwayat pengelolaan marker (D-40, D-41, D-44, D-53) |
| `extension_request_status` | `menunggu`, `disetujui`, `ditolak`, `dibatalkan` | Status pengajuan perpanjangan marker; `dibatalkan` oleh Warga sebelum keputusan Admin (D-46, D-53) |

Nilai enum pada API/UI ditampilkan dalam bentuk yang disepakati: `Banjir`, `Kebakaran`, `Longsor`, `Menunggu Verifikasi`, `Terverifikasi`, `Diproses`, `Ditolak`.

---

## 3. Tabel Inti

### 3.1 DR-USR-001 — `users`

Menyimpan akun Warga dan Admin. Mendukung lebih dari satu Admin (D-02).

| Kolom | Tipe | Null | Default | Constraint / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | Tidak | `gen_random_uuid()` | Primary key |
| `role` | `user_role` | Tidak | — | Hanya `warga` atau `admin` |
| `name` | `varchar(120)` | Tidak | — | Nama tampilan |
| `email` | `varchar(255)` | Tidak | — | Unik; disimpan huruf kecil; tidak dapat diubah Warga |
| `password_hash` | `text` | Tidak | — | Hash Argon2id/bcrypt; tidak pernah teks biasa |
| `photo_url` | `text` | Ya | `NULL` | Foto profil |
| `is_active` | `boolean` | Tidak | `true` | Status aktif akun Warga; akun nonaktif tidak dapat login/aksi tulis (D-37) |
| `notifications_enabled` | `boolean` | Tidak | `true` | Preferensi Warga mengaktifkan/menonaktifkan seluruh notifikasi termasuk pop-up BMKG (D-34) |
| `created_at` | `timestamptz` | Tidak | `now()` | — |
| `updated_at` | `timestamptz` | Tidak | `now()` | Diperbarui aplikasi |

**Constraint:**

- `UNIQUE (email)`.
- `CHECK (email = lower(email))` atau normalisasi di aplikasi.
- `CHECK (role IN ('warga','admin'))` melalui enum.
- Tidak ada kolom yang membatasi jumlah Admin.

**Kolom kondisional (belum termasuk inti):**

- `last_login_at timestamptz` — jika dibutuhkan audit; **Pending**.

**Catatan:**

- Akun nonaktif tetap menyimpan seluruh datanya; laporan Terverifikasi miliknya tetap tampil publik selama marker aktif dan belum dihapus (D-37).
- Penghapusan akun Warga adalah hard delete; Activity Log Admin tetap tersimpan pada `activity_logs`, tetapi informasi yang dapat mengidentifikasi Warga dianonimkan dan catatan non-identifying dipertahankan sampai retensi satu tahun berakhir lalu dihapus permanen otomatis (D-48).

### 3.2 DR-SES-001 — `sessions` (Kondisional, PD-03)

Digunakan hanya jika mekanisme autentikasi memilih sesi server-side.

| Kolom | Tipe | Null | Keterangan |
|---|---|---|---|
| `id` | `uuid` | Tidak | Primary key |
| `user_id` | `uuid` | Tidak | FK `users(id)` ON DELETE CASCADE |
| `token_hash` | `text` | Tidak | Unik |
| `expires_at` | `timestamptz` | Tidak | Masa berlaku |
| `created_at` | `timestamptz` | Tidak | — |
| `last_seen_at` | `timestamptz` | Ya | — |
| `ip_address` | `inet` | Ya | Opsional; kebijakan privasi |
| `user_agent` | `text` | Ya | Opsional |

**Status:** **Pending PD-03**. Jika memakai token stateless, tabel ini tidak dibuat.

### 3.3 DR-REP-001 — `reports`

| Kolom | Tipe | Null | Default | Constraint / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | Tidak | `gen_random_uuid()` | Primary key |
| `user_id` | `uuid` | Tidak | — | FK `users(id)` ON DELETE **CASCADE** |
| `type` | `report_type` | Tidak | — | `banjir`/`kebakaran`/`longsor` |
| `description` | `text` | Tidak | — | Wajib tidak kosong |
| `location_text` | `varchar(255)` | Tidak | — | Lokasi manual/GPS |
| `address` | `text` | Ya | `NULL` | Alamat hasil reverse geocoding |
| `latitude` | `numeric(9,6)` | Ya | `NULL` | -90…90 |
| `longitude` | `numeric(9,6)` | Ya | `NULL` | -180…180 |
| `status` | `report_status` | Tidak | `menunggu_verifikasi` | Status laporan |
| `rejection_reason` | `text` | Ya | `NULL` | Wajib jika `status = 'ditolak'` |
| `reviewed_by` | `uuid` | Ya | `NULL` | FK `users(id)` ON DELETE RESTRICT |
| `reviewed_at` | `timestamptz` | Ya | `NULL` | Waktu verifikasi/penolakan |
| `processed_at` | `timestamptz` | Ya | `NULL` | Waktu Ditandai Diproses |
| `incident_at` | `timestamptz` | Tidak | — | Waktu kejadian dari Warga |
| `created_at` | `timestamptz` | Tidak | `now()` | Waktu pengiriman dari server |
| `updated_at` | `timestamptz` | Tidak | `now()` | Diperbarui aplikasi |
| `deleted_at` | `timestamptz` | Ya | `NULL` | Soft delete oleh Admin |
| `deleted_by` | `uuid` | Ya | `NULL` | FK `users(id)` ON DELETE RESTRICT; Admin yang menghapus |
| `marker_starts_at` | `timestamptz` | Ya | `NULL` | Tanggal mulai penayangan marker publik |
| `marker_expires_at` | `timestamptz` | Ya | `NULL` | Tanggal berakhir masa berlaku marker; durasi awal **Pending PD-24** |
| `marker_ended_at` | `timestamptz` | Ya | `NULL` | Waktu penayangan diakhiri lebih awal oleh Admin |

**Constraint:**

1. `CHECK (latitude IS NULL OR latitude BETWEEN -90 AND 90)`.
2. `CHECK (longitude IS NULL OR longitude BETWEEN -180 AND 180)`.
3. `CHECK ((latitude IS NULL) = (longitude IS NULL))` — koordinat harus berpasangan.
4. `CHECK (status <> 'ditolak' OR (rejection_reason IS NOT NULL AND length(trim(rejection_reason)) > 0))`.
5. `CHECK (status NOT IN ('terverifikasi','ditolak','diproses') OR (reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL))`.
6. `CHECK (status <> 'diproses' OR processed_at IS NOT NULL)`.
7. `CHECK (incident_at <= created_at)` divalidasi di aplikasi; constraint dapat ditambahkan jika tidak mengganggu impor data.
8. `CHECK ((deleted_at IS NULL) = (deleted_by IS NULL))` — penanda soft delete harus berpasangan.
9. `CHECK (marker_starts_at IS NULL OR marker_expires_at IS NOT NULL)`.
10. `CHECK (marker_expires_at IS NULL OR marker_starts_at IS NULL OR marker_expires_at > marker_starts_at)`.
11. `CHECK (marker_ended_at IS NULL OR marker_starts_at IS NULL OR marker_ended_at >= marker_starts_at)`.

**Catatan:**

- `reviewed_by` menyimpan Admin yang melakukan verifikasi/penolakan terakhir.
- Riwayat lengkap setiap transisi disimpan pada `report_status_history`.
- Soft delete laporan dilakukan Admin dengan mengisi `deleted_at`/`deleted_by`; **status tidak berubah** dan soft delete bukan status kelima (FR-ADM-007); tidak ada hard delete laporan sebagai tindakan pengelolaan rutin (D-49).
- Pemulihan laporan dilakukan Admin dengan mengosongkan `deleted_at`/`deleted_by`; status tidak berubah (FR-ADM-008, D-29).
- Warga **tidak memiliki operasi penghapusan laporan** (FR-REP-009, D-27).
- Tingkat keparahan **tidak dimiliki sistem** (D-22); tidak ada kolomnya.
- Masa berlaku awal marker ditetapkan berdasarkan `type` saat laporan diverifikasi; angka durasi spesifik per jenis mengikuti **PD-24** dan tidak boleh diisi dengan angka karangan sebelum diputuskan.
- Marker aktif = `status = 'terverifikasi'`, `deleted_at IS NULL`, `marker_starts_at IS NOT NULL`, `marker_expires_at > now()`, dan `marker_ended_at IS NULL`.
- Marker kedaluwarsa = `status = 'terverifikasi'`, `deleted_at IS NULL`, `marker_starts_at IS NOT NULL`, `marker_expires_at <= now()`, `marker_ended_at IS NULL`; tampil di Riwayat Bencana, tidak di peta publik; dapat dibedakan secara visual pada peta Admin (D-52).
- Marker diakhiri lebih awal = `marker_ended_at IS NOT NULL`; `marker_starts_at`/`marker_expires_at` tidak berubah; tampil di Riwayat Bencana.
- Kedaluwarsa atau pengakhiran marker tidak mengubah `status`; laporan tetap tersimpan dan masuk tampilan Riwayat Bencana.
- Transisi `Diproses`→`Terverifikasi` memakai masa berlaku marker lama dan tidak membuat masa berlaku baru otomatis; field `marker_starts_at`, `marker_expires_at`, `marker_ended_at` tidak diubah (D-45).
- Soft delete laporan tidak menghentikan/menjeda perhitungan masa berlaku marker; jika `marker_expires_at` lewat selama `deleted_at` terisi, saat laporan dipulihkan (`deleted_at = NULL`) laporan berada di Riwayat Bencana dan marker tidak diaktifkan kembali (D-45).
- Jika pengajuan perpanjangan disetujui setelah marker kedaluwarsa: `marker_starts_at` tetap tanggal mulai lama, `marker_expires_at` diperbarui sesuai tanggal akhir baru yang disetujui, dan `marker_ended_at` tetap `NULL` (D-44).
- Detail laporan publik menampilkan `marker_expires_at` dan menampilkan `marker_ended_at` hanya bila marker diakhiri lebih awal; keduanya dibedakan (D-50).
- Lokasi: `location_text` adalah lokasi manual/GPS; `address` menyimpan alamat (hasil reverse geocoding atau input manual); `latitude`/`longitude` menjadi dasar penempatan pin peta. Jika geocoding gagal/tidak tersedia, `address`/`location_text` tetap disimpan dan `latitude`/`longitude` tetap `NULL`; tidak ada koordinat palsu (D-55).
- Perpanjangan/pengakhiran marker dicatat pada `report_marker_history`; pengajuan Warga, pembatalan, dan keputusan pada `marker_extension_requests`.

### 3.4 DR-MED-001 — `report_media`

Mendukung bukti foto/video (FR-REP-004).

| Kolom | Tipe | Null | Default | Constraint / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | Tidak | `gen_random_uuid()` | Primary key |
| `report_id` | `uuid` | Tidak | — | FK `reports(id)` ON DELETE **CASCADE** |
| `media_type` | `media_type` | Tidak | — | `foto`/`video` |
| `file_url` | `text` | Tidak | — | URL/path penyimpanan objek |
| `mime_type` | `varchar(100)` | Tidak | — | Hasil validasi server; foto `image/jpeg`/`image/png`, video `video/mp4`/`video/quicktime` |
| `size_bytes` | `bigint` | Tidak | — | `CHECK (size_bytes > 0 AND size_bytes <= 5242880)` |
| `duration_seconds` | `integer` | Ya | `NULL` | Wajib untuk video; `CHECK (duration_seconds IS NULL OR duration_seconds BETWEEN 1 AND 60)` |
| `created_at` | `timestamptz` | Tidak | `now()` | — |

**Aturan:**

- Minimal satu dan maksimal 5 media per laporan divalidasi pada transaksi pembuatan laporan.
- Batas format/ukuran/durasi/jumlah sesuai D-31: maksimal 5 file, maksimal 5 MB per file, foto JPG/JPEG/PNG, video MP4/MOV, durasi video maksimal 60 detik per file.
- Foto wajib `duration_seconds IS NULL`; video wajib `duration_seconds IS NOT NULL` sesuai validasi aplikasi/trigger.
- Berkas fisik tidak disimpan di kolom basis data.

### 3.5 DR-HIS-001 — `report_status_history`

Wajib mencatat setiap transisi status (FR-STS-001, NFR-OBS-003).

| Kolom | Tipe | Null | Keterangan |
|---|---|---|---|
| `id` | `uuid` | Tidak | Primary key |
| `report_id` | `uuid` | Tidak | FK `reports(id)` ON DELETE **CASCADE** |
| `from_status` | `report_status` | Ya | `NULL` saat pembuatan laporan |
| `to_status` | `report_status` | Tidak | Status baru |
| `changed_by` | `uuid` | Ya | FK `users(id)` ON DELETE **RESTRICT** |
| `reason` | `text` | Ya | Wajib untuk `to_status = 'ditolak'` |
| `created_at` | `timestamptz` | Tidak | Waktu transisi |

**Constraint:**

1. `CHECK (from_status IS NULL OR from_status <> to_status)`.
2. `CHECK (to_status <> 'ditolak' OR (reason IS NOT NULL AND length(trim(reason)) > 0))`.
3. `changed_by` untuk transisi Admin; `NULL` hanya untuk pembuatan laporan.

### 3.6 DR-CMT-001 — `comments`

Mendukung komentar, balasan bertingkat tanpa batas, soft delete Warga, pemulihan dan hard delete Admin (FR-CMT-001…006).

| Kolom | Tipe | Null | Keterangan |
|---|---|---|---|
| `id` | `uuid` | Tidak | Primary key |
| `report_id` | `uuid` | Tidak | FK `reports(id)` ON DELETE **CASCADE** |
| `user_id` | `uuid` | Tidak | FK `users(id)` ON DELETE **CASCADE** |
| `parent_id` | `uuid` | Ya | FK `comments(id)` ON DELETE **CASCADE** |
| `body` | `text` | Tidak | Wajib tidak kosong |
| `created_at` | `timestamptz` | Tidak | — |
| `updated_at` | `timestamptz` | Tidak | — |
| `deleted_at` | `timestamptz` | Ya | Soft delete oleh Warga |
| `deleted_by` | `uuid` | Ya | FK `users(id)` ON DELETE SET NULL; Warga yang menghapus |

**Constraint:**

1. `CHECK (parent_id IS NULL OR parent_id <> id)`.
2. `CHECK (length(trim(body)) > 0)`.
3. Komentar induk wajib berada pada `report_id` yang sama — ditegakkan trigger/aplikasi.
4. Balasan komentar boleh bertingkat tanpa batas (D-36); siklus ancestor dicegah aplikasi/trigger.
5. `CHECK ((deleted_at IS NULL) = (deleted_by IS NULL))` — penanda soft delete harus berpasangan.
6. Warga hanya boleh mengisi `deleted_at`/`deleted_by` untuk komentarnya sendiri; Admin dapat memulihkan komentar dengan mengosongkan kedua kolom tersebut (FR-CMT-006), dan Admin menghapus komentar memakai `DELETE` baris (FR-CMT-005).
7. `DELETE` komentar oleh Admin memakai cascade `parent_id` sehingga seluruh balasan turunannya terhapus.
8. Visibilitas publik komentar: `deleted_at IS NULL` **dan** tidak memiliki ancestor dengan `deleted_at` non-null. Balasan di bawah komentar induk yang di-soft delete disembunyikan dari publik, tetapi tetap tersimpan (D-28). Pemulihan komentar induk oleh Admin memperlihatkan kembali balasan yang sebelumnya aktif; balasan yang secara mandiri telah di-soft-delete oleh penulisnya tetap tersembunyi karena `deleted_at`-nya sendiri tidak diubah, dan pemulihan induk tidak membatalkan status soft delete balasan (D-42, W-02). **PD-27 telah ditutup.**
9. Edit dan moderasi selain penghapusan/pemulihan **di luar ruang lingkup**; pemulihan komentar tidak mengirim notifikasi khusus (D-36).
10. Komentar pada halaman Riwayat Bencana mengikuti aturan tabel ini dan aturan akses komentar yang sama; Riwayat Bencana tidak menonaktifkan komentar (D-43).

### 3.7 DR-SAV-001 — `saved_reports`

Bookmark Warga (FR-BKM-001…002).

| Kolom | Tipe | Null | Keterangan |
|---|---|---|---|
| `user_id` | `uuid` | Tidak | FK `users(id)` ON DELETE **CASCADE** |
| `report_id` | `uuid` | Tidak | FK `reports(id)` ON DELETE **CASCADE** |
| `created_at` | `timestamptz` | Tidak | — |

**Constraint:** `PRIMARY KEY (user_id, report_id)` sehingga bookmark idempoten.

### 3.8 DR-NTF-001 — `notifications`

Notifikasi in-app (FR-NTF-001…004).

| Kolom | Tipe | Null | Default | Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | Tidak | `gen_random_uuid()` | Primary key |
| `user_id` | `uuid` | Tidak | — | FK `users(id)` ON DELETE **CASCADE**; penerima |
| `type` | `notification_type` | Tidak | — | `pengiriman_laporan`, `perubahan_status_laporan`, `komentar`, `balasan`, `pengajuan_perpanjangan_marker` |
| `title` | `varchar(150)` | Tidak | — | — |
| `body` | `text` | Tidak | — | — |
| `report_id` | `uuid` | Ya | `NULL` | FK `reports(id)` ON DELETE **CASCADE** |
| `is_read` | `boolean` | Tidak | `false` | Status baca |
| `created_at` | `timestamptz` | Tidak | `now()` | — |
| `read_at` | `timestamptz` | Ya | `NULL` | Diisi saat ditandai dibaca |

**Constraint:** `CHECK ((is_read = false AND read_at IS NULL) OR (is_read = true AND read_at IS NOT NULL))`.

**Catatan:**

- Jenis event mengikuti D-34 dan D-40; penerima dan aturan pemicu rinci untuk pengiriman laporan, komentar, dan balasan mengikuti **PD-26**.
- Preferensi Warga `notifications_enabled` pada `users` mematikan seluruh notifikasi dan pop-up BMKG; halaman informasi cuaca tetap dapat menampilkan peringatan BMKG.
- Notifikasi terkait laporan mengikuti perilaku soft delete/pemulihan laporan sesuai **PD-25**.
- Pop-up BMKG tidak disimpan sebagai notifikasi aktivitas; integrasi BMKG mengikuti PD-01.

### 3.9 DR-MKR-001 — `report_marker_history`

Riwayat pengelolaan marker bencana (FR-REP-010, FR-REP-011, FR-ADM-009, FR-ADM-010, D-40).

| Kolom | Tipe | Null | Default | Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | Tidak | `gen_random_uuid()` | Primary key |
| `report_id` | `uuid` | Tidak | — | FK `reports(id)` ON DELETE **CASCADE** |
| `action` | `marker_action` | Tidak | — | Jenis tindakan marker |
| `actor_id` | `uuid` | Ya | `NULL` | FK `users(id)` ON DELETE SET NULL; Admin/Warga pelaku; `NULL` untuk sistem |
| `note` | `text` | Ya | `NULL` | Catatan kondisi terbaru/alasan; wajib untuk persetujuan perpanjangan, penolakan, dan pengakhiran lebih awal |
| `previous_expires_at` | `timestamptz` | Ya | `NULL` | Tanggal berakhir sebelum tindakan |
| `new_expires_at` | `timestamptz` | Ya | `NULL` | Tanggal berakhir sesudah tindakan |
| `created_at` | `timestamptz` | Tidak | `now()` | Waktu tindakan |

**Constraint:**

1. `CHECK (action NOT IN ('persetujuan_perpanjangan','penolakan_perpanjangan','perpanjangan_admin','pengakhiran_lebih_awal') OR (note IS NOT NULL AND length(trim(note)) > 0))` — D-41 (W-01): alasan wajib untuk menyetujui/menolak perpanjangan, memperpanjang atas inisiatif Admin, dan mengakhiri lebih awal.
2. Riwayat wajib dibuat untuk setiap tindakan perpanjangan, penolakan, pembatalan, dan pengakhiran penayangan (D-40, D-41, D-44, D-53).
3. `previous_expires_at`/`new_expires_at` mencatat tanggal berakhir sebelum/sesudah tindakan bila relevan.
4. `actor_id` dapat menunjuk Admin (tindakan Admin) atau Warga (pengajuan/pembatalan); `NULL` untuk sistem.
5. Visibilitas riwayat: Admin dapat melihat riwayat marker seluruh laporan; Warga hanya untuk laporan miliknya sendiri (D-51); query dibatasi di server.
6. Untuk `persetujuan_perpanjangan` setelah marker kedaluwarsa: tetap mempertahankan `marker_starts_at` lama dan mencatat `previous_expires_at`/`new_expires_at` sesuai D-44.

### 3.10 DR-MER-001 — `marker_extension_requests`

Pengajuan perpanjangan marker oleh Warga (FR-REP-011, FR-REP-013, FR-REP-014, FR-ADM-010, D-40, D-44, D-46, D-53, D-54).

| Kolom | Tipe | Null | Default | Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | Tidak | `gen_random_uuid()` | Primary key |
| `report_id` | `uuid` | Tidak | — | FK `reports(id)` ON DELETE **CASCADE** |
| `requested_by` | `uuid` | Tidak | — | FK `users(id)` ON DELETE **CASCADE**; Warga pemilik laporan |
| `condition_info` | `text` | Tidak | — | Informasi kondisi terbaru; wajib tidak kosong |
| `status` | `extension_request_status` | Tidak | `menunggu` | Status pengajuan: `menunggu`, `disetujui`, `ditolak`, `dibatalkan` |
| `reviewed_by` | `uuid` | Ya | `NULL` | FK `users(id)` ON DELETE RESTRICT; Admin peninjau; kosong sebelum keputusan |
| `reviewed_at` | `timestamptz` | Ya | `NULL` | Waktu keputusan; kosong sebelum keputusan |
| `admin_note` | `text` | Ya | `NULL` | Catatan kondisi terbaru sekaligus alasan persetujuan (D-41, D-44) |
| `rejection_reason` | `text` | Ya | `NULL` | Alasan saat menolak (D-41) |
| `cancelled_at` | `timestamptz` | Ya | `NULL` | Waktu pembatalan oleh Warga saat status masih `menunggu` (D-53) |
| `created_at` | `timestamptz` | Tidak | `now()` | Waktu pengajuan |
| `updated_at` | `timestamptz` | Tidak | `now()` | Diperbarui aplikasi |

**Constraint:**

1. `CHECK (length(trim(condition_info)) > 0)`.
2. `CHECK (status <> 'disetujui' OR (admin_note IS NOT NULL AND length(trim(admin_note)) > 0))`.
3. `CHECK (status <> 'ditolak' OR (rejection_reason IS NOT NULL AND length(trim(rejection_reason)) > 0))`.
4. `CHECK (status NOT IN ('menunggu','dibatalkan') OR (reviewed_by IS NULL AND reviewed_at IS NULL))` — field reviewer dan waktu keputusan wajib kosong sebelum Admin memutuskan (Saran Audit 2).
5. `CHECK (status IN ('menunggu','dibatalkan') OR (reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL))` — status yang sudah diputuskan wajib memiliki reviewer dan waktu keputusan.
6. `CHECK ((status = 'dibatalkan') = (cancelled_at IS NOT NULL))` — `cancelled_at` hanya terisi untuk status `dibatalkan`.
7. `CHECK (status <> 'dibatalkan' OR (reviewed_by IS NULL AND reviewed_at IS NULL AND admin_note IS NULL AND rejection_reason IS NULL))` — pembatalan Warga tidak memiliki keputusan Admin.
8. `UNIQUE (report_id) WHERE status = 'menunggu'` (partial unique index) — satu laporan hanya boleh mempunyai satu permintaan perpanjangan aktif; permintaan yang disetujui, ditolak, atau dibatalkan tidak dianggap aktif.
9. `requested_by = reports.user_id` (pemohon harus pemilik laporan) ditegakkan trigger/aplikasi.
10. Pengajuan hanya dapat dibuat saat laporan `Terverifikasi` dan marker masih aktif; ditegakkan validasi aplikasi/trigger (D-46).
11. Pembatalan hanya boleh dilakukan Warga pemohon ketika status masih `menunggu`; permintaan yang sudah diputuskan Admin tidak dapat dibatalkan melalui mekanisme ini (D-46, D-53).
12. Setelah dibatalkan, Warga dapat mengajukan permintaan baru bila laporan masih memenuhi syarat pengajuan (D-46).
13. Notifikasi pengajuan dikirim ke seluruh akun Admin aktif (D-47) melalui aplikasi/pemicu notifikasi.

**Catatan:**

- Pengajuan tidak otomatis memperpanjang; keputusan Admin diatur FR-ADM-010 dan riwayat marker pada DR-MKR-001.
- Riwayat permintaan memuat identitas laporan, Warga pemohon, waktu pengajuan, status, waktu keputusan Admin, Admin pengambil keputusan, alasan keputusan, dan informasi pembatalan (`cancelled_at`) jika dibatalkan Warga (D-54).
- Persetujuan setelah marker kedaluwarsa (D-44): `reports.marker_starts_at` tetap; `reports.marker_expires_at` diperbarui; `report_marker_history` mencatat `persetujuan_perpanjangan` dengan alasan dan `previous_expires_at`/`new_expires_at`.

### 3.11 DR-LOG-001 — `activity_logs`

Log aktivitas Admin (NFR-OBS-003, NFR-OBS-004, FR-ADM-012, D-32, D-37, D-40, D-48).

| Kolom | Tipe | Null | Default | Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | Tidak | `gen_random_uuid()` | Primary key |
| `actor_id` | `uuid` | Ya | `NULL` | FK `users(id)` ON DELETE **SET NULL**; Admin pelaku; jika suatu saat Warga tercatat sebagai pelaku, nilainya dinull-kan saat anonimisasi |
| `action` | `varchar(100)` | Tidak | — | Jenis aksi Admin |
| `target_type` | `varchar(50)` | Tidak | — | Jenis target (misalnya `warga`, `laporan`, `komentar`, `marker`) |
| `target_id` | `uuid` | Ya | `NULL` | ID target; tanpa FK agar tetap tersimpan setelah target dihapus; di-set `NULL` saat anonimisasi Warga |
| `reason` | `text` | Ya | `NULL` | Alasan; wajib untuk penghapusan akun Warga; konten yang mengidentifikasi Warga disaring saat anonimisasi |
| `metadata` | `jsonb` | Ya | `NULL` | Data tambahan audit; tidak boleh memuat password/token/rahasia; informasi identitas Warga disaring saat anonimisasi |
| `anonymized_at` | `timestamptz` | Ya | `NULL` | Waktu informasi yang dapat mengidentifikasi Warga dianonimkan (D-48) |
| `created_at` | `timestamptz` | Tidak | `now()` | Waktu aktivitas; dasar perhitungan retensi satu tahun |

**Catatan dan aturan (D-48 — Final):**

1. Activity Log disimpan maksimal satu tahun sejak `created_at`; setelah melewati masa penyimpanan satu tahun, log dihapus secara permanen dan otomatis (misalnya job terjadwal `DELETE FROM activity_logs WHERE created_at < now() - interval '1 year'`).
2. Saat akun Warga dihapus permanen: informasi yang dapat mengidentifikasi Warga dianonimkan (misalnya `target_id` untuk target warga di-set `NULL`; `metadata`/`reason` disaring dari nama, email, atau identitas lain), dan `anonymized_at` diisi; catatan yang sudah tidak mengidentifikasi Warga dipertahankan sampai masa retensinya berakhir.
3. `actor_id` Admin yang melakukan tindakan tetap tersimpan untuk kebutuhan audit; jika ada entri dengan pelaku Warga, `actor_id` dinull-kan saat anonimisasi.
4. Activity Log hanya dapat diakses Admin yang berwenang; tidak diekspos ke publik/Warga.
5. Activity Log mencatat jenis aktivitas (`action`), waktu kejadian (`created_at`), dan informasi yang diperlukan untuk audit (`target_type`, `target_id`, `reason`, `metadata`).
6. Password, token autentikasi, dan informasi rahasia lainnya tidak boleh disimpan di Activity Log; aplikasi wajib menyaring field sensitif sebelum menulis log.
7. Alasan penghapusan akun Warga wajib diisi dan disimpan pada kolom `reason`; setelah anonimisasi, esensi alasan yang tidak mengidentifikasi Warga boleh dipertahankan.
8. Aturan satu tahun adalah keputusan desain proyek (D-48), bukan pernyataan kepatuhan UU PDP/kebijakan kampus (PD-21) dan bukan penyelesaian PD-12 (backup/recovery).
9. Activity Log tidak ikut terhapus oleh cascade penghapusan akun Warga; hanya dianonimkan dan tetap mengikuti retensi maksimal satu tahun.

---

## 4. Tabel Kondisional (Pending)

### 4.1 DR-PWD-001 — `password_reset_tokens` (Pending PD-04)

| Kolom | Tipe | Null | Keterangan |
|---|---|---|---|
| `id` | `uuid` | Tidak | Primary key |
| `user_id` | `uuid` | Tidak | FK `users(id)` ON DELETE CASCADE |
| `token_hash` | `text` | Tidak | Unik |
| `expires_at` | `timestamptz` | Tidak | — |
| `used_at` | `timestamptz` | Ya | Sekali pakai |
| `created_at` | `timestamptz` | Tidak | — |

Dibuat hanya jika lupa password disetujui.

### 4.2 DR-WTH-001 — `weather_snapshots` (Pending PD-01)

| Kolom | Tipe | Null | Keterangan |
|---|---|---|---|
| `id` | `uuid` | Tidak | Primary key |
| `region_code` | `varchar(20)` | Tidak | Kode wilayah |
| `payload` | `jsonb` | Tidak | Respons ter-normalisasi |
| `source` | `varchar(20)` | Tidak | `BMKG` |
| `fetched_at` | `timestamptz` | Tidak | — |
| `expires_at` | `timestamptz` | Tidak | Cache |

Tabel **tidak dibuat dan tidak diisi** sebelum izin resmi BMKG diperoleh. Data cuaca tidak boleh dipalsukan sebagai data BMKG.

---

## 5. Relasi dan ERD

```mermaid
erDiagram
    USERS ||--o{ REPORTS : "membuat"
    USERS ||--o{ COMMENTS : "menulis"
    USERS ||--o{ SAVED_REPORTS : "menyimpan"
    USERS ||--o{ NOTIFICATIONS : "menerima"
    USERS ||--o{ SESSIONS : "memiliki"
    USERS ||--o{ PASSWORD_RESET_TOKENS : "meminta"
    REPORTS ||--o{ REPORT_MEDIA : "memiliki"
    REPORTS ||--o{ REPORT_STATUS_HISTORY : "mencatat"
    REPORTS ||--o{ COMMENTS : "memiliki"
    REPORTS ||--o{ SAVED_REPORTS : "disimpan"
    REPORTS ||--o{ NOTIFICATIONS : "memicu"
    COMMENTS ||--o{ COMMENTS : "dibalas"
    USERS ||--o{ REPORTS : "meninjau"
    REPORTS ||--o{ REPORT_MARKER_HISTORY : "memiliki riwayat marker"
    REPORTS ||--o{ MARKER_EXTENSION_REQUESTS : "memiliki pengajuan perpanjangan"
    USERS ||--o{ REPORT_MARKER_HISTORY : "mencatat tindakan marker"
    USERS ||--o{ MARKER_EXTENSION_REQUESTS : "mengajukan atau meninjau"
    USERS ||--o{ ACTIVITY_LOGS : "pelaku aktivitas"
```

### 5.1 Ringkasan Relasi

| Relasi | Kardinalitas | Aturan |
|---|---|---|
| `users` → `reports` | 1 : N | Satu Warga membuat banyak laporan |
| `users` → `comments` | 1 : N | Satu Warga menulis banyak komentar |
| `users` → `saved_reports` | 1 : N | Bookmark Warga |
| `users` → `notifications` | 1 : N | Notifikasi penerima |
| `reports` → `report_media` | 1 : N | Minimal satu media, maksimal 5 |
| `reports` → `report_status_history` | 1 : N | Riwayat transisi |
| `reports` → `comments` | 1 : N | Komentar laporan |
| `comments` → `comments` | 1 : N | Balasan komentar tanpa batas kedalaman |
| `reports` → `saved_reports` | 1 : N | Bookmark per laporan |
| `reports` → `notifications` | 1 : N | Notifikasi terkait laporan |
| `users` → `reports` (reviewer) | 1 : N | Admin meninjau laporan |
| `reports` → `report_marker_history` | 1 : N | Riwayat pengelolaan marker |
| `reports` → `marker_extension_requests` | 1 : N | Pengajuan perpanjangan marker |
| `users` → `report_marker_history` | 1 : N | Pelaku tindakan marker |
| `users` → `marker_extension_requests` | 1 : N | Warga pengaju/Admin peninjau |
| `users` → `activity_logs` | 1 : N | Admin pelaku aktivitas; log tetap tersimpan setelah target dihapus |

---

## 6. Cascade dan Penghapusan (DR-CAS-001)

### 6.1 Penghapusan Akun Warga (FR-USR-003, D-17, D-32)

`DELETE FROM users WHERE id = :id AND role = 'warga'` harus menghapus:

| Objek | Mekanisme |
|---|---|
| Laporan milik Warga, termasuk yang sudah di-soft delete | `reports.user_id` ON DELETE CASCADE |
| Media laporan | `report_media.report_id` ON DELETE CASCADE |
| Riwayat status laporan | `report_status_history.report_id` ON DELETE CASCADE |
| Komentar dan balasan yang dibuat akun, termasuk yang sudah di-soft delete | `comments.user_id` ON DELETE CASCADE; balasan turunan mengikuti `parent_id` CASCADE |
| Permintaan dan riwayat pengelolaan marker terkait laporan | `marker_extension_requests.report_id`/`requested_by` CASCADE; `report_marker_history.report_id` CASCADE |
| Bookmark milik Warga | `saved_reports.user_id` ON DELETE CASCADE; `saved_reports.report_id` CASCADE |
| Notifikasi milik Warga | `notifications.user_id` ON DELETE CASCADE; `notifications.report_id` CASCADE |
| Sesi aktif | `sessions.user_id` ON DELETE CASCADE (jika ada) |
| Token reset password | `password_reset_tokens.user_id` ON DELETE CASCADE (jika ada) |

**Aturan:**

- Hard delete; penghapusan akun Warga mengesampingkan soft delete laporan/komentar (D-26).
- Karena `comments.parent_id` memakai CASCADE, balasan Warga lain di bawah komentar yang dihapus juga ikut terhapus.
- Alasan penghapusan wajib diisi sebelum eksekusi dan dicatat pada `activity_logs` bersama tindakan Admin (D-32).
- `activity_logs` Admin tetap tersimpan sebagai catatan audit meskipun akun dan data terkait telah dihapus, tetapi informasi yang dapat mengidentifikasi Warga dianonimkan (misalnya `target_id` diset `NULL`, `metadata`/`reason` disaring, `anonymized_at` diisi); catatan non-identifying dipertahankan sampai retensi satu tahun lalu dihapus permanen otomatis (D-48).
- Tidak boleh ada data terkait yang tersisa setelah transaksi selesai, kecuali catatan Activity Log yang telah dianonimkan sesuai D-48.
- Admin tidak dapat menghapus akun Admin melalui alur ini.
- Uji cascade wajib membuktikan jumlah baris terkait menjadi nol dan uji anonimisasi membuktikan informasi Warga pada Activity Log tidak lagi dapat diidentifikasi.

### 6.2 Penghapusan Laporan

| Aktor | Mekanisme | Efek Data |
|---|---|---|
| Admin | **Soft delete** (`deleted_at`, `deleted_by`) | Status tidak berubah; media, komentar, riwayat, bookmark, dan notifikasi tetap tersimpan; laporan disembunyikan dari peta publik, daftar publik, daftar Warga, Riwayat Bencana, dan daftar default Admin; masa berlaku marker tetap berjalan (tidak dijeda) |
| Admin | **Pemulihan** (kosongkan `deleted_at`, `deleted_by`) | Laporan kembali tampil sesuai statusnya (FR-ADM-008); bookmark muncul kembali di daftar Tersimpan (D-38); jika marker kedaluwarsa selama dihapus, laporan masuk Riwayat Bencana dan marker tidak diaktifkan kembali (D-45) |
| Admin | **Hard delete sebagai tindakan rutin** | **Tidak diizinkan** (D-49); hard delete laporan hanya terjadi melalui penghapusan permanen akun Warga (FR-USR-003) |
| Warga | **Tidak diizinkan** | Warga hanya dapat melihat riwayat laporan miliknya (D-27, FR-REP-009) |

- Arsip laporan soft-deleted ditampilkan pada daftar khusus Admin untuk pemulihan (FR-ADM-008).
- Bookmark tetap tersimpan saat laporan di-soft delete; muncul kembali di daftar Tersimpan saat laporan dipulihkan; terhapus bila laporan dihapus permanen (D-38).
- Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan mengikuti **PD-25**.
- Soft delete laporan tidak menghapus komentar atau balasan.
- Soft delete/pemulihan laporan tidak mengubah field marker maupun status verifikasi, tetapi masa berlaku marker tetap dihitung berdasarkan waktu sebenarnya; soft delete tidak menghentikan/menjeda masa berlaku (D-45).
- Transisi `Diproses`→`Terverifikasi` memakai masa berlaku marker lama dan tidak membuat masa berlaku baru (D-45).

### 6.3 Penghapusan dan Pemulihan Komentar

| Aktor | Mekanisme | Efek Data |
|---|---|---|
| Warga | **Soft delete** komentar sendiri (`deleted_at`, `deleted_by`) | Body tetap tersimpan; komentar dan **seluruh balasan di bawahnya** disembunyikan dari pembacaan publik; data balasan tetap tersimpan (D-28) |
| Admin | **Pemulihan** komentar di-soft delete (kosongkan `deleted_at`, `deleted_by`) | Komentar tampil kembali; balasan yang sebelumnya aktif kembali terlihat; balasan yang secara mandiri telah di-soft-delete oleh penulisnya tetap tersembunyi dan status soft delete-nya tidak dibatalkan; tanpa notifikasi khusus (D-36, D-42) |
| Admin | **Hard delete** komentar mana pun | `DELETE` baris; seluruh balasan turunan terhapus melalui `parent_id` CASCADE; permanen |
| Admin (hapus akun Warga) | **Hard delete** seluruh komentar/balasan milik Warga | Mengesampingkan soft delete (D-17, D-26) |

- Warga tidak dapat hard delete dan tidak dapat menghapus komentar Warga lain.
- Admin dapat hard delete komentar yang sudah di-soft delete.
- Edit dan moderasi selain penghapusan/pemulihan **di luar ruang lingkup**.
- Pemulihan komentar induk tidak boleh membatalkan status soft delete pada balasan (D-42, W-02); **PD-27 telah ditutup**.
- Komentar pada Riwayat Bencana mengikuti aturan yang sama (D-43).

---

## 7. Indeks (DR-IDX-001)

| Tabel | Indeks | Tujuan |
|---|---|---|
| `users` | `UNIQUE (email)` | Login dan registrasi |
| `users` | `(role)` | Daftar Admin/Warga |
| `users` | `(role, is_active)` | Filter akun aktif/nonaktif |
| `reports` | `(status, created_at DESC) WHERE deleted_at IS NULL` | Daftar publik dan dashboard |
| `reports` | `(user_id, created_at DESC) WHERE deleted_at IS NULL` | Laporan milik Warga |
| `reports` | `(status, type, created_at DESC) WHERE deleted_at IS NULL` | Filter jenis dan status |
| `reports` | `(latitude, longitude) WHERE deleted_at IS NULL` | Kelayakan peta (opsional; pertimbangkan indeks spasial) |
| `reports` | `(status, marker_expires_at, marker_ended_at) WHERE deleted_at IS NULL` | Filter marker aktif/kedaluwarsa pada daftar/peta publik dan Riwayat Bencana |
| `reports` | `(deleted_at, created_at DESC) WHERE deleted_at IS NOT NULL` | Daftar arsip laporan soft-deleted untuk FR-ADM-008 |
| `report_media` | `(report_id)` | Detail laporan |
| `report_status_history` | `(report_id, created_at)` | Riwayat status |
| `report_marker_history` | `(report_id, created_at)` | Riwayat pengelolaan marker |
| `marker_extension_requests` | `(report_id)`, `(status, created_at)`, `(requested_by)` | Pengajuan perpanjangan dan antrean Admin |
| `marker_extension_requests` | `UNIQUE (report_id) WHERE status = 'menunggu'` | Maksimal satu permintaan aktif per laporan (D-46) |
| `activity_logs` | `(actor_id, created_at)`, `(target_type, target_id)` | Audit aktivitas Admin |
| `activity_logs` | `(created_at)` | Penghapusan otomatis setelah retensi satu tahun (D-48) |
| `activity_logs` | `(anonymized_at)` | Audit proses anonimisasi |
| `comments` | `(report_id, created_at) WHERE deleted_at IS NULL` | Daftar komentar publik |
| `comments` | `(parent_id)` | Balasan |
| `comments` | `(user_id)` | Penghapusan akun/audit |
| `comments` | `(deleted_at)` | Pemisahan komentar soft-deleted dan pemulihan |
| `saved_reports` | `(user_id)`, `(report_id)` | Daftar bookmark dan cascade |
| `notifications` | `(user_id, is_read, created_at DESC)` | Daftar dan jumlah belum dibaca |
| `notifications` | `(report_id)` | Cascade laporan |
| `sessions` | `UNIQUE (token_hash)`, `(user_id)`, `(expires_at)` | Autentikasi |
| `weather_snapshots` | `(region_code, fetched_at DESC)` | Cache cuaca (kondisional) |

---

## 8. Pemetaan Requirement Fungsional ke Data

| FR | Tabel/Operasi | Catatan |
|---|---|---|
| FR-AUTH-002 | `users` INSERT role `warga` | Peran tidak dari client |
| FR-AUTH-003 | `users` SELECT, `sessions`/token | Mekanisme PD-03 |
| FR-AUTH-004 | `users.role` + pemeriksaan server | Bukan hanya UI |
| FR-AUTH-005 | `users` banyak baris `admin` | Tidak ada batas unik admin |
| FR-AUTH-007 | `users.is_active` diperiksa saat login/aksi tulis | Akun nonaktif ditolak dengan pesan dinonaktifkan |
| FR-PRF-001 | `users` UPDATE `name`,`photo_url` | Bukan email; format/ukuran foto profil **PD-28** |
| FR-PRF-002 | Larangan UPDATE `email` | Endpoint tidak tersedia |
| FR-REP-001…002, 004…005 | `reports` INSERT + `report_media` INSERT + `report_status_history` INSERT | Satu transaksi; media memenuhi D-31 |
| FR-REP-003 | `reports.location_text`, `address`, `latitude`, `longitude` INSERT/UPDATE | Alamat dan koordinat disimpan bila tersedia; geocoding gagal -> koordinat `NULL`, alamat tetap, tanpa koordinat palsu (D-55) |
| FR-REP-006 | `reports` WHERE `user_id = :authUserId` AND `deleted_at IS NULL` | Semua status milik sendiri |
| FR-REP-007 | `reports` WHERE `status='terverifikasi'` AND `deleted_at IS NULL` AND marker aktif | Daftar publik aktif |
| FR-REP-008 | `reports` JOIN `report_media`, `comments` dengan filter `deleted_at IS NULL` | Sesuai visibilitas; menampilkan `marker_expires_at` dan `marker_ended_at` hanya bila diakhiri lebih awal (D-50) |
| FR-REP-009 | Tidak ada operasi DELETE laporan dari sesi Warga | Ditolak server (D-27) |
| FR-REP-010 | `reports` marker fields; query Riwayat Bencana: `status='terverifikasi'` AND `deleted_at IS NULL` AND marker tidak aktif | Kedaluwarsa/pengakhiran tidak mengubah status; soft delete tidak menjeda marker (D-45); soft delete dikecualikan dari Riwayat (D-49) |
| FR-REP-011 | `marker_extension_requests` INSERT + `report_marker_history` INSERT + `notifications` INSERT seluruh Admin aktif | Pengajuan tidak otomatis memperpanjang; syarat D-46 |
| FR-REP-012 | `report_marker_history` SELECT berdasarkan `report_id` | Warga hanya laporan sendiri; Admin semua laporan (D-51) |
| FR-REP-013 | `marker_extension_requests` UPDATE status `dibatalkan` + `cancelled_at`; `report_marker_history` INSERT `pembatalan_perpanjangan` | Hanya saat status `menunggu`; sebelum keputusan Admin (D-53) |
| FR-REP-014 | `marker_extension_requests` INSERT dengan partial unique index aktif; validasi pemilik/status/marker | Satu permintaan aktif per laporan; setelah batal dapat mengajukan baru (D-46, D-54) |
| FR-STS-003 | `report_status_history` SELECT berdasarkan `report_id` | Admin semua laporan; Warga hanya miliknya |
| FR-ADM-001 | `reports` WHERE `deleted_at IS NULL` | Panel Admin default; daftar arsip terpisah untuk FR-ADM-008 |
| FR-ADM-002…004 | `reports` UPDATE + `report_status_history` INSERT + `notifications` INSERT | Satu transaksi; termasuk `Diproses`→`Terverifikasi` yang tidak mengubah field marker (D-45) |
| FR-ADM-005 | Filter `status='terverifikasi'` AND `deleted_at IS NULL` pada endpoint publik | Ditolak/soft-deleted tidak tampil |
| FR-ADM-006 | `report_status_history` SELECT | Riwayat untuk Admin; tampilan lengkap via FR-STS-003 |
| FR-ADM-007 | `reports` UPDATE `deleted_at`,`deleted_by` | Status tidak berubah; marker tidak dijeda; bookmark tetap; tanpa cascade; soft delete dikecualikan dari Riwayat Bencana (D-49) |
| FR-ADM-008 | `reports` SELECT WHERE `deleted_at IS NOT NULL`; UPDATE `deleted_at = NULL`, `deleted_by = NULL` | Daftar arsip/pemulihan; status tidak berubah; bookmark kembali tampil; marker kedaluwarsa tidak diaktifkan kembali (D-45) |
| FR-ADM-009 | `reports` UPDATE marker fields + `report_marker_history` INSERT | Perpanjangan/pengakhiran lebih awal wajib alasan (D-41) |
| FR-ADM-010 | `marker_extension_requests` UPDATE + `report_marker_history` INSERT + `notifications` INSERT seluruh Admin aktif | Keputusan Admin; catatan/alasan wajib; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` (D-44, D-47) |
| FR-ADM-011 | `report_marker_history` SELECT untuk seluruh laporan | Admin seluruh laporan sesuai kewenangan (D-51) |
| FR-ADM-012 | `activity_logs` INSERT/SELECT/DELETE (job retensi), UPDATE anonimisasi | Akses Admin berwenang; tanpa kredensial/rahasia; retensi maksimal 1 tahun; penghapusan otomatis; anonimisasi saat Warga dihapus (D-48) |
| FR-CMT-001 | `comments` SELECT berdasarkan `report_id` dan aturan visibilitas ancestor | Komentar/reply di bawah induk soft-deleted disembunyikan; berlaku juga pada Riwayat Bencana |
| FR-CMT-002…003 | `comments` INSERT `user_id`,`parent_id` | Login wajib; balasan tanpa batas kedalaman |
| FR-CMT-004 | `comments` UPDATE `deleted_at`,`deleted_by` WHERE `id` AND `user_id = :authUserId` | Hanya komentar sendiri; balasan ikut tersembunyi |
| FR-CMT-005 | `comments` DELETE WHERE `id` | Cascade seluruh balasan |
| FR-CMT-006 | `comments` UPDATE `deleted_at = NULL`, `deleted_by = NULL` WHERE `id` | Pemulihan Admin; balasan aktif terlihat, balasan yang di-soft-delete sendiri tetap tersembunyi (D-42); tanpa notifikasi khusus |
| FR-CMT-007 | `comments` SELECT/INSERT pada laporan Terverifikasi yang marker-nya tidak aktif (Riwayat Bencana) | Aturan akses dan penghapusan sama dengan komentar lain (D-43) |
| FR-NTF-001…003 | `notifications` INSERT/SELECT/UPDATE | In-app; event aktivitas D-34 |
| FR-NTF-004 | `users.notifications_enabled` UPDATE/SELECT | Preferensi seluruh notifikasi termasuk pop-up BMKG |
| FR-MAP-001 | `reports` WHERE status terverifikasi AND marker aktif AND lat/lon NOT NULL AND `deleted_at IS NULL` | Peta publik aktif; pin berdasarkan latitude/longitude (D-55) |
| FR-MAP-002 | `reports` WHERE `deleted_at IS NULL` (semua status) + marker expired ditandai visual berbeda | Peta Admin seluruh status yang belum dihapus; marker kedaluwarsa dibedakan (D-52) |
| FR-BKM-001…002 | `saved_reports` UPSERT/DELETE/SELECT | Idempoten; bookmark dipertahankan saat soft delete, kembali saat dipulihkan, terhapus saat hard delete |
| FR-USR-001 | `users` WHERE role `warga` | Direktori Admin |
| FR-USR-002 | `users` UPDATE `is_active` + `activity_logs` | Aktivasi/nonaktivasi akun Warga |
| FR-USR-003 | `users` DELETE cascade + `activity_logs` INSERT/UPDATE anonimisasi | Hard delete; alasan wajib; termasuk data soft-deleted dan balasan thread; informasi Warga pada Activity Log dianonimkan (D-48) |
| FR-DASH-001…002 | Agregasi `reports` per status/jenis WHERE `deleted_at IS NULL` | Tanpa tabel baru; laporan soft-deleted tidak dihitung; data demo dibersihkan |
| FR-WTH-001…003 | `weather_snapshots` (kondisional) | Tidak aktif sebelum izin; pop-up mengikuti preferensi Warga |

---

## 9. Transaksi dan Konsistensi

1. **Pembuatan laporan:** insert `reports` + 1–5 `report_media` + `report_status_history` (`from_status = NULL`, `to_status = menunggu_verifikasi`) dalam satu transaksi; validasi batas D-31 di server; simpan `location_text`, `address`, `latitude`, `longitude` (koordinat boleh `NULL` bila geocoding gagal/tidak tersedia; Jangan mengisi `0`).
2. **Verifikasi/penolakan:** kunci baris laporan, ubah `status`, isi metadata tinjauan/alasan, insert riwayat, insert notifikasi; saat verifikasi tetapkan `marker_starts_at`/`marker_expires_at` berdasarkan jenis bencana (durasi mengikuti **PD-24**), `marker_ended_at = NULL`, dan insert `report_marker_history` (`penetapan_awal`). Jika salah satu gagal, seluruh transaksi dibatalkan.
3. **Penandaan Diproses / pengembalian ke Terverifikasi:** ubah status `Terverifikasi` → `Diproses` atau `Diproses` → `Terverifikasi`, isi `processed_at` bila diperlukan, insert riwayat dan notifikasi; **jangan mengubah field marker** (`marker_starts_at`, `marker_expires_at`, `marker_ended_at`) saat pengembalian ke `Terverifikasi` (D-45).
4. **Bookmark:** gunakan `INSERT ... ON CONFLICT DO NOTHING` atau hapus baris; jangan membuat duplikat.
5. **Penghapusan akun:** satu transaksi `DELETE users` yang memicu cascade; verifikasi alasan wajib tersedia, insert `activity_logs` tindakan Admin; dalam transaksi tersebut lakukan anonimisasi Activity Log terkait Warga (misalnya `target_id = NULL`, saring `metadata`/`reason`, isi `anonymized_at`) dan verifikasi tidak ada data terkait tersisa, termasuk data yang sebelumnya di-soft delete, kecuali log aktivitas audit yang sudah dianonimkan. Activity Log tidak dihapus oleh cascade dan tetap mengikuti retensi satu tahun (D-48).
6. **Komentar balasan:** validasi `parent_id` berasal dari laporan yang sama sebelum insert; kedalaman tidak dibatasi.
7. **Soft delete laporan (Admin):** `UPDATE reports SET deleted_at, deleted_by` tanpa mengubah `status`, tanpa cascade, dan tanpa menjeda perhitungan masa berlaku marker.
8. **Pemulihan laporan (Admin):** `UPDATE reports SET deleted_at = NULL, deleted_by = NULL WHERE id`; status tidak berubah; field marker tidak diubah; bookmark kembali tampil; jika marker kedaluwarsa selama dihapus, laporan tampil di Riwayat Bencana, bukan peta aktif.
9. **Soft delete komentar (Warga):** `UPDATE comments SET deleted_at, deleted_by WHERE id AND user_id = :authUserId`; balasan tidak dihapus dan tetap tersimpan, tetapi seluruh keturunannya disembunyikan dari publik.
10. **Hard delete komentar (Admin):** `DELETE comments WHERE id`; cascade `parent_id` menghapus seluruh balasan; tidak dapat dipulihkan.
11. **Pemulihan komentar (Admin):** `UPDATE comments SET deleted_at = NULL, deleted_by = NULL WHERE id`; komentar utama kembali tampil; balasan yang sebelumnya aktif ikut terlihat; balasan yang di-soft-delete sendiri tetap tersembunyi karena penanda miliknya tidak disentuh (D-42); tanpa notifikasi khusus; catat audit.
12. **Marker:** perpanjangan/pengakhiran lebih awal memperbarui `marker_expires_at`/`marker_ended_at` dan insert `report_marker_history` dengan `note`/alasan wajib (D-41); keputusan pengajuan memperbarui `marker_extension_requests` dan insert `report_marker_history`; persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` dan memperbarui `marker_expires_at` (D-44); tidak mengubah `status` laporan; pembatalan Warga mengubah permintaan status `dibatalkan`/`cancelled_at` dan mencatat `pembatalan_perpanjangan` (D-53).
13. **Aktivasi/nonaktivasi akun:** `UPDATE users SET is_active` + insert `activity_logs`; data tidak dihapus.
14. **Preferensi notifikasi:** `UPDATE users SET notifications_enabled`; memengaruhi notifikasi dan pop-up BMKG.
15. **Isolasi level:** gunakan transaksi dengan level yang sesuai; hindari deadlock dengan urutan operasi tetap.
16. **Retensi Activity Log (job otomatis):** hapus permanen baris `activity_logs` dengan `created_at < now() - interval '1 year'` secara terjadwal/otomatis; log yang belum melewati satu tahun tetap tersimpan (dalam status anonim bila akun Warga sudah dihapus) (D-48).
17. **Anonimisasi Activity Log langsung/dalam transaksi penghapusan akun:** informasi yang dapat mengidentifikasi Warga dianonimkan (target_id/metadata/reason disaring, `anonymized_at` diisi); actor Admin tetap; catatan non-identifying dipertahankan sampai retensi (D-48).
18. **Geocoding lokasi manual:** bila berhasil, isi `address` dan `latitude`/`longitude`; bila gagal, simpan `location_text`/alamat yang diinput, biarkan koordinat `NULL`, error ditangani aplikasi (D-55).
19. **Penghapusan/retensi data lain:** mengikuti PD-12; kebijakan backup tidak boleh melanggar penghapusan permanen dan retensi Activity Log.

---

## 10. Validasi dan Aturan Data

| ID | Aturan | Penegakan |
|---|---|---|
| DR-CON-001 | Email unik dan huruf kecil | `UNIQUE`, normalisasi aplikasi |
| DR-CON-002 | Password selalu hash | Aplikasi; tidak ada kolom password mentah |
| DR-CON-003 | Jenis laporan hanya tiga nilai | Enum |
| DR-CON-004 | Status hanya empat nilai | Enum |
| DR-CON-005 | Alasan penolakan wajib | Check constraint |
| DR-CON-006 | Koordinat berpasangan dan dalam rentang | Check constraint |
| DR-CON-007 | Minimal satu dan maksimal lima media per laporan | Transaksi aplikasi |
| DR-CON-008 | Komentar induk satu laporan | Trigger/aplikasi |
| DR-CON-009 | Bookmark unik | Primary key gabungan |
| DR-CON-010 | Notifikasi terkait laporan ikut terhapus | FK cascade |
| DR-CON-011 | Penghapusan Warga permanen | Hard delete + cascade |
| DR-CON-012 | Tidak ada data produksi di `localStorage` | Audit implementasi |
| DR-CON-013 | Penanda soft delete laporan/komentar berpasangan | Check constraint `(deleted_at IS NULL) = (deleted_by IS NULL)` |
| DR-CON-014 | Soft delete laporan hanya oleh Admin; status tidak berubah | Otorisasi server + aplikasi |
| DR-CON-015 | Soft delete komentar hanya oleh pemilik komentar (Warga) | Otorisasi server + `user_id` |
| DR-CON-016 | Hard delete komentar hanya oleh Admin dan menghapus seluruh balasan | Otorisasi server + FK `parent_id` CASCADE |
| DR-CON-017 | Pemulihan laporan hanya oleh Admin; status tidak berubah | Otorisasi server + `deleted_at = NULL` |
| DR-CON-018 | Balasan di bawah komentar induk yang di-soft delete tidak tampil publik | Query recursive ancestor / aplikasi |
| DR-CON-019 | Warga tidak memiliki operasi hapus laporan | Otorisasi server; tidak ada endpoint |
| DR-CON-020 | Batas media D-31: maksimal 5 file, 5 MB/file, JPG/JPEG/PNG, MP4/MOV, durasi video maksimal 60 detik | Validasi server + check constraint + transaksi |
| DR-CON-021 | Akun nonaktif ditolak login dan aksi tulis; data tetap tersimpan | Otorisasi server + `users.is_active` |
| DR-CON-022 | Alasan penghapusan akun Warga wajib; tindakan Admin tercatat di log aktivitas; informasi Warga pada log dianonimkan | Validasi aplikasi + `activity_logs.reason` + anonimisasi (`anonymized_at`) |
| DR-CON-023 | Marker aktif/kedaluwarsa/diakhiri; kedaluwarsa tidak mengubah status; soft delete laporan tidak menjeda marker; Diproses→Terverifikasi tidak membuat masa berlaku baru | Check constraint + query aplikasi (D-45) |
| DR-CON-024 | Pemulihan komentar induk memperlihatkan balasan aktif, tetapi balasan yang di-soft-delete sendiri tetap tersembunyi; bookmark bertahan saat soft delete dan kembali saat dipulihkan | Otorisasi server + query/aplikasi (D-42) |
| DR-CON-025 | Preferensi notifikasi Warga mencakup pop-up BMKG; halaman cuaca tetap tersedia saat dinonaktifkan | `users.notifications_enabled` + aplikasi |
| DR-CON-026 | Data demo dibersihkan sebelum peluncuran resmi dan tidak tercampur laporan nyata | Migrasi/pembersihan data + audit pra-rilis |
| DR-CON-027 | Balasan komentar tanpa batas kedalaman | Aplikasi/trigger pencegahan siklus |
| DR-CON-028 | Perpanjangan/pengakhiran marker dan keputusan pengajuan wajib tercatat pada riwayat marker; alasan wajib untuk semua tindakan Admin yang mengubah masa berlaku marker | `report_marker_history` + check constraint `note` + otorisasi (D-41) |
| DR-CON-029 | Pemohon perpanjangan harus pemilik laporan | `requested_by = reports.user_id` (trigger/aplikasi) |
| DR-CON-030 | Hanya laporan `Terverifikasi` dengan marker aktif yang dapat diajukan perpanjangan | Validasi aplikasi/trigger saat insert `marker_extension_requests` (D-46) |
| DR-CON-031 | Maksimal satu permintaan perpanjangan aktif per laporan | Partial unique index `(report_id) WHERE status='menunggu'` |
| DR-CON-032 | Field `reviewed_by`/`reviewed_at` kosong sebelum Admin memutuskan; status `dibatalkan` juga tanpa reviewer/waktu keputusan | Check constraint `marker_extension_requests` |
| DR-CON-033 | Persetujuan wajib `admin_note`/alasan; penolakan wajib `rejection_reason`/alasan; keduanya tercatat di riwayat marker | Check constraint + `report_marker_history.note` |
| DR-CON-034 | Pembatalan permintaan perpanjangan hanya saat status `menunggu`; permintaan yang sudah diputuskan tidak dapat dibatalkan lewat mekanisme Warga | Validasi aplikasi/otorisasi + check constraint `cancelled_at` (D-53) |
| DR-CON-035 | Riwayat keputusan permintaan dapat ditelusuri (laporan, pemohon, waktu pengajuan, status, waktu keputusan, Admin, alasan, pembatalan) | Kolom `marker_extension_requests` + `report_marker_history` (D-54) |
| DR-CON-036 | Activity Log: retensi maksimal satu tahun, penghapusan permanen otomatis setelahnya, hanya Admin berwenang, tanpa password/token/rahasia, anonimisasi saat Warga dihapus | Check/trigger aplikasi + job retensi + otorisasi + `anonymized_at` (D-48) |
| DR-CON-037 | Tidak ada hard delete laporan sebagai tindakan rutin Admin; laporan soft-deleted dikecualikan dari peta publik, daftar publik, daftar Warga, Riwayat Bencana, dan daftar default Admin | Otorisasi server + query filter + tidak ada endpoint hard delete rutin (D-49) |
| DR-CON-038 | Riwayat marker dapat diakses Admin untuk semua laporan dan Warga hanya untuk laporan miliknya; peta Admin membedakan marker kedaluwarsa secara visual | Otorisasi server + query + data status marker (D-51, D-52) |

---

## 11. Siklus Hidup Data (DR-LCY-001)

| Data | Pembuatan | Perubahan | Penghapusan |
|---|---|---|---|
| Akun Warga | Registrasi | Nama/foto; aktif/nonaktif; preferensi notifikasi | Hard delete oleh Admin dengan alasan wajib + Activity Log; mengesampingkan soft delete; informasi Warga di Activity Log dianonimkan dan non-identifying dipertahankan sampai retensi (D-48) |
| Akun Admin | Provisioning internal (PD-05) | Terbatas | Tidak termasuk lingkup |
| Laporan | Warga | Status oleh Admin termasuk pengembalian ke Terverifikasi (tanpa masa berlaku marker baru); marker; soft delete dan pemulihan oleh Admin; masa berlaku marker tetap berjalan saat soft delete | Soft delete oleh Admin + pemulihan; hard delete hanya saat akun Warga dihapus; tidak ada hard delete rutin (D-49); Warga **tidak boleh menghapus** |
| Media | Saat laporan dibuat | Tidak diubah | Cascade laporan/akun |
| Komentar | Warga login | Soft delete oleh Warga; pemulihan oleh Admin; hard delete oleh Admin; pada Riwayat Bencana tetap dapat dibaca/ditulis (D-43) | Soft delete Warga (balasan ikut tersembunyi); pemulihan Admin (balasan yang di-soft-delete sendiri tetap tersembunyi, D-42); hard delete Admin + balasan; hard delete saat akun Warga dihapus |
| Bookmark | Warga | Tambah/lepas | Cascade akun/laporan; bertahan saat laporan di-soft delete dan kembali saat dipulihkan |
| Notifikasi | Perubahan status/aktivitas | Status baca; preferensi Warga | Cascade akun/laporan permanen; perlakuan pada laporan soft-delete mengikuti PD-25 |
| Riwayat status | Setiap transisi | Tidak diubah | Cascade laporan/akun |
| Riwayat pengelolaan marker | Tindakan marker/pengajuan/pembatalan | Tidak diubah | Cascade laporan/akun; riwayat dapat dilihat Admin dan Warga pemilik (D-51) |
| Pengajuan perpanjangan marker | Warga (pemilik, marker aktif, laporan Terverifikasi) | Keputusan Admin atau pembatalan Warga sebelum keputusan; maksimal satu aktif | Cascade laporan/akun; setelah dibatalkan dapat mengajukan baru bila syarat terpenuhi (D-46, D-53) |
| Log aktivitas Admin | Aksi Admin | Tidak diubah; dianonimkan untuk informasi Warga saat akun Warga dihapus permanen | Disimpan maksimal satu tahun, dihapus permanen otomatis setelahnya; tidak ikut cascade akun Warga; hanya diakses Admin berwenang; tanpa password/token/rahasia (D-48) |
| Data demo | Seed/lingkungan uji | — | Wajib dibersihkan sebelum peluncuran resmi dan tidak dicampur dengan laporan nyata |

**Retensi dan backup:** **Pending PD-12** untuk kebijakan retensi data lain, backup, dan recovery. Retensi Activity Log maksimal satu tahun dan penghapusan otomatis sudah final (D-48) dan wajib dihormati backup, tetapi tidak menyelesaikan PD-12 maupun PD-21. Kebijakan backup tidak boleh bertentangan dengan penghapusan permanen yang telah disetujui.

---

## 12. Migrasi dan Seed (DR-MIG-001)

1. Seluruh perubahan skema melalui migrasi berversi dan dapat di-rollback.
2. Migrasi diuji pada lingkungan staging sebelum produksi.
3. Seed minimal: akun Admin awal (sesuai PD-05) dan referensi enum.
4. Seluruh data demo wajib dibersihkan sebelum peluncuran resmi dan tidak boleh tercampur dengan laporan nyata masyarakat (D-39; PD-15 ditutup).
5. Perubahan enum harus kompatibel dengan data lama.
6. Backup sebelum migrasi destruktif.
7. Migrasi pembersihan data demo harus dapat diaudit dan diverifikasi tidak menyisakan data demo sebagai data nyata.

---

## 13. Keamanan Basis Data

| ID | Requirement | Status |
|---|---|---|
| DR-SEC-001 | Koneksi basis data memakai TLS dan kredensial terkelola. | Disepakati |
| DR-SEC-002 | Akun aplikasi hanya memiliki hak minimum yang diperlukan. | Disepakati |
| DR-SEC-003 | Tidak ada akses langsung dari client ke basis data. | Disepakati |
| DR-SEC-004 | Backup terenkripsi dan aksesnya dibatasi. | Disepakati; detail Pending PD-12 |
| DR-SEC-005 | Data pribadi dan lokasi diperlakukan sesuai NFR-PRIV-*. | Disepakati |
| DR-SEC-006 | Akses ke `activity_logs` dibatasi hanya untuk Admin berwenang; akses ke `report_marker_history` dibatasi untuk Admin (seluruh laporan) dan Warga pemilik laporan (laporannya sendiri); tidak diekspos publik. | Disepakati (D-48, D-51) |
| DR-SEC-007 | Activity Log tidak boleh menyimpan password, token autentikasi, atau informasi rahasia lainnya; data sensitif disaring sebelum penulisan log. | Disepakati (D-48) |
| DR-SEC-008 | Job/otomasi penghapusan Activity Log setelah retensi satu tahun berjalan dengan hak minimum dan dapat diaudit. | Disepakati (D-48) |

---

## 14. Hal yang Masih Pending pada Basis Data

| ID | Terkait | Hal Pending |
|---|---|---|
| PD-01 | DR-WTH-001 | Izin BMKG; tabel cuaca tidak dibuat sebelum izin; pop-up tetap nonaktif |
| PD-02 | Seluruh skema | DBMS dan hosting final |
| PD-03 | DR-SES-001 | Mekanisme sesi/token, kebijakan password, dan sesi aktif akun nonaktif |
| PD-04 | DR-PWD-001 | Lupa password |
| PD-05 | DR-USR-001 | Provisioning dan batas operasional Admin |
| PD-11 | NFR terkait | Target kuantitatif/SLA (tidak mengubah skema inti) |
| PD-12 | DR-LCY-001, DR-SEC-004 | Retensi data lain, backup, dan pemulihan; retensi Activity Log sudah final (D-48) tetapi backup/recovery masih Pending |
| PD-14 | FR-MAP-001, FR-MAP-002, DR-REP-001 | Penyedia peta, geocoding, dan atribusi; tidak boleh mengklaim provider sebagai keputusan final |
| PD-21 | DR-SEC-005, DR-LCY-001 | Kajian kepatuhan UU PDP dan kebijakan kampus; D-48 bukan pernyataan kepatuhan hukum |
| PD-22 | NFR-AVAIL-003 | Jendela pemeliharaan dan pemberitahuan gangguan |
| PD-23 | NFR-COMP-001 | Daftar versi browser dan perangkat final |
| PD-24 | DR-REP-001, DR-MKR-001, DR-MER-001 | Durasi spesifik masa berlaku awal marker per jenis bencana dan ketentuan durasi perpanjangan |
| PD-25 | DR-NTF-001, DR-REP-001 | Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan |
| PD-26 | DR-NTF-001 | Penerima dan aturan pemicu rinci notifikasi aktivitas (pengiriman laporan, komentar, balasan); penerima notifikasi pengajuan perpanjangan sudah final (D-47) |
| PD-28 | DR-USR-001, FR-PRF-001 | Format dan ukuran foto profil Warga |

> **PD-07, PD-09, PD-20, PD-06, PD-08, PD-10, PD-13, PD-15, PD-16, PD-17, PD-18, PD-19, dan PD-27 telah ditutup.** PD-07 oleh D-27; PD-20 oleh D-28; PD-06 oleh D-31; PD-08 oleh D-33; PD-10 oleh D-34; PD-13 oleh D-37; PD-15 oleh D-39; PD-16 oleh D-38; PD-17 oleh D-36; PD-18 oleh D-33; PD-19 oleh D-36/D-38 dengan sisa sub-aspek notifikasi menjadi PD-25; dan PD-27 oleh D-42 (W-02: balasan yang di-soft-delete sendiri tetap tersembunyi saat komentar induk dipulihkan). Pemulihan laporan diatur FR-ADM-008.
>
> Skema ini tidak boleh diimplementasikan sebagai final sebelum PD-02, PD-03, dan PD-24 diselesaikan sesuai ruang lingkupnya. Perubahan keputusan wajib memperbarui dokumen 01, 03, dan 05 secara bersamaan. Retensi Activity Log (D-48) tidak otomatis menyelesaikan PD-12 atau PD-21.
