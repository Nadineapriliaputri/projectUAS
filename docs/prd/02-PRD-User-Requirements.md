# 02 — PRD User Requirements: SIAGA PLUS

> **Status dokumen:** Draft hasil penyelarasan **v0.6**. Belum final sampai diperiksa dan disetujui.
>
> Dokumen ini mengacu pada keputusan D-01 sampai D-55 dan daftar Pending PD-01 sampai PD-28 pada `01-PRD-Overview.md`. ID requirement pada dokumen ini bersifat unik dan dipetakan ke FR pada `03-PRD-Functional-Requirements.md`.

## Kontrol Dokumen

| Atribut | Nilai |
|---|---|
| ID Dokumen | PRD-SIAGA-02 |
| Versi | 0.6 (Draft) |
| Tanggal | 22 Desember 2026 |
| Status | Draft hasil penyelarasan v0.6 |
| Acuan | `01-PRD-Overview.md` |
| Dokumen Terkait | `03-PRD-Functional-Requirements.md`, `05-PRD-Database-Requirements.md` |

## Riwayat Revisi

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1 | 13 Desember 2026 | Penyusunan kebutuhan pengguna, persona, matriks peran, dan perjalanan pengguna | Draft |
| 0.2 | 13 Desember 2026 | Penambahan UR penghapusan laporan (soft delete Admin) dan penghapusan komentar (soft delete Warga, hard delete Admin); penghapusan tingkat keparahan | Draft |
| 0.3 | 13 Desember 2026 | Penambahan UR pemulihan laporan Admin; pelarangan hapus laporan Warga; balasan ikut tersembunyi saat komentar induk di-soft delete; penegasan cascade akun Warga | Draft |
| 0.4 | 13 Desember 2026 | Standardisasi status Pending dan perapian tabel Pending agar tidak memuat UR yang sudah Disepakati | Draft |
| 0.5 | 15 Desember 2026 | Penambahan UR untuk marker bencana dan Riwayat Bencana, riwayat status, notifikasi aktivitas dan preferensi, balasan tanpa batas, pemulihan komentar, aktivasi/nonaktivasi akun, peta Admin, bookmark, dan penghapusan akun beralasan | Draft |
| 0.6 | 22 Desember 2026 | Revisi v0.6: penambahan UR komentar Riwayat Bencana, riwayat marker, pembatalan perpanjangan, Activity Log, detail masa berlaku marker, kegagalan geocoding lokasi manual, peta Admin marker kedaluwarsa; penyesuaian UR pemulihan komentar (W-02), persetujuan setelah kedaluwarsa (W-04), perilaku marker saat soft delete/transisi status (W-05), kelayakan/duplikasi perpanjangan (W-06), notifikasi semua Admin aktif (W-07), retensi Activity Log (W-08), larangan hard delete rutin (W-09), dan detail waktu pengakhiran marker (W-10) | Draft |

---

## 1. Tujuan Dokumen

Dokumen ini menjabarkan kebutuhan pengguna SIAGA PLUS dari sudut pandang **Pengunjung, Warga, dan Admin**, serta menetapkan batas hak akses. Kebutuhan di sini tidak menambah fitur baru; seluruhnya merupakan turunan dari keputusan yang telah disepakati.

---

## 2. Persona Pengguna

| ID | Persona | Karakteristik | Kebutuhan Utama | Tingkat Literasi Digital |
|---|---|---|---|---|
| P-01 | Pengunjung | Masyarakat umum tanpa akun; dapat mengakses dari ponsel | Melihat laporan terverifikasi aktif, peta publik, detail, komentar aktif dan komentar Riwayat Bencana, Riwayat Bencana, dan cuaca/peringatan jika aktif | Rendah–menengah |
| P-02 | Warga | Penduduk Balikpapan yang mendaftar akun | Melapor, memantau laporan sendiri, melihat riwayat status dan riwayat marker laporan sendiri, berkomentar/membalas bertingkat termasuk di Riwayat Bencana, menghapus komentarnya sendiri (soft delete), mengajukan dan membatalkan perpanjangan marker, bookmark, notifikasi dan preferensinya, mengelola profil | Rendah–menengah |
| P-03 | Admin | Petugas BPBD yang memverifikasi dan mengelola laporan | Verifikasi, tolak dengan alasan, proses dan kembalikan ke Terverifikasi, mengelola marker dengan alasan wajib, menghapus/memulihkan laporan (soft delete), memulihkan/menghapus komentar, mengaktifkan/menonaktifkan dan menghapus akun Warga, melihat riwayat marker seluruh laporan dan Activity Log | Menengah–tinggi |

**Catatan:** Admin dapat berjumlah lebih dari satu (D-02), tetapi seluruh Admin memiliki hak akses yang sama kecuali ditetapkan lain pada PD-05.

---

## 3. Matriks Hak Akses

