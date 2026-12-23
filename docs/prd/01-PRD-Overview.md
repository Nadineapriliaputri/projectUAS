# 01 — PRD Overview: SIAGA PLUS

> **Status dokumen:** Draft hasil penyelarasan **v0.6**. Belum dianggap final sampai diperiksa dan disetujui oleh pemangku kepentingan.
>
> Dokumen ini adalah acuan utama untuk lima dokumen PRD lainnya. Setiap perubahan keputusan wajib diselaraskan ke seluruh dokumen.

## Kontrol Dokumen

| Atribut | Nilai |
|---|---|
| ID Dokumen | PRD-SIAGA-01 |
| Nama Produk | SIAGA PLUS (Sistem Informasi Pelaporan dan Pemantauan Bencana) |
| Wilayah | Kota Balikpapan, Kalimantan Timur |
| Versi | 0.6 |
| Status | Draft hasil penyelarasan v0.6 — belum final |
| Tanggal | 22 Desember 2026 |
| Penyusun | Tim Produk SIAGA PLUS — **Pending penunjukan penanggung jawab** |
| Penyunting | Tim Teknis SIAGA PLUS — **Pending penunjukan penanggung jawab** |
| Persetujuan | **Pending** (lihat Bagian 12) |

## Riwayat Revisi

| Versi | Tanggal | Perubahan | Status |
|---|---|---|---|
| 0.1 | 13 Desember 2026 | Penyusunan awal enam dokumen PRD berdasarkan hasil pemeriksaan project dan keputusan kebutuhan yang telah disepakati | Draft |
| 0.2 | 13 Desember 2026 | Rekonsiliasi keputusan: penghapusan tingkat keparahan; soft delete laporan oleh Admin; soft delete komentar oleh Warga; hard delete komentar oleh Admin; penegasan multi-admin, balasan antar-Warga, penghapusan akun permanen, dan status BMKG | Draft |
| 0.3 | 13 Desember 2026 | Validasi terbaru: Warga tidak boleh menghapus laporan; Admin dapat memulihkan laporan soft-deleted; soft delete komentar induk menyembunyikan seluruh balasan; penegasan hard delete komentar/balasan saat akun Warga dihapus | Draft |
| 0.4 | 13 Desember 2026 | Perbaikan Final Review: standardisasi status Pending, PD-21–PD-23, indeks/query arsip, filter dashboard, dan perapian tabel Pending | Draft |
| 0.5 | 15 Desember 2026 | Penambahan keputusan D-30–D-40: visibilitas laporan aktif, batas bukti laporan, penghapusan akun Warga beralasan dan tercatat, transisi Diproses→Terverifikasi, riwayat status, notifikasi aktivitas dan pop-up BMKG, balasan tanpa batas serta pemulihan komentar, aktivasi/nonaktivasi akun, peta Admin dan bookmark, pembersihan data demo, serta masa berlaku marker bencana | Draft |
| 0.6 | 22 Desember 2026 | Revisi menyeluruh berdasarkan audit v0.5: penerapan keputusan W-01–W-10 (D-41–D-50) dan keputusan tambahan marker (D-51–D-55); pemulihan komentar dan balasan (PD-27 ditutup); komentar pada Riwayat Bencana; persetujuan perpanjangan setelah kedaluwarsa; masa berlaku marker saat laporan di-soft-delete dan transisi Diproses→Terverifikasi; kelayakan, duplikasi, dan pembatalan pengajuan perpanjangan; notifikasi ke seluruh Admin aktif; retensi dan anonimisasi Activity Log; larangan hard delete laporan rutin; informasi masa berlaku marker pada detail laporan; riwayat marker, peta Admin, alur lokasi dan pin peta; tabel transisi marker; skenario pengujian wajib | Draft |

---

## 1. Tujuan Dokumen

Dokumen ini menetapkan gambaran umum produk, ruang lingkup, keputusan yang telah disepakati, batasan, serta hubungan antardokumen PRD SIAGA PLUS. Dokumen ini menjadi dasar penyusunan:

1. `02-PRD-User-Requirements.md` — kebutuhan pengguna dan matriks hak akses.
2. `03-PRD-Functional-Requirements.md` — kebutuhan fungsional beserta ID dan kriteria penerimaan.
3. `04-PRD-Non-Functional-Requirements.md` — kualitas sistem, keamanan, kinerja, dan kepatuhan.
4. `05-PRD-Database-Requirements.md` — model data, relasi, constraint, dan dukungan basis data.
5. `06-PRD-Implementation-Roadmap.md` — urutan fase, dependensi, risiko, dan kriteria rilis.

Dokumen ini **bukan** dokumen desain teknis final dan **bukan** persetujuan integrasi pihak ketiga.

---

## 2. Ringkasan Kondisi Project Saat Ini

Berdasarkan pemeriksaan project pada branch `frontend-final`:

- Project merupakan **prototype frontend Next.js 16 (App Router) + TypeScript + Tailwind CSS**.
- Terdapat **20 halaman** (12 halaman publik/warga dan 8 halaman admin) serta **1 API route** (`/api/weather`).
- Seluruh data laporan masih disimpan pada **array memori dan `localStorage`**; belum ada database, ORM, migrasi, API CRUD, server action, maupun `middleware`.
- Login, registrasi, dan logout masih berupa **simulasi frontend**. Kredensial admin masih tertanam di kode client dan panel admin belum terlindungi.
- Pembuatan laporan, verifikasi, dan penghapusan laporan **hilang saat halaman dimuat ulang**.
- Komentar, bookmark, dan status baca notifikasi memakai `localStorage`, tetapi belum terhubung ke akun pengguna.
- Peta dan integrasi prakiraan cuaca BMKG sudah ada secara teknis, tetapi **izin resmi integrasi BMKG belum diperoleh**.
- Profil warga belum dipersistensi dan email masih dapat diubah.

Kondisi tersebut menjadi **baseline implementasi**, bukan target akhir. Selisih antara kondisi saat ini dan kebutuhan sistem dicatat pada dokumen 03 dan 06.

---

## 3. Visi, Misi, dan Tujuan Produk

### Visi

Masyarakat Balikpapan memperoleh kanal pelaporan bencana yang cepat, terverifikasi, transparan, dan mudah diakses, serta didukung informasi cuaca yang terpercaya.

### Misi

1. Menyediakan pelaporan bencana yang mudah bagi Warga untuk jenis **Banjir, Kebakaran, dan Longsor**.
2. Menjamin laporan diverifikasi Admin sebelum dipublikasikan.
3. Menyediakan peta dan daftar laporan yang hanya menampilkan laporan **Terverifikasi**.
4. Menyediakan ruang komentar dan balasan sebagai kanal informasi warga.
5. Menyediakan notifikasi dalam aplikasi atas perubahan status laporan.
6. Menyediakan informasi cuaca dan peringatan dari BMKG **setelah izin resmi diperoleh**.
7. Menjaga keamanan akun, data pribadi, dan data lokasi Warga.

### Tujuan Produk

