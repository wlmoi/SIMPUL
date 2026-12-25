# SIMPUL

**Sistem Inspeksi Mobilitas untuk Penataan Ulang Layanan**
iSeeDesignITB · Institut Teknologi Bandung · SI Bridges Indonesia 2026

**SIMPUL Jakarta** mengusulkan rambu elektronik yang mempertimbangkan kondisi beberapa simpang sekaligus. Saat satu ruas banjir, model graf mengusulkan pengalihan sebelum belokan terakhir. Pengawas berbasis aturan memeriksa usulan dan operator Dishub tetap memegang kendali. Integrasi ke ITCS dan VMS masih berupa rencana pilot.

[Presentasi interaktif](assets/jakarta/index.html) mengikuti SIMPUL Pitch Draft 5. Jalankan server lokal dan buka [halaman awal](http://127.0.0.1:8888/) untuk mencoba empat mode, meninjau bukti dan melihat sumber. Video dimuat saat diputar.

| Tanah Abang · ilustrasi | Tanpa teknologi | ITCS | ITCS + SIMPUL |
| --- | --- | --- | --- |
| Kering | [01](assets/jakarta/1.mp4) | [02](assets/jakarta/2.mp4) | [03](assets/jakarta/3.mp4) |
| Banjir | [04 · cuplikan](assets/jakarta/4.mp4) | [05](assets/jakarta/5.mp4) | [06](assets/jakarta/6.mp4) |

Lima klip berdurasi 30 detik. Video 04 di PPTX terpotong sehingga hanya sekitar 2,6 detik yang bisa ditampilkan. Perbandingan 71% di slide 5 berlaku untuk satu skenario simulasi. Lihat [laporan KR260](FPGA/KR260_MeshGraphNet/IMPLEMENTATION_STATUS.md) untuk batas uji perangkat.

[Tim](#about-the-creators) · [AMD FPGA](#amd-fpga-chip-design) · [Demo web](https://simpul-traffic-monitoring.vercel.app/) · [Panduan API](docs/API_REFERENCE.md) · [Rekap Bu Irani](docs/SI_BRIDGES_BU_IRANI_RECAP.md) · [Panduan kontributor](AGENTS.md)

## Lab Fatmawati

[Prototipe Fatmawati](https://simpul-traffic-monitoring.vercel.app/#overview) menguji penataan ruang jemput secara terpisah dari simulasi banjir Jakarta.

![Simulasi sintetis di MRT Fatmawati. A0 memperlihatkan penjemput di lajur, A1 menguji ruang jemput khusus, dan A2 menguji durasi berhenti sebelum evaluasi manusia.](docs/simpul-demo.gif)

[Lihat tampilan aplikasi tanpa animasi](docs/web_desktop_overview.png)

### Coba alur lab

Buka `SIMPUL_Standalone.html` langsung di browser untuk demo tanpa instalasi. Gunakan server lokal untuk fitur API.

| Tahap | Yang diperiksa | Hasil |
| --- | --- | --- |
| 1. Observasi | Lihat zona, jenis kegiatan dan durasi berhenti. Periksa label sumber. | Daftar pola yang perlu ditinjau |
| 2. Interpretasi | Buka Temuan & keputusan. Bandingkan ringkasan dengan data asal. | Hipotesis untuk diperiksa manusia |
| 3. Simulasi | Bandingkan A0 sebagai acuan dengan A1 dan A2 pada kondisi yang sama. | Perbedaan indikator dalam simulasi |
| 4. Evaluasi | Periksa keterbatasan dan tentukan data lapangan yang masih dibutuhkan. | Usulan uji lapangan |

Demo CCTV dan jaringan simulasi bersifat sintetis. Hasilnya belum membuktikan dampak di Fatmawati. Data demo tidak dikirim ke layanan SI. Pada instalasi baru, analisis eksternal belum bisa dijalankan sampai tersedia observasi manual berizin.

## AMD FPGA Chip Design

Pada **AMD Kria KR260**, tim menguji akselerator MeshGraphNet di FPGA XCK26. Firmware PicoRV32 mengendalikan akselerator. Tim membaca 16 keluaran melalui JTAG dan mencocokkannya dengan model referensi Python.

| Pengujian perangkat | Hasil | Arti |
| --- | --- | --- |
| Satu inferensi tanpa jeda | **16.944 siklus** pada 100 MHz | 169,44 µs untuk beban uji ini |
| Perbandingan dengan referensi integer | **0 LSB** selisih maksimum | Semua 16 keluaran cocok |

Vivado memperkirakan daya dinamis aktif pada chip turun dari 118 menjadi 116 mW dengan *clock enable*. Daya seluruh papan belum diukur. Eksperimen ini berjalan terpisah dari demo web.

[Desain dan cara menjalankan](FPGA/KR260_MeshGraphNet/README.md) · [Laporan implementasi dan verifikasi](FPGA/KR260_MeshGraphNet/IMPLEMENTATION_STATUS.md)

## Server lokal dan iForteAI

Gunakan Python 3.11 dan jalankan dari direktori utama. Contoh untuk PowerShell.

~~~powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r server/requirements.txt
.\.venv\Scripts\python.exe server/app.py
~~~

Buka [aplikasi lokal](http://127.0.0.1:8888/#overview) atau [dokumentasi interaktif](http://127.0.0.1:8888/docs). Untuk mode evaluasi Qwen, hentikan server biasa lalu ikuti langkah berikut.

1. Gunakan file lokal .env.poc yang sudah disiapkan. Untuk instalasi baru, buat file itu berdasarkan [.env.example](.env.example). Isi SIMPUL_AI_PROVIDER dengan iforte, LLM_API_KEY dengan kunci penyedia dan SIMPUL_API_TOKEN dengan token acak terpisah. Buat token dengan perintah di bawah bila belum ada.
2. Jalankan server dengan konfigurasi lokal. Variabel lingkungan yang sudah aktif dapat mengesampingkan file.
3. Di Pengaturan, masukkan **hanya nilai SIMPUL_API_TOKEN** ke kolom Token API. Periksa koneksi di Integrasi. Status konfigurasi belum membuktikan koneksi ke penyedia.
4. Di Temuan & keputusan, pilih Analisis dengan SI. Server mengirim jumlah, rata-rata durasi dan total kategori standar ke Qwen. Nama zona, catatan dan gambar tidak dikirim. Tinjau hasil secara manual.

~~~powershell
# Hanya untuk membuat token sesi baru
python -c "import secrets; print(secrets.token_urlsafe(32))"

# Jalankan dengan file lokal
.\.venv\Scripts\python.exe -m uvicorn server.app:app --host 127.0.0.1 --port 8888 --env-file .env.poc
~~~

Kunci penyedia hanya untuk server. Simpan PDF akses di luar repo. Gunakan satu proses untuk evaluasi lokal. Token bersama belum menyediakan akun atau hak akses per pengguna. Jangan membuka server ini ke internet. Versi statis Vercel hanya menyajikan frontend. Gemini tetap menjadi opsi bawaan tanpa konfigurasi iForteAI.

## Struktur dan verifikasi

Sebelum berkontribusi, baca [panduan kerja dan format commit](AGENTS.md#commit-conventions) serta [peta modul](config/module-catalog.json). Gunakan satu commit per tujuan, misalnya `feat(simulation): add scenario comparison`, `fix(api): reject invalid responses`, atau `chore(ci): update test runner`.

| Lokasi | Fungsi |
| --- | --- |
| [js](js/app.js) | Antarmuka, penyimpanan browser dan simulasi |
| [server](server/app.py) | FastAPI, validasi, SQLite dan koneksi penyedia |
| [tests](tests/AGENTS.md) dan [tools](tools/build_web.mjs) | Pengujian, build standalone dan pemeriksaan web |
| [FPGA](FPGA/README.md) | Eksperimen terpisah dari aplikasi web |
| [Register tim](docs/SIMPUL_CONTEXT_AND_FEEDBACK_REGISTER.md) | Riwayat masukan dan asumsi untuk dikonfirmasi |

Dengan Node.js 20+ dan Python aktif, jalankan dari root repo.

~~~powershell
npm.cmd run verify
npm.cmd run build
python -m pip install pytest httpx
python -m pytest -q tests/test_poc.py tests/test_security_hardening.py tests/test_api_registry.py tests/test_build_standalone.py
~~~

[Dokumentasi versi sebelumnya](https://github.com/wlmoi/SIMPUL/blob/ae4a52c/README.md) mencakup Docker, pemantauan dan riwayat rilis.

## Responsible use & licensing

This repository is intended for **mobility research and operational decision support**. It must not be used for automated enforcement, identifying individual commuters, or unapproved public surveillance. Comply with applicable privacy rules and data-source licenses. OpenOSINT is an independently licensed MIT project; verify its upstream terms when distributing a combined product. See [licenses and upstream documentation](docs/OPENOSINT_INTEGRATION.md) and the original proposal for attribution.

---

## About the Creators

**iSeeDesignITB** · Institut Teknologi Bandung · SI Bridges Indonesia 2026

<table>
<tr>
<td align="center" width="20%" valign="top">
<a href="https://github.com/wlmoi"><img src="https://github.com/wlmoi.png?size=160" width="80" height="80" alt="William Anthony"/><br/><strong>William Anthony</strong><br/>@wlmoi</a><br/><br/>
Ketua tim, arsitektur dan integrasi
</td>
<td align="center" width="20%" valign="top">
<a href="https://github.com/BrianHadianSTEI23"><img src="https://avatars.githubusercontent.com/u/140045026?s=160&amp;v=4" width="80" height="80" alt="Brian Albar Hadian"/><br/><strong>Brian Albar Hadian</strong><br/>@BrianHadianSTEI23</a><br/><br/>
Verifikasi sistem dan mutu
</td>
<td align="center" width="20%" valign="top">
<a href="https://github.com/greg20yoga-ops"><img src="https://avatars.githubusercontent.com/u/301140209?s=160&amp;v=4" width="80" height="80" alt="Gregorius Yoga Robianto"/><br/><strong>Gregorius Yoga Robianto</strong><br/>@greg20yoga-ops</a><br/><br/>
Aplikasi dan alur data
</td>
<td align="center" width="20%" valign="top">
<a href="https://github.com/karolyangqian"><img src="https://avatars.githubusercontent.com/u/71088489?s=160&amp;v=4" width="80" height="80" alt="Karol Yangqian Poetracahya"/><br/><strong>Karol Yangqian Poetracahya</strong><br/>@karolyangqian</a><br/><br/>
Sistem informasi dan simulasi lalu lintas
</td>
<td align="center" width="20%" valign="top">
<a href="https://github.com/sundaysiagian"><img src="https://avatars.githubusercontent.com/u/163884564?s=160&amp;v=4" width="80" height="80" alt="Bennaya Jonathan R. P. Siagian"/><br/><strong>Bennaya Jonathan R. P. Siagian</strong><br/>@sundaysiagian</a><br/><br/>
Riset pengguna dan presentasi
</td>
</tr>
</table>

Peran mengikuti proposal SIMPUL. [William Anthony di LinkedIn](https://www.linkedin.com/in/wlmoi/)