| Kemampuan | Pengunjung | Warga | Admin | Sumber |
|---|---:|---:|---:|---|
| Melihat daftar laporan terverifikasi aktif | ✓ | ✓ | ✓ | D-01, D-09, D-10, D-30 |
| Melihat peta laporan terverifikasi aktif | ✓ | ✓ | ✓ | D-10, D-30 |
| Melihat detail laporan terverifikasi | ✓ | ✓ | ✓ | D-01 |
| Melihat Riwayat Bencana (laporan Terverifikasi dengan marker tidak aktif) | ✓ | ✓ | ✓ | D-40, D-49 |
| Membaca komentar pada laporan publik dan Riwayat Bencana | ✓ | ✓ | ✓ | D-11, D-43 |
| Melihat detail laporan termasuk tanggal berakhir dijadwalkan dan waktu pengakhiran aktual bila diakhiri lebih awal | ✓ | ✓ | ✓ | D-40, D-50 |
| Melihat cuaca/peringatan (jika diaktifkan) | ✓ | ✓ | ✓ | D-13, PD-01 |
| Melihat peringatan BMKG sebagai pop-up (jika diaktifkan) | — | ✓ | — | D-35, PD-01 |
| Mendaftar akun publik | — | ✓ | — | D-03 |
| Login/logout | — | ✓ | ✓ | D-01, D-03 |
| Login akun nonaktif (ditolak dengan pesan) | — | — | — | D-37 |
| Membuat laporan | — | ✓ | — | D-01, D-04, D-05 |
| Mengunggah bukti laporan (maksimal 5 file, 5 MB/file, format sesuai D-31) | — | ✓ | — | D-31 |
| Melihat seluruh laporan milik sendiri | — | ✓ | ✓ (semua laporan) | D-16 |
| Melihat riwayat status laporan milik sendiri | — | ✓ | ✓ (semua laporan) | D-33 |
| Melihat riwayat marker laporan milik sendiri | — | ✓ | ✓ (semua laporan sesuai kewenangan) | D-51 |
| Menulis komentar dan balasan bertingkat tanpa batas, termasuk pada Riwayat Bencana | — | ✓ | — | D-11, D-36, D-43 |
| Menghapus komentar sendiri (soft delete; balasan ikut tersembunyi) | — | ✓ | — | D-24, D-28 |
| Memulihkan komentar yang di-soft-delete (balasan yang di-soft-delete sendiri tetap tersembunyi) | — | — | ✓ | D-36, D-42 |
| Menghapus komentar apa pun (hard delete + seluruh balasan) | — | — | ✓ | D-25 |
| Menyimpan bookmark | — | ✓ | — | D-14 |
| Bookmark tetap tersimpan saat laporan di-soft-delete, muncul kembali saat dipulihkan, dan terhapus saat laporan dihapus permanen | — | ✓ | — | D-38 |
| Menerima notifikasi in-app dan mengatur preferensi notifikasi | — | ✓ | — | D-12, D-34 |
| Mengubah nama dan foto profil | — | ✓ | — | D-15, PD-28 |
| Mengubah email | — | — | — | D-15 |
| Verifikasi laporan | — | — | ✓ | D-07, D-08 |
| Menolak laporan dengan alasan | — | — | ✓ | D-07, D-08 |
| Menandai laporan Diproses dan mengembalikannya ke Terverifikasi | — | — | ✓ | D-07, D-33 |
| Mengelola masa berlaku marker (perpanjang/akhiri lebih awal/putuskan pengajuan) dengan alasan wajib | — | — | ✓ | D-40, D-41, D-44 |
| Mengajukan perpanjangan marker (hanya pemilik, laporan Terverifikasi, marker aktif, maksimal satu permintaan aktif) | — | ✓ | — | D-40, D-46 |
| Membatalkan permintaan perpanjangan selama belum diputuskan Admin | — | ✓ | — | D-46, D-53 |
| Menerima notifikasi pengajuan perpanjangan marker | — | — | ✓ (seluruh Admin aktif) | D-47 |
| Melihat laporan Ditolak | — | ✓ (milik sendiri, beserta alasan) | ✓ (semua, beserta alasan) | D-08, D-09 |
| Melihat peta Admin seluruh status yang belum dihapus dengan pembeda visual marker aktif dan kedaluwarsa | — | — | ✓ | D-38, D-52 |
| Menghapus laporan (soft delete; tanpa hard delete rutin) | — | — | ✓ | D-23, D-49 |
| Memulihkan laporan yang di-soft delete | — | — | ✓ | D-29, D-45 |
| Menghapus laporan sendiri | — | — | — | D-27 |
| Mengelola akun Warga (lihat, aktifkan/nonaktifkan, hapus) | — | — | ✓ | D-16, D-32, D-37 |
| Menghapus akun Warga permanen (alasan wajib, konfirmasi, log aktivitas, anonimisasi Activity Log) | — | — | ✓ | D-17, D-26, D-32, D-48 |
| Mengakses Activity Log | — | — | ✓ (Admin berwenang) | D-48 |

**Aturan matriks:**

- Tanda ✓ berarti aksi diizinkan **dan wajib diverifikasi di server**, bukan hanya disembunyikan di antarmuka.
- Admin tidak otomatis memiliki hak Warga (membuat laporan, komentar, bookmark) kecuali ditetapkan pada PD-05.
- Pengunjung tidak dapat melakukan aksi tulis apa pun.
- Akun Warga nonaktif tidak dapat login, membuat laporan, atau menulis komentar; laporan Terverifikasinya tetap tampil publik selama marker aktif dan belum dihapus (D-37).
- Warga tidak boleh mengakses riwayat marker laporan Warga lain melalui akses khusus riwayat marker (D-51); Admin dapat melihat riwayat marker seluruh laporan sesuai kewenangannya.
- Pembatalan permintaan perpanjangan hanya berlaku sebelum Admin memutuskan; permintaan yang sudah disetujui/ditolak tidak dapat dibatalkan melalui mekanisme pembatalan Warga (D-46, D-53).

---

## 4. Kebutuhan Pengguna

Prioritas menggunakan MoSCoW: **Must**, **Should**, **Could**. Status: **Disepakati** atau **Pending**; item Pending dapat disertai keterangan “menunggu konfirmasi”.

### 4.1 Akses dan Autentikasi

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-AUTH-001 | Sebagai Pengunjung, saya dapat melihat laporan terverifikasi aktif, peta publik, detail laporan, komentar pada laporan publik dan Riwayat Bencana, Riwayat Bencana, dan cuaca tanpa login. | Must | Disepakati | D-01, D-09, D-10, D-11, D-30, D-40, D-43 | FR-AUTH-001, FR-MAP-001, FR-CMT-001, FR-CMT-007, FR-WTH-001 |
| UR-AUTH-002 | Sebagai calon Warga, saya dapat mendaftar melalui pendaftaran publik yang hanya membuat akun Warga. | Must | Disepakati | D-03 | FR-AUTH-002 |
| UR-AUTH-003 | Sebagai Warga, saya dapat login dan logout dengan aman. | Must | Disepakati | D-01, D-03 | FR-AUTH-003 |
| UR-AUTH-004 | Sebagai Admin, saya dapat login dan mengakses panel admin. | Must | Disepakati | D-01, D-02 | FR-AUTH-003, FR-AUTH-004 |
| UR-AUTH-005 | Sebagai pemilik sistem, saya membutuhkan pembedaan hak akses Pengunjung, Warga, dan Admin yang ditegakkan di server. | Must | Disepakati | D-01 | FR-AUTH-004 |
| UR-AUTH-006 | Sebagai BPBD, saya membutuhkan lebih dari satu akun Admin. | Must | Disepakati | D-02 | FR-AUTH-005 |
| UR-AUTH-007 | Sebagai Warga, saya dapat memulihkan akun melalui lupa password. | Could | **Pending** | PD-04 | FR-AUTH-006 |
| UR-AUTH-008 | Sebagai Warga dengan akun nonaktif, saya tidak dapat login dan melihat pesan bahwa akun dinonaktifkan oleh Admin. | Must | Disepakati | D-37 | FR-AUTH-007 |