| ID | Tujuan | Indikator Keberhasilan | Status |
|---|---|---|---|
| O-01 | Warga dapat mengirim laporan bencana secara lengkap | 100% laporan baru memiliki jenis, deskripsi, lokasi, bukti media, waktu kejadian, dan waktu pengiriman | Disepakati |
| O-02 | Hanya laporan terverifikasi yang tampil ke publik | 0 laporan non-`Terverifikasi` pada daftar publik dan peta publik | Disepakati |
| O-03 | Penolakan laporan selalu memiliki alasan | 100% laporan `Ditolak` memiliki `rejection_reason` | Disepakati |
| O-04 | Hak akses tiga peran berjalan di server | 100% aksi terlindungi diuji dengan matriks peran | Disepakati |
| O-05 | Penghapusan akun Warga bersifat permanen | Uji cascade membuktikan tidak ada data terkait yang tersisa | Disepakati |
| O-06 | Integrasi BMKG hanya aktif setelah izin resmi | Tidak ada data BMKG produksi sebelum izin tercatat | **Pending** |
| O-07 | Laporan publik aktif hanya menampilkan laporan Terverifikasi dengan marker aktif; laporan kedaluwarsa tetap tersimpan dan masuk Riwayat Bencana | Uji daftar/peta aktif, Riwayat Bencana, dan status laporan | Disepakati |
| O-08 | Masa berlaku marker bencana dapat dikelola Admin dan diajukan perpanjangannya oleh Warga | Uji kedaluwarsa, perpanjangan, pengakhiran lebih awal, dan riwayat pengelolaan marker | Disepakati |

---

## 4. Ruang Lingkup

### 4.1 Termasuk Ruang Lingkup

| Modul | Cakupan |
|---|---|
| Autentikasi dan peran | Registrasi Warga, login, logout, pembedaan Pengunjung/Warga/Admin, dukungan multi-admin, penolakan login akun nonaktif dengan pesan akun dinonaktifkan oleh Admin |
| Profil Warga | Ubah nama dan foto; email tidak dapat diubah; format/ukuran foto profil **Pending PD-28** |
| Pelaporan | Buat laporan tiga jenis, lokasi manual/GPS, alamat dan koordinat latitude/longitude, geocoding lokasi manual bila penyedia tersedia, bukti media dengan maksimal 5 file per laporan, maksimal 5 MB per file, foto JPG/JPEG/PNG, video MP4/MOV, durasi video maksimal 60 detik per file, waktu kejadian, waktu pengiriman |
| Daftar dan detail laporan | Daftar publik aktif terverifikasi, halaman publik Riwayat Bencana untuk laporan Terverifikasi yang marker-nya tidak aktif, daftar laporan milik Warga, detail laporan, tanggal mulai dan berakhir penayangan marker pada detail publik serta waktu pengakhiran aktual bila diakhiri lebih awal |
| Verifikasi Admin | Verifikasi, penolakan dengan alasan wajib, penandaan Diproses, pengembalian Diproses menjadi Terverifikasi tanpa membuat masa berlaku marker baru, penyembunyian laporan Menunggu Verifikasi dan Ditolak dari publik, riwayat perubahan status untuk Admin dan Warga pemilik |
| Penghapusan laporan | Admin dapat menghapus laporan dengan **soft delete** dan memulihkannya kembali; tidak ada hard delete laporan sebagai tindakan pengelolaan rutin; **Warga tidak boleh menghapus laporan**; hard delete laporan hanya terjadi sebagai bagian penghapusan permanen akun Warga |
| Komentar | Baca publik tanpa login, tulis komentar dan balasan antar-Warga setelah login, balasan bertingkat tanpa batas, soft delete oleh Warga (induk menyembunyikan seluruh balasan), pemulihan soft delete oleh Admin (balasan yang di-soft-delete sendiri tetap tersembunyi), hard delete oleh Admin; komentar tetap dapat dibaca dan ditulis/dibalas pada halaman Riwayat Bencana |
| Notifikasi | Notifikasi aktivitas dalam aplikasi untuk pengiriman laporan, perubahan status laporan, komentar, dan balasan; status baca; preferensi Warga untuk mengaktifkan/menonaktifkan seluruh notifikasi termasuk pop-up BMKG; pemberitahuan pengajuan perpanjangan marker kepada seluruh akun Admin aktif |
| Peta | Peta publik hanya laporan Terverifikasi yang marker-nya aktif, belum di-soft delete, dan memiliki koordinat valid; pin peta diletakkan berdasarkan latitude/longitude; peta Admin menampilkan seluruh status laporan yang belum dihapus termasuk marker aktif dan marker kedaluwarsa dengan pembeda visual |
| Bookmark | Simpan dan lepas laporan tersimpan; bookmark tetap tersimpan saat laporan di-soft delete, muncul kembali saat laporan dipulihkan, dan terhapus bila laporan dihapus permanen |
| Masa berlaku marker bencana | Masa berlaku awal berdasarkan jenis bencana (durasi spesifik **Pending PD-24**), perpanjangan dan pengakhiran lebih awal oleh Admin dengan alasan wajib, pengajuan perpanjangan oleh Warga pemilik saat marker aktif, maksimal satu permintaan aktif per laporan, pembatalan oleh Warga sebelum keputusan Admin, kedaluwarsa otomatis dari peta aktif, riwayat pengelolaan marker yang dapat dilihat Admin dan Warga pemilik laporan |
| Pengelolaan akun Warga | Admin melihat, mengaktifkan/menonaktifkan, dan menghapus akun Warga secara permanen; penghapusan memerlukan alasan wajib, konfirmasi, dan dicatat dalam log aktivitas; informasi Warga dalam Activity Log dianonimkan saat akun dihapus permanen |
| Activity Log | Mencatat jenis aktivitas, waktu, dan informasi audit; hanya dapat diakses Admin berwenang; tidak menyimpan password/token/rahasia; disimpan maksimal satu tahun sejak aktivitas dicatat, dihapus permanen otomatis setelahnya, dan dianonimkan untuk informasi Warga saat akun Warga dihapus permanen |
| Cuaca BMKG | Informasi cuaca dan peringatan, termasuk pop-up peringatan BMKG — **Pending izin resmi**; sumber peringatan wajib BMKG |
| Dashboard | Ringkasan data yang telah didefinisikan, tanpa metrik baru; data demo dibersihkan sebelum peluncuran resmi dan tidak dicampur dengan laporan nyata |

### 4.2 Di Luar Ruang Lingkup

- Aplikasi mobile native.
- Notifikasi push, email, atau SMS; notifikasi hanya di dalam aplikasi.
- Chat, pelacakan real-time, atau koordinasi petugas.
- Prediksi risiko, machine learning, atau analitik prediktif.
- Multi-bahasa; antarmuka menggunakan Bahasa Indonesia.
- Edit atau moderasi komentar di luar mekanisme penghapusan dan pemulihan yang telah ditetapkan.
- Edit laporan setelah dikirim (belum disepakati).
- Penghapusan laporan oleh Warga: **tidak diizinkan** (D-27); Warga hanya dapat melihat riwayat laporan miliknya.
- Tingkat keparahan laporan: **tidak termasuk sistem** (D-22).
- Integrasi BMKG sebelum izin resmi diperoleh.
- Fitur baru lain yang tidak tercantum pada keputusan D-01 sampai D-55.

