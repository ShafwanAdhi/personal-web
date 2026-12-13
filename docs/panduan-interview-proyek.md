# Panduan interview internship — Shafwan Adhi

**13 Desember 2026 · Tujuh proyek dari portofolio.** Format ini mengikuti pertanyaan yang biasanya muncul setelah pewawancara membuka satu proyek. Mulai dengan jawaban 30–45 detik. Kalau diminta detail, telusuri satu alur dari input sampai output, lalu jelaskan keputusan yang kamu ambil dan cara kamu memeriksanya.

| Proyek | Hal yang bisa kamu jelaskan |
| --- | --- |
| [WaspadAI](#waspadai) | Orkestrasi LLM, OCR, bukti, dan keputusan saat provider gagal |
| [Numora Assessment & Question Variants](#numora-assessment--question-variants) | Generator deterministik, reproduksi soal, dan alur review |
| [SIPARIH](#siparih) | Akses dokumen warga, transaksi, dan persetujuan bersamaan |
| [UM RAG Assistant](#um-rag-assistant) | Ingestion PDF, retrieval, routing, dan evaluasi RAG |
| [Netflix Catalog ML & Analytics](#netflix-catalog-ml--analytics) | Validasi empat jenis masalah ML dan penyajian hasil ke pengguna |
| [Bonjermgu Financing Portal](#bonjermgu-financing-portal) | Aturan pembiayaan, pemisahan domain, dan uji numerik |
| [SiDiKa Camera Retail Management](#sidika-camera-retail-management) | Persistensi katalog, QC, laporan, dan kontribusi pada produk tim |

Saat menyebut angka, sertakan unit dan cakupannya. Misalnya, 13 pertanyaan untuk perbandingan retrieval berbeda makna dengan 60 tes perangkat lunak. Jika ditanya dampak bisnis, jelaskan pekerjaan pengguna yang ditangani dan sebut dampak terukur hanya jika ada datanya. Angka WaspadAI dan UM RAG yang diperbarui pada November berasal dari catatan pemilik proyek. Laporan tiap proyek mencatat cakupan audit Oktober dan artefak yang tersedia. [Daftar proyek dalam kode portofolio](../src/data/portfolio.ts) · [Register bukti](project-evidence-register.md)

## WaspadAI

**Jawaban 30 detik.** “WaspadAI membantu orang menilai pesan atau tangkapan layar yang mencurigakan. Satu pesan bisa berisi klaim yang sulit diverifikasi sekaligus permintaan yang berisiko. Saya membangun pipeline yang memisahkan penilaian risiko dari pemeriksaan fakta. Sistem memberi penjelasan, sumber yang ditemukan, dan saran tindakan aman. Saya mengerjakan layanan AI dan demo web, serta bagian integrasi Android pada produk tim.” [Studi kasus WaspadAI](../public/reports/projects/waspadai.md)

### Pengguna, alur, dan arsitektur

Pengguna mengirim teks atau gambar. Untuk gambar, pipeline menggunakan OCR lokal dan dapat memakai model visi untuk memahami konteks. Setelah input dinormalisasi, sistem mengekstrak sinyal risiko, mengambil aturan investigasi yang relevan, dan menyiapkan rencana untuk memeriksa klaim. Layanan mencari bukti dari web dan referensi, lalu menilai kecukupan bukti dan menyusun hasil. Aplikasi Android tim juga mencakup fitur belajar dan komunitas. Endpoint teks dan gambar (`WaspadAI AI/apps/api/app/main.py:166`) · Orkestrasi pipeline (`WaspadAI AI/apps/api/app/services/pipeline.py:120`)

```mermaid
flowchart LR
    A[Teks atau gambar] --> B[Normalisasi, OCR bila perlu, dan redaksi]
    B --> C[Sinyal risiko dan rulebook]
    C --> D[Planner dan validasi rencana]
    D --> E[Pencarian dan agregasi bukti]
    E --> F[Verifier atau fallback]
    F --> G[Penjelasan, sumber dan saran tindakan]
```

Python dan FastAPI menangani pipeline serta kontrak API. Tesseract mengekstrak teks gambar. Groq menyediakan model Qwen dan GPT-OSS untuk tahap seperti vision, planning, dan verifikasi sesuai konfigurasi. Tavily mencari bukti web dalam batas yang ditetapkan pipeline. Next.js dan TypeScript membentuk demo web. Produk tim memakai Kotlin dan Jetpack Compose pada Android serta Supabase/PostgreSQL untuk data produk. Backend produk memanggil endpoint internal dan dapat menyertakan bukti komunitas yang memenuhi syarat. Konfigurasi model (`WaspadAI AI/apps/api/app/config.py:26`) · Pengumpulan bukti (`WaspadAI AI/apps/api/app/services/pipeline.py:633`) · Adaptor AI pada backend produk (`WaspadAI Android/backend/app/verification_service.py:1073`)

### Keputusan yang saya kerjakan dan bukti

Saya memakai rulebook untuk memilih langkah pemeriksaan dan memberi panduan keselamatan. Putusan faktual memakai bukti yang dikumpulkan untuk klaim terkait. Contohnya, permintaan OTP memicu saran untuk melindungi akun meski identitas pengirim belum diketahui. Verifier menggunakan ID bukti yang disediakan backend. Pipeline punya pemeriksaan konsistensi, penanganan konflik, dan jalur fallback saat bukti kurang atau provider gagal. Pilihan untuk mengembalikan `UNVERIFIED` membatasi klaim tanpa dukungan, dengan konsekuensi sistem bisa terlalu sering menahan putusan. Validasi bukti (`WaspadAI AI/apps/api/app/services/groq_service.py:344`) · Fallback dan guardrails akhir (`WaspadAI AI/apps/api/app/services/pipeline.py:812`)

Kontribusi saya pada produk Android tim mencakup request verifikasi dengan autentikasi, pemotongan screenshot, dan pengiriman konteks bukti komunitas. Riwayat yang ditelusuri meliputi `34612c2` untuk integrasi verifikasi, `0886898` untuk crop, dan `bf8e899` untuk bukti komunitas. [Atribusi di register proyek](project-evidence-register.md#matriks-waspadai)

| Bukti | Angka dan cakupan |
| --- | --- |
| Pembaruan portofolio, 3 November | **0,91 macro-F1 pada 500 kasus berlabel** dan **6% false positive rate pada pesan legitimate**. Ukuran subset pesan legitimate dan artefak mentah pembaruan tidak tersedia di laporan. |
| Audit 21 Oktober | **76,92% precision dan recall sinyal kritis** pada 18 kasus sintetis. Enam memakai output OCR/visi fixture. **92 tes layanan AI dan 32 tes backend produk terpilih** lolos secara offline. |
| Evaluasi live dalam audit yang sama | **6 dari 6 kasus teks** mengalami HTTP 404 pada verifier dan memakai fallback. Audit melihat perilaku fallback dari trace. Pengujian Android menyeluruh dan akurasi OCR masih perlu verifikasi. |

[Hasil, batas pengukuran dan contoh kegagalan](../public/reports/projects/waspadai.md)

### Latihan pertanyaan

**Kenapa risiko dan kebenaran klaim dipisah?** “Risiko dinilai dari tindakan yang diminta dan konsekuensinya. Kebenaran klaim dinilai dari bukti. Saya bisa memberi saran perlindungan ketika tindakan berisiko, sambil menyatakan bahwa klaim atau identitas pengirim masih belum terverifikasi.”

**Apa yang terjadi saat provider gagal?** “Planner atau verifier yang gagal bisa beralih ke fallback. Saya membaca trace dan status tiap tahap karena respons yang sesuai schema masih bisa berasal dari jalur terdegradasi. Pada audit live tersebut, keenam kasus memakai fallback setelah error verifier.”

**Apa arti 6% false positive rate?** “Itu proporsi pesan legitimate yang keliru ditandai, dengan denominator jumlah pesan legitimate. Angka 500 adalah cakupan evaluasi macro-F1. Macro-F1 merata-ratakan F1 per kelas, sehingga kelas yang lebih sering muncul tidak otomatis mendominasi skor.”

**Ceritakan satu kegagalan.** “Pada kasus audit, sistem menyamakan laporan OTP sudah dibagikan dengan permintaan OTP baru. Konteks waktunya mengubah saran yang perlu diberikan kepada pengguna. Saya akan memperluas kasus berlabel untuk membedakan permintaan, edukasi, dan tindakan yang sudah terjadi.”

## Numora Assessment & Question Variants

**Jawaban 30 detik.** “Numora mendukung latihan dan asesmen Matematika TKA. Tim penulis soal membutuhkan beberapa versi dari satu struktur soal, dengan kunci dan pembahasan yang tetap cocok. Saya memperluas generator deterministik, membuat workbench untuk meninjau hasil, dan berkontribusi pada kontrak integrasinya. Seed dan versi sumber memungkinkan kandidat yang sama direproduksi saat ada koreksi.” [Laporan Numora](../public/reports/projects/numora-question-variants.md)

### Pengguna, bisnis, dan arsitektur

Siswa SMP/MTs menggunakan Pretest, Drill, dan Tryout. Guru dapat memantau progres kelas. Admin konten dan tim kurikulum mengurus bank soal, memeriksa kandidat, lalu mengelola versi yang dapat dipakai siswa. Masalah yang saya tangani ada di alur penulisan soal. Penulis perlu memperbanyak latihan tanpa kehilangan konsistensi angka, opsi, kunci, pembahasan, atau jejak revisi. Konteks produk (`Numora/docs/product/PRODUCT_CONTEXT.md:49`) · Struktur aplikasi utama (`Numora/docs/development/PROJECT_STRUCTURE.md:113`)

```mermaid
flowchart LR
    A[Soal asli, konfigurasi versi dan seed] --> B[Generator Python]
    B --> C[Undian parameter dan validasi]
    C --> D[Kandidat dengan kunci, pembahasan dan provenance]
    D --> E[Preview di workbench atau admin]
    E --> F[Variant draft]
    F --> G[Review dan publikasi oleh aplikasi utama]
```

Web produk tim menggunakan Next.js. NestJS menangani API, Drizzle menghubungkan logika aplikasi dengan PostgreSQL, dan BullMQ serta Redis menangani antrean atau pekerjaan latar. Generator Python berada di layanan terpisah, dengan CLI dan workbench browser untuk peninjauan. Pada kontrak integrasi, request membawa versi sumber dan konfigurasi, seed, serta konteks yang dipin. Preview dan penyimpanan sebagai `VARIANT DRAFT` mendahului keputusan review dan publikasi. Arsitektur generator (`Numora-ai-service/docs/ARCHITECTURE.md:11`) · Kontrak integrasi (`Numora-ai-service/docs/handoffs/NUMORA_GENERATOR_INTEGRATION_V1.md:16`) · Handoff layanan terintegrasi (`Numora-ai-service/docs/GENERATOR_SERVICE_V2_HANDOFF.md:39`)

### Keputusan yang saya kerjakan dan bukti

Saya memperluas keluarga soal dan validasinya, mengembangkan workbench review, serta berkontribusi pada versioning dan fondasi integrasi. Engine awal, fondasi layanan HTTP, aplikasi siswa/admin, dan materi kurikulum melibatkan rekan tim. Pada generator, RNG per variabel diturunkan dari ID soal, seed, nomor percobaan, dan nama variabel. Engine membentuk parameter, mengecek constraint, lalu merender soal, opsi, kunci, dan pembahasan dari konfigurasi yang sama. Kandidat yang gagal ditolak hingga batas percobaan. Soal konsep yang kurang cocok diparameterisasi memakai stok kandidat editorial. [Atribusi proyek](project-evidence-register.md#matriks-numora-assessment--question-variants) · Randomizer (`Numora-ai-service/variant_gen/randomizer.py:1`) · Engine (`Numora-ai-service/variant_gen/engine.py:76`) · Workbench (`Numora-ai-service/variant_gen/webui.py:74`)

Contoh soal rata-rata dari audit memakai lima nilai berjumlah 400 dan rata-rata enam orang sebesar 85, sehingga nilai yang hilang adalah **6 × 85 − 400 = 110**. Untuk seed 37, jumlah lima nilai berubah menjadi 360 dan rata-rata menjadi 77. Kunci dan pembahasan ikut berubah menjadi **6 × 77 − 360 = 102**. Audit membandingkan contoh yang benar-benar dirender dengan perhitungan rasional independen. [Contoh soal terverifikasi](../public/reports/projects/numora-question-variants.md#reproducible-content-example)

| Snapshot | Hasil dan batas |
| --- | --- |
| Audit portofolio, 22 Oktober | Generator `b9d25a7` dan aplikasi utama `8d27bed`. Katalog tim berisi **1.180 soal asli**, terdiri dari **1.078 generator-backed, 86 konseptual, dan 16 HOLD**. Suite lokal **294 tes** lolos. Semua **16 keluarga revisi** lolos audit dengan 320 kandidat dan 1.600 pemeriksaan seed tambahan. |
| Dokumentasi checkout yang ditinjau | Generator `f7fbfb7` dan aplikasi utama `4f86103`. Dokumentasi generator mencatat **1.094 keluarga numerik, 86 keluarga konseptual, dan 0 HOLD**. Angka inventaris dan hasil uji di baris sebelumnya tetap milik snapshot Oktober. |

[Audit Oktober](../public/reports/projects/numora-question-variants.md) · Inventaris checkout (`Numora-ai-service/docs/PROGRESS.md:5`)

Kode IRT pada checkout terbaru memiliki jalur riset untuk kalibrasi dan estimasi kemampuan Tryout. IRT menghubungkan pola respons, karakteristik soal, dan kemampuan yang diestimasi. Handoff mencatat `RESEARCH_ONLY` serta membatasi perbandingan dan publikasi. Bukti audit generator menjawab validitas teknis kandidat yang diperiksa. Kesetaraan tingkat kesulitan, penerbitan skor produksi, dan hasil belajar memerlukan bukti tersendiri. Handoff IRT (`Numora-ai-service/docs/IRT_AI_HANDOFF.md:21`) · Status integrasi Tryout (`Numora-ai-service/docs/TRYOUT_IRT_DELIVERY_CONTEXT.md:86`)

### Latihan pertanyaan

**Mengapa memakai generator deterministik?** “Saya membutuhkan soal yang bisa diulang dan diverifikasi. Dengan versi sumber, konfigurasi, dan seed yang sama, saya dapat mereproduksi konten yang sama. Seed berbeda masih bisa bertemu pada nilai yang sama, sehingga deduplikasi punya aturan sendiri jika dibutuhkan.”

**Bagaimana menangani retry dan publikasi?** “Saya mempertahankan pin input saat retry transport agar request yang sama tetap merepresentasikan kandidat yang sama. Kandidat tersimpan sebagai draft untuk review. Publikasi adalah keputusan setelah kontennya diperiksa.”

**Apa yang sudah terbukti tentang adaptivitas?** “Kontribusi saya mencakup fondasi kontrak dan integrasi. Runtime IRT yang didokumentasikan masih berstatus riset. Evaluasi untuk kalibrasi membutuhkan data respons yang memadai, pengujian antar-paket, dan pemeriksaan sebelum hasil dipakai siswa.”

## SIPARIH

**Jawaban 30 detik.** “SIPARIH membantu warga mengajukan surat pengantar dan membantu Ketua RW meninjau berkas yang masuk. Saya mengerjakan penyimpanan privat, aturan akses berdasarkan pemilik dan RW tujuan, serta alur persetujuan yang tetap konsisten ketika dua request masuk bersamaan. Saya menguji dua worker pada MariaDB dan mendapatkan satu persetujuan serta satu catatan audit.” [Laporan SIPARIH](../public/reports/projects/siparih.md)

### Bisnis dan alur dokumen

Warga mengisi pengajuan dan mengunggah lampiran, lalu mengikuti status serta catatan pada riwayatnya. Ketua RW melihat antrean untuk wilayah yang menjadi tanggung jawabnya, memeriksa PDF, dan mengambil keputusan. Admin memiliki akses pemantauan. Dokumen yang disetujui dapat diproses menjadi PDF dengan gambar tanda tangan atau stempel. Nilai bagi pengguna adalah satu alur untuk pengajuan, peninjauan, dan pelacakan status. Kebijakan dokumen (`SIPARIH/app/Policies/DocumentPolicy.php:10`) · Antrean Ketua RW (`SIPARIH/app/Http/Controllers/DocumentController.php:711`)

```mermaid
flowchart LR
    A[Warga mengajukan dan mengunggah lampiran] --> B[Laravel memvalidasi dan menyimpan file privat]
    B --> C[Ketua RW meninjau antrean dan preview]
    C --> D[Transaksi mengunci dokumen dan memeriksa akses]
    D --> E[Status keputusan dan audit log]
    E --> F[Riwayat warga dan akses PDF]
```

Laravel 12 dan PHP menangani controller, policy, dan transaksi. Blade serta Tailwind CSS membentuk antarmuka, PDF.js menampilkan preview, FPDF/FPDI membuat overlay, dan Ghostscript tersedia untuk normalisasi PDF. MySQL/MariaDB menyimpan status dan audit log. Aplikasi memakai penyimpanan privat dan dapat mendelegasikan pengiriman file ke Nginx melalui `X-Accel-Redirect` setelah memeriksa akses. Approval di controller (`SIPARIH/app/Http/Controllers/DocumentController.php:469`) · Pengiriman file terproteksi (`SIPARIH/app/Http/Controllers/DocumentController.php:571`)

### Keputusan yang saya kerjakan dan bukti

Saya menerapkan pemeriksaan kepemilikan, peran, dan RW tujuan untuk preview serta unduhan. Pada approval, saya mengunci baris dengan `lockForUpdate` di dalam transaksi dan mengecek kembali otorisasi pada status terbaru. Worker kedua menunggu lock, lalu membaca dokumen yang sudah diputuskan. Dengan demikian, perubahan status dan pencatatan keputusan berkaitan dengan satu transisi yang sah. Pemrosesan PDF juga punya penanganan kegagalan dan pembersihan file. Policy dokumen (`SIPARIH/app/Policies/DocumentPolicy.php:10`) · Uji dua worker (`SIPARIH/tests/Concurrency/SiparihApprovalConcurrencyTest.php:27`)

Audit 22 Oktober pada `2ee3eeb` mencatat **82 tes dan 818 assertions** di SQLite. Skenario dua worker di MariaDB memeriksa status, file hasil, dan tepat satu audit log melalui **12 assertions**. Uji MariaDB memakai request sintetis ke controller. Konfigurasi Nginx produksi dan normalisasi Ghostscript belum diuji dalam audit tersebut. Tanda tangan di hasil PDF menggunakan overlay gambar. [Hasil dan batas audit](../public/reports/projects/siparih.md)

### Latihan pertanyaan

**Apa yang terjadi jika reviewer menekan Approve bersamaan?** “Saya memeriksa izin lagi setelah lock diperoleh karena status bisa berubah selama worker menunggu. Setelah worker pertama commit, worker kedua membaca status terbaru dan policy menolak keputusan baru pada dokumen itu.”

**Mengapa file harus privat?** “Setiap akses PDF membawa konteks yang perlu diperiksa, seperti siapa pemilik dan RW yang dituju. Controller memutuskan akses, lalu lapisan server dapat menangani penyaluran file. Karena database dan filesystem punya mekanisme berbeda, saya juga menangani pembersihan file saat pemrosesan gagal.”

**Apa yang akan diperbaiki jika volume naik?** “Saya akan mengukur waktu lock dan pengolahan PDF, lalu menguji pemisahan pekerjaan PDF dari transaksi jika durasinya menjadi masalah. Desain alternatif perlu menjaga satu keputusan yang valid dan menangani retry pemrosesan file.”

## UM RAG Assistant

**Jawaban 30 detik.** “Informasi Universitas Negeri Malang tersebar di PDF, SOP, dan kalender akademik. Saya membangun asisten yang mencari informasi dari dokumen atau fakta terstruktur, lalu menampilkan jawaban dengan sumber yang dapat diperiksa. Saya juga membandingkan retrieval sederhana dan hybrid untuk mengetahui apakah perubahan ranking membantu menemukan dokumen yang tepat.” [Laporan UM RAG Assistant](../public/reports/projects/sisdas-rag-assistant.md)

### Pengguna, alur, dan arsitektur

Mahasiswa atau calon mahasiswa dapat bertanya tentang informasi kampus dan memeriksa PDF yang digunakan sebagai sumber. Pipeline ingestion mencoba ekstraksi teks PDF terlebih dahulu. Untuk dokumen dengan teks terlalu sedikit, pipeline merender halaman dan memakai OCR Tesseract. Potongan teks membawa metadata domain, nama file, dan halaman, lalu masuk ke indeks ChromaDB melalui embeddings multilingual Voyage AI. Konfigurasi standar memakai potongan 500 token dengan overlap 100 token. Dokumentasi indexing (`ta-sisdas/docs/indexing-pipeline.md`) · Pemilihan ekstraksi dan OCR (`ta-sisdas/scripts/index_documents.py:130`)

```mermaid
flowchart LR
    P[PDF kampus] --> I[Ekstraksi teks atau OCR]
    I --> C[Chunk, metadata dan embeddings]
    C --> S[(ChromaDB)]
    U[Pertanyaan pengguna] --> R[Planner dan routing]
    R --> F[Lookup fakta terstruktur]
    R --> H[Retrieval dokumen]
    S --> H
    H --> G[Ranking lalu generasi atau fallback]
    F --> A[Jawaban dan sumber]
    G --> A
```

Python dan FastAPI menangani ingestion dan API. PyPDF, PyMuPDF, dan Tesseract menangani dokumen. Voyage AI dan ChromaDB menangani pencarian semantik, sementara BM25 menambah pencarian kata seperti istilah resmi atau singkatan. LangChain membantu pemrosesan dan integrasi dokumen. Groq menangani generasi, dengan jalur jawaban ekstraktif ketika diperlukan. React, TanStack Start, dan TypeScript menampilkan progres streaming dan tautan sumber. Docker dan Nginx mengemas serta meneruskan akses ke layanan. Retrieval dengan filter (`ta-sisdas/apps/api/app/retrieval.py:397`) · Pipeline jawaban (`ta-sisdas/apps/api/main.py:686`) · Pengelompokan sumber (`ta-sisdas/apps/api/main.py:196`)

### Keputusan yang saya kerjakan dan bukti

Saya membangun alur indexing, routing, retrieval, API, dan tampilan sumber. Pertanyaan yang cocok dengan fakta institusional dapat dijawab dari indeks terstruktur. Pertanyaan prosedural membutuhkan konteks dokumen. Jalur retrieval dapat menggabungkan vektor dengan BM25, melonggarkan filter bila hasil kosong, merangking kandidat, dan mengambil chunk tetangga. Ini membantu menangani istilah persis dan informasi lintas potongan, tetapi juga memperbesar konteks dan dapat mengubah urutan hasil relevan. Cache query embedding dan generasi terstruktur dipakai untuk mengulang komputasi sesedikit mungkin. Query planner (`ta-sisdas/apps/api/app/query_planner.py:195`) · Cache embeddings (`ta-sisdas/apps/api/app/embeddings.py:13`) · Integrasi Groq (`ta-sisdas/apps/api/app/llm.py:15`)

- **Pembaruan portofolio, 3 November.** **93% Recall@5 pada 250 pertanyaan berlabel** untuk mengukur pengambilan informasi relevan dalam lima hasil teratas. Protokol label, agregasi skor, dan artefak mentah pembaruan belum tersedia. [Pembaruan metrik](../public/reports/projects/sisdas-rag-assistant.md#updated-project-results--3-november-2026)
- **Audit 21 Oktober.** Pada 13 kasus retrieval dengan filter domain dan embeddings yang sama, dense memperoleh source hit@1 **12/13** dan hit@3 **13/13**. Pipeline pembanding mendapat **11/13** pada kedua cutoff. Hit di sini berarti sedikitnya satu file sumber yang diharapkan ada pada urutan chunk teratas. [Perbandingan retrieval](../public/reports/projects/sisdas-rag-assistant.md#comparison-and-failure-examples)
- **Review jawaban dan pengujian.** Single-reviewer rubric mencatat **5/13 jawaban lengkap**. Seluruh run berisi 16 kasus, dengan 13 kasus provider error dan 12 fallback ekstraktif. Terpisah dari run tersebut, **60 tes evaluasi dan API** lolos secara offline pada cabang audit. [Hasil dan keterbatasan](../public/reports/projects/sisdas-rag-assistant.md#results)

### Latihan pertanyaan

**Kenapa ada fakta terstruktur jika sudah ada RAG?** “Lookup fakta yang diketahui bentuknya dapat menggunakan indeks terstruktur. Untuk pertanyaan prosedur, sistem perlu paragraf, tanggal, dan konteks dokumen. Saya tetap memeriksa kualitas ekstraksi. Misalnya, audit menemukan satu nama rektor yang terpotong menjadi gelar.”

**Kenapa dense mengungguli hybrid?** “Dalam sampel audit, aturan ranking tambahan kadang menaikkan dokumen yang salah, seperti SOP bidang lain atau kebijakan umum yang lebih lama. Saya memeriksa urutan kandidat dan sumber yang dibutuhkan sebelum mengubah ranking. Saya akan menguji pengaruh tiap komponen pada kumpulan query yang lebih besar.”

**Apakah Recall@5 sama dengan kualitas jawaban?** “Recall@5 mengevaluasi informasi relevan yang masuk ke lima hasil. Setelah retrieval, model masih perlu memakai sumber dengan tepat, menyelesaikan seluruh bagian pertanyaan, dan menyatakan ketidakpastian saat perlu. Karena itu saya menguji ranking dan jawaban secara terpisah.”

## Netflix Catalog ML & Analytics

**Jawaban 45 detik.** “Saya memakai satu snapshot historis katalog untuk menjawab empat pertanyaan, yaitu memprediksi label klasifikasi usia, mengelompokkan metadata judul, membandingkan proyeksi tren, dan mengestimasi selisih tahun rilis dengan tahun masuk katalog. Saya membangun pipeline data dan evaluasinya, lalu menyajikan model serta hasil pengujian melalui empat aplikasi FastAPI dan React. Contoh keputusan yang saya pertahankan adalah menyimpan hasil forecasting yang kalah dari seasonal naive, supaya pengguna bisa melihat kapan model sederhana lebih baik.” [Studi kasus Netflix](../public/reports/projects/netflix-catalog-ml.md)

### Pengguna, data, dan arsitektur

Pengguna yang dibayangkan adalah analis katalog atau orang yang ingin belajar dari metadata judul. Aplikasi memungkinkan mereka meninjau pola, mencoba input, dan membandingkan hasil model dengan baseline. Data awal terdiri dari 8.790 baris dan 10 kolom dalam satu CSV historis. Provenance mencatat hash file, sementara sumber upstream dan izin redistribusinya belum terverifikasi. Karena data berisi metadata judul, pertanyaan yang bisa dijawab menyangkut atribut dan riwayat dalam snapshot. Data penonton, pendapatan, dan keputusan akuisisi berada di luar cakupannya. [Laporan metode dan provenance](../public/reports/projects/netflix-catalog-ml.md) · [Register versi dan artefak](netflix-catalog-sources.json)

```mermaid
flowchart LR
    A[CSV historis] --> B[Audit dan persiapan per tugas]
    B --> C[Training atau clustering dan evaluasi offline]
    C --> D[Bundle model dan hasil dengan run ID]
    D --> E[FastAPI membaca bundle]
    E --> F[React menampilkan prediksi, eksplorasi dan evaluasi]
```

Python, pandas, dan NumPy menangani persiapan data. scikit-learn menangani preprocessing, model, dan evaluasi. FastAPI memuat bundle tersimpan, sementara React dan TypeScript menampilkan formulir, grafik, dan perbandingan. Docker dan Nginx digunakan pada deployment tiap aplikasi. Saya mengerjakan alur dari audit data hingga aplikasi. Training berjalan di luar layanan publik. API dapat memakai bundle yang divalidasi tanpa membaca CSV mentah, sementara reproduksi training memerlukan CSV yang sesuai hash. Run ID membantu mencocokkan model yang dilayani dengan laporan hasilnya. [Contoh pemuatan model di API Ratings](https://github.com/ShafwanAdhi/netflix-audience-ratings/blob/3bbc725630ea1c92df8904544bc19d3c9586602b/apps/api/src/netflix_api/main.py) · [Bukti empat deployment dan bundle](netflix-catalog-verification.md)

### Empat aplikasi dan hasil yang perlu diingat

| Aplikasi | Input, metode, dan output | Evaluasi dan temuan |
| --- | --- | --- |
| **Audience Ratings** | Metadata judul masuk ke pipeline supervised multiclass. Bandingkan Dummy, Logistic Regression, Decision Tree, dan Random Forest untuk memprediksi 14 label advisory. | Random Forest dipilih dengan CV macro-F1 pada data training. Pada 1.758 judul held-out, macro-F1 **0,334** vs Dummy **0,038**, accuracy **53,4%** vs **36,5%**. Kelas langka punya dukungan terbatas. |
| **Content Segmentation** | Kelompokkan judul menurut representasi metadata berbobot. UI menampilkan profil cluster, judul representatif, dan proyeksi PCA. | KMeans **k=10**, 8.783 entitas, silhouette **0,241**, seed ARI **0,662**. Silhouette mengukur struktur internal dan ARI membandingkan partisi antar-run pada katalog yang sama. PCA 2D menjelaskan **25,9%** variasi. |
| **Trend Forecasting** | Bentuk seri *release cohorts* tahunan dan *catalog additions* bulanan. Gunakan expanding-window CV dan prediksi rekursif pada periode held-out. | Monthly/all MAE **48,11** judul per periode, dibanding last value **70,00** dan seasonal naive **45,33**. Annual/all MAE **2.395,37**, dibanding last value **137,75**. Hasil itu berasal dari evaluasi historis dengan jumlah periode uji terbatas. |
| **Historical Catalog Entry Analytics** | Target dihitung dari tahun masuk katalog dikurangi tahun rilis. Keluarkan field pembentuk target dari fitur dan pilih Ridge melalui validasi kronologis. | Pada 3.374 judul held-out, MAE **4,36** vs baseline median **4,97** tahun kalender. Median absolute error **1,66** vs **1,00** tahun. Untuk target di atas lima tahun, MAE **11,95** tahun pada 949 judul. |

[Pipeline klasifikasi](https://github.com/ShafwanAdhi/netflix-audience-ratings/blob/3bbc725630ea1c92df8904544bc19d3c9586602b/scripts/train.py) · [Pipeline clustering](https://github.com/ShafwanAdhi/netflix-content-segmentation/blob/3f729a46bea722737ed0b87c3cc1a64b453d0a37/scripts/train_segmentation.py) · [Pipeline forecasting](https://github.com/ShafwanAdhi/netflix-trend-forecasting/blob/805a34fc76f38b5f9953f7c02df591c5d07dab99/scripts/train_forecasting.py) · [Pipeline regresi](https://github.com/ShafwanAdhi/netflix-catalog-analytics/blob/cb90632cbabbc80cf9a31d4a9933fb5762efc540/scripts/train_analytics.py)

**Audience Ratings.** Pengguna memasukkan atribut judul dan melihat distribusi prediksi label advisory. Target mencerminkan klasifikasi konten. Saya membuang tiga duplikat konten identik, memakai 7.029 judul untuk training, dan menahan 1.758 untuk test. Preprocessing dipelajari di dalam fold training. Variasi entitas yang tersisa dikelompokkan saat CV agar judul yang berkaitan tidak tersebar antar-fold. Gunakan confusion matrix dan jumlah sampel kelas untuk menjelaskan mengapa beberapa label sulit diprediksi. Probabilitas yang ditampilkan belum dikalibrasi untuk keputusan klasifikasi usia resmi. [Metode klasifikasi](../public/reports/projects/netflix-catalog-ml.md#audience-ratings)

**Content Segmentation.** Pengguna menelusuri judul, memfilter kelompok, dan memeriksa contoh anggota. Saya membandingkan kandidat pada representasi metadata yang sama agar perubahan hasil lebih mudah ditelusuri ke algoritma atau jumlah cluster. Pembobotan fitur menentukan arti kemiripan. Genre sumber memengaruhi bentuk cluster, dan plot PCA hanya merangkum sebagian variasi. Jelaskan satu kelompok dengan atribut dan judul representatif yang terlihat di explorer. [Metode clustering](../public/reports/projects/netflix-catalog-ml.md#content-segmentation)

**Trend Forecasting.** Tahun rilis mencatat tahun produksi atau rilis judul dalam katalog yang diamati. Bulan masuk katalog mencatat aktivitas *date added* pada snapshot. Mencampur keduanya membuat target ambigu. Saya menjaga urutan waktu saat memilih model dan membekukan periode uji. Pada prediksi rekursif, hasil periode sebelumnya menjadi bagian dari input periode berikutnya. Kesalahan dapat terakumulasi. Aplikasi memberi ruang untuk membandingkan semua kandidat dan baseline, termasuk pada seri film dan TV. [Metode forecasting](../public/reports/projects/netflix-catalog-ml.md#trend-forecasting)

**Historical Catalog Entry Analytics.** Analis dapat melihat distribusi selisih tahun menurut kelompok dan mencoba estimasi untuk metadata contoh. Saya mengeluarkan 14 selisih tahun negatif setelah audit, mempertahankan ekor positif, melatih dengan entri hingga 2019, dan menahan entri 2020–2021 untuk uji. Definisi target berbasis tahun kalender membuat rilis Desember dan penambahan Januari tahun berikutnya berselisih satu tahun dalam data. Maknanya terbatas pada selisih dua label tahun. [Metode regresi](../public/reports/projects/netflix-catalog-ml.md#historical-catalog-entry-analytics)

### Latihan pertanyaan

**Mengapa memilih macro-F1 untuk Ratings?** “Saya ingin skor tiap label punya bobot yang sama. Accuracy dapat didominasi kelas yang sering muncul. Saya memilih model melalui CV pada training, kemudian memeriksa confusion matrix dan dukungan per label pada test. Model lain bisa punya accuracy test lebih tinggi, tetapi aturan pemilihan saya sudah ditetapkan sebelum melihat test.” [Bukti Ratings](../public/reports/projects/netflix-catalog-ml.md#audience-ratings)

**Bagaimana tahu cluster itu berguna?** “Saya melihat ukuran grup, stabilitas antar-seed, jarak dalam representasi fitur, dan apakah judul representatif membantu menjelaskan pola metadata. Silhouette 0,241 dan ARI 0,662 memberi ukuran terbatas tentang bentuk dan kestabilan cluster. Validasi bahwa pengelompokan membantu keputusan pengguna memerlukan evaluasi tersendiri.” [Bukti Segmentation](../public/reports/projects/netflix-catalog-ml.md#content-segmentation)

**Kenapa tetap menampilkan forecast yang kalah?** “Pemenang di validasi historis bisa gagal pada periode yang lebih akhir. Monthly/all mengungguli last value, sementara seasonal naive menghasilkan MAE lebih rendah. Untuk keputusan model berikutnya, saya akan menambah evaluasi di beberapa titik waktu dan mempertahankan baseline musiman.” [Bukti Forecasting](../public/reports/projects/netflix-catalog-ml.md#trend-forecasting)

**Bagaimana MAE membaik sementara median error memburuk?** “Rata-rata merespons seluruh magnitudo kesalahan. Median hanya melihat titik tengah distribusi. Model memperbaiki rata-rata pada test itu, sementara prediksi tipikal menurut median memburuk dan kelompok dengan selisih panjang tetap sulit. Saya akan melaporkan keduanya karena kebutuhan pengguna menentukan metrik yang paling penting.” [Bukti Catalog Entry](../public/reports/projects/netflix-catalog-ml.md#historical-catalog-entry-analytics)

## Bonjermgu Financing Portal

**Jawaban 30 detik.** “Saya membangun portal simulasi Dana Tunai dan Mobil Bekas. Pengguna dan tim pembiayaan perlu melihat estimasi yang konsisten karena hasilnya dipengaruhi tenor, harga kendaraan, bunga, asuransi, biaya, dan pembulatan. Saya memisahkan perhitungan ke satu mesin domain yang dipakai lintas antarmuka. Saya memeriksanya dengan tes kalkulator, tes fitur PostgreSQL, dan perhitungan desimal independen untuk satu skenario.” [Laporan Bonjermgu](../public/reports/projects/bonjermgu.md)

### Bisnis dan alur simulasi

Calon debitur membandingkan estimasi. Referral membantu membawa pengajuan, account officer melakukan simulasi dan memproses pengajuan, dan admin mengelola produk, tarif, biaya, serta master kendaraan. Pengguna memilih produk dan kendaraan, lalu menentukan simulasi berdasarkan nilai kendaraan atau nominal yang dituju. Pada Dana Tunai, nominal yang dituju adalah kebutuhan dana. Pada Mobil Bekas, nominalnya adalah total DP yang diinginkan. Mesin menghitung opsi tenor yang tersedia dan komponen arus kas, kemudian antarmuka menampilkan estimasi. Alur aplikasi juga mencakup pelacakan pengajuan dan status dokumen. Aturan simulasi (`web-mtf/docs/credit-simulation.md`) · Detail pengajuan (`web-mtf/app/Livewire/Application/ApplicationDetail.php`)

```mermaid
flowchart LR
    A[Form simulasi Livewire] --> B[SimulationService membentuk input]
    C[(Master kendaraan dan konfigurasi produk)] --> B
    B --> D[SimulationEngine memilih kalkulator]
    D --> E[Dana Tunai atau Mobil Bekas]
    E --> F[Opsi tenor, angsuran, biaya dan pencairan]
```

PHP dan Laravel 11 menangani aplikasi, akses per peran, dan data. Livewire 3, Blade, Alpine.js, dan Tailwind CSS membentuk formulir interaktif. Konfigurasi produk, master kendaraan, dan pengajuan disimpan di PostgreSQL. `SimulationService` membentuk `SimulationInput`. Repository merakit tarif, asuransi, fee, dan pengaturan menjadi `SimulationConfig`. `SimulationEngine` memilih kalkulator produk dengan kontrak input dan output yang sama. Pest dipakai untuk uji perhitungan dan fitur. Application service (`web-mtf/app/Services/SimulationService.php:21`) · Repository konfigurasi (`web-mtf/app/Repositories/SimulationConfigurationRepository.php:56`) · SimulationEngine (`web-mtf/app/Domain/Simulation/SimulationEngine.php:16`)

### Keputusan yang saya kerjakan dan bukti

Saya menaruh aturan tarif, pilihan tenor, DP, asuransi, fee, pembulatan, dan refund di domain agar formulir memakai perhitungan yang sama. Pada jalur yang mendukungnya, mesin memakai flat rate yang tercantum di rate card dan menghitung dari effective rate bila perlu. Saya menyajikan refund komisi sebagai komponen terpisah dari pencairan debitur karena keduanya mengalir ke pihak berbeda. Kasus tenor tanpa tarif bisa ditandai tidak tersedia. Beberapa lookup lain masih memiliki default nol, sehingga validasi kelengkapan konfigurasi perlu diperhatikan. Kalkulator Dana Tunai (`web-mtf/app/Domain/Simulation/DanaTunaiCalculator.php:17`) · Kalkulator Mobil Bekas (`web-mtf/app/Domain/Simulation/MobilBekasCalculator.php:17`)

Pada snapshot `0ae8dbd`, audit 22 Oktober mencatat **50 uji kalkulator dan 26 uji fitur terpilih**, total **76 tes dan 714 assertions**. Referensi sintetis S2 memberi angsuran **Rp8.953.000**, pencairan **Rp90.870.000**, dan refund **Rp438.000**. Pembanding independen memakai Decimal presisi 40 untuk tahapan perhitungan. PHP pada aplikasi memakai floating point dengan pembulatan eksplisit. CSV sumber berisi **26.791 baris** model-tahun dari **4.678 model**. Angka inventaris itu menggambarkan sumber data kendaraan. Tes fitur menggunakan sampel kendaraan yang lebih kecil. Tes referensi (`web-mtf/tests/Unit/Simulation/CreditSimulationReferenceTest.php:48`) · [Hasil dan batas audit](../public/reports/projects/bonjermgu.md)

### Latihan pertanyaan

**Mengapa kalkulator dipisahkan dari Livewire?** “Saya ingin menguji rumus langsung dari kombinasi input dan konfigurasi, tanpa browser atau query database. Repository bertugas memilih data dan aturan. Kalkulator bertugas menghitung. Pemisahan ini membantu menelusuri selisih apakah berasal dari mapping konfigurasi atau dari rumus.”

**Bagaimana membuktikan hasil hitungan?** “Satu contoh S2 saya cek dengan aritmetika desimal independen. Saya periksa DP, asuransi, biaya awal, pencairan, angsuran, dan refund secara terpisah, termasuk tahapan pembulatannya. Nilai simulasi adalah estimasi sebelum verifikasi dan keputusan pemberi pembiayaan.”

**Kalau menambah produk baru, bagian mana yang berubah?** “Saya akan mulai dengan mendefinisikan input wajib, aturan tenor, dan test vector. Setelah itu saya menambahkan kalkulator dan mapping konfigurasi untuk produk tersebut, lalu memeriksa apakah kontrak UI yang ada cukup mewakili komponennya.”

## SiDiKa Camera Retail Management

**Jawaban 30 detik.** “SiDiKa adalah aplikasi retail kamera yang dipakai untuk operasi toko dan katalog publik. Saya berkontribusi pada backend tim, terutama menghubungkan akun dengan data pegawai, menyimpan konfigurasi katalog yang dibaca storefront, dan menjaga filter QC saat pengguna berpindah halaman. Saya juga memperbaiki perilaku filter dan definisi perbandingan cabang pada versi dashboard saat itu.” [Laporan SiDiKa](../public/reports/projects/sidika.md)

### Bisnis dan alur data

Admin mengelola staf, katalog, dan laporan. Staf toko bekerja dengan pembelian, stok, penjualan, dan quality control atau QC. Pelanggan melihat katalog dan informasi toko dari halaman publik. Contoh alur yang saya kerjakan dimulai ketika admin mengubah pengaturan katalog, banner, atau logo partner. Controller admin menyimpan perubahan lewat model, lalu controller halaman publik membaca model yang sama. Pada QC, staf bisa memeriksa arsip berdasarkan kata kunci, kategori, dan urutan, termasuk saat berpindah halaman hasil. Controller katalog admin (`SiDiKa/app/Http/Controllers/CatalogSettingsController.php:14`) · Controller storefront (`SiDiKa/app/Http/Controllers/PageController.php:16`)

```mermaid
flowchart LR
    A[Admin mengubah katalog] --> B[Controller Laravel dan model Eloquent]
    B --> C[(Pengaturan, banner dan partner)]
    C --> D[Controller halaman publik]
    D --> E[Storefront Blade]
    F[Staf membuka arsip QC] --> G[Controller membaca filter dan urutan]
    G --> H[Pagination mempertahankan query]
```

Aplikasi memakai PHP, Laravel 10, Eloquent ORM, dan MySQL. Blade serta Bootstrap 5 menangani halaman admin dan storefront, dengan Vite untuk aset. Cloudflare R2 digunakan untuk media katalog. Laravel Excel dan Dompdf mendukung ekspor pada aplikasi tim. Arsip QC di controller (`SiDiKa/app/Http/Controllers/QCController.php:304`) · Pagination di Blade (`SiDiKa/resources/views/admin/dataQC_archived.blade.php:253`)

### Keputusan yang saya kerjakan dan bukti

Kontribusi saya mencakup hubungan akun dengan identitas pegawai, migrasi dan seeder pendukung, persistensi katalog, filter QC, serta perubahan password yang memeriksa password lama dan menolak penggunaan ulang. Lima commit yang ditelusuri adalah `9af8b20`, `75c2752`, `0d356d7`, `669e287`, dan `b0dab12`. Inventori, penjualan, dan fitur prediksi adalah bagian dari produk tim. ProfileController (`SiDiKa/app/Http/Controllers/ProfileController.php:25`) · [Atribusi kontribusi](../public/reports/projects/sidika.md)

Pada perubahan dashboard saya, ranking cabang sempat dikoreksi dari revenue ke profit, perbandingan disembunyikan saat satu cabang dipilih, dan filter bulan berjalan berhenti menjadi default. Semantik metrik mengubah keputusan. Cabang A dengan revenue 100 dan biaya 90 menghasilkan profit 10. Cabang B dengan revenue 80 dan biaya 20 menghasilkan profit 60. Dashboard tim pada snapshot audit kemudian memakai revenue growth sebagai aturan ranking. [Jejak perubahan dashboard](../public/reports/projects/sidika.md#historical-behavior-versus-current-implementation)

Audit 22 Oktober pada `9c1890b` mencatat **33 pemeriksaan kontrak controller terisolasi** memakai framework dan model doubles, serta pemeriksaan sintaks pada 12 file PHP. Hasil itu mencakup perilaku yang dipilih pada password, katalog, QC, dan filter. Integrasi SQL, middleware, email aktivasi, upload, dan pemulihan akun memerlukan verifikasi terpisah. [Metode dan batas pemeriksaan](../public/reports/projects/sidika.md)

### Latihan pertanyaan

**Apa contoh perubahan end-to-end yang kamu kerjakan?** “Saya menghubungkan pengaturan katalog yang disimpan admin dengan halaman storefront. Keduanya membaca data yang sama. Ketika admin mengganti banner atau partner, controller publik memakai record terbaru saat membangun halaman.”

**Kenapa filter QC bisa hilang saat pindah halaman?** “Pagination meminta URL baru. Jika URL itu hanya berisi nomor halaman, filter yang dipakai sebelumnya hilang. Saya meneruskan query pencarian, kategori, dan urutan sehingga staf berpindah halaman dalam kumpulan hasil yang sama.”

**Apa yang kamu pelajari tentang metrik dashboard?** “Saya belajar memeriksa nama, formula, dan filter bersama-sama. Ranking berdasarkan revenue bisa berbeda dari ranking profit. Saya akan membuktikan perilakunya dengan fixture dua cabang yang sengaja menghasilkan ranking berbeda, lalu memeriksa query SQL pada versi yang akan dirilis.”