### 4.2 Profil Warga

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-PRF-001 | Sebagai Warga, saya dapat mengubah nama dan foto profil saya. | Must | Disepakati | D-15 | FR-PRF-001 |
| UR-PRF-002 | Sebagai Warga, saya tidak dapat mengubah email akun saya. | Must | Disepakati | D-15 | FR-PRF-002 |

> Format dan ukuran foto profil masih **Pending PD-28**; perubahan nama tetap dapat berjalan.

### 4.3 Pelaporan Bencana

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-REP-001 | Sebagai Warga, saya dapat membuat laporan dengan jenis Banjir, Kebakaran, atau Longsor. | Must | Disepakati | D-04 | FR-REP-001, FR-REP-002 |
| UR-REP-002 | Sebagai Warga, saya dapat mengisi lokasi, deskripsi, bukti foto/video sesuai batas D-31, waktu kejadian, dan sistem mencatat waktu pengiriman. | Must | Disepakati | D-05, D-31 | FR-REP-002, FR-REP-004, FR-REP-005 |
| UR-REP-003 | Sebagai Warga, saya dapat memasukkan lokasi secara manual atau memakai Gunakan Lokasi Saya/GPS; sistem menyimpan alamat serta latitude/longitude bila tersedia; jika geocoding lokasi manual gagal, alamat tetap disimpan, tidak ada koordinat palsu, dan pin tidak ditempatkan sembarangan. | Must | Disepakati | D-06, D-55, PD-14 | FR-REP-003 |
| UR-REP-004 | Sebagai Warga, saya dapat melihat daftar laporan milik saya beserta statusnya tanpa dapat menghapusnya. | Must | Disepakati | D-07, D-27 | FR-REP-006, FR-REP-009 |
| UR-REP-005 | Sebagai Warga atau Pengunjung, saya dapat melihat daftar laporan publik aktif yang hanya berisi laporan Terverifikasi dengan marker aktif. | Must | Disepakati | D-09, D-30 | FR-REP-007 |
| UR-REP-006 | Sebagai Warga atau Pengunjung, saya dapat membuka detail laporan terverifikasi yang menampilkan tanggal mulai dan tanggal berakhir dijadwalkan marker, serta waktu pengakhiran aktual hanya bila marker diakhiri lebih awal. | Must | Disepakati | D-01, D-40, D-50 | FR-REP-008, FR-REP-010 |
| UR-REP-007 | Sebagai Warga, saya dapat menyimpan dan melepas bookmark laporan; bookmark tetap tersimpan saat laporan di-soft-delete, muncul kembali saat laporan dipulihkan, dan terhapus bila laporan dihapus permanen. | Must | Disepakati | D-14, D-38 | FR-BKM-001, FR-BKM-002 |
| UR-REP-008 | Sebagai Warga, saya tidak dapat menghapus laporan; saya hanya dapat melihat riwayat laporan milik saya. | Must | Disepakati | D-27 | FR-REP-009 |
| UR-REP-009 | Sebagai Warga atau Pengunjung, saya dapat melihat laporan Terverifikasi yang marker-nya sudah tidak aktif pada halaman publik Riwayat Bencana, termasuk membaca komentar serta menulis/membalas bagi Warga yang login. | Must | Disepakati | D-40, D-43, D-49 | FR-REP-010, FR-CMT-007 |
| UR-REP-010 | Sebagai Warga pemilik laporan Terverifikasi dengan marker aktif, saya dapat mengajukan perpanjangan masa berlaku marker dengan informasi kondisi terbaru, dengan maksimal satu permintaan aktif per laporan. | Must | Disepakati | D-40, D-46 | FR-REP-011, FR-REP-014 |
| UR-REP-011 | Sebagai Warga pemilik, saya dapat melihat riwayat perubahan status laporan beserta status sebelumnya, status terbaru, waktu, dan pelaku perubahan. | Must | Disepakati | D-33 | FR-STS-003 |
| UR-REP-012 | Sebagai Warga pemilik laporan, saya dapat membatalkan permintaan perpanjangan marker selama Admin belum memutuskan, lalu mengajukan permintaan baru bila syarat pengajuan masih terpenuhi. | Must | Disepakati | D-46, D-53 | FR-REP-013 |
| UR-REP-013 | Sebagai Warga pemilik laporan, saya dapat melihat riwayat pengelolaan marker laporan saya sendiri; Warga tidak dapat melihat riwayat marker laporan Warga lain melalui akses khusus riwayat marker. | Must | Disepakati | D-51 | FR-REP-012 |

> Durasi spesifik masa berlaku awal marker per jenis bencana dan ketentuan perpanjangan masih **Pending PD-24**; alur pengajuan dan pengelolaan marker tetap ditetapkan oleh D-40, D-44, D-45, D-46, dan D-53. W-04 dan W-06 tidak bertentangan: kelayakan pengajuan oleh Warga mengikuti D-46, sedangkan keputusan Admin atas pengajuan yang sudah masuk setelah marker kedaluwarsa mengikuti D-44. Penyedia peta/geocoding tetap **Pending PD-14** (D-55).