---

## 5. Pengguna dan Pemangku Kepentingan

| ID | Peran | Deskripsi | Kebutuhan Utama |
|---|---|---|---|
| P-01 | Pengunjung | Masyarakat tanpa akun | Membaca laporan terverifikasi aktif, peta publik, detail, komentar, Riwayat Bencana, dan cuaca/peringatan jika aktif |
| P-02 | Warga | Pengguna terdaftar | Melapor, melihat riwayat laporan sendiri (tanpa menghapus), melihat riwayat status dan riwayat marker laporan sendiri, berkomentar, membalas bertingkat, menghapus komentarnya sendiri (soft delete), mengajukan dan membatalkan perpanjangan marker, bookmark, menerima notifikasi dan mengatur preferensinya, mengelola profil |
| P-03 | Admin | Petugas BPBD yang mengelola sistem | Memverifikasi/menolak/memproses serta mengembalikan laporan ke Terverifikasi, mengelola masa berlaku marker dengan alasan wajib, menghapus laporan (soft delete) dan memulihkannya, memulihkan/menghapus komentar, mengaktifkan/menonaktifkan akun Warga, menghapus akun Warga dengan alasan wajib, melihat seluruh riwayat marker dan Activity Log; dapat lebih dari satu |
| S-01 | BPBD Balikpapan | Pemilik proses bisnis | Akurasi verifikasi, ketertelusuran, dan pengelolaan data |
| S-02 | Kampus/Penyelenggara | Pemberi izin integrasi BMKG | Kepatuhan izin, atribusi, dan penggunaan data |
| S-03 | Tim Pengembang | Pelaksana teknis | Requirement yang jelas, terukur, dan dapat diuji |

---

## 6. Keputusan yang Sudah Disepakati

