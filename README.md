# wink-cli

CLI standalone untuk memakai katalog fitur AI Wink (Meitu, `com.meitu.wink`) lewat API `vesdk.meitu.com`, tanpa akun dan tanpa langganan VIP. Semua kode ada di satu file: `wink.mjs`.

Gate VIP Wink ada di tampilan aplikasi, bukan di API pemrosesan, jadi fitur AI (HD repair, super resolution, AI UHD, penghapus teks/watermark, dll.) bisa dipanggil langsung.

## Instalasi

Tidak perlu `npm install`. Cukup Node.js 18+ (diuji di Node 20 dan 24):

```bash
git clone https://github.com/Napoleon-Fibonacci/wink-cli
cd wink-cli
node wink.mjs selftest
```

`ffmpeg` hanya dibutuhkan untuk perintah `uhd` (memotong video > 2 detik). Set `FFMPEG=/path/ke/ffmpeg` kalau tidak ada di PATH.

## Pemakaian

```bash
# bantuan
node wink.mjs help

# daftar semua fitur (33 fitur: 21 foto, 12 video)
node wink.mjs list
node wink.mjs list --media video --json

# cek file lokal
node wink.mjs info klip.mp4

# HD repair level 1-4
node wink.mjs hd klip.mp4 --level 2

# fitur tertentu
node wink.mjs run super-res foto.jpg --gear 4k --out hasil.jpg
node wink.mjs run old-photo-restore lama.jpg
node wink.mjs run super-res-video klip.mp4
node wink.mjs run frame-interpolation klip.mp4

# AI UHD untuk video panjang (otomatis pecah <= 2 detik lalu gabung lagi)
node wink.mjs uhd klip.mp4 --out klip-aiuhd.mp4 --jobs 3

# uji rencana tanpa mengirim apa pun ke server
node wink.mjs run anime-repair gambar.jpg --dry-run

# satu folder penuh dengan satu fitur
node wink.mjs batch ./input --feature denoise-video --out ./hasil --report laporan.json

# cek offline
node wink.mjs selftest
```

## Opsi umum

| Opsi | Arti |
|---|---|
| `--poll-ms N` | interval polling status |
| `--timeout-ms N` | batas tunggu per tugas |
| `--out path` | lokasi hasil (file, atau folder untuk beberapa input) |
| `--no-download` | jangan unduh hasil, tampilkan URL saja |
| `--download-attempts N` | jumlah percobaan ulang unduhan (default 5) |
| `--download-idle-ms N` | batas diam saat unduh sebelum dicoba lagi (default 60000) |
| `--gid ID` | pakai device id tamu tertentu |
| `--json` | keluaran JSON |

Kalau unduhan tetap gagal, perintah tetap dianggap berhasil: URL hasil dan perintah `curl` untuk mengunduh manual dicetak ke terminal. Unduhan besar otomatis dilanjutkan (HTTP Range) kalau koneksi terputus.

## Katalog fitur

33 fitur tersedia: 21 untuk foto, 12 untuk video.

- **Foto**: `ai-uhd`, `anime-repair`, `cinematic-photo`, `color-enhance`, `color-unify`, `concert-restore`, `de-gray`, `denoise`, `face-hd`, `game-repair`, `head-wrap`, `high-blur-restore`, `night-enhance`, `old-photo-restore`, `portrait-enhance`, `product-repair`, `quality-hd`, `super-res` (gear `1080p`/`2k`/`4k`/`8k`), `text-chart-repair`, `text-erase`, `watermark-erase`
- **Video**: `ai-uhd-video`, `anime-repair-video`, `color-enhance-video`, `concert-restore-video`, `cutout`, `denoise-video`, `expand-video`, `frame-interpolation`, `night-enhance-video`, `product-repair-video`, `super-res-video`, `watermark-erase-video`

## Catatan

- Server membatasi AI UHD video untuk guest maksimal 2 detik per impor. Perintah `uhd` memotong video menjadi potongan <= 1,9 detik, memproses tiap potongan, lalu menggabungkannya kembali.
- `hd` level 1 pada video tidak menaikkan resolusi (output tetap ukuran input, hanya bitrate naik). Untuk upscale gunakan `super-res-video` (1080p) atau `uhd`.
- Sebagian fitur katalog bisa lambat atau park di server; coba lagi atau ganti `--gid`.
- Status VIP di akun Wink (kalau kamu login) tidak berubah. Ini alat pemrosesan, bukan pengubah akun.
- File yang diproses terunggah ke cloud Meitu: file yang kamu kirim tersimpan di penyimpanan mereka.
- Dokumentasi detail protokol vesdk ada di `wink-ai` (lihat Kredit).

## Kredit & lisensi

- CLI ini: MIT (lihat `LICENSE`).
- Engine vesdk di dalamnya: [wink-ai](https://github.com/ValdazGT/wink-ai) oleh Nixel, MIT.
- Proyek ini tidak berafiliasi dengan Meitu atau Wink.