### 4.4 Komentar dan Balasan

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-CMT-001 | Sebagai Pengunjung, saya dapat membaca komentar pada laporan publik tanpa login. | Must | Disepakati | D-11 | FR-CMT-001 |
| UR-CMT-002 | Sebagai Warga yang sudah login, saya dapat menulis komentar dan membalas komentar Warga lain secara bertingkat tanpa batas. | Must | Disepakati | D-11, D-36 | FR-CMT-002, FR-CMT-003 |
| UR-CMT-003 | Sebagai Warga, saya dapat menghapus komentar saya sendiri dengan soft delete; seluruh balasan di bawahnya ikut tersembunyi dari publik. | Must | Disepakati | D-24, D-28 | FR-CMT-004 |
| UR-CMT-004 | Sebagai Admin, saya dapat menghapus komentar apa pun secara permanen beserta seluruh balasannya. | Must | Disepakati | D-25 | FR-CMT-005 |
| UR-CMT-005 | Sebagai Admin, saya dapat memulihkan komentar yang di-soft-delete; pemulihan komentar utama memperlihatkan kembali balasan yang sebelumnya aktif, sedangkan balasan yang di-soft-delete sendiri oleh penulisnya tetap tersembunyi dan tidak dibatalkan status soft delete-nya; tanpa notifikasi khusus. | Must | Disepakati | D-36, D-42 | FR-CMT-006 |
| UR-CMT-006 | Sebagai Warga yang login, saya dapat menulis komentar dan membalas komentar pada halaman Riwayat Bencana; Pengunjung dan Warga dapat membacanya; hak akses dan aturan penghapusan komentar mengikuti ketentuan komentar yang berlaku. | Must | Disepakati | D-43 | FR-CMT-001, FR-CMT-002, FR-CMT-003, FR-CMT-007 |

### 4.5 Notifikasi

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-NTF-001 | Sebagai Warga, saya menerima notifikasi di dalam aplikasi ketika status laporan saya berubah. | Must | Disepakati | D-12 | FR-NTF-001, FR-NTF-002 |
| UR-NTF-002 | Sebagai Warga, saya dapat melihat daftar notifikasi dan menandainya sudah dibaca. | Must | Disepakati | D-12 | FR-NTF-002 |
| UR-NTF-003 | Sebagai pengguna, saya menerima notifikasi aktivitas untuk pengiriman laporan, perubahan status laporan, komentar, dan balasan. | Must | Disepakati | D-34 | FR-NTF-003 |
| UR-NTF-004 | Sebagai Warga, saya dapat mengaktifkan atau menonaktifkan seluruh notifikasi, termasuk pop-up BMKG; jika dinonaktifkan, peringatan BMKG tetap dapat dilihat melalui halaman informasi cuaca. | Must | Disepakati | D-34, D-35 | FR-NTF-004, FR-WTH-003 |

> Penerima dan aturan pemicu rinci untuk notifikasi pengiriman laporan, komentar, dan balasan masih **Pending PD-26**. Perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan masih **Pending PD-25**.

### 4.6 Peta

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-MAP-001 | Sebagai Pengunjung atau Warga, saya dapat melihat peta yang hanya menampilkan laporan Terverifikasi dengan marker aktif, belum di-soft delete, dan memiliki koordinat valid; pin diletakkan berdasarkan latitude/longitude. | Must | Disepakati | D-10, D-30, D-40, D-55 | FR-MAP-001 |
| UR-MAP-002 | Sebagai Admin, saya dapat melihat peta seluruh status laporan yang belum dihapus: Menunggu Verifikasi, Terverifikasi, Diproses, dan Ditolak, termasuk marker aktif dan marker kedaluwarsa dengan pembeda visual. | Must | Disepakati | D-38, D-52 | FR-MAP-002 |

### 4.7 Cuaca dan Peringatan BMKG

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-WTH-001 | Sebagai Pengunjung atau Warga, saya dapat melihat informasi cuaca dan peringatan cuaca dari BMKG. | Must | **Pending — menunggu izin resmi kampus** | D-13, PD-01 | FR-WTH-001, FR-WTH-002 |
| UR-WTH-002 | Sebagai Warga, saya menerima pop-up peringatan cuaca BMKG saat peringatan baru diterima ketika aplikasi dibuka, dan saat membuka aplikasi selama peringatan masih aktif. | Must | **Pending — menunggu izin resmi kampus** | D-35, PD-01 | FR-WTH-003 |

### 4.8 Verifikasi dan Pengelolaan Laporan oleh Admin

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-ADM-001 | Sebagai Admin, saya dapat melihat daftar laporan yang masuk beserta statusnya. | Must | Disepakati | D-07 | FR-ADM-001 |
| UR-ADM-002 | Sebagai Admin, saya dapat memverifikasi laporan sehingga berstatus Terverifikasi. | Must | Disepakati | D-07 | FR-ADM-002 |
| UR-ADM-003 | Sebagai Admin, saya dapat menolak laporan dan wajib mengisi alasan penolakan. | Must | Disepakati | D-07, D-08, D-09 | FR-ADM-003, FR-ADM-005 |
| UR-ADM-004 | Sebagai Admin, saya dapat menandai laporan Terverifikasi sebagai Diproses dan mengembalikan status Diproses menjadi Terverifikasi tanpa membuat masa berlaku marker baru secara otomatis. | Must | Disepakati | D-07, D-33, D-45 | FR-ADM-004 |
| UR-ADM-005 | Sebagai Admin, saya dapat melihat riwayat perubahan status laporan beserta status sebelumnya, status terbaru, waktu, dan pelaku perubahan. | Must | Disepakati | D-33 | FR-ADM-006, FR-STS-003 |
| UR-ADM-006 | Sebagai Admin, saya dapat menghapus laporan dengan soft delete tanpa mengubah status laporan; tidak ada hard delete laporan sebagai tindakan rutin. | Must | Disepakati | D-23, D-49 | FR-ADM-007 |
| UR-ADM-007 | Sebagai Admin, saya dapat memulihkan laporan yang telah di-soft delete; laporan kembali tampil sesuai statusnya dan bookmark muncul kembali di daftar Tersimpan; jika marker kedaluwarsa selama dihapus, laporan masuk Riwayat Bencana tanpa reaktivasi marker. | Must | Disepakati | D-29, D-38, D-45, D-49 | FR-ADM-008 |
| UR-ADM-008 | Sebagai Admin, saya dapat memperpanjang masa berlaku marker dan mengakhiri penayangan lebih awal dengan alasan wajib; semua tindakan tercatat dalam riwayat pengelolaan marker. | Must | Disepakati | D-40, D-41, D-44 | FR-ADM-009 |
| UR-ADM-009 | Sebagai Admin, saya menerima notifikasi pengajuan perpanjangan marker dan dapat menyetujui dengan catatan kondisi terbaru serta alasan atau menolak dengan alasan; Admin tetap dapat memproses permintaan menunggu setelah marker kedaluwarsa; semua tindakan tercatat dalam riwayat pengelolaan marker. | Must | Disepakati | D-40, D-41, D-44, D-47 | FR-ADM-010 |
| UR-ADM-010 | Sebagai Admin berwenang, saya dapat melihat riwayat marker seluruh laporan dan mengakses Activity Log untuk kebutuhan audit, sesuai hak akses yang ditetapkan. | Must | Disepakati | D-48, D-51 | FR-ADM-011, FR-ADM-012 |