| ID | Keputusan | Status |
|---|---|---|
| D-01 | Sistem memiliki tiga jenis akses: **Pengunjung, Warga, Admin**. | Disepakati |
| D-02 | Admin dapat berjumlah **lebih dari satu**. | Disepakati |
| D-03 | Pendaftaran publik hanya untuk akun **Warga**; akun Admin disediakan secara internal. | Disepakati |
| D-04 | Jenis laporan terdiri dari **Banjir, Kebakaran, Longsor**. | Disepakati |
| D-05 | Laporan memiliki lokasi, deskripsi, bukti foto/video, waktu kejadian, dan waktu pengiriman. | Disepakati |
| D-06 | Lokasi dapat diinput manual atau memakai GPS; latitude/longitude disimpan apabila tersedia. | Disepakati |
| D-07 | Status laporan: **Menunggu Verifikasi, Terverifikasi, Diproses, Ditolak**. | Disepakati |
| D-08 | Admin wajib memberikan alasan ketika menolak laporan. | Disepakati |
| D-09 | Laporan **Ditolak** tidak ditampilkan kepada publik. | Disepakati |
| D-10 | Peta publik hanya menampilkan laporan **Terverifikasi** yang belum di-soft delete. Tampilan peta panel Admin: **PD-16 ditutup oleh D-38**. | Disepakati untuk peta publik |
| D-11 | Warga dapat memberikan komentar dan membalas komentar Warga lain; komentar dapat dibaca Pengunjung tanpa login, tetapi penulisan memerlukan login. | Disepakati |
| D-12 | Notifikasi tersedia **di dalam aplikasi**. | Disepakati |
| D-13 | Informasi cuaca dan peringatan bersumber dari **BMKG**, tetapi integrasi teknis berstatus **Pending** sampai izin resmi kampus diperoleh. | **Pending** |
| D-14 | Warga dapat menyimpan laporan melalui **bookmark**. | Disepakati |
| D-15 | Warga dapat mengelola **nama dan foto** profil; **email tidak dapat diubah**. | Disepakati |
| D-16 | Admin dapat **mengelola akun Warga**. | Disepakati |
| D-17 | Penghapusan akun Warga oleh Admin menghapus akun dan **seluruh data terkait secara permanen**, termasuk seluruh komentar dan balasan yang dibuat akun tersebut; informasi yang dapat mengidentifikasi Warga dalam Activity Log dianonimkan dan catatan yang sudah tidak mengidentifikasi Warga dipertahankan sampai masa retensinya berakhir (D-48). | Disepakati |
| D-18 | Tidak ada fitur baru di luar keputusan dan kebutuhan yang telah disepakati. | Disepakati |
| D-19 | Seluruh dokumen PRD berstatus draft sampai diperiksa dan disetujui. | Disepakati |
| D-20 | Bahasa antarmuka dan dokumen: **Bahasa Indonesia formal**. | Disepakati |
| D-21 | Zona waktu tampilan: **WITA (Asia/Makassar)**; penyimpanan waktu menggunakan UTC. | Disepakati sebagai baseline teknis |
| D-22 | Sistem **tidak memiliki tingkat keparahan laporan**; tidak ada field, input, atau status keparahan. | Disepakati |
| D-23 | Admin dapat menghapus laporan dengan **soft delete**; status laporan tidak berubah, data dipertahankan, dan laporan disembunyikan dari peta publik, daftar laporan publik, daftar laporan Warga, Riwayat Bencana, serta daftar default Admin (pemulihan: D-29); tidak ada hard delete laporan sebagai tindakan pengelolaan biasa (D-49). | Disepakati |
| D-24 | Warga dapat menghapus komentarnya sendiri dengan **soft delete**; body komentar dipertahankan dan disembunyikan dari tampilan publik. Jika komentar induk dihapus, seluruh balasan di bawahnya juga disembunyikan (D-28). | Disepakati |
| D-25 | Admin dapat menghapus komentar secara **hard delete**, termasuk seluruh balasan komentar tersebut. | Disepakati |
| D-26 | Penghapusan akun Warga tetap **hard delete permanen** dan mengesampingkan soft delete pada laporan/komentar terkait (D-17); Activity Log terkait Warga dianonimkan dan dipertahankan sampai masa retensinya berakhir (D-48). | Disepakati |
| D-27 | **Warga tidak dapat menghapus laporan**; Warga hanya dapat melihat riwayat laporan miliknya. | Disepakati |
| D-28 | Soft delete komentar induk oleh Warga **menyembunyikan seluruh balasan** di bawahnya dari tampilan publik; data komentar dan balasan tetap tersimpan secara internal. | Disepakati |
| D-29 | Admin dapat **memulihkan laporan** yang telah di-soft delete; pemulihan mengembalikan laporan ke daftar sesuai statusnya; jika marker kedaluwarsa selama laporan di-soft delete, laporan yang dipulihkan masuk ke Riwayat Bencana dan marker tidak diaktifkan kembali (D-45). | Disepakati |
| D-30 | Visibilitas laporan: hanya laporan **Terverifikasi** yang boleh tampil sebagai laporan aktif kepada publik; laporan **Menunggu Verifikasi** dan **Ditolak** tidak ditampilkan kepada publik; laporan yang sudah kedaluwarsa tidak lagi tampil di peta aktif. | Disepakati |
| D-31 | Bukti laporan: Warga wajib mengunggah minimal satu foto atau video; maksimal **5 file** per laporan; maksimal **5 MB** per file; foto **JPG, JPEG, PNG**; video **MP4, MOV**; durasi video maksimal **60 detik** per file. | Disepakati |
| D-32 | Admin dapat menghapus akun Warga secara permanen sebagai tindakan terhadap pelanggaran; alasan penghapusan **wajib diisi**; sistem menampilkan konfirmasi sebelum penghapusan; penghapusan mencakup akun, profil, laporan, komentar, balasan, bookmark, dan notifikasi terkait; balasan Warga lain pada thread komentar akun tersebut ikut terhapus permanen sesuai keputusan sebelumnya; tindakan Admin dicatat dalam log aktivitas; informasi yang mengidentifikasi Warga dalam Activity Log dianonimkan dan catatan non-identifying dipertahankan sesuai retensi (D-48). | Disepakati |
| D-33 | Status **Diproses** boleh dikembalikan menjadi **Terverifikasi**; setiap perubahan status wajib masuk riwayat; riwayat dapat dilihat Admin dan Warga pemilik laporan; riwayat menampilkan status sebelumnya, status terbaru, waktu, dan pelaku perubahan. | Disepakati |
| D-34 | Notifikasi aktivitas mencakup pengiriman laporan, perubahan status laporan, komentar, dan balasan; Warga boleh mengaktifkan atau menonaktifkan seluruh notifikasi, termasuk pop-up BMKG; jika notifikasi BMKG dinonaktifkan, informasi peringatan tetap dapat dilihat melalui halaman informasi cuaca. | Disepakati |
| D-35 | Peringatan cuaca BMKG menggunakan pop-up; pop-up muncul saat peringatan baru diterima ketika aplikasi sedang dibuka, dan ketika Warga membuka aplikasi selama peringatan masih aktif; pengirim peringatan cuaca wajib BMKG; integrasi tetap **Pending** sampai izin kampus diperoleh. | Disepakati; integrasi **Pending** |
| D-36 | Balasan komentar boleh bertingkat tanpa batas; komentar yang dihapus Warga menggunakan soft delete; Admin dapat memulihkan komentar yang di-soft-delete; pemulihan komentar utama juga memulihkan visibilitas seluruh balasan yang sebelumnya aktif, tetapi balasan yang telah di-soft-delete sendiri oleh penulisnya tetap tersembunyi dan pemulihan induk tidak membatalkan soft delete pada balasan (D-42); tidak perlu mengirim notifikasi khusus ketika komentar dipulihkan; penghapusan komentar oleh Admin tetap hard delete sesuai D-25. | Disepakati |
| D-37 | Admin dapat menonaktifkan dan mengaktifkan kembali akun Warga; akun nonaktif tidak dapat login dan sistem menampilkan pesan bahwa akun dinonaktifkan oleh Admin; data akun nonaktif tetap tersimpan; Warga nonaktif tidak dapat membuat laporan atau komentar; laporan Terverifikasi milik akun nonaktif tetap tampil kepada publik selama masih aktif dan belum dihapus. | Disepakati |
| D-38 | Peta Admin menampilkan seluruh status laporan yang belum dihapus: Menunggu Verifikasi, Terverifikasi, Diproses, dan Ditolak, serta dapat menampilkan marker aktif dan marker kedaluwarsa dengan tampilan visual yang berbeda untuk marker kedaluwarsa (D-52); peta publik tetap hanya menampilkan laporan aktif berstatus Terverifikasi; bookmark tetap tersimpan ketika laporan di-soft-delete, muncul kembali di daftar Tersimpan jika laporan dipulihkan, dan ikut terhapus jika laporan dihapus permanen. | Disepakati |
| D-39 | Seluruh data demo harus dibersihkan sebelum peluncuran resmi dan tidak boleh tercampur dengan laporan nyata masyarakat. | Disepakati |
| D-40 | Setiap laporan Terverifikasi memiliki masa berlaku penayangan marker di peta publik dengan masa berlaku awal berdasarkan jenis bencana (durasi spesifik per jenis **Pending PD-24**); Admin dapat memperpanjang atau mengakhiri penayangan lebih awal dengan alasan wajib (D-41); masa berlaku habis membuat marker otomatis hilang dari peta aktif, laporan tetap tersimpan dan masuk halaman publik Riwayat Bencana, serta status verifikasi tidak berubah; tanggal mulai dan berakhir dijadwalkan ditampilkan pada detail laporan publik, dan waktu pengakhiran aktual ditampilkan bila diakhiri lebih awal (D-50); Warga pemilik dapat mengajukan perpanjangan hanya ketika laporan Terverifikasi, marker masih aktif, dan sebagai pemilik, maksimal satu permintaan aktif per laporan, serta dapat membatalkan selama belum diputuskan Admin (D-46, D-53); keputusan menyetujui/menolak hanya oleh Admin dengan alasan wajib (D-41); pengajuan tidak otomatis memperpanjang; jika habis sebelum diperiksa marker tetap kedaluwarsa, tetapi Admin tetap boleh memproses permintaan yang masih menunggu setelah marker kedaluwarsa (D-44); jika disetujui setelah kedaluwarsa, `marker_starts_at` tetap tanggal mulai lama dan `marker_expires_at` diperbarui sesuai tanggal akhir baru tanpa mengatur ulang tanggal mulai (D-44); seluruh Admin aktif menerima notifikasi pengajuan (D-47); alasan persetujuan/penolakan dan catatan kondisi terbaru tercatat dalam riwayat pengelolaan marker; semua tindakan marker dicatat dalam riwayat pengelolaan marker. | Disepakati; durasi spesifik **Pending PD-24** |
| D-41 | (W-01) Setiap tindakan Admin yang mengubah masa berlaku marker wajib memiliki alasan, yaitu: menyetujui permintaan perpanjangan Warga, menolak permintaan perpanjangan Warga, memperpanjang marker atas inisiatif Admin, dan mengakhiri marker sebelum tanggal kedaluwarsa. Alasan wajib disimpan dalam riwayat tindakan marker dan dapat diperiksa melalui riwayat tersebut. | Disepakati |
| D-42 | (W-02) Jika komentar induk dipulihkan oleh Admin, balasan yang sebelumnya masih aktif kembali terlihat; balasan yang telah dihapus secara soft delete oleh penulisnya sendiri tetap tersembunyi; pemulihan komentar induk tidak boleh membatalkan status soft delete pada balasan secara otomatis. PD-27 ditutup oleh keputusan ini. | Disepakati |
| D-43 | (W-03) Pada halaman Riwayat Bencana, komentar tetap dapat dibaca oleh Pengunjung dan Warga; Warga yang sudah login tetap dapat menulis komentar dan membalas komentar; hak akses dan aturan penghapusan komentar tetap mengikuti ketentuan komentar yang berlaku. | Disepakati |
| D-44 | (W-04) Warga hanya dapat mengajukan permintaan perpanjangan ketika marker masih aktif. Admin tetap boleh memproses permintaan yang masih berstatus menunggu keputusan setelah marker kedaluwarsa. Jika Admin menyetujui permintaan setelah marker kedaluwarsa: `marker_starts_at` tetap mempertahankan tanggal mulai lama, `marker_expires_at` diperbarui sesuai tanggal akhir baru yang disetujui, tanggal mulai tidak diatur ulang menjadi tanggal persetujuan, dan riwayat perubahan marker wajib mencatat keputusan dan alasan Admin. W-04 dan W-06 tidak bertentangan: W-06 mengatur kelayakan waktu pengajuan Warga, W-04 mengatur keputusan Admin atas pengajuan yang sudah masuk. | Disepakati |
| D-45 | (W-05) A. Ketika laporan di-soft-delete oleh Admin, masa berlaku marker tetap berjalan berdasarkan waktu sebenarnya; soft delete tidak menghentikan atau menjeda perhitungan masa berlaku; jika marker kedaluwarsa selama laporan dihapus, laporan yang dipulihkan masuk ke Riwayat Bencana dan marker yang sudah kedaluwarsa tidak diaktifkan kembali hanya karena pemulihan. B. Ketika status laporan berubah dari `Diproses` menjadi `Terverifikasi`, gunakan masa berlaku marker yang lama dan jangan membuat masa berlaku baru secara otomatis; jika masa berlaku sudah kedaluwarsa laporan tetap masuk Riwayat Bencana; jika masih aktif tampil di peta publik sesuai ketentuan. | Disepakati |
| D-46 | (W-06) Hanya Warga pemilik laporan yang memenuhi seluruh kondisi berikut dapat mengajukan perpanjangan: laporan berstatus `Terverifikasi`, marker masih aktif, dan Warga yang mengajukan adalah pemilik laporan. Satu laporan hanya boleh mempunyai satu permintaan perpanjangan aktif pada satu waktu; permintaan yang masih menunggu keputusan Admin dianggap aktif; permintaan yang telah disetujui, ditolak, atau dibatalkan tidak lagi dianggap aktif. Warga dapat membatalkan permintaannya selama Admin belum memberikan keputusan; setelah dibatalkan, Warga dapat mengajukan permintaan baru selama laporan masih memenuhi persyaratan pengajuan. | Disepakati |
| D-47 | (W-07) Setiap permintaan perpanjangan marker dari Warga harus memberikan notifikasi kepada seluruh akun Admin yang masih aktif, tidak dibatasi hanya kepada satu Admin atau Admin yang sedang login. | Disepakati |
| D-48 | (W-08) KEPUTUSAN FINAL Activity Log: (1) disimpan maksimal satu tahun sejak aktivitas dicatat; (2) setelah melewati satu tahun dihapus secara permanen; (3) ketika akun Warga dihapus permanen, informasi yang dapat mengidentifikasi Warga dalam Activity Log dianonimkan; (4) catatan aktivitas yang sudah tidak mengidentifikasi Warga dapat dipertahankan sampai masa retensinya berakhir; (5) hanya dapat diakses Admin yang berwenang; (6) mencatat jenis aktivitas, waktu kejadian, dan informasi yang diperlukan untuk audit; (7) password, token autentikasi, dan informasi rahasia lainnya tidak boleh disimpan; (8) penghapusan setelah masa retensi berakhir dilakukan secara otomatis. Aturan satu tahun adalah keputusan desain proyek, bukan verifikasi kepatuhan hukum; PD-12 dan PD-21 tetap diperiksa terpisah. | Disepakati (Final) |
| D-49 | (W-09) Tidak ada fitur hard delete laporan oleh Admin sebagai tindakan pengelolaan laporan biasa. Penghapusan laporan oleh Admin menggunakan soft delete; Admin dapat memulihkan laporan yang telah di-soft-delete; laporan soft-deleted tidak ditampilkan pada peta publik, daftar laporan publik, daftar laporan Warga, maupun Riwayat Bencana. Hard delete laporan hanya terjadi sebagai bagian dari penghapusan permanen akun Warga sesuai kebijakan penghapusan akun yang telah disepakati. | Disepakati |
| D-50 | (W-10) Pada halaman detail laporan publik yang sudah `Terverifikasi`, tampilkan tanggal berakhir marker yang dijadwalkan (`marker_expires_at`); jika Admin mengakhiri marker sebelum tanggal kedaluwarsa, tampilkan juga waktu pengakhiran aktual (`marker_ended_at`); bedakan tanggal berakhir yang dijadwalkan dengan waktu pengakhiran aktual; jangan menampilkan waktu pengakhiran aktual jika marker tidak diakhiri lebih awal. | Disepakati |
| D-51 | Riwayat perubahan marker dapat dilihat oleh Admin untuk seluruh laporan sesuai kewenangannya dan oleh Warga hanya untuk laporan miliknya sendiri. Warga tidak boleh melihat riwayat marker milik laporan Warga lain melalui akses khusus riwayat marker. | Disepakati |
| D-52 | Peta Admin boleh menampilkan marker aktif dan marker kedaluwarsa. Marker kedaluwarsa wajib memiliki tampilan visual yang berbeda dari marker aktif agar Admin dapat membedakan statusnya. | Disepakati |
| D-53 | Warga dapat membatalkan permintaan perpanjangan marker selama permintaan tersebut belum diputuskan oleh Admin. Pembatalan dicatat pada mekanisme riwayat permintaan dan aktivitas yang berlaku. | Disepakati |
| D-54 | Riwayat permintaan perpanjangan mencatat identitas laporan, Warga pemohon, waktu pengajuan, status permintaan, waktu keputusan Admin jika sudah diputuskan, Admin yang mengambil keputusan, alasan keputusan, dan informasi pembatalan jika dibatalkan Warga. Struktur data yang sudah ada diperluas secara konsisten tanpa mengarang struktur baru. | Disepakati |
| D-55 | Lokasi laporan Warga dan pin peta: Warga mengisi lokasi manual atau memakai Gunakan Lokasi Saya; sistem memperoleh/menyimpan alamat serta koordinat latitude/longitude; lokasi disimpan dan dikaitkan dengan laporan; Admin memeriksa laporan dan lokasi; setelah `Terverifikasi`, pin lokasi muncul pada peta publik selama marker aktif dan laporan tidak di-soft-delete; Pengunjung dapat memilih pin untuk melihat detail laporan; jika marker kedaluwarsa/diakhiri, laporan tidak muncul sebagai marker aktif dan masuk Riwayat Bencana. Pin peta (penanda geografis lokasi kejadian) dibedakan dari masa berlaku marker (periode waktu penayangan pin sebagai kejadian aktif). Koordinat latitude/longitude menjadi dasar penempatan pin. Untuk lokasi manual, geocoding dapat digunakan bila penyedia tersedia; jika geocoding gagal, sistem tidak membuat koordinat palsu atau menempatkan pin sembarangan, alamat yang diinput Warga tetap dipertahankan, dan penanganan kegagalan didokumentasikan. Penyedia peta/geocoding tetap mengikuti PD-14. | Disepakati; penyedia peta/geocoding **Pending PD-14** |

