import { Chapter } from '../types';

export const FISIKA_CHAPTERS: Chapter[] = [
  {
    id: 'fis-besaran',
    subjectId: 'fisika',
    order: 1,
    title: 'Besaran & Satuan',
    level: 'SMP',
    durationMinutes: 8,
    summary: 'Bedakan besaran pokok dan turunan, pakai satuan SI, dan hitung massa jenis.',
    intro: [
      'Fisika selalu dimulai dari mengukur. Supaya hasil ukur di Indonesia sama artinya dengan di negara mana pun, ilmuwan sepakat memakai Sistem Internasional (SI).',
      'Satu kesalahan yang paling sering bikin nilai Fisika turun bukan salah rumus, tapi lupa menyamakan satuan sebelum berhitung (misalnya masih cm padahal rumus minta meter).',
    ],
    keyConcepts: [
      {
        heading: '7 Besaran Pokok SI',
        body: 'Panjang (meter, m), massa (kilogram, kg), waktu (sekon, s), suhu (kelvin, K), kuat arus (ampere, A), intensitas cahaya (candela, cd), dan jumlah zat (mol).',
      },
      {
        heading: 'Besaran Turunan',
        body: 'Besaran yang lahir dari gabungan besaran pokok. Contohnya luas (m²), volume (m³), kecepatan (m/s), gaya (kg·m/s² atau N), dan massa jenis (kg/m³).',
      },
      {
        heading: 'Massa Jenis (ρ)',
        body: 'Menggambarkan seberapa padat suatu benda. Benda yang massa jenisnya lebih kecil dari air (1 g/cm³ atau 1000 kg/m³) bakal mengapung di air.',
      },
      {
        heading: 'Notasi Ilmiah',
        body: 'Dipakai biar nggak capek nulis banyak angka nol: a × 10ⁿ dengan syarat 1 ≤ a < 10. Contoh: 300.000.000 m/s ditulis 3 × 10⁸ m/s.',
      },
    ],
    formulas: [
      {
        id: 'fis-bes-f1',
        name: 'Massa Jenis',
        latex: '\\rho = \\frac{m}{V}',
        note: 'Konversi cepat: 1 g/cm³ = 1000 kg/m³.',
        variables: 'ρ = massa jenis (kg/m³); m = massa (kg); V = volume (m³)',
      },
      {
        id: 'fis-bes-f2',
        name: 'Konversi Suhu Utama',
        latex: '\\frac{C}{5} = \\frac{R}{4} = \\frac{F - 32}{9} = \\frac{K - 273}{5}',
        note: 'Di Fisika SI, suhu mutlak memakai Kelvin (K = C + 273).',
        variables: 'C = Celsius; R = Réaumur; F = Fahrenheit; K = Kelvin',
      },
      {
        id: 'fis-bes-f3',
        name: 'Konversi Kecepatan',
        latex: '1\\text{ m/s} = 3{,}6\\text{ km/jam}',
        note: 'Dari km/jam ke m/s cukup bagi 3,6. Sebaliknya kali 3,6.',
      },
    ],
    examples: [
      {
        id: 'fis-bes-e1',
        title: 'Menghitung Massa Jenis Balok Logam',
        problem: 'Sebuah balok logam bermassa 400 g memiliki volume 50 cm³. Berapa massa jenisnya dalam g/cm³ dan kg/m³?',
        steps: [
          { explanation: 'Gunakan rumus massa jenis dengan satuan g dan cm³ terlebih dahulu.', latex: '\\rho = \\frac{m}{V} = \\frac{400\\text{ g}}{50\\text{ cm}^3} = 8\\text{ g/cm}^3' },
          { explanation: 'Konversikan ke satuan SI (kg/m³) dengan mengalikan 1000.', latex: '8\\text{ g/cm}^3 = 8 \\times 1000 = 8000\\text{ kg/m}^3' },
        ],
        finalAnswer: '8 g/cm³ atau 8.000 kg/m³',
      },
      {
        id: 'fis-bes-e2',
        title: 'Mengubah Suhu dari Celsius ke Fahrenheit & Kelvin',
        problem: 'Suhu ruang kelas tercatat 25 °C. Berapa nilainya dalam skala Fahrenheit dan Kelvin?',
        steps: [
          { explanation: 'Konversi Celsius ke Fahrenheit.', latex: 'F = \\frac{9}{5}(25) + 32 = 45 + 32 = 77^\\circ\\text{F}' },
          { explanation: 'Konversi Celsius ke Kelvin.', latex: 'K = 25 + 273 = 298\\text{ K}' },
        ],
        finalAnswer: '77 °F dan 298 K',
      },
    ],
    tips: [
      'Gunakan fitur Konverter Satuan di tab Alat kalau mau cek cepat konversi panjang, massa, suhu, atau kecepatan.',
      'Di satuan Kelvin tidak pernah pakai tanda derajat: tulis 298 K, bukan 298 °K.',
    ],
  },
  {
    id: 'fis-gerak',
    subjectId: 'fisika',
    order: 2,
    title: 'Gerak Lurus',
    level: 'SMP–SMA',
    durationMinutes: 10,
    summary: 'Bedakan jarak vs perpindahan serta rumus jitu GLB dan GLBB.',
    intro: [
      'Kalau naik motor dengan speedometer tetap 60 km/jam di jalan lurus, itu contoh GLB. Begitu kamu ngegas atau ngerem secara teratur, itu masuk GLBB.',
      'Trik paling gampang ngerjain soal gerak adalah tulis dulu "diketahui": v₀ (kecepatan awal), vₜ (kecepatan akhir), a (percepatan), s (jarak), dan t (waktu).',
    ],
    keyConcepts: [
      {
        heading: 'Jarak vs Perpindahan',
        body: 'Jarak adalah total panjang lintasan yang ditempuh (skalar, selalu bertambah). Perpindahan adalah garis lurus dari titik awal ke titik akhir (vektor, bisa nol kalau balik ke tempat semula).',
      },
      {
        heading: 'Gerak Lurus Beraturan (GLB)',
        body: 'Kecepatan konstan sehingga percepatan a = 0. Jarak yang ditempuh langsung berbanding lurus dengan waktu.',
      },
      {
        heading: 'Gerak Lurus Berubah Beraturan (GLBB)',
        body: 'Kecepatan berubah dengan percepatan konstan. Kalau benda makin cepat, nilai a positif. Kalau diperlambat atau direm, nilai a negatif.',
      },
      {
        heading: 'Gerak Jatuh Bebas',
        body: 'Contoh nyata GLBB tanpa kecepatan awal (v₀ = 0) dengan percepatan gravitasi a = g ≈ 10 m/s² (atau 9,8 m/s²).',
      },
    ],
    formulas: [
      {
        id: 'fis-ger-f1',
        name: 'GLB (Kecepatan Tetap)',
        latex: 's = v \\cdot t \\qquad v = \\frac{s}{t}',
        note: 'Hanya dipakai saat kecepatan tidak berubah.',
        variables: 's = jarak (m); v = kecepatan (m/s); t = waktu (s)',
      },
      {
        id: 'fis-ger-f2',
        name: 'Kecepatan Akhir GLBB',
        latex: 'v_t = v_0 + a \\cdot t',
        note: 'Pakai tanda minus jika mengalami perlambatan.',
        variables: 'v₀ = kecepatan awal; vₜ = kecepatan akhir; a = percepatan (m/s²)',
      },
      {
        id: 'fis-ger-f3',
        name: 'Jarak Tempuh GLBB',
        latex: 's = v_0 t + \\frac{1}{2} a t^2',
        note: 'Cocok saat kecepatan akhir (vₜ) tidak diketahui.',
      },
      {
        id: 'fis-ger-f4',
        name: 'Persamaan GLBB Tanpa Waktu',
        latex: 'v_t^2 = v_0^2 + 2as',
        note: 'Sangat praktis untuk soal pengereman sampai berhenti (vₜ = 0).',
      },
    ],
    examples: [
      {
        id: 'fis-ger-e1',
        title: 'Mobil Mengerem Hingga Berhenti',
        problem: 'Sebuah mobil melaju 20 m/s lalu direm dengan perlambatan 4 m/s² sampai berhenti. Berapa waktu yang dibutuhkan dan jarak pengeremannya?',
        steps: [
          { explanation: 'Catat diketahui: v₀ = 20 m/s, vₜ = 0 m/s (berhenti), a = −4 m/s².', latex: 'v_t = v_0 + at \\implies 0 = 20 - 4t' },
          { explanation: 'Hitung waktu sampai berhenti.', latex: '4t = 20 \\implies t = 5\\text{ s}' },
          { explanation: 'Hitung jarak pengereman pakai s = v₀t + ½at².', latex: 's = 20(5) + \\frac{1}{2}(-4)(5^2) = 100 - 50 = 50\\text{ m}' },
        ],
        finalAnswer: 't = 5 sekon dan jarak s = 50 m',
      },
      {
        id: 'fis-ger-e2',
        title: 'Konversi Satuan pada GLB',
        problem: 'Sepeda motor bergerak lurus beraturan dengan kelajuan 72 km/jam selama 15 detik. Berapa meter jarak yang ditempuh?',
        steps: [
          { explanation: 'Ubah 72 km/jam ke m/s dengan membagi 3,6.', latex: 'v = \\frac{72}{3{,}6} = 20\\text{ m/s}' },
          { explanation: 'Gunakan rumus GLB.', latex: 's = v \\cdot t = 20 \\times 15 = 300\\text{ m}' },
        ],
        finalAnswer: '300 m',
      },
    ],
    tips: [
      'Kalau benda "berangkat dari keadaan diam", itu artinya v₀ = 0. Kalau "sampai berhenti", itu artinya vₜ = 0.',
      'Pada grafik kecepatan terhadap waktu (v-t), luas daerah di bawah garis sama dengan jarak tempuh.',
    ],
  },
  {
    id: 'fis-gaya',
    subjectId: 'fisika',
    order: 3,
    title: 'Gaya & Hukum Newton',
    level: 'SMP–SMA',
    durationMinutes: 9,
    summary: 'Pahami resultan gaya, ketiga Hukum Newton, gaya berat, dan gaya gesek.',
    intro: [
      'Gaya itu gampangnya dorongan atau tarikan yang bisa bikin benda bergerak, berhenti, berubah arah, atau berubah bentuk. Satuan gaya adalah Newton (N).',
      'Ketiga Hukum Newton menjelaskan hampir semua gerak harian: kenapa badan terdorong ke depan saat bus mengerem mendadak, sampai kenapa roket bisa meluncur ke atas.',
    ],
    keyConcepts: [
      {
        heading: 'Hukum I Newton (Kelembaman)',
        body: 'Jika resultan gaya nol (ΣF = 0), benda diam akan tetap diam dan benda yang sedang bergerak lurus beraturan akan terus melaju dengan kecepatan tetap.',
      },
      {
        heading: 'Hukum II Newton',
        body: 'Percepatan benda berbanding lurus dengan resultan gaya dan berbanding terbalik dengan massanya. Makin berat benda, makin susah dipercepat.',
      },
      {
        heading: 'Hukum III Newton (Aksi–Reaksi)',
        body: 'Setiap gaya aksi menghasilkan gaya reaksi yang sama besar, berlawanan arah, dan bekerja pada dua benda berbeda.',
      },
      {
        heading: 'Massa vs Berat',
        body: 'Massa (kg) itu jumlah materi di benda dan selalu sama di mana pun. Berat (N) adalah tarikan gravitasi pada benda tersebut (w = m·g), sehingga di Bulan beratmu berkurang tapi massamu tetap.',
      },
    ],
    formulas: [
      {
        id: 'fis-gay-f1',
        name: 'Hukum II Newton',
        latex: '\\sum F = m \\cdot a',
        note: 'Satuan Newton: 1 N = 1 kg·m/s².',
        variables: 'ΣF = resultan gaya (N); m = massa (kg); a = percepatan (m/s²)',
      },
      {
        id: 'fis-gay-f2',
        name: 'Gaya Berat',
        latex: 'w = m \\cdot g',
        note: 'Di soal SMP/SMA biasanya dipakai g = 10 m/s² atau 9,8 m/s².',
        variables: 'w = berat (N); m = massa (kg); g = percepatan gravitasi (m/s²)',
      },
      {
        id: 'fis-gay-f3',
        name: 'Resultan Gaya Searah & Berlawanan',
        latex: '\\sum F = F_{\\text{kanan}} - F_{\\text{kiri}}',
        note: 'Gaya searah dijumlahkan, gaya berlawanan arah dikurangkan.',
      },
    ],
    examples: [
      {
        id: 'fis-gay-e1',
        title: 'Resultan Gaya pada Kotak',
        problem: 'Sebuah kotak bermassa 5 kg ditarik ke kanan dengan gaya 40 N dan ditahan gaya gesek ke kiri sebesar 15 N. Berapa percepatan kotak?',
        steps: [
          { explanation: 'Hitung resultan gaya karena kedua gaya berlawanan arah.', latex: '\\sum F = 40 - 15 = 25\\text{ N (ke kanan)}' },
          { explanation: 'Gunakan Hukum II Newton untuk mencari percepatan.', latex: 'a = \\frac{\\sum F}{m} = \\frac{25}{5} = 5\\text{ m/s}^2' },
        ],
        finalAnswer: '5 m/s² ke kanan',
      },
      {
        id: 'fis-gay-e2',
        title: 'Berat Benda di Bumi dan Bulan',
        problem: 'Seorang siswa bermassa 60 kg. Berapa beratnya di Bumi (g = 10 m/s²) dan di Bulan (g = 1,6 m/s²)?',
        steps: [
          { explanation: 'Hitung berat di Bumi.', latex: 'w_{\\text{bumi}} = 60 \\times 10 = 600\\text{ N}' },
          { explanation: 'Massa tetap 60 kg saat di Bulan, kalikan dengan gravitasi Bulan.', latex: 'w_{\\text{bulan}} = 60 \\times 1{,}6 = 96\\text{ N}' },
        ],
        finalAnswer: '600 N di Bumi dan 96 N di Bulan',
      },
    ],
    tips: [
      'Aksi–reaksi tidak pernah saling meniadakan karena bekerja pada dua benda berbeda (contoh: kaki mendorong lantai, lantai mendorong kaki).',
      'Biasakan menggambar panah gaya sederhana ke kiri/kanan sebelum menghitung ΣF.',
    ],
  },
  {
    id: 'fis-energi',
    subjectId: 'fisika',
    order: 4,
    title: 'Energi & Usaha',
    level: 'SMP–SMA',
    durationMinutes: 9,
    summary: 'Kapan sebuah gaya disebut melakukan usaha, ditambah energi kinetik, potensial, dan daya.',
    intro: [
      'Dalam bahasa Fisika, mendorong tembok sekuat tenaga sampai capek itu usahanya nol kalau temboknya nggak berpindah. Usaha butuh gaya dan perpindahan!',
      'Energi nggak bisa diciptakan atau dimusnahkan, hanya berubah bentuk. Contoh paling klasik: buah kelapa jatuh dari pohon mengubah energi potensial menjadi energi kinetik.',
    ],
    keyConcepts: [
      {
        heading: 'Usaha (Work)',
        body: 'Usaha terjadi saat gaya menyebabkan benda berpindah searah gaya. Satuannya Joule (J), sama dengan satuan energi.',
      },
      {
        heading: 'Energi Kinetik & Potensial',
        body: 'Energi kinetik (EK) dimiliki benda yang bergerak. Energi potensial gravitasi (EP) dimiliki benda karena posisinya berada di suatu ketinggian.',
      },
      {
        heading: 'Kekekalan Energi Mekanik',
        body: 'Kalau gesekan udara diabaikan, jumlah energi potensial dan kinetik (EM = EP + EK) selalu tetap dari titik paling atas sampai menyentuh tanah.',
      },
      {
        heading: 'Daya (Power)',
        body: 'Daya mengukur seberapa cepat usaha dilakukan atau energi dipakai. Satuannya Watt (W), di mana 1 W = 1 Joule per sekon.',
      },
    ],
    formulas: [
      {
        id: 'fis-ene-f1',
        name: 'Usaha',
        latex: 'W = F \\cdot s',
        note: 'Jika gaya membentuk sudut θ terhadap arah gerak: W = F·s·cos θ.',
        variables: 'W = usaha (J); F = gaya (N); s = perpindahan (m)',
      },
      {
        id: 'fis-ene-f2',
        name: 'Energi Kinetik',
        latex: 'E_K = \\frac{1}{2} m v^2',
        note: 'Kalau kecepatan naik 2 kali lipat, energi kinetik naik 4 kali lipat.',
        variables: 'm = massa (kg); v = kecepatan (m/s)',
      },
      {
        id: 'fis-ene-f3',
        name: 'Energi Potensial Gravitasi',
        latex: 'E_P = m \\cdot g \\cdot h',
        note: 'Bergantung pada ketinggian (h) diukur dari acuan tanah/lantai.',
        variables: 'm = massa (kg); g = 10 m/s²; h = tinggi (m)',
      },
      {
        id: 'fis-ene-f4',
        name: 'Daya',
        latex: 'P = \\frac{W}{t} = \\frac{E}{t}',
        note: '1 Watt = 1 J/s; 1 kW = 1000 W.',
        variables: 'P = daya (W); t = waktu (s)',
      },
    ],
    examples: [
      {
        id: 'fis-ene-e1',
        title: 'Energi Buah Kelapa Saat Jatuh',
        problem: 'Buah kelapa bermassa 2 kg jatuh bebas dari ketinggian 5 m (g = 10 m/s²). Berapa energi kinetik dan kecepatannya tepat saat menyentuh tanah?',
        steps: [
          { explanation: 'Di puncak (h = 5 m), seluruh energi berupa energi potensial.', latex: 'E_P = mgh = 2 \\times 10 \\times 5 = 100\\text{ J}' },
          { explanation: 'Tepat di tanah (h = 0), seluruh EP berubah menjadi EK.', latex: 'E_K = 100\\text{ J}' },
          { explanation: 'Cari kecepatan dari rumus EK.', latex: '100 = \\frac{1}{2}(2)v^2 \\implies v^2 = 100 \\implies v = 10\\text{ m/s}' },
        ],
        finalAnswer: 'EK = 100 J dan kecepatan v = 10 m/s',
      },
      {
        id: 'fis-ene-e2',
        title: 'Menghitung Daya Pengangkatan',
        problem: 'Sebuah katrol mengangkat karung 30 kg setinggi 4 m dalam waktu 6 detik (g = 10 m/s²). Berapa daya yang dihasilkan?',
        steps: [
          { explanation: 'Gaya minimal untuk mengangkat sama dengan berat karung.', latex: 'F = w = mg = 30 \\times 10 = 300\\text{ N}' },
          { explanation: 'Hitung usaha yang dilakukan.', latex: 'W = F \\cdot s = 300 \\times 4 = 1200\\text{ J}' },
          { explanation: 'Bagi usaha dengan waktu untuk mendapatkan daya.', latex: 'P = \\frac{1200}{6} = 200\\text{ W}' },
        ],
        finalAnswer: '200 W',
      },
    ],
    tips: [
      'Saat menghitung EK = ½mv², kuadratkan dulu kecepatannya sebelum dikalikan massa dan setengah.',
      'Kalau soal bilang gaya mendorong tapi benda diam (s = 0), jawabannya pasti W = 0 J.',
    ],
  },
  {
    id: 'fis-listrik',
    subjectId: 'fisika',
    order: 5,
    title: 'Listrik Dasar',
    level: 'SMP–SMA',
    durationMinutes: 10,
    summary: 'Hukum Ohm, susunan resistor seri–paralel, serta hitungan daya dan biaya listrik.',
    intro: [
      'Bayangkan listrik seperti air di pipa: tegangan (V) itu tekanannya, kuat arus (I) itu derasnya aliran air, dan hambatan (R) itu sempitnya pipa.',
      'Bab ini kepake banget di kehidupan nyata — termasuk cara ngecek kenapa lampu rumah nyala redup atau menghitung tarif listrik bulanan dari label Watt di alat elektronik.',
    ],
    keyConcepts: [
      {
        heading: 'Hukum Ohm',
        body: 'Pada suhu tetap, kuat arus (I) berbanding lurus dengan tegangan (V) dan berbanding terbalik dengan hambatan (R).',
      },
      {
        heading: 'Rangkaian Seri',
        body: 'Arus yang lewat di setiap komponen sama besar, tapi tegangan terbagi. Hambatan total tinggal dijumlahkan dan nilainya selalu membesar.',
      },
      {
        heading: 'Rangkaian Paralel',
        body: 'Tegangan di setiap cabang sama besar, tapi arus terbagi. Instalasi rumah tangga memakai rangkaian paralel supaya satu lampu mati nggak ikut mematikan lampu lain.',
      },
      {
        heading: 'Energi Listrik (kWh)',
        body: 'PLN menghitung pemakaian listrik dalam kilowatt-jam (kWh). Ubah dulu daya ke kW (bagi 1000) dan waktu ke jam.',
      },
    ],
    formulas: [
      {
        id: 'fis-lis-f1',
        name: 'Hukum Ohm',
        latex: 'V = I \\cdot R',
        note: 'Segitiga praktis: I = V/R dan R = V/I.',
        variables: 'V = tegangan (V); I = kuat arus (A); R = hambatan (Ω)',
      },
      {
        id: 'fis-lis-f2',
        name: 'Hambatan Seri & Paralel',
        latex: 'R_s = R_1 + R_2 + \\dots \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots',
        note: 'Untuk 2 resistor paralel boleh langsung pakai Rₚ = (R₁·R₂) / (R₁ + R₂).',
      },
      {
        id: 'fis-lis-f3',
        name: 'Daya & Energi Listrik',
        latex: 'P = V \\cdot I = I^2 R = \\frac{V^2}{R} \\qquad W = P \\cdot t',
        note: 'Untuk satuan Joule pakai Watt dan sekon; untuk kWh pakai kW dan jam.',
      },
    ],
    examples: [
      {
        id: 'fis-lis-e1',
        title: 'Hambatan Paralel dan Kuat Arus Total',
        problem: 'Dua resistor 6 Ω dan 3 Ω dirangkai paralel lalu dihubungkan ke baterai 12 V. Hitung hambatan pengganti dan kuat arus totalnya.',
        steps: [
          { explanation: 'Hitung hambatan paralelnya.', latex: '\\frac{1}{R_p} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1 + 2}{6} = \\frac{3}{6} \\implies R_p = 2\\ \\Omega' },
          { explanation: 'Gunakan Hukum Ohm untuk arus total.', latex: 'I = \\frac{V}{R_p} = \\frac{12}{2} = 6\\text{ A}' },
        ],
        finalAnswer: 'Rₚ = 2 Ω dan I = 6 A',
      },
      {
        id: 'fis-lis-e2',
        title: 'Biaya Pemakaian AC atau Setrika',
        problem: 'Sebuah setrika berdaya 500 W dipakai rata-rata 2 jam setiap hari selama 30 hari. Jika tarif listrik Rp1.500/kWh, berapa biayanya?',
        steps: [
          { explanation: 'Ubah daya setrika dari Watt ke kilowatt.', latex: 'P = \\frac{500}{1000} = 0{,}5\\text{ kW}' },
          { explanation: 'Hitung total jam pemakaian dalam 30 hari.', latex: 't = 2 \\times 30 = 60\\text{ jam}' },
          { explanation: 'Hitung energi dalam kWh lalu kalikan tarif.', latex: 'W = 0{,}5 \\times 60 = 30\\text{ kWh} \\implies \\text{Biaya} = 30 \\times 1500 = \\text{Rp45.000}' },
        ],
        finalAnswer: 'Rp45.000',
      },
    ],
    tips: [
      'Cek kewajaran hambatan paralel: hasil akhirnya SELALU lebih kecil dari resistor terkecil di cabang.',
      'Jangan lupa membalik pecahan terakhir saat menghitung 1/Rₚ!',
    ],
  },
  {
    id: 'fis-gelombang',
    subjectId: 'fisika',
    order: 6,
    title: 'Gelombang & Bunyi',
    level: 'SMP–SMA',
    durationMinutes: 9,
    summary: 'Pahami frekuensi, periode, panjang gelombang, dan cara ukur kedalaman laut pakai gema.',
    intro: [
      'Gelombang itu getaran yang merambat membawa energi tanpa ikut memindahkan partikel mediumnya secara permanen. Contoh paling dekat: riak air kolam, suara, dan cahaya.',
      'Pada bunyi, makin tinggi frekuensinya makin nyaring/tinggi nadanya. Telinga manusia normalnya cuma bisa mendengar frekuensi 20 Hz sampai 20.000 Hz (audiosonik).',
    ],
    keyConcepts: [
      {
        heading: 'Periode (T) dan Frekuensi (f)',
        body: 'Periode adalah waktu untuk 1 getaran penuh (sekon). Frekuensi adalah jumlah getaran dalam 1 detik (Hertz, Hz). Keduanya saling berkebalikan: f = 1/T.',
      },
      {
        heading: 'Transversal vs Longitudinal',
        body: 'Transversal punya arah getar tegak lurus arah rambat (gelombang tali, air, cahaya; 1λ = 1 bukit + 1 lembah). Longitudinal punya arah getar sejajar arah rambat (bunyi; 1λ = 1 rapatan + 1 regangan).',
      },
      {
        heading: 'Rentang Frekuensi Bunyi',
        body: 'Di bawah 20 Hz disebut infrasonik (didengar gajah), 20–20.000 Hz disebut audiosonik (manusia), di atas 20.000 Hz disebut ultrasonik (kelelawar, lumba-lumba, USG medis).',
      },
      {
        heading: 'Bunyi Pantul (Gema / Sonar)',
        body: 'Karena gelombang bunyi pergi ke dasar lalu balik lagi ke penerima, jarak tempuh totalnya adalah 2s. Makanya rumus kedalaman atau jarak tebing dibagi 2.',
      },
    ],
    formulas: [
      {
        id: 'fis-gel-f1',
        name: 'Frekuensi & Periode',
        latex: 'f = \\frac{n}{t} = \\frac{1}{T} \\qquad T = \\frac{t}{n} = \\frac{1}{f}',
        note: 'Hati-hati jangan tertukar n/t dengan t/n.',
        variables: 'n = jumlah getaran/gelombang; t = waktu (s); f = Hz; T = s',
      },
      {
        id: 'fis-gel-f2',
        name: 'Cepat Rambat Gelombang',
        latex: 'v = \\lambda \\cdot f = \\frac{\\lambda}{T}',
        note: 'Rumus wajib hafal untuk semua gelombang (air, tali, bunyi, cahaya).',
        variables: 'v = cepat rambat (m/s); λ = panjang gelombang (m); f = frekuensi (Hz)',
      },
      {
        id: 'fis-gel-f3',
        name: 'Jarak Pantulan Bunyi (Sonar)',
        latex: 's = \\frac{v \\cdot t}{2}',
        note: 'Dibagi 2 karena t adalah waktu pergi sekaligus pulang.',
        variables: 's = jarak tebing/kedalaman laut (m); v = cepat rambat bunyi (m/s)',
      },
    ],
    examples: [
      {
        id: 'fis-gel-e1',
        title: 'Cepat Rambat Gelombang Tali',
        problem: 'Pada tali terbentuk 3 gelombang penuh sepanjang 6 meter dengan frekuensi 4 Hz. Berapa panjang gelombang dan cepat rambatnya?',
        steps: [
          { explanation: 'Cari panjang satu gelombang (λ).', latex: '\\lambda = \\frac{6\\text{ m}}{3} = 2\\text{ m}' },
          { explanation: 'Kalikan panjang gelombang dengan frekuensi.', latex: 'v = \\lambda \\cdot f = 2 \\times 4 = 8\\text{ m/s}' },
        ],
        finalAnswer: 'λ = 2 m dan v = 8 m/s',
      },
      {
        id: 'fis-gel-e2',
        title: 'Mengukur Kedalaman Laut dengan Sonar',
        problem: 'Kapal memancarkan bunyi sonar ke dasar laut dan menerima pantulannya 4 detik kemudian. Jika cepat rambat bunyi di air laut 1.500 m/s, berapa kedalaman laut itu?',
        steps: [
          { explanation: 'Waktu 4 detik adalah waktu pergi-pulang gelombang bunyi.', latex: 's = \\frac{v \\cdot t}{2}' },
          { explanation: 'Masukkan data ke rumus.', latex: 's = \\frac{1500 \\times 4}{2} = \\frac{6000}{2} = 3000\\text{ m}' },
        ],
        finalAnswer: '3.000 m (atau 3 km)',
      },
    ],
    tips: [
      'Cek apakah soal menanyakan gema/pantulan. Jika ada kata "pantulan diterima setelah ... detik", jangan lupa dibagi 2.',
      'Ingat trik mudah: Frekuensi = "Berapa kali per detik", jadi "banyak / waktu" (n/t).',
    ],
  },
];