### 4.9 Pengelolaan Akun Warga oleh Admin

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-USR-001 | Sebagai Admin, saya dapat melihat daftar dan detail akun Warga. | Must | Disepakati | D-16 | FR-USR-001 |
| UR-USR-002 | Sebagai Admin, saya dapat menonaktifkan dan mengaktifkan kembali akun Warga; akun nonaktif tidak dapat login, membuat laporan, atau berkomentar, datanya tetap tersimpan, dan laporan Terverifikasinya tetap tampil publik selama aktif dan belum dihapus. | Must | Disepakati | D-37 | FR-USR-002, FR-AUTH-007 |
| UR-USR-003 | Sebagai Admin, saya dapat menghapus akun Warga beserta seluruh data terkait secara permanen dengan alasan wajib dan konfirmasi; balasan Warga lain pada thread komentar akun tersebut ikut terhapus, tindakan Admin dicatat dalam log aktivitas, dan informasi Warga dalam Activity Log dianonimkan serta dipertahankan sampai retensi berakhir. | Must | Disepakati | D-17, D-26, D-32, D-48 | FR-USR-003, FR-ADM-012 |

### 4.10 Dashboard

| ID | Kebutuhan Pengguna | Prioritas | Status | Acuan | FR Terkait |
|---|---|---|---|---|---|
| UR-DASH-001 | Sebagai Warga, saya dapat melihat ringkasan laporan terverifikasi aktif, peta, dan cuaca jika aktif pada dashboard. | Should | Disepakati | D-10, D-12, D-13, D-30 | FR-DASH-001 |
| UR-DASH-002 | Sebagai Admin, saya dapat melihat ringkasan jumlah laporan per status dan daftar laporan terbaru. | Should | Disepakati | D-07, D-16 | FR-DASH-002 |

> Dashboard tidak boleh menampilkan data demo/statis sebagai data nyata; data demo dibersihkan sebelum peluncuran resmi sesuai D-39.

---

## 5. Perjalanan Pengguna

### 5.1 J-01 — Pengunjung Membaca Informasi Publik

1. Pengunjung membuka dashboard publik.
2. Sistem menampilkan laporan **Terverifikasi** yang marker-nya aktif dan peta yang hanya berisi laporan **Terverifikasi** aktif (UR-REP-005, UR-MAP-001).
3. Pengunjung membuka detail laporan dan membaca komentar tanpa login; detail menampilkan tanggal mulai dan tanggal berakhir dijadwalkan marker, serta waktu pengakhiran aktual bila marker diakhiri lebih awal (UR-REP-006, UR-CMT-001).
4. Pengunjung dapat membuka halaman publik **Riwayat Bencana** untuk laporan Terverifikasi yang marker-nya sudah tidak aktif dan membaca komentar di dalamnya (UR-REP-009, UR-CMT-006, D-43).
5. Jika integrasi BMKG aktif, pengunjung melihat cuaca/peringatan (UR-WTH-001, **Pending**).
6. Pengunjung yang mencoba menulis komentar diarahkan untuk login (UR-CMT-002).

### 5.2 J-02 — Warga Melapor dan Memantau

1. Warga mendaftar melalui pendaftaran publik (UR-AUTH-002).
2. Warga login (UR-AUTH-003). Jika akun dinonaktifkan Admin, login ditolak dengan pesan akun dinonaktifkan oleh Admin (UR-AUTH-008).
3. Warga membuat laporan: jenis, deskripsi, lokasi manual/GPS, bukti media sesuai batas D-31, waktu kejadian (UR-REP-001, UR-REP-002, UR-REP-003).
4. Sistem menyimpan laporan dengan status **Menunggu Verifikasi** dan mencatat waktu pengiriman (UR-REP-002).
5. Warga memantau status pada daftar laporan miliknya; Warga tidak memiliki aksi menghapus laporan (UR-REP-004, UR-REP-008).
6. Setelah Admin mengubah status, Warga menerima notifikasi in-app dan dapat melihat riwayat perubahan status laporan serta riwayat marker laporannya sendiri (UR-NTF-001, UR-NTF-002, UR-REP-011, UR-REP-013).
7. Warga dapat berkomentar/balas (bertingkat tanpa batas), menghapus komentarnya sendiri (soft delete), mengajukan perpanjangan marker dengan kondisi terbaru saat marker aktif, membatalkan permintaan yang belum diputuskan, dan menyimpan bookmark (UR-CMT-002, UR-CMT-003, UR-REP-010, UR-REP-012, UR-REP-007).
8. Warga dapat mengaktifkan/menonaktifkan seluruh notifikasi, termasuk pop-up BMKG; peringatan BMKG tetap dapat dibaca di halaman informasi cuaca (UR-NTF-004).
9. Warga mengelola nama dan foto profil; email tetap (UR-PRF-001, UR-PRF-002).

### 5.3 J-03 — Admin Memverifikasi dan Mengelola