---

## 7. Hal yang Masih Pending

| ID | Topik | Dampak | Status | Keputusan Dibutuhkan Dari |
|---|---|---|---|---|
| PD-01 | **Izin resmi integrasi API BMKG** | Seluruh fitur cuaca, peringatan, dan pop-up BMKG tidak boleh diaktifkan untuk produksi | **Pending — menunggu izin kampus** | Kampus/Penyelenggara dan BPBD |
| PD-02 | DBMS dan hosting produksi | Menentukan tipe data, migrasi, backup, dan deployment | **Pending — menunggu konfirmasi** | Tim Teknis dan BPBD |
| PD-03 | Mekanisme autentikasi/sesi dan kebijakan password, termasuk perlakuan sesi aktif saat akun dinonaktifkan | Menentukan tabel sesi, masa berlaku, alur keamanan, dan perilaku sesi akun nonaktif | **Pending — menunggu konfirmasi** | Tim Teknis |
| PD-04 | Apakah **lupa password** termasuk MVP dan mekanismenya | Menentukan kebutuhan tabel token dan alur pemulihan | **Pending** | Produk dan BPBD |
| PD-05 | Mekanisme pembuatan akun Admin dan batas operasional | Dukungan multi-admin sudah disepakati (D-02); prosedur provisioning dan batas operasional belum final | **Pending — menunggu konfirmasi** | BPBD |
| PD-11 | Target kuantitatif NFR (kinerja, availabilitas, kapasitas, ambang rate limit, cakupan uji) | Menentukan kriteria uji dan SLA | **Pending — menunggu konfirmasi** | Tim Teknis dan BPBD |
| PD-12 | Kebijakan retensi data lain, backup, dan pemulihan | Retensi Activity Log satu tahun dan anonimisasi sudah final (D-48); kebijakan backup, recovery, dan retensi data lain masih Pending | **Pending** | BPBD dan Tim Teknis |
| PD-14 | Penyedia peta dan atribusi final, termasuk penyedia geocoding | Implementasi saat ini memakai OpenStreetMap | **Pending — menunggu konfirmasi** | Tim Teknis |
| PD-21 | Kajian kepatuhan UU PDP dan kebijakan kampus | Menentukan kewajiban privasi dan dasar pemrosesan data; D-48 bukan pernyataan kepatuhan hukum | **Pending** | Tim Hukum, Kampus, dan BPBD |
| PD-22 | Jendela pemeliharaan dan pemberitahuan gangguan | Menentukan prosedur operasional dan komunikasi gangguan | **Pending** | Tim Teknis dan BPBD |
| PD-23 | Daftar versi browser dan perangkat yang didukung final | Menentukan matriks kompatibilitas dan cakupan pengujian | **Pending** | Tim Teknis dan Produk |
| PD-24 | **Durasi spesifik masa berlaku awal marker per jenis bencana** dan ketentuan durasi perpanjangan marker | Sistem tidak boleh mengarang angka durasi; penetapan nilai awal per jenis bencana dan ketentuan perpanjangan belum dapat diimplementasikan final | **Pending — menunggu keputusan** | BPBD dan Produk |
| PD-25 | Perlakuan notifikasi terkait laporan yang di-soft delete dan dipulihkan | Sisa sub-aspek PD-19; perilaku tampilan/status notifikasi belum final; bukan notifikasi pengajuan perpanjangan yang sudah final (D-47) | **Pending** | BPBD dan Tim Teknis |
| PD-26 | Penerima dan aturan pemicu rinci notifikasi aktivitas (pengiriman laporan, komentar, balasan) | Jenis event notifikasi sudah diputuskan (D-34), tetapi pemetaan penerima dan pemicu rinci belum ditetapkan; penerima notifikasi pengajuan perpanjangan sudah final (D-47) | **Pending** | Produk dan BPBD |
| PD-28 | Format dan ukuran foto profil Warga | Batas foto profil belum ditetapkan; tidak sama dengan bukti laporan yang sudah diatur D-31 | **Pending** | Produk dan Tim Teknis |

