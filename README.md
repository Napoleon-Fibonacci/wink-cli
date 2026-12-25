# wink-cli

CLI standalone untuk memakai fitur AI Wink (Meitu, `com.meitu.wink`) tanpa akun dan tanpa langganan VIP.

Semua kode ada di satu file: `wink.mjs`. Tidak perlu `npm install`.

> Singkatnya: sebut nama fitur + file yang mau diproses, lalu CLI mengunggah file ke server pemrosesan Wink (`vesdk.meitu.com`), menunggu hasilnya, mengunduh, dan menyimpan hasil ke disk.

> **Atribusi / sumber kode**
> - CLI `wink-cli` dan dokumentasi ini dibuat oleh Ditzzx (`wink-cli`), lisensi MIT.
> - Engine vesdk di dalam `wink.mjs` adalah pustaka **[wink-ai](https://github.com/ValdazGT/wink-ai)** oleh **Nixel** (npm: `wink-ai` v1.5.4, MIT, `Copyright (c) 2026 Nixel`), dipakai apa adanya tanpa perubahan.
> - Teks lisensi asli `wink-ai` ada di [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
> - Proyek ini tidak berafiliasi dengan Meitu atau Wink; aplikasi dan servernya milik Meitu (China) Limited.

---

## 1. Yang perlu disiapkan

- **Node.js 18 atau lebih baru** (diuji di Node 20 dan 24).
- File yang mau diproses:
  - foto: `.jpg` / `.jpeg` / `.png`
  - video: `.mp4`
- **`ffmpeg`** hanya kalau mau memakai perintah `uhd` (AI UHD untuk video lebih dari 2 detik). Kalau `ffmpeg` tidak ada di PATH, set env `FFMPEG` ke lokasi `ffmpeg.exe`, contoh di PowerShell:
  `$env:FFMPEG = "C:\ffmpeg\bin\ffmpeg.exe"`

Cek cepat bahwa semuanya siap (offline, tidak mengirim apa pun ke server):

```bash
node wink.mjs selftest
```

Kalau muncul deretan `PASS`, berarti CLI-nya sehat.

---

## 2. Langkah paling cepat

### Foto → AI UHD

```bash
node wink.mjs run ai-uhd foto.jpg --out foto-uhd.jpg
```

### Foto → 4K

```bash
node wink.mjs run super-res foto.jpg --gear 4k --out foto-4k.jpg
```

### Video → HD repair

```bash
node wink.mjs hd video.mp4 --level 2 --out video-hd.mp4
```

### Video → 1080p

```bash
node wink.mjs run super-res-video video.mp4 --out video-1080p.mp4
```

### Video panjang → AI UHD 1440p

```bash
node wink.mjs uhd video.mp4 --out video-aiuhd.mp4 --jobs 3
```

> Jalankan perintah dari folder tempat `wink.mjs` berada (folder repo ini), atau pakai path lengkap ke `wink.mjs`.

---

## 3. Melihat daftar fitur

```bash
node wink.mjs list
```

Contoh bagian dari hasilnya:

```
feature                media  judul                           gear
---------------------  -----  ------------------------------  --------------
ai-uhd                 photo  AI UHD (photo)                  -
ai-uhd-video           video  AI UHD (video)                  -
anime-repair           photo  Anime repair                    -
...
super-res              photo  Super resolution (photo)        1080p/2k/4k/8k
super-res-video        video  Super resolution 1080P (video)  1080p
...
33 fitur. pakai: wink run <feature> <file>
```

Arti kolomnya:

| Kolom | Arti |
|---|---|
| `feature` | nama fitur yang dipakai di perintah `run` |
| `media` | `photo` atau `video`; fitur hanya bisa dipakai untuk jenis ini |
| `judul` | nama fitur di aplikasi Wink |
| `gear` | pilihan ukuran (kalau ada); dipakai dengan `--gear` |

Variasi:

```bash
node wink.mjs list --media photo      # hanya foto
node wink.mjs list --media video      # hanya video
node wink.mjs list --json             # keluaran JSON
```

Melihat info file sebelum diproses:

```bash
node wink.mjs info foto.jpg video.mp4
```

```
file      jenis  ukuran  mime        durasi
--------  -----  ------  ----------  ------
foto.jpg  photo  246x187 image/jpeg  -
video.mp4 video  360x360 video/mp4   24.1s
```

---

## 4. Bedanya HD, AI UHD, dan Super Resolution

Banyak yang bingung di sini, jadi dibedakan ya:

| Perintah | Untuk | Hasil | Kapan dipakai |
|---|---|---|---|
| `hd <file> --level 1..4` | foto & video | Perbaikan kualitas. Untuk foto, level 4 = AI UHD (tipe 55). Untuk video, level 1 **tidak** menaikkan resolusi | pingin "diperbaiki" tanpa target ukuran |
| `run ai-uhd <foto>` | foto | AI UHD foto, sekitar 2x (tipe 55) | foto blur kecil mau jadi lebih besar & jelas |
| `run super-res <foto> --gear 1080p\|2k\|4k\|8k` | foto | Ukuran panjang sisi hasil 1080p / 2K / 4K / 8K (tipe 6) | pingin resolusi target tertentu |
| `run super-res-video <video>` | video | 1080p (tipe 5), cocok untuk video panjang | video mau jadi 1080p |
| `run ai-uhd-video <video>` | video | AI UHD video (tipe 54). Guest dibatasi server **maks 2 detik** | video pendek <= 2 detik |
| `uhd <video>` | video | AI UHD untuk video panjang: otomatis dipotong <= 1,9 detik, diproses satu per satu, lalu digabung lagi | video > 2 detik pingin AI UHD |

Contoh hasil ukuran yang sudah teruji:

- `super-res` foto 246x187 dengan gear `4k` → sisi panjang 4K.
- `ai-uhd` klip video 360x360 → 1440x1440 (2 detik).
- `super-res-video` video 360x360 24 detik → 1080x1080.
- `uhd` video 360x360 24 detik → 1440x1440 (13 potongan).

---

## 5. Alur kerja di balik layar

### A. Satu kali proses (`run`, `hd`, `batch`)

```
1. Baca file lokal
   → deteksi jenis (foto: JPEG/PNG, video: MP4), ukuran, dimensi.
   → untuk video fMP4 (moof/trun), durasi/fps/frame dihitung sendiri
     karena header mvhd-nya 0.

2. Pilih fitur
   → nama fitur dipetakan ke wire type Wink, contoh:
     quality-hd=2, super-res=6, super-res-video=5,
     ai-uhd=55, ai-uhd-video=54, aneka fitur lain dari
     katalog wink-ai yang dibundel di dalam wink.mjs (33 fitur).
   → dibuat guest device id (gid) acak.

3. Tanda tangani request
   → sig = MD5(path + semua nilai terurut + secret + timestamp)
     lalu nibble digit hex ditukar (0x0f <-> 0xf0).
   → memakai client_id 1189857476, version 3.22.5, vesdk 7.11.4.

4. Upload file
   → GET  https://strategy.app.meitudata.com/upload/policy
   → dapat token Qiniu → upload file ke storage Qiniu Meitu
   → dapat source_url.

5. Kirim tugas
   → POST https://vesdk.meitu.com/meitu_ai/delivery
     berisi source_url, type, width, height, size (+ duration, fps,
     frames, orientation_tag untuk video; + sr_mode/classical untuk
     fitur tertentu).
   → server membalas msg_id.

6. Tunggu hasil (polling)
   → GET  https://vesdk.meitu.com/meitu_ai/query?msg_id=...
     tiap --poll-ms (default 5 detik) sampai error_code = 0 dan
     media_info_list[0].media_data berisi URL hasil.
   → kalau server membalas error 1999 (dibatasi), gid diperbarui
     otomatis lalu delivery diulang dengan jeda bertahap.

7. Unduh hasil
   → URL hasil diunduh dengan HTTP Range ke file .part
     (resume otomatis, maks 5 percobaan, idle 60 detik).
   → disimpan ke --out; kalau --out tidak ada, nama default +
     ekstensi mengikuti file hasil server (mis. .jpeg).
   → kalau semua percobaan gagal, URL + perintah curl tetap ditampilkan.
```

### B. AI UHD video panjang (`uhd`)

```
1. Baca durasi video (fMP4-aware).
2. ffmpeg memotong video dengan -ss / -t menjadi N potongan
   berukuran sama ≤ 1,9 detik (encode H.264 + AAC).
3. Tiap potongan melewati alur A dengan fitur ai-uhd-video
   (type 54, classical=1), sampai --jobs potongan sekaligus.
4. Semua potongan harus terunduh; kalau ada yang gagal, file
   sementara disimpan agar bisa diulang.
5. ffmpeg concat demuxer menggabungkan semua hasil (stream copy)
   menjadi satu MP4 di --out.
6. Folder sementara dihapus, kecuali --keep-temp.
```

### C. Penentuan pilihan di `list`, `info`, `--dry-run`

- `list` membaca katalog fitur in-memory, tanpa jaringan.
- `info` membaca fakta media dari file lokal, tanpa jaringan.
- `--dry-run` membangun rencana lengkap (fitur, ukuran, output, preview form delivery) tetapi **tidak mengirim request apa pun**.

Contoh hasil `--dry-run` untuk video:

```bash
node wink.mjs run ai-uhd-video chess.mp4 --dry-run
```

```
AI UHD (video) (ai-uhd-video, tipe 54, video)
  input  : chess.mp4
  media  : video 360x360 video/mp4
  output : chess.ai-uhd-video.mp4
  opsi   : {"feature":"ai-uhd-video","params":{"width":"360","height":"360","size":"886815","duration":"24100","fps":"30","frames":"723","orientation_tag":"0","classical":"1"},"scenario":"plain","type":"54","video":true}
  preview: {"type":"54","source_url":"https://example.invalid/source.jpg","media_info":"{}","j420_trans":"0","classical":"1","width":"360","height":"360","size":"886815","duration":"24100","fps":"30","frames":"723","orientation_tag":"0"}
```

Perhatikan `source_url` di `preview` masih placeholder `https://example.invalid/source.jpg` karena belum ada upload; saat dijalankan sungguhan, URL itu diganti hasil upload ke Qiniu.

---

## 6. Cara membaca keluaran terminal

Contoh menjalankan:

```bash
node wink.mjs run quality-hd foto.png --out hasil.png
```

Keluaran:

```
Quality HD (quality-hd, tipe 2, photo)
  input  : foto.png
  media  : photo 128x128 image/png
  output : hasil.png
  opsi   : {"feature":"quality-hd","params":{"width":"128","height":"128","size":"45310"},"scenario":"plain","type":"2","video":false}
  preview: {"type":"2",...}
poll 1 done 100% eta 2s alg 1s
  unduh selesai 9385 bytes
OK quality-hd -> hasil.png (9.2 KB, 10s)
```

| Baris | Artinya |
|---|---|
| `input` | file yang dikirim |
| `media` | ukuran & jenis file yang terbaca |
| `output` | lokasi hasil |
| `opsi` | parameter yang dikirim ke server |
| `preview` | contoh form delivery yang akan dikirim (dibuat tanpa jaringan) |
| `poll N ...` | status tugas di server: `queued` (antre), `running`, `done` |
| `unduh selesai N bytes` | hasil berhasil dikunduh |
| `OK <fitur> -> <file> (ukuran, waktu)` | selesai; file tersimpan |

Catatan penting: kalau `--out` tidak diberikan, ekstensi hasil mengikuti file yang dikembalikan server. Contoh: input `foto.png`, hasil server JPEG, maka filenya menjadi `foto.quality-hd.jpeg`. Kalau `--out` diberikan, nama itu dipakai apa adanya.

Kalau unduhan gagal (koneksi lambat/putus), tugas tidak dianggap gagal. CLI tetap mencetak `OK`, menampilkan URL hasil, dan perintah `curl` untuk mengunduh manual:

```
OK super-res-video -> https://.../result.mp4 (12s)
  unduh gagal: ...
  simpan manual: curl -L -o "hasil.mp4" "https://.../result.mp4"
```

---

## 7. Uji rencana tanpa mengirim ke server

Tambahkan `--dry-run` di perintah `run`, `hd`, atau `uhd`:

```bash
node wink.mjs run ai-uhd foto.jpg --dry-run
node wink.mjs uhd video.mp4 --dry-run
```

CLI akan membaca file, menampilkan fitur yang dipilih, ukuran media yang terbaca, lokasi output, dan form yang akan dikirim — tanpa request ke server sama sekali.

---

## 8. Memproses banyak file / satu folder

Satu perintah dengan beberapa file:

```bash
node wink.mjs run quality-hd foto1.jpg foto2.jpg --out ./hasil
```

Satu folder penuh dengan fitur yang sama:

```bash
node wink.mjs batch ./input --feature quality-hd --out ./hasil --report laporan.json
```

- Hanya file yang jenisnya cocok (foto untuk fitur foto, video untuk fitur video) yang diproses.
- `--report laporan.json` menyimpan hasil tiap file.
- `--limit 5` membatasi jumlah file.

---

## 9. Opsi umum

| Opsi | Arti |
|---|---|
| `--out path` | lokasi hasil (file untuk satu input, folder untuk banyak input) |
| `--dry-run` | tampilkan rencana tanpa mengirim ke server |
| `--json` | keluaran JSON untuk diproses program lain |
| `--poll-ms N` | interval polling status (default 5000) |
| `--timeout-ms N` | batas tunggu per tugas (default 900000 = 15 menit) |
| `--no-download` | jangan unduh hasil, cukup tampilkan URL |
| `--download-attempts N` | jumlah percobaan ulang unduhan (default 5) |
| `--download-idle-ms N` | batas diam saat unduh sebelum dicoba ulang (default 60000) |
| `--gid ID` | pakai device id tamu tertentu (angka) |
| `--gear 1080p\|2k\|4k\|8k` | ukuran untuk fitur yang punya gear (foto: `super-res`) |
| `--chunk 1.9` | ukuran potongan (detik) untuk perintah `uhd` |
| `--jobs 3` | jumlah potongan AI UHD yang diproses bersamaan di `uhd` |
| `--keep-temp` | simpan file sementara saat `uhd` (untuk debug) |
| `--level 1..4` | level HD untuk perintah `hd` |

---

## 10. Kalau ada masalah (FAQ)

**`delivery failed ... code 1999` atau `gid-renew code 1999`**
Server sedang membatasi perangkat ini. CLI otomatis mengganti device id tamu dan mencoba lagi. Kalau masih gagal setelah beberapa kali, tunggu 1-2 menit lalu jalankan ulang, atau coba `--gid <angka acak>`.

**`当前只能导入不超过2s视频` (hanya video max 2 detik)**
Itu batas server untuk AI UHD video guest. Pakai perintah `uhd` (memotong video otomatis) atau `super-res-video` untuk 1080p tanpa batas 2 detik.

**`timeout waiting for result`**
Tugas belum selesai dalam batas waktu. Naikkan: `--timeout-ms 1800000`. Atau cek lagi dengan `--poll-ms 10000`.

**`unduh gagal` / `fetch failed`**
Koneksi ke server hasil sedang lambat/putus. CLI sudah mencoba ulang dan melanjutkan unduhan otomatis (HTTP Range). Kamu juga bisa mengunduh manual dari URL yang dicetak, atau jalankan ulang dengan `--download-attempts 10 --download-idle-ms 120000`.

**`ffmpeg tidak ditemukan` saat `uhd`**
Pasang ffmpeg, atau set env `FFMPEG` ke path lengkap `ffmpeg`/`ffmpeg.exe`.

**`format tidak dikenali`**
Format file belum didukung. Foto: JPG/JPEG/PNG. Video: MP4.

**`fitur "..." untuk video, file ini photo`**
Fitur yang dipilih tidak cocok dengan file. Lihat kolom `media` di `node wink.mjs list`.

**Video terpotong durasinya / status `queued 97%` lama**
Server kadang antre lama. Tunggu; CLI akan terus polling sampai `--timeout-ms`. Hasil tetap akan diunduh kalau sudah `done`.

---

## 11. Katalog fitur

33 fitur tersedia: 21 untuk foto, 12 untuk video.

- **Foto**: `ai-uhd`, `anime-repair`, `cinematic-photo`, `color-enhance`, `color-unify`, `concert-restore`, `de-gray`, `denoise`, `face-hd`, `game-repair`, `head-wrap`, `high-blur-restore`, `night-enhance`, `old-photo-restore`, `portrait-enhance`, `product-repair`, `quality-hd`, `super-res` (gear `1080p`/`2k`/`4k`/`8k`), `text-chart-repair`, `text-erase`, `watermark-erase`
- **Video**: `ai-uhd-video`, `anime-repair-video`, `color-enhance-video`, `concert-restore-video`, `cutout`, `denoise-video`, `expand-video`, `frame-interpolation`, `night-enhance-video`, `product-repair-video`, `super-res-video`, `watermark-erase-video`

Lihat daftar lengkap beserta judulnya dengan `node wink.mjs list`.

---

## 12. Catatan penting & batasan

- **Status VIP di akun Wink-mu tidak berubah.** Ini alat pemrosesan lewat API, bukan pengubah akun/langganan.
- **Batas 2 detik hanya per impor** untuk AI UHD video guest. `uhd` memotong video ≤ 1,9 detik, memproses semuanya, lalu menggabungkan kembali sehingga durasi hasil = durasi penuh. Waktu proses tetap sebanding panjang video (1,5–6 menit per potongan 1,9 detik; video 24 detik dengan `--jobs 3` sekitar 30 menit).
- **Selisih kecil durasi/frame** bisa terjadi pada hasil `uhd` (contoh: input 24,10 detik 723 frame → output 24,31 detik 728 frame) karena encode ulang per potongan dan penambahan frame di batas potongan.
- `hd` level 1 pada video tidak menaikkan resolusi (output tetap ukuran input, hanya bitrate naik). Untuk upscale pakai `super-res-video` atau `uhd`.
- Foto dengan resolusi sangat kecil hasilnya akan "dilebihkan" oleh AI; detailnya hasil rekonstruksi, bukan detail asli.
- **Throttle/antrean server**: error `1999` atau status `queued` lama bisa terjadi kapan saja; CLI otomatis mengganti gid dan terus polling sampai `--timeout-ms` (default 15 menit).
- **Timeout default 15 menit per tugas**. Untuk AI UHD atau video besar, naikkan: `--timeout-ms 1800000`.
- **Format file**: foto JPG/JPEG/PNG, video MP4. Format lain ditolak dengan pesan `format tidak dikenali`.
- **Ekstensi hasil** mengikuti file dari server kalau `--out` tidak diberikan (mis. input `.png` hasil `.jpeg`). Kalau `--out` diberikan, nama itu dipakai apa adanya.
- **Unduhan lambat/terputus** tidak menghilangkan hasil: unduhan dilanjutkan otomatis (HTTP Range, `--download-attempts`, `--download-idle-ms`). Kalau tetap gagal, URL + perintah `curl` dicetak.
- Sebagian fitur katalog bisa lambat atau park di server. Coba lagi atau ganti `--gid`.
- File yang diproses **terunggah ke cloud Meitu**: file yang dikirim tersimpan di penyimpanan mereka.
- Proyek ini tidak berafiliasi dengan Meitu atau Wink. Pemakaian tunduk pada ketentuan layanan Wink/Meitu masing-masing.
- Uji nyata yang dilakukan: Node 24 (Windows 10/11) dan Node 20.15.1 (Alpine Linux VM); video uji `chess.mp4` 360x360 24,1 detik; foto uji 246x187.

---

## 13. Struktur repo

```
wink-cli/
├─ wink.mjs                CLI standalone (CLI + engine wink-ai, tanpa dependensi)
├─ README.md
├─ LICENSE                  MIT (wink-cli)
├─ THIRD-PARTY-NOTICES.md  MIT wink-ai (Nixel) + atribusi
└─ .gitignore
```

Sumber multi-file (kalau mau build ulang / ubah kode) ada di folder terpisah `wink-unlock`:
`src/cli.js`, `src/args.js`, `src/catalog.js`, `src/plan.js`, `src/runner.js`,
`src/video.js`, `src/uhd.js`, `src/batch.js`, `src/selftest.js`, `src/ui.js`,
dengan engine `vendor/wink-ai`.

Build ulang `wink.mjs` dari sumber:

```bash
cd wink-unlock
npm install
npm run build
npm test
```

---

## Kredit & lisensi

- CLI (`wink-cli`): MIT, Copyright (c) 2026 wink-cli contributors (lihat `LICENSE`).
- Engine vesdk di dalam `wink.mjs`: **wink-ai v1.5.4** oleh Nixel —
  https://github.com/ValdazGT/wink-ai (npm: `wink-ai`), lisensi MIT,
  `Copyright (c) 2026 Nixel`. Teks lisensi aslinya disertakan di
  `THIRD-PARTY-NOTICES.md` dan di banner atas `wink.mjs`.
- `wink.mjs` adalah bundel dari CLI `wink-cli` + pustaka `wink-ai`;
  seluruh kode engine vesdk di dalamnya milik Nixel.
- Proyek ini tidak berafiliasi dengan Meitu atau Wink.