1. Admin login dan masuk ke panel admin (UR-AUTH-004, UR-AUTH-005).
2. Admin melihat antrean laporan **Menunggu Verifikasi** (UR-ADM-001).
3. Admin memverifikasi laporan (UR-ADM-002) atau menolak dengan alasan wajib (UR-ADM-003).
4. Admin menandai laporan terverifikasi sebagai **Diproses** atau mengembalikan **Diproses** menjadi **Terverifikasi** (UR-ADM-004).
5. Admin dapat melihat peta seluruh status laporan yang belum dihapus: Menunggu Verifikasi, Terverifikasi, Diproses, Ditolak, termasuk marker aktif dan marker kedaluwarsa dengan pembeda visual (UR-MAP-002, D-52).
6. Laporan **Ditolak** dan **Menunggu Verifikasi** tidak muncul di daftar/peta publik (UR-ADM-003, UR-REP-005, UR-MAP-001).
7. Admin mengelola masa berlaku marker: memperpanjang atas inisiatif sendiri, mengakhiri lebih awal, serta memutuskan pengajuan perpanjangan dengan alasan wajib (termasuk setelah marker kedaluwarsa dengan mempertahankan `marker_starts_at` lama); Admin dapat memproses permintaan menunggu setelah marker kedaluwarsa; seluruh Admin aktif menerima notifikasi pengajuan; semua tindakan tercatat dalam riwayat pengelolaan marker (UR-ADM-008, UR-ADM-009, UR-CMT-005).
8. Admin dapat menghapus laporan dengan soft delete, memulihkannya kembali, memulihkan komentar yang di-soft-delete (balasan yang di-soft-delete sendiri tetap tersembunyi), dan menghapus komentar dengan hard delete beserta balasannya (UR-ADM-006, UR-ADM-007, UR-CMT-004, UR-CMT-005).
9. Admin mengelola akun Warga: menonaktifkan/mengaktifkan kembali, serta menghapus permanen dengan alasan wajib, konfirmasi, cascade termasuk balasan Warga lain pada thread, pencatatan log aktivitas, dan anonimisasi informasi Warga pada Activity Log; Admin juga dapat melihat riwayat marker seluruh laporan dan Activity Log sesuai kewenangan (UR-USR-001, UR-USR-002, UR-USR-003, UR-ADM-010).
10. Setiap perubahan status dan aksi Admin tercatat dalam riwayat yang dapat dilihat Admin dan Warga pemilik; Warga hanya dapat melihat riwayat marker laporan miliknya sendiri (UR-ADM-005, UR-REP-011, UR-REP-013, D-51).

---

## 6. Kriteria Penerimaan Pengguna