> **PD-07, PD-09, PD-20, PD-06, PD-08, PD-10, PD-13, PD-15, PD-16, PD-17, PD-18, PD-19, dan PD-27 telah ditutup.** PD-09 oleh D-22 (tidak ada tingkat keparahan); PD-07 oleh D-27 (Warga tidak boleh menghapus laporan); PD-20 oleh D-28 (balasan ikut disembunyikan saat komentar induk di-soft delete); PD-06 oleh D-31 (batas bukti laporan); PD-08 oleh D-33 (Diproses dapat dikembalikan ke Terverifikasi); PD-10 oleh D-34 (event notifikasi aktivitas); PD-13 oleh D-37 (aktivasi/nonaktivasi akun); PD-15 oleh D-39 (pembersihan data demo); PD-16 oleh D-38 (peta Admin seluruh status); PD-17 oleh D-36 (balasan bertingkat tanpa batas); PD-18 oleh D-33 (riwayat status dapat dilihat Admin dan Warga pemilik); PD-19 oleh D-36/D-38 (pemulihan komentar dan perilaku bookmark), dengan sisa sub-aspek notifikasi dicatat sebagai PD-25; dan PD-27 oleh D-42 (W-02: pemulihan komentar induk memperlihatkan balasan aktif, tetapi balasan yang di-soft-delete sendiri tetap tersembunyi).
>
> Aturan retensi Activity Log (D-48) tidak otomatis menyelesaikan PD-12 maupun PD-21. Kebijakan backup, recovery, privasi, UU PDP, dan ketentuan kampus tetap harus ditinjau terpisah.

---

## 8. Asumsi dan Batasan

### 8.1 Asumsi

1. Seluruh keputusan D-01 sampai D-55 berlaku untuk seluruh dokumen PRD.
2. Aplikasi diakses melalui browser modern di perangkat desktop dan seluler.
3. Pengguna memiliki koneksi internet; GPS bergantung pada izin perangkat.
4. Admin adalah petugas yang telah diverifikasi BPBD.
5. Data yang telah di-hard delete tidak ditampilkan kembali; pemulihan laporan yang di-soft delete mengikuti D-29 dan D-45, pemulihan komentar mengikuti D-36 dan D-42, perilaku bookmark mengikuti D-38, Activity Log mengikuti D-48, dan kebijakan backup mengikuti PD-12. Sub-aspek yang masih Pending mengikuti PD-25, PD-26, dan PD-28.

### 8.2 Batasan

1. **Integrasi BMKG belum disetujui.** Dokumen ini tidak boleh dianggap sebagai bukti izin, kerja sama, atau jaminan akses API BMKG.
2. Tidak ada fitur baru di luar ruang lingkup Bagian 4.
3. Implementasi saat ini masih prototype frontend; database dan backend belum tersedia.
4. Seluruh requirement berstatus draft sampai dokumen disetujui.
5. Perubahan keputusan harus dicatat pada Bagian 6 dan diselaraskan ke dokumen 02–06.
6. Durasi spesifik masa berlaku awal marker per jenis bencana belum ditetapkan dan tidak boleh diisi dengan angka karangan sebelum **PD-24** diputuskan.
7. Aturan retensi Activity Log satu tahun adalah keputusan desain proyek (D-48) dan tidak boleh ditafsirkan sebagai verifikasi kepatuhan UU PDP atau ketentuan kampus (PD-21).
8. Penyedia peta dan geocoding belum final (PD-14); implementasi tidak boleh mengklaim provider tertentu sebagai keputusan final.

