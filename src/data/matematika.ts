import { Chapter } from '../types';

export const MATEMATIKA_CHAPTERS: Chapter[] = [
  {
    id: 'mat-bilangan',
    subjectId: 'matematika',
    order: 1,
    title: 'Bilangan & Operasi',
    level: 'SMP',
    durationMinutes: 8,
    summary: 'Pahami aturan hitung bilangan bulat, pecahan, pangkat, dan akar tanpa ketukar tanda.',
    intro: [
      'Hampir semua soal Matematika dan sains ujung-ujungnya balik ke hitung bilangan. Kalau dasar urutan operasi dan tanda minus sudah beres, bab lain bakal terasa jauh lebih ringan.',
      'Di bab ini kita rapikan tiga hal yang paling sering bikin salah hitung: tanda negatif saat dikali atau dibagi, cara nyamain penyebut pecahan, dan sifat pangkat sederhana.',
    ],
    keyConcepts: [
      {
        heading: 'Urutan Operasi Hitung',
        body: 'Kerjakan yang di dalam kurung dulu, lalu pangkat atau akar, lanjut kali dan bagi (dari kiri ke kanan), terakhir baru tambah dan kurang (dari kiri ke kanan).',
      },
      {
        heading: 'Aturan Tanda Bilangan Bulat',
        body: 'Kalau tandanya sama (+ dengan +, atau − dengan −), hasil kali atau baginya selalu positif. Kalau tandanya beda (+ dengan −), hasilnya selalu negatif.',
      },
      {
        heading: 'Pecahan & Penyebut Sama',
        body: 'Penjumlahan atau pengurangan pecahan wajib menyamakan penyebut lewat KPK. Kalau perkalian cukup kali pembilang sama pembilang, penyebut sama penyebut. Untuk pembagian, balik pecahan kedua lalu ubah jadi perkalian.',
      },
      {
        heading: 'Sifat Pangkat Dasar',
        body: 'Saat basisnya sama, perkalian pangkat tinggal dijumlahkan dan pembagian tinggal dikurangkan. Ingat juga bilangan bukan nol berpangkat 0 selalu bernilai 1.',
      },
    ],
    formulas: [
      {
        id: 'mat-bil-f1',
        name: 'Tambah & Kurang Pecahan',
        latex: '\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}',
        note: 'Bisa langsung dipakai kalau belum sempat cari KPK, lalu sederhanakan hasilnya.',
        variables: 'a, c = pembilang; b, d = penyebut (b, d ≠ 0)',
      },
      {
        id: 'mat-bil-f2',
        name: 'Pembagian Pecahan',
        latex: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}',
        note: 'Cukup balik posisi pembilang dan penyebut pecahan kedua.',
        variables: 'b, c, d ≠ 0',
      },
      {
        id: 'mat-bil-f3',
        name: 'Perkalian & Pembagian Pangkat',
        latex: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n}',
        note: 'Berlaku hanya kalau bilangan pokok (a) sama persis.',
        variables: 'a ≠ 0; m, n = eksponen',
      },
      {
        id: 'mat-bil-f4',
        name: 'Pangkat Negatif & Nol',
        latex: 'a^0 = 1 \\qquad a^{-n} = \\frac{1}{a^n}',
        note: 'Pangkat negatif bukan berarti hasilnya negatif, melainkan pindah jadi penyebut.',
        variables: 'a ≠ 0',
      },
    ],
    examples: [
      {
        id: 'mat-bil-e1',
        title: 'Campuran Bilangan Bulat & Urutan Operasi',
        problem: 'Hitung nilai dari:',
        problemLatex: '-12 + 4 \\times (3 - 8) \\div 2',
        steps: [
          { explanation: 'Kerjakan yang di dalam kurung dulu.', latex: '3 - 8 = -5' },
          { explanation: 'Lanjut perkalian dari kiri.', latex: '4 \\times (-5) = -20' },
          { explanation: 'Bagi hasilnya dengan 2.', latex: '-20 \\div 2 = -10' },
          { explanation: 'Terakhir jumlahkan dengan −12.', latex: '-12 + (-10) = -22' },
        ],
        finalAnswer: '-22',
      },
      {
        id: 'mat-bil-e2',
        title: 'Operasi Pecahan Campuran',
        problem: 'Tentukan hasil paling sederhana dari:',
        problemLatex: '\\frac{3}{4} + \\frac{1}{2} \\div \\frac{2}{3}',
        steps: [
          { explanation: 'Kerjakan pembagian lebih dulu dengan membalik pecahan kedua.', latex: '\\frac{1}{2} \\div \\frac{2}{3} = \\frac{1}{2} \\times \\frac{3}{2} = \\frac{3}{4}' },
          { explanation: 'Jumlahkan dengan pecahan pertama karena penyebutnya sudah sama.', latex: '\\frac{3}{4} + \\frac{3}{4} = \\frac{6}{4}' },
          { explanation: 'Sederhanakan dengan membagi pembilang dan penyebut oleh 2.', latex: '\\frac{6}{4} = \\frac{3}{2} = 1\\frac{1}{2}' },
        ],
        finalAnswer: '3/2 atau 1 1/2',
      },
    ],
    tips: [
      'Kalau ketemu tanda minus beruntun seperti 5 − (−3), ubah langsung jadi 5 + 3 biar nggak bingung.',
      'Jangan pernah langsung menjumlahkan pembilang dan penyebut pada pecahan: 1/2 + 1/3 bukan 2/5, tapi 5/6.',
    ],
  },
  {
    id: 'mat-aljabar',
    subjectId: 'matematika',
    order: 2,
    title: 'Aljabar Dasar',
    level: 'SMP',
    durationMinutes: 9,
    summary: 'Kenalan sama variabel, suku sejenis, perkalian kurung, dan pemfaktoran ringan.',
    intro: [
      'Aljabar itu sebenarnya cuma cara menulis angka yang belum kita tahu nilainya pakai huruf seperti x atau y. Aturan hitungnya sama persis kayak angka biasa.',
      'Kunci supaya lancar di aljabar adalah teliti mengelompokkan suku sejenis dan nggak lupa mengalikan semua suku di dalam kurung.',
    ],
    keyConcepts: [
      {
        heading: 'Variabel, Koefisien, Konstanta',
        body: 'Pada bentuk 5x − 3, huruf x disebut variabel, angka 5 disebut koefisien (pengali x), dan −3 disebut konstanta (angka berdiri sendiri).',
      },
      {
        heading: 'Suku Sejenis',
        body: 'Hanya suku dengan variabel dan pangkat persis sama yang boleh ditambah atau dikurang. Misalnya 4x + 2x = 6x, tapi 4x + 2x² tidak bisa digabung.',
      },
      {
        heading: 'Sifat Distributif (Buka Kurung)',
        body: 'Saat ada pengali di luar kurung, kalikan ke setiap suku di dalam kurung. Hati-hati kalau di luar kurung ada tanda minus karena akan membalik semua tanda di dalamnya.',
      },
      {
        heading: 'Identitas Kuadrat Populer',
        body: 'Tiga pola aljabar seperti (a+b)², (a−b)², dan selisih kuadrat a² − b² sangat sering muncul untuk menyederhanakan soal dan memfaktorkan.',
      },
    ],
    formulas: [
      {
        id: 'mat-alj-f1',
        name: 'Sifat Distributif',
        latex: 'a(b + c) = ab + ac',
        note: 'Kalikan a ke b sekaligus ke c.',
      },
      {
        id: 'mat-alj-f2',
        name: 'Kuadrat Jumlah',
        latex: '(a + b)^2 = a^2 + 2ab + b^2',
        note: 'Jangan lupa suku tengah 2ab — ini kesalahan yang paling sering terjadi.',
      },
      {
        id: 'mat-alj-f3',
        name: 'Kuadrat Selisih',
        latex: '(a - b)^2 = a^2 - 2ab + b^2',
        note: 'Suku tengahnya minus, tapi suku terakhir b² tetap positif.',
      },
      {
        id: 'mat-alj-f4',
        name: 'Selisih Kuadrat',
        latex: 'a^2 - b^2 = (a + b)(a - b)',
        note: 'Dipakai buat memfaktorkan atau ngitung cepat seperti 52 × 48 = 50² − 2².',
      },
    ],
    examples: [
      {
        id: 'mat-alj-e1',
        title: 'Menyederhanakan Bentuk Aljabar',
        problem: 'Sederhanakan bentuk berikut:',
        problemLatex: '3(2x - 4) - 2(x - 5)',
        steps: [
          { explanation: 'Buka kurung pertama dengan mengalikan 3 ke setiap suku.', latex: '3(2x - 4) = 6x - 12' },
          { explanation: 'Buka kurung kedua dengan mengalikan −2 (ingat −2 × −5 = +10).', latex: '-2(x - 5) = -2x + 10' },
          { explanation: 'Gabungkan suku sejenis (x dengan x, angka dengan angka).', latex: '(6x - 2x) + (-12 + 10) = 4x - 2' },
        ],
        finalAnswer: '4x - 2',
      },
      {
        id: 'mat-alj-e2',
        title: 'Perkalian Dua Suku Dua',
        problem: 'Jabarkan dan sederhanakan:',
        problemLatex: '(x + 3)(x - 7)',
        steps: [
          { explanation: 'Kalikan suku pertama dengan semua suku di kurung kedua.', latex: 'x(x - 7) = x^2 - 7x' },
          { explanation: 'Kalikan suku kedua dengan semua suku di kurung kedua.', latex: '3(x - 7) = 3x - 21' },
          { explanation: 'Jumlahkan dan gabungkan suku x.', latex: 'x^2 - 7x + 3x - 21 = x^2 - 4x - 21' },
        ],
        finalAnswer: 'x² - 4x - 21',
      },
    ],
    tips: [
      'Cek jawabanmu pakai substitusi angka kecil, misalnya x = 2. Nilai sebelum dan sesudah disederhanakan harus sama.',
      'Ingat: (x + 3)² itu x² + 6x + 9, bukan x² + 9.',
    ],
  },
  {
    id: 'mat-linear',
    subjectId: 'matematika',
    order: 3,
    title: 'Persamaan Linear',
    level: 'SMP–SMA',
    durationMinutes: 10,
    summary: 'Cara nyari nilai x pada satu persamaan (PLSV) maupun dua persamaan sekaligus (SPLDV).',
    intro: [
      'Persamaan linear itu ibarat timbangan yang harus tetap seimbang. Apapun yang kamu lakukan di sisi kiri tanda sama dengan, lakukan juga di sisi kanan.',
      'Untuk dua variabel (x dan y), kamu butuh dua persamaan. Metode paling praktis di ujian biasanya eliminasi (hilangkan satu huruf) lalu substitusi (masukkan nilainya).',
    ],
    keyConcepts: [
      {
        heading: 'Prinsip Pindah Ruas',
        body: 'Sebenarnya "pindah ruas" itu cara cepat dari mengoperasikan kedua sisi dengan kebalikannya. Tambah jadi kurang, kali jadi bagi.',
      },
      {
        heading: 'Gradien Garis Lurus',
        body: 'Pada bentuk y = mx + c, nilai m menunjukkan kemiringan garis (gradien) dan c menunjukkan titik potong garis di sumbu y.',
      },
      {
        heading: 'Eliminasi & Substitusi (SPLDV)',
        body: 'Untuk mencari x dan y, samakan dulu koefisien salah satu variabel lalu kurangkan atau jumlahkan kedua persamaan sampai satu variabel hilang. Setelah ketemu satu angka, masukkan ke persamaan paling sederhana.',
      },
      {
        heading: 'Catatan Pertidaksamaan',
        body: 'Kalau mengalikan atau membagi kedua sisi pertidaksamaan (<, >, ≤, ≥) dengan bilangan negatif, arah tandanya wajib dibalik.',
      },
    ],
    formulas: [
      {
        id: 'mat-lin-f1',
        name: 'Bentuk Umum Garis Lurus',
        latex: 'y = mx + c',
        note: 'Jika m > 0 garis naik ke kanan, jika m < 0 garis turun ke kanan.',
        variables: 'm = gradien; c = titik potong sumbu-y',
      },
      {
        id: 'mat-lin-f2',
        name: 'Gradien Melalui Dua Titik',
        latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
        note: 'Urutan pengurangan atas dan bawah harus konsisten.',
        variables: '(x₁, y₁) dan (x₂, y₂) = dua titik pada garis',
      },
      {
        id: 'mat-lin-f3',
        name: 'Bentuk Umum SPLDV',
        latex: '\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}',
        note: 'Selesaikan dengan metode eliminasi, substitusi, atau gabungan keduanya.',
      },
    ],
    examples: [
      {
        id: 'mat-lin-e1',
        title: 'Persamaan Linear Satu Variabel (PLSV)',
        problem: 'Cari nilai x dari persamaan:',
        problemLatex: '5x - 7 = 2x + 8',
        steps: [
          { explanation: 'Kumpulkan suku x di kiri dengan mengurangkan 2x dari kedua sisi.', latex: '3x - 7 = 8' },
          { explanation: 'Tambahkan 7 ke kedua sisi agar suku x sendirian.', latex: '3x = 15' },
          { explanation: 'Bagi kedua sisi dengan 3.', latex: 'x = \\frac{15}{3} = 5' },
        ],
        finalAnswer: 'x = 5',
      },
      {
        id: 'mat-lin-e2',
        title: 'SPLDV dengan Eliminasi & Substitusi',
        problem: 'Tentukan nilai x dan y dari sistem persamaan berikut:',
        problemLatex: '\\begin{cases} x + y = 10 \\\\ 2x - y = 5 \\end{cases}',
        steps: [
          { explanation: 'Koefisien y sudah +1 dan −1, jadi langsung jumlahkan kedua persamaan untuk menghilangkan y.', latex: '(x + 2x) + (y - y) = 10 + 5 \\implies 3x = 15' },
          { explanation: 'Bagi dengan 3 untuk mendapatkan x.', latex: 'x = 5' },
          { explanation: 'Substitusikan x = 5 ke persamaan pertama x + y = 10.', latex: '5 + y = 10 \\implies y = 5' },
          { explanation: 'Cek ke persamaan kedua: 2(5) − 5 = 10 − 5 = 5 (cocok).', latex: '(x, y) = (5, 5)' },
        ],
        finalAnswer: 'x = 5 dan y = 5',
      },
    ],
    tips: [
      'Selalu masukkan ulang jawaban ke persamaan awal — butuh 5 detik doang buat mastiin nggak salah tanda.',
      'Pada soal cerita harga barang, beri nama variabel yang jelas, misalnya b untuk buku dan p untuk pulpen.',
    ],
  },
  {
    id: 'mat-geometri',
    subjectId: 'matematika',
    order: 4,
    title: 'Geometri & Bangun Datar',
    level: 'SMP',
    durationMinutes: 9,
    summary: 'Rumus keliling dan luas bangun datar utama plus strategi memecah bangun gabungan.',
    intro: [
      'Keliling itu gampangnya panjang pagar yang mengelilingi bangun dari luar, sedangkan luas itu ukuran bidang di dalamnya. Jangan sampai kebalik!',
      'Kalau ketemu bangun aneh atau gabungan, tinggal potong jadi bangun sederhana seperti persegi panjang, segitiga, atau setengah lingkaran lalu jumlahkan luasnya.',
    ],
    keyConcepts: [
      {
        heading: 'Keliling vs Luas',
        body: 'Satuan keliling selalu pangkat satu (cm, m), sedangkan satuan luas selalu persegi (cm², m²). Untuk bangun gabungan, keliling hanya menghitung sisi paling luar.',
      },
      {
        heading: 'Alas & Tinggi Harus Tegak Lurus',
        body: 'Pada segitiga, jajar genjang, dan trapesium, tinggi selalu membentuk sudut 90° terhadap alas — bukan sisi miringnya.',
      },
      {
        heading: 'Pemilihan Nilai Pi (π)',
        body: 'Pakai π = 22/7 kalau jari-jari (r) atau diameter (d) merupakan kelipatan 7 biar gampang dicoret. Selain itu, pakai π = 3,14.',
      },
    ],
    formulas: [
      {
        id: 'mat-geo-f1',
        name: 'Segitiga',
        latex: 'L = \\frac{1}{2} \\times a \\times t',
        note: 'Alas (a) dan tinggi (t) harus saling tegak lurus.',
        variables: 'a = alas; t = tinggi',
      },
      {
        id: 'mat-geo-f2',
        name: 'Trapesium',
        latex: 'L = \\frac{(a + b)}{2} \\times t',
        note: 'Jumlahkan dua sisi sejajar dulu, baru bagi dua dan kali tinggi.',
        variables: 'a, b = sisi sejajar; t = tinggi',
      },
      {
        id: 'mat-geo-f3',
        name: 'Belah Ketupat & Layang-Layang',
        latex: 'L = \\frac{1}{2} \\times d_1 \\times d_2',
        note: 'Keduanya punya diagonal yang saling tegak lurus.',
        variables: 'd₁, d₂ = panjang kedua diagonal',
      },
      {
        id: 'mat-geo-f4',
        name: 'Lingkaran (Keliling & Luas)',
        latex: 'K = 2\\pi r = \\pi d \\qquad L = \\pi r^2',
        note: 'Ingat diameter d = 2r. Kalau soal kasih diameter, bagi dua dulu sebelum hitung luas.',
        variables: 'r = jari-jari; d = diameter; π ≈ 22/7 atau 3,14',
      },
    ],
    examples: [
      {
        id: 'mat-geo-e1',
        title: 'Luas Trapesium Siku-Siku',
        problem: 'Sebuah trapesium punya sisi sejajar 12 cm dan 18 cm dengan tinggi 8 cm. Hitung luasnya.',
        steps: [
          { explanation: 'Jumlahkan kedua sisi sejajar.', latex: 'a + b = 12 + 18 = 30\\text{ cm}' },
          { explanation: 'Masukkan ke rumus luas trapesium.', latex: 'L = \\frac{30}{2} \\times 8 = 15 \\times 8 = 120\\text{ cm}^2' },
        ],
        finalAnswer: '120 cm²',
      },
      {
        id: 'mat-geo-e2',
        title: 'Luas & Keliling Lingkaran dari Diameter',
        problem: 'Sebuah taman berbentuk lingkaran berdiameter 28 m. Hitung keliling dan luasnya.',
        steps: [
          { explanation: 'Ubah diameter menjadi jari-jari.', latex: 'r = \\frac{d}{2} = \\frac{28}{2} = 14\\text{ m}' },
          { explanation: 'Karena 14 kelipatan 7, pakai π = 22/7 untuk keliling.', latex: 'K = \\frac{22}{7} \\times 28 = 22 \\times 4 = 88\\text{ m}' },
          { explanation: 'Hitung luas taman dengan jari-jari 14 m.', latex: 'L = \\frac{22}{7} \\times 14 \\times 14 = 22 \\times 2 \\times 14 = 616\\text{ m}^2' },
        ],
        finalAnswer: 'Keliling 88 m dan Luas 616 m²',
      },
    ],
    tips: [
      'Cek dulu apakah soal menyebut jari-jari (r) atau diameter (d) — ini jebakan paling klasik di soal lingkaran.',
      'Di soal segitiga siku-siku, alas dan tinggi langsung merupakan dua sisi yang mengapit sudut 90°.',
    ],
  },
  {
    id: 'mat-pythagoras',
    subjectId: 'matematika',
    order: 5,
    title: 'Pythagoras & Trigonometri Dasar',
    level: 'SMP–SMA',
    durationMinutes: 10,
    summary: 'Hitung sisi miring segitiga siku-siku dan perbandingan sin, cos, tan sudut istimewa.',
    intro: [
      'Teorema Pythagoras dan trigonometri dasar sama-sama hidup di segitiga siku-siku. Bedanya: Pythagoras dipakai kalau dua sisi diketahui, sedangkan trigonometri dipakai kalau satu sisi dan satu sudut diketahui.',
      'Hafalkan tripel Pythagoras populer dan sudut istimewa (30°, 45°, 60°), nanti soal tangga bersandar atau tinggi tiang langsung beres dalam hitungan detik.',
    ],
    keyConcepts: [
      {
        heading: 'Sisi Miring (Hipotenusa)',
        body: 'Sisi miring (c) selalu terletak di depan sudut siku-siku 90° dan merupakan sisi paling panjang. Saat mencari sisi tegak, jangan lupa pakai tanda kurang (c² − a²).',
      },
      {
        heading: 'Tripel Pythagoras Sering Keluar',
        body: 'Tiga pasangan wajib hafal beserta kelipatannya: (3, 4, 5), (5, 12, 13), (7, 24, 25), dan (8, 15, 17).',
      },
      {
        heading: 'Jembatan Keledai Trigonometri',
        body: 'Lihat posisi sudut θ: sisi di depan sudut (de), sisi di samping sudut yang menempel (sa), dan sisi miring (mi). Sindemi = de/mi, Kosami = sa/mi, Tandesa = de/sa.',
      },
      {
        heading: 'Nilai Sudut Istimewa',
        body: 'Sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. Untuk cos tinggal dibalik urutannya: cos 30° = √3/2, cos 45° = √2/2, cos 60° = 1/2. Sedangkan tan 30° = √3/3, tan 45° = 1, tan 60° = √3.',
      },
    ],
    formulas: [
      {
        id: 'mat-pyt-f1',
        name: 'Teorema Pythagoras',
        latex: 'c^2 = a^2 + b^2',
        note: 'Untuk mencari sisi tegak: a² = c² − b².',
        variables: 'c = sisi miring (hipotenusa); a, b = sisi siku-siku',
      },
      {
        id: 'mat-pyt-f2',
        name: 'Perbandingan Trigonometri',
        latex: '\\sin\\theta = \\frac{\\text{de}}{\\text{mi}} \\quad \\cos\\theta = \\frac{\\text{sa}}{\\text{mi}} \\quad \\tan\\theta = \\frac{\\text{de}}{\\text{sa}}',
        note: 'Berlaku khusus pada segitiga siku-siku untuk sudut lancip θ.',
        variables: 'de = depan sudut; sa = samping sudut; mi = sisi miring',
      },
      {
        id: 'mat-pyt-f3',
        name: 'Identitas Dasar',
        latex: '\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} \\qquad \\sin^2\\theta + \\cos^2\\theta = 1',
        note: 'Dasar untuk soal trigonometri tingkat awal SMA.',
      },
    ],
    examples: [
      {
        id: 'mat-pyt-e1',
        title: 'Mencari Tinggi Dinding dengan Tangga',
        problem: 'Tangga sepanjang 10 m disandarkan ke dinding. Jarak kaki tangga ke dinding adalah 6 m. Berapa tinggi dinding yang dicapai ujung tangga?',
        steps: [
          { explanation: 'Panjang tangga adalah sisi miring (c = 10 m) dan jarak lantai adalah sisi alas (a = 6 m).', latex: 't^2 = c^2 - a^2' },
          { explanation: 'Substitusikan nilai yang diketahui.', latex: 't^2 = 10^2 - 6^2 = 100 - 36 = 64' },
          { explanation: 'Tarik akar kuadrat (ambil nilai positif).', latex: 't = \\sqrt{64} = 8\\text{ m}' },
        ],
        finalAnswer: '8 m',
      },
      {
        id: 'mat-pyt-e2',
        title: 'Tinggi Tiang Pakai Tan Sudut Istimewa',
        problem: 'Dari jarak 12 m di tanah datar, puncak sebuah tiang terlihat dengan sudut elevasi 60° (abaikan tinggi pengamat). Berapa tinggi tiang tersebut?',
        steps: [
          { explanation: 'Tinggi tiang adalah sisi depan sudut 60° (de) dan jarak 12 m adalah sisi samping (sa). Jadi pakai tan.', latex: '\\tan 60^\\circ = \\frac{h}{12}' },
          { explanation: 'Substitusikan nilai tan 60° = √3.', latex: '\\sqrt{3} = \\frac{h}{12}' },
          { explanation: 'Kalikan kedua sisi dengan 12.', latex: 'h = 12\\sqrt{3}\\text{ m} \\approx 20{,}78\\text{ m}' },
        ],
        finalAnswer: '12√3 m (sekitar 20,78 m)',
      },
    ],
    tips: [
      'Gambar dulu segitiganya sebentar lalu tandai sudut siku-siku dan sudut θ. Jauh lebih jarang ketukar antara depan dan samping.',
      'Di kalkulator ilmiah Alca Saintek, pastikan mode sudutnya "DER" (derajat) saat menghitung sin 30°, cos 60°, dan semacamnya.',
    ],
  },
  {
    id: 'mat-statistika',
    subjectId: 'matematika',
    order: 6,
    title: 'Statistika & Peluang',
    level: 'SMP–SMA',
    durationMinutes: 9,
    summary: 'Baca data pakai mean, median, modus, dan hitung peluang kejadian sederhana.',
    intro: [
      'Statistika itu seni merangkum banyak angka supaya cepat kebaca: rata-ratanya berapa, nilai tengahnya di mana, dan angka mana yang paling sering muncul.',
      'Peluang ngukur seberapa besar kemungkinan sesuatu terjadi, nilainya selalu di antara 0 (mustahil) sampai 1 (pasti terjadi).',
    ],
    keyConcepts: [
      {
        heading: 'Mean, Median, Modus',
        body: 'Mean adalah rata-rata (jumlah semua data dibagi banyaknya data). Median adalah nilai tengah setelah data diurutkan dari terkecil ke terbesar. Modus adalah nilai yang paling sering muncul.',
      },
      {
        heading: 'Jangkauan (Range)',
        body: 'Selisih antara nilai data paling besar dengan paling kecil. Semakin besar jangkauannya, semakin menyebar datanya.',
      },
      {
        heading: 'Ruang Sampel & Peluang',
        body: 'Ruang sampel (S) adalah himpunan semua hasil yang mungkin terjadi. Contoh: satu dadu punya n(S) = 6, dua koin punya n(S) = 4, dua dadu punya n(S) = 36.',
      },
      {
        heading: 'Peluang Komplemen',
        body: 'Peluang suatu kejadian TIDAK terjadi sama dengan 1 dikurangi peluang kejadian itu terjadi.',
      },
    ],
    formulas: [
      {
        id: 'mat-sta-f1',
        name: 'Mean (Rata-Rata)',
        latex: '\\bar{x} = \\frac{\\sum x_i}{n}',
        note: 'Jika ada data frekuensi, kalikan nilai dengan frekuensinya dulu lalu bagi total frekuensi.',
        variables: 'Σxᵢ = jumlah seluruh data; n = banyak data',
      },
      {
        id: 'mat-sta-f2',
        name: 'Jangkauan Data',
        latex: 'R = x_{\\max} - x_{\\min}',
        note: 'Data wajib dilihat nilai tertinggi dan terendahnya.',
      },
      {
        id: 'mat-sta-f3',
        name: 'Peluang Kejadian',
        latex: 'P(A) = \\frac{n(A)}{n(S)}',
        note: 'Nilai selalu memenuhi 0 ≤ P(A) ≤ 1.',
        variables: 'n(A) = banyak hasil yang diinginkan; n(S) = banyak ruang sampel',
      },
      {
        id: 'mat-sta-f4',
        name: 'Peluang Komplemen',
        latex: "P(A') = 1 - P(A)",
        note: 'Praktis banget untuk soal "minimal satu" atau "bukan berwarna merah".',
      },
    ],
    examples: [
      {
        id: 'mat-sta-e1',
        title: 'Mean, Median, dan Modus Data Nilai',
        problem: 'Diberikan data nilai ulangan: 7, 9, 6, 8, 7, 10, 9, 7. Tentukan mean, median, dan modusnya.',
        steps: [
          { explanation: 'Urutkan data dari yang terkecil ke terbesar (n = 8).', latex: '6, 7, 7, 7, 8, 9, 9, 10' },
          { explanation: 'Hitung mean (jumlah semua data dibagi 8).', latex: '\\bar{x} = \\frac{6+7+7+7+8+9+9+10}{8} = \\frac{63}{8} = 7{,}875' },
          { explanation: 'Karena n = 8 genap, median adalah rata-rata data ke-4 dan ke-5.', latex: '\\text{Median} = \\frac{7 + 8}{2} = 7{,}5' },
          { explanation: 'Nilai 7 muncul 3 kali (paling sering).', latex: '\\text{Modus} = 7' },
        ],
        finalAnswer: 'Mean = 7,875; Median = 7,5; Modus = 7',
      },
      {
        id: 'mat-sta-e2',
        title: 'Peluang Mengambil Bola dari Kantong',
        problem: 'Dalam sebuah kantong terdapat 4 bola merah, 3 bola biru, dan 5 bola hijau. Jika diambil 1 bola secara acak, berapa peluang terambil bukan bola merah?',
        steps: [
          { explanation: 'Hitung total semua bola dalam kantong sebagai ruang sampel.', latex: 'n(S) = 4 + 3 + 5 = 12' },
          { explanation: 'Hitung peluang terambil bola merah dulu.', latex: 'P(\\text{merah}) = \\frac{4}{12} = \\frac{1}{3}' },
          { explanation: 'Gunakan aturan komplemen untuk mencari peluang bukan merah.', latex: 'P(\\text{bukan merah}) = 1 - \\frac{1}{3} = \\frac{2}{3}' },
        ],
        finalAnswer: '2/3',
      },
    ],
    tips: [
      'Saat mencari median, jangan langsung ambil angka tengah sebelum mengurutkan data!',
      'Kalau peluang yang kamu dapat lebih dari 1 atau negatif, pasti ada yang terbalik antara pembilang dan penyebut.',
    ],
  },
];