| ID | Kriteria Penerimaan | Terkait |
|---|---|---|
| AC-UR-001 | Pengunjung dapat membuka daftar, peta, detail, dan komentar tanpa login; tidak ada aksi tulis yang tersedia. | UR-AUTH-001, UR-CMT-001 |
| AC-UR-002 | Pendaftaran publik selalu menghasilkan akun berperan `warga`; tidak ada jalur registrasi Admin. | UR-AUTH-002 |
| AC-UR-003 | Warga dapat login, logout, dan sesi tidak dapat dipakai setelah logout. | UR-AUTH-003 |
| AC-UR-004 | Admin dapat login dan seluruh route/aksi Admin menolak peran non-Admin. | UR-AUTH-004, UR-AUTH-005 |
| AC-UR-005 | Minimal dua akun Admin dapat dibuat dan digunakan tanpa saling menimpa. | UR-AUTH-006 |
| AC-UR-006 | Warga dapat mengubah nama/foto; permintaan perubahan email ditolak. | UR-PRF-001, UR-PRF-002 |
| AC-UR-007 | Laporan tersimpan dengan tiga jenis yang valid, media, waktu kejadian, dan waktu pengiriman. | UR-REP-001, UR-REP-002 |
| AC-UR-008 | Lokasi manual dan GPS sama-sama dapat dipakai; alamat dan koordinat tersimpan bila tersedia; jika geocoding gagal, alamat tetap disimpan, koordinat tidak dipalsukan, dan pin tidak ditempatkan sembarangan. | UR-REP-003 |
| AC-UR-009 | Daftar publik dan peta publik tidak pernah memuat status selain `Terverifikasi` serta marker yang tidak aktif/soft-deleted. | UR-REP-005, UR-MAP-001 |
| AC-UR-010 | Warga melihat seluruh laporan miliknya dan status terbarunya, tanpa aksi menghapus laporan. | UR-REP-004, UR-REP-008 |
| AC-UR-011 | Komentar dapat dibaca tanpa login; penulisan tanpa login ditolak. | UR-CMT-001, UR-CMT-002 |
| AC-UR-012 | Balasan komentar tampil terhubung ke komentar induk. | UR-CMT-002 |
| AC-UR-013 | Notifikasi status laporan muncul dan dapat ditandai dibaca. | UR-NTF-001, UR-NTF-002 |
| AC-UR-014 | Bookmark dapat disimpan/dilepas dan tetap konsisten setelah login ulang. | UR-REP-007 |
| AC-UR-015 | Admin dapat memverifikasi, menolak dengan alasan, dan menandai Diproses sesuai aturan transisi. | UR-ADM-002, UR-ADM-003, UR-ADM-004 |
| AC-UR-016 | Setiap laporan Ditolak memiliki alasan dan tidak tampil publik. | UR-ADM-003 |
| AC-UR-017 | Admin dapat menghapus akun Warga; seluruh laporan, komentar, balasan, bookmark, notifikasi, dan riwayat terkait hilang permanen, termasuk data yang sebelumnya di-soft delete; informasi Warga dalam Activity Log dianonimkan dan catatan non-identifying dipertahankan sampai retensi berakhir. | UR-USR-003 |
| AC-UR-018 | Integrasi BMKG tidak aktif sebelum izin resmi tercatat. | UR-WTH-001 |
| AC-UR-019 | Dashboard hanya menampilkan agregasi dari data yang telah didefinisikan, tanpa metrik baru. | UR-DASH-001, UR-DASH-002 |
| AC-UR-020 | Laporan yang di-soft delete Admin tidak tampil pada peta publik, daftar publik, daftar Warga, maupun Riwayat Bencana; status laporan tidak berubah dan Admin dapat memulihkannya; tidak ada hard delete laporan rutin. | UR-ADM-006, UR-ADM-007 |
| AC-UR-021 | Warga hanya dapat soft delete komentarnya sendiri; seluruh balasan di bawahnya ikut tersembunyi; Admin dapat hard delete komentar apa pun beserta seluruh balasannya; komentar pada Riwayat Bencana mengikuti aturan yang sama. | UR-CMT-003, UR-CMT-004, UR-CMT-006 |
| AC-UR-022 | Tidak ada field, input, atau tampilan tingkat keparahan laporan. | D-22 |
| AC-UR-023 | Permintaan Warga untuk menghapus laporan ditolak; Warga hanya dapat melihat riwayat. | UR-REP-008 |
| AC-UR-024 | Admin dapat memulihkan laporan soft-deleted; laporan kembali tampil sesuai statusnya. | UR-ADM-007 |
| AC-UR-025 | Bukti laporan dibatasi minimal satu dan maksimal lima file, maksimal 5 MB per file, foto JPG/JPEG/PNG, video MP4/MOV, durasi video maksimal 60 detik per file. | UR-REP-002 |
| AC-UR-026 | Daftar dan peta publik aktif hanya menampilkan laporan Terverifikasi dengan marker aktif, belum di-soft delete, dan berkoordinat valid; laporan Menunggu Verifikasi dan Ditolak tidak tampil publik; laporan dengan marker kedaluwarsa/diakhiri masuk halaman publik Riwayat Bencana dan status verifikasinya tidak berubah. | UR-REP-005, UR-REP-009, UR-MAP-001 |
| AC-UR-027 | Detail laporan publik Terverifikasi menampilkan tanggal mulai dan tanggal berakhir dijadwalkan marker; waktu pengakhiran aktual ditampilkan hanya bila marker diakhiri lebih awal dan dibedakan dari tanggal berakhir dijadwalkan. | UR-REP-006 |
| AC-UR-028 | Admin dapat memperpanjang atau mengakhiri penayangan marker lebih awal dengan alasan wajib; Warga pemilik laporan Terverifikasi dengan marker aktif dapat mengajukan perpanjangan dengan informasi kondisi terbaru, maksimal satu permintaan aktif per laporan, dan dapat membatalkan selama belum diputuskan Admin; keputusan hanya oleh Admin dengan alasan wajib; pengajuan tidak otomatis memperpanjang; Admin tetap dapat memproses permintaan menunggu setelah marker kedaluwarsa dan persetujuan setelah kedaluwarsa mempertahankan `marker_starts_at` lama serta memperbarui `marker_expires_at`; notifikasi pengajuan dikirim ke seluruh Admin aktif; semua tindakan tercatat dalam riwayat pengelolaan marker. | UR-REP-010, UR-REP-012, UR-ADM-008, UR-ADM-009 |
| AC-UR-029 | Riwayat perubahan status dapat dilihat Admin dan Warga pemilik serta menampilkan status sebelum, status terbaru, waktu, dan pelaku perubahan; transisi Diproses→Terverifikasi tersedia dan tercatat tanpa membuat masa berlaku marker baru. | UR-REP-011, UR-ADM-005, UR-ADM-004 |
| AC-UR-030 | Akun Warga dapat dinonaktifkan dan diaktifkan kembali; akun nonaktif tidak dapat login dan melihat pesan dinonaktifkan oleh Admin, datanya tetap tersimpan, tidak dapat membuat laporan/komentar, dan laporan Terverifikasinya tetap tampil publik selama marker aktif dan belum dihapus. | UR-USR-002, UR-AUTH-008 |
| AC-UR-031 | Penghapusan akun Warga memerlukan alasan wajib, menampilkan konfirmasi, menghapus akun, profil, laporan, komentar, balasan, bookmark, notifikasi, termasuk balasan Warga lain pada thread komentar akun tersebut, mencatat tindakan Admin dalam log aktivitas, dan menganonimkan informasi Warga pada Activity Log yang dipertahankan sampai retensi berakhir. | UR-USR-003 |
| AC-UR-032 | Notifikasi aktivitas mencakup pengiriman laporan, perubahan status laporan, komentar, dan balasan; Warga dapat mengaktifkan/menonaktifkan seluruh notifikasi termasuk pop-up BMKG; jika dinonaktifkan, peringatan BMKG tetap dapat dilihat pada halaman informasi cuaca. | UR-NTF-003, UR-NTF-004, UR-WTH-002 |
| AC-UR-033 | Balasan komentar bertingkat tanpa batas; Admin dapat memulihkan komentar yang di-soft-delete; pemulihan komentar utama memperlihatkan balasan yang sebelumnya aktif, sedangkan balasan yang di-soft-delete sendiri tetap tersembunyi dan status soft delete-nya tidak dibatalkan; tidak ada notifikasi khusus saat pemulihan; hard delete Admin tetap berlaku. | UR-CMT-002, UR-CMT-005, UR-CMT-004 |
| AC-UR-034 | Bookmark tetap tersimpan saat laporan di-soft-delete, muncul kembali di daftar Tersimpan saat laporan dipulihkan, dan terhapus saat laporan dihapus permanen; peta Admin menampilkan seluruh status laporan yang belum dihapus dengan pembeda visual marker aktif dan kedaluwarsa. | UR-REP-007, UR-ADM-007, UR-MAP-002 |
| AC-UR-035 | Data demo dibersihkan sebelum peluncuran resmi dan tidak tercampur dengan laporan nyata masyarakat. | D-39 |
| AC-UR-036 | Setiap tindakan Admin yang mengubah masa berlaku marker (menyetujui/menolak perpanjangan, memperpanjang atas inisiatif sendiri, mengakhiri lebih awal) wajib memiliki alasan yang tersimpan dan dapat diperiksa melalui riwayat marker. | UR-ADM-008, UR-ADM-009 |
| AC-UR-037 | Pemulihan komentar induk oleh Admin tidak membatalkan status soft delete balasan yang dihapus sendiri oleh penulisnya; balasan tersebut tetap tersembunyi. | UR-CMT-005 |
| AC-UR-038 | Komentar pada Riwayat Bencana dapat dibaca Pengunjung dan Warga; Warga login dapat menulis dan membalas; aturan hapus/soft delete/pemulihan mengikuti ketentuan komentar. | UR-REP-009, UR-CMT-006 |
| AC-UR-039 | Persetujuan perpanjangan setelah marker kedaluwarsa mempertahankan tanggal mulai lama (`marker_starts_at`), memperbarui `marker_expires_at` sesuai tanggal akhir baru, tidak mengatur ulang tanggal mulai, dan mencatat keputusan serta alasan Admin. | UR-ADM-009 |
| AC-UR-040 | Soft delete laporan tidak menjeda masa berlaku marker; pemulihan laporan dengan marker kedaluwarsa masuk Riwayat Bencana tanpa mengaktifkan kembali marker; transisi Diproses→Terverifikasi memakai masa berlaku lama tanpa membuat masa berlaku baru. | UR-ADM-004, UR-ADM-007 |
| AC-UR-041 | Hanya pemilik laporan Terverifikasi dengan marker aktif yang dapat mengajukan perpanjangan; pengajuan duplikat saat permintaan aktif ditolak; permintaan dibatalkan hanya sebelum keputusan Admin dan pengajuan baru dimungkinkan setelah pembatalan bila syarat terpenuhi. | UR-REP-010, UR-REP-012 |
| AC-UR-042 | Pengajuan perpanjangan marker memberi notifikasi kepada seluruh akun Admin yang masih aktif. | UR-ADM-009 |
| AC-UR-043 | Activity Log disimpan maksimal satu tahun, dihapus permanen otomatis setelah melewati retensi, hanya dapat diakses Admin berwenang, mencatat jenis aktivitas/waktu/informasi audit, tidak menyimpan password/token/rahasia, dan dianonimkan untuk informasi Warga saat akun Warga dihapus permanen. | UR-USR-003, UR-ADM-010 |
| AC-UR-044 | Tidak ada fitur hard delete laporan oleh Admin sebagai tindakan pengelolaan rutin; laporan soft-deleted tidak tampil di peta publik, daftar publik, daftar Warga, maupun Riwayat Bencana; hard delete laporan hanya terjadi melalui penghapusan permanen akun Warga. | UR-ADM-006, UR-REP-008 |
| AC-UR-045 | Detail laporan publik Terverifikasi menampilkan `marker_expires_at` dan, bila diakhiri lebih awal, `marker_ended_at`; waktu pengakhiran aktual tidak ditampilkan bila marker tidak diakhiri lebih awal. | UR-REP-006 |
| AC-UR-046 | Riwayat marker dapat dilihat Admin untuk seluruh laporan dan Warga hanya untuk laporan miliknya sendiri; akses Warga ke riwayat marker laporan Warga lain ditolak. | UR-REP-013, UR-ADM-010 |
| AC-UR-047 | Peta Admin dapat menampilkan marker aktif dan marker kedaluwarsa; marker kedaluwarsa memiliki tampilan visual yang berbeda. | UR-MAP-002 |
| AC-UR-048 | Alur lokasi hingga pin peta berjalan: lokasi manual/Gunakan Lokasi Saya -> alamat/koordinat -> laporan -> pemeriksaan Admin -> pin publik hanya untuk Terverifikasi dengan marker aktif dan belum soft delete -> pilih pin melihat detail; koordinat menjadi dasar pin; kegagalan geocoding tidak membuat koordinat palsu dan alamat dipertahankan. | UR-REP-003, UR-REP-005, UR-MAP-001 |