---

## 9. Glosarium

| Istilah | Definisi |
|---|---|
| Pengunjung | Pengguna tanpa akun yang hanya dapat membaca data publik |
| Warga | Pengguna terdaftar dengan peran `warga` |
| Admin | Petugas terdaftar dengan peran `admin`; dapat lebih dari satu |
| Laporan | Data kejadian bencana yang dikirim Warga |
| Bukti media | Foto dan/atau video yang dilampirkan pada laporan |
| Waktu kejadian | Waktu terjadinya bencana menurut Warga |
| Waktu pengiriman | Waktu laporan diterima sistem |
| Terverifikasi | Laporan yang telah disetujui Admin; tampil sebagai laporan aktif publik selama marker aktif dan belum di-soft delete |
| Ditolak | Laporan yang tidak disetujui Admin dan wajib memiliki alasan |
| Diproses | Laporan terverifikasi yang sedang ditindaklanjuti Admin; dapat dikembalikan menjadi Terverifikasi |
| Marker aktif | Penayangan marker laporan Terverifikasi di peta publik yang belum kedaluwarsa dan belum diakhiri lebih awal |
| Marker kedaluwarsa | Marker laporan Terverifikasi yang `marker_expires_at` sudah lewat dan tidak diakhiri lebih awal; tidak tampil di peta publik, tampil di Riwayat Bencana, dan dapat dibedakan secara visual pada peta Admin |
| Marker diakhiri lebih awal | Marker yang dihentikan Admin sebelum `marker_expires_at` dengan alasan wajib; `marker_ended_at` terisi; tidak tampil di peta publik dan masuk Riwayat Bencana |
| Pin peta | Penanda geografis lokasi kejadian pada peta berdasarkan latitude/longitude laporan |
| Masa berlaku marker | Periode waktu selama pin laporan ditampilkan pada peta publik sebagai kejadian aktif (`marker_starts_at` sampai `marker_expires_at` atau `marker_ended_at`) |
| Riwayat Bencana | Halaman publik yang menampilkan laporan Terverifikasi yang marker-nya sudah tidak aktif (kedaluwarsa atau diakhiri lebih awal); komentar tetap dapat dibaca dan ditulis/dibalas Warga login sesuai ketentuan komentar |
| Permintaan perpanjangan aktif | Permintaan perpanjangan marker berstatus `menunggu` keputusan Admin; maksimal satu per laporan |
| Activity Log | Catatan aktivitas Admin untuk audit; hanya diakses Admin berwenang; tanpa password/token/rahasia; retensi maksimal satu tahun dan dihapus permanen otomatis setelahnya; informasi Warga dianonimkan saat akun Warga dihapus permanen |
| Akun nonaktif | Akun Warga yang dinonaktifkan Admin; tidak dapat login, membuat laporan, atau berkomentar |
| Bookmark | Penanda laporan tersimpan milik Warga |
| In-app notification | Notifikasi yang hanya tampil di dalam aplikasi |
| BMKG | Badan Meteorologi, Klimatologi, dan Geofisika |

---

## 10. Peta Dokumen dan Aturan Konsistensi

| Dokumen | Fokus | Requirement Utama |
|---|---|---|
| `01-PRD-Overview.md` | Visi, ruang lingkup, keputusan, pending | D-01…D-55, PD-01…PD-28 |
| `02-PRD-User-Requirements.md` | Kebutuhan pengguna dan matriks hak akses | UR-* |
| `03-PRD-Functional-Requirements.md` | Perilaku sistem dan kriteria penerimaan | FR-*, BR-* |
| `04-PRD-Non-Functional-Requirements.md` | Keamanan, kinerja, kualitas, kepatuhan | NFR-* |
| `05-PRD-Database-Requirements.md` | Tabel, relasi, constraint, query | DR-* |
| `06-PRD-Implementation-Roadmap.md` | Fase, dependensi, risiko, rilis | RM-*, DEP-*, RSK-* |

**Aturan konsistensi:**

1. Setiap requirement memiliki ID unik dan tidak digunakan ulang di dokumen lain.
2. Jika terjadi pertentangan, keputusan D-* pada dokumen ini dan FR pada dokumen 03 menjadi acuan.
3. Setiap UR harus dipetakan ke minimal satu FR pada dokumen 03.
4. Setiap FR yang menyentuh data harus dipetakan ke DR pada dokumen 05.
5. Setiap FR harus ditempatkan pada satu fase di dokumen 06.
6. Status `Pending` pada satu dokumen harus berstatus `Pending` pada dokumen lain.
7. Perubahan pada satu dokumen wajib disertai pembaruan dokumen terkait dan riwayat revisi.

---

## 11. Kriteria Keberhasilan Produk