---

## 7. Traceability Ringkas

| Kelompok UR | FR Terkait | Dokumen Data |
|---|---|---|
| UR-AUTH-001…008 | FR-AUTH-001…007 | DR-USR-001, DR-SES-001 |
| UR-PRF-001…002 | FR-PRF-001…002 | DR-USR-001 |
| UR-REP-001…013 | FR-REP-001…014, FR-BKM-001…002, FR-STS-003 | DR-REP-001, DR-MED-001, DR-SAV-001, DR-MKR-001, DR-MER-001 |
| UR-CMT-001…006 | FR-CMT-001…007 | DR-CMT-001 |
| UR-NTF-001…004 | FR-NTF-001…004 | DR-NTF-001, DR-USR-001 |
| UR-MAP-001…002 | FR-MAP-001…002 | DR-REP-001 |
| UR-WTH-001…002 | FR-WTH-001…003 | DR-WTH-001 (kondisional, Pending) |
| UR-ADM-001…010 | FR-ADM-001…012, FR-STS-001…003 | DR-REP-001, DR-HIS-001, DR-CAS-001, DR-MKR-001, DR-MER-001, DR-LOG-001 |
| UR-USR-001…003 | FR-USR-001…003, FR-ADM-012 | DR-USR-001, DR-CAS-001, DR-LOG-001 |
| UR-DASH-001…002 | FR-DASH-001…002 | DR-REP-001 |

---

## 8. Hal yang Masih Pending pada Kebutuhan Pengguna

| ID | Kebutuhan | Alasan Pending | Dampak pada PRD |
|---|---|---|---|
| UR-AUTH-007 | Lupa password | PD-04 belum diputuskan | FR-AUTH-006 dan tabel token belum final |
| UR-WTH-001 | Cuaca dan peringatan BMKG | Izin resmi kampus belum diperoleh (PD-01) | Seluruh FR cuaca berstatus Pending |
| UR-WTH-002 | Pop-up peringatan BMKG | Izin resmi kampus belum diperoleh (PD-01) | FR-WTH-003 berstatus Pending |

> **Sub-aspek Pending:** durasi spesifik masa berlaku awal marker per jenis bencana dan ketentuan perpanjangan mengikuti **PD-24**; penyedia peta/geocoding mengikuti **PD-14**; perlakuan notifikasi terkait laporan yang di-soft delete/dipulihkan mengikuti **PD-25**; penerima dan pemicu rinci notifikasi aktivitas mengikuti **PD-26**; format/ukuran foto profil mengikuti **PD-28**. **PD-27 telah ditutup oleh D-42 (W-02):** balasan yang di-soft-delete sendiri oleh penulisnya tetap tersembunyi saat komentar induk dipulihkan, sedangkan balasan yang sebelumnya aktif kembali terlihat. `UR-REP-010`, `UR-REP-012`, `UR-REP-013`, `UR-ADM-008`, `UR-ADM-009`, `UR-ADM-010`, `UR-NTF-003`, `UR-CMT-005`, `UR-CMT-006`, `UR-USR-002`, `UR-USR-003`, dan `UR-REP-007` tetap berstatus **Disepakati**; yang Pending hanya sub-aspek tersebut.
>
> Tidak ada kebutuhan pengguna lain yang ditambahkan di luar keputusan D-01 sampai D-55. Aturan retensi Activity Log satu tahun (D-48) adalah keputusan desain proyek dan tidak menyatakan kepatuhan UU PDP atau kebijakan kampus telah diverifikasi; PD-12 dan PD-21 tetap Pending.