| ID | Kriteria | Cara Verifikasi | Status |
|---|---|---|---|
| SC-01 | Seluruh FR berprioritas **Must** yang tidak bergantung pada PD-01 terimplementasi dan lulus uji; FR cuaca BMKG tetap Pending | Matriks traceability dan hasil UAT | Draft |
| SC-02 | Daftar dan peta publik tidak menampilkan laporan non-`Terverifikasi` | Uji peran Pengunjung dan Warga | Draft |
| SC-03 | 100% laporan `Ditolak` memiliki alasan | Uji basis data dan UI | Draft |
| SC-04 | Penghapusan akun Warga menghapus seluruh data terkait, termasuk komentar dan balasan yang dibuat akun tersebut, serta menganonimkan informasi Warga pada Activity Log yang dipertahankan sampai retensi berakhir | Uji cascade dan anonimisasi di basis data | Draft |
| SC-05 | Tidak ada akses tidak sah ke aksi Warga/Admin | Uji otorisasi server-side | Draft |
| SC-06 | Integrasi BMKG tidak aktif sebelum izin tercatat | Audit konfigurasi dan rilis | **Pending** |
| SC-07 | Dokumen PRD disetujui pemangku kepentingan | Tanda tangan persetujuan | **Pending** |
| SC-08 | Laporan yang di-soft delete Admin tidak tampil di daftar/peta publik, statusnya tidak berubah, dan dapat dipulihkan Admin | Uji peran, basis data, dan pemulihan | Draft |
| SC-09 | Warga hanya dapat soft delete komentarnya sendiri; seluruh balasan di bawah komentar induk ikut tersembunyi; Admin dapat hard delete komentar beserta seluruh balasan | Uji otorisasi, visibilitas, dan cascade | Draft |
| SC-10 | Tidak ada field, input, atau tampilan tingkat keparahan laporan | Audit skema dan UI | Draft |
| SC-11 | Warga tidak dapat menghapus laporan dan hanya dapat melihat riwayat laporan miliknya | Uji otorisasi dan UI | Draft |
| SC-12 | Hanya laporan Terverifikasi dengan marker aktif yang tampil di daftar dan peta publik aktif; laporan Menunggu Verifikasi dan Ditolak tidak tampil publik; marker kedaluwarsa hilang dari peta aktif, laporan tetap tersimpan di Riwayat Bencana, dan status verifikasi tidak berubah | Uji status, marker, daftar/peta publik, dan Riwayat Bencana | Draft |
| SC-13 | Bukti laporan dibatasi maksimal 5 file, maksimal 5 MB per file, format foto JPG/JPEG/PNG, video MP4/MOV, dan durasi video maksimal 60 detik per file | Uji validasi upload di server | Draft |
| SC-14 | Akun Warga dapat dinonaktifkan/diaktifkan kembali; akun nonaktif tidak dapat login dan mendapat pesan dinonaktifkan oleh Admin, data tetap tersimpan, tidak dapat membuat laporan/komentar, dan laporan Terverifikasi miliknya tetap tampil publik selama aktif dan belum dihapus | Uji akun, otorisasi, dan tampilan publik | Draft |
| SC-15 | Penghapusan akun Warga memerlukan alasan wajib, menampilkan konfirmasi, menghapus seluruh data terkait termasuk balasan Warga lain pada thread komentar akun tersebut, dan tindakan Admin tercatat dalam log aktivitas | Uji UI, cascade, dan log aktivitas | Draft |
| SC-16 | Transisi `Diproses`→`Terverifikasi` tersedia; setiap perubahan status masuk riwayat dan dapat dilihat Admin serta Warga pemilik dengan status sebelumnya, status terbaru, waktu, dan pelaku | Uji transisi, riwayat, dan otorisasi | Draft |
| SC-17 | Notifikasi aktivitas mencakup pengiriman laporan, perubahan status laporan, komentar, dan balasan; Warga dapat mengaktifkan/menonaktifkan seluruh notifikasi termasuk pop-up BMKG; peringatan BMKG tetap dapat dilihat di halaman informasi cuaca | Uji notifikasi, preferensi, dan halaman cuaca | Draft |
| SC-18 | Balasan komentar bertingkat tanpa batas; Admin dapat memulihkan komentar yang di-soft-delete; pemulihan komentar utama memulihkan visibilitas balasan yang sebelumnya aktif, balasan yang di-soft-delete sendiri tetap tersembunyi, dan tidak ada notifikasi khusus saat pemulihan | Uji komentar, soft delete, pemulihan, dan visibilitas | Draft |
| SC-19 | Bookmark tetap tersimpan saat laporan di-soft-delete, muncul kembali saat dipulihkan, dan ikut terhapus saat laporan dihapus permanen; peta Admin menampilkan seluruh status laporan yang belum dihapus dengan pembeda visual marker aktif dan kedaluwarsa | Uji bookmark, soft delete/pemulihan, dan peta Admin | Draft |
| SC-20 | Data demo dibersihkan sebelum peluncuran resmi dan tidak tercampur dengan laporan nyata masyarakat | Audit data pra-rilis | Draft |
| SC-21 | Marker memiliki masa berlaku, dapat diperpanjang/diakhiri Admin dan diajukan Warga; semua tindakan dan alasan/catatan tercatat dalam riwayat pengelolaan marker | Uji marker, pengajuan, notifikasi, dan riwayat | Draft |
| SC-22 | Setiap tindakan Admin yang mengubah masa berlaku marker (menyetujui/menolak perpanjangan, memperpanjang atas inisiatif Admin, mengakhiri lebih awal) memiliki alasan yang tersimpan di riwayat marker | Uji validasi alasan dan riwayat marker | Draft |
| SC-23 | Pemulihan komentar induk memperlihatkan kembali balasan yang sebelumnya aktif, tetapi balasan yang di-soft-delete sendiri tetap tersembunyi dan status soft delete-nya tidak dibatalkan | Uji pemulihan komentar dan visibilitas balasan | Draft |
| SC-24 | Pada Riwayat Bencana, komentar dapat dibaca Pengunjung dan Warga, Warga login dapat menulis dan membalas, dan aturan penghapusan komentar tetap berlaku | Uji komentar Riwayat Bencana | Draft |
| SC-25 | Persetujuan perpanjangan setelah marker kedaluwarsa mempertahankan `marker_starts_at` lama, memperbarui `marker_expires_at` sesuai tanggal akhir baru, tidak mengatur ulang tanggal mulai, dan mencatat keputusan/alasan di riwayat | Uji marker, DB, dan riwayat | Draft |
| SC-26 | Soft delete laporan tidak menjeda masa berlaku marker; pemulihan laporan dengan marker kedaluwarsa masuk Riwayat Bencana tanpa reaktivasi; transisi Diproses→Terverifikasi memakai masa berlaku lama tanpa membuat masa berlaku baru | Uji soft delete/pemulihan dan transisi status | Draft |
| SC-27 | Hanya pemilik laporan Terverifikasi dengan marker aktif yang dapat mengajukan; maksimal satu permintaan aktif per laporan; Warga dapat membatalkan selama belum diputuskan dan mengajukan baru bila syarat terpenuhi | Uji otorisasi, duplikasi, dan pembatalan | Draft |
| SC-28 | Pengajuan perpanjangan marker memberi notifikasi kepada seluruh akun Admin aktif | Uji notifikasi multi-Admin | Draft |
| SC-29 | Activity Log disimpan maksimal satu tahun, dihapus permanen otomatis setelahnya, dianonimkan untuk informasi Warga saat akun Warga dihapus permanen, hanya diakses Admin berwenang, dan tidak menyimpan password/token/rahasia | Uji retensi, anonimisasi, akses, dan audit | Draft |
| SC-30 | Tidak ada hard delete laporan sebagai tindakan Admin rutin; laporan soft-deleted dapat dipulihkan dan tidak tampil di peta publik, daftar publik, daftar Warga, maupun Riwayat Bencana | Uji penghapusan, pemulihan, dan visibilitas | Draft |
| SC-31 | Detail laporan publik Terverifikasi menampilkan tanggal berakhir dijadwalkan dan waktu pengakhiran aktual hanya bila diakhiri lebih awal, dengan pembedaan yang jelas | Uji tampilan detail laporan | Draft |
| SC-32 | Riwayat marker dapat dilihat Admin untuk seluruh laporan dan Warga hanya untuk laporan miliknya sendiri | Uji otorisasi riwayat marker | Draft |
| SC-33 | Peta Admin dapat menampilkan marker aktif dan kedaluwarsa dengan tampilan visual berbeda | Uji peta Admin | Draft |
| SC-34 | Alur lokasi dan pin peta berjalan dari input lokasi sampai pin publik; koordinat menjadi dasar penempatan pin; kegagalan geocoding tidak membuat koordinat palsu dan tetap mempertahankan alamat | Uji lokasi manual/GPS, geocoding gagal, dan pin peta | Draft |

---

## 12. Status Persetujuan

| Peran | Nama | Keputusan | Tanggal |
|---|---|---|---|
| Pemilik Produk | **Pending** | Menunggu | — |
| Perwakilan BPBD | **Pending** | Menunggu | — |
| Penanggung Jawab Teknis | **Pending** | Menunggu | — |
| Perwakilan Kampus (BMKG) | **Pending** | Menunggu | — |

> Dokumen berstatus **Draft hasil penyelarasan v0.6** dan belum dapat dijadikan dasar rilis produksi sebelum seluruh tanda persetujuan terpenuhi serta PD-01, PD-02, PD-11, PD-12, PD-21, PD-24, dan PD-28 diselesaikan sesuai ruang lingkupnya.
