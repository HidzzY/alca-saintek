import { Chapter } from '../types';

export const KIMIA_CHAPTERS: Chapter[] = [
  {
    id: 'kim-materi',
    subjectId: 'kimia',
    order: 1,
    title: 'Materi & Perubahannya',
    level: 'SMP',
    durationMinutes: 8,
    summary: 'Bedakan wujud zat, perubahan fisika vs kimia, dan cara memisahkan campuran.',
    intro: [
      'Segala sesuatu yang punya massa dan menempati ruang itu disebut materi — dari udara yang kamu hirup sampai HP yang lagi kamu pegang.',
      'Di Kimia, kita sering diminta menebak: kalau sesuatu berubah, apakah zat aslinya masih sama (fisika) atau sudah lahir zat baru (kimia)?',
    ],
    keyConcepts: [
      {
        heading: 'Tiga Wujud Materi',
        body: 'Padat punya bentuk dan volume tetap (partikel rapat). Cair punya volume tetap tapi bentuk ikut wadah. Gas punya bentuk dan volume yang berubah mengisi seluruh ruang.',
      },
      {
        heading: 'Perubahan Fisika vs Kimia',
        body: 'Perubahan fisika tidak menghasilkan zat baru dan biasanya mudah dibalik (es mencair, gula larut, kertas dipotong). Perubahan kimia menghasilkan zat baru dengan sifat berbeda (kayu terbakar, besi berkarat, nasi basi).',
      },
      {
        heading: 'Ciri Perubahan Kimia',
        body: 'Biasanya ditandai minimal satu hal ini: terbentuk gas/gelembung, muncul endapan, terjadi perubahan warna permanen, atau perubahan suhu.',
      },
      {
        heading: 'Metode Pemisahan Campuran',
        body: 'Filtrasi (penyaringan padat–cair), kristalisasi/evaporasi (bikin garam dari air laut), distilasi (memisahkan cairan berdasarkan titik didih), kromatografi (memisahkan zat warna tinta), dan sublimasi (kapur barus).',
      },
    ],
    formulas: [
      {
        id: 'kim-mat-f1',
        name: 'Perubahan Wujud Menyerap Kalor',
        latex: '\\text{Padat} \\xrightarrow{\\text{mencair}} \\text{Cair} \\xrightarrow{\\text{menguap}} \\text{Gas}',
        note: 'Selain itu, padat langsung ke gas disebut menyublim. Ketiganya menyerap panas.',
      },
      {
        id: 'kim-mat-f2',
        name: 'Perubahan Wujud Melepas Kalor',
        latex: '\\text{Gas} \\xrightarrow{\\text{mengembun}} \\text{Cair} \\xrightarrow{\\text{membeku}} \\text{Padat}',
        note: 'Gas langsung ke padat disebut mengkristal/deposisi.',
      },
    ],
    examples: [
      {
        id: 'kim-mat-e1',
        title: 'Membedakan Perubahan Fisika dan Kimia',
        problem: 'Dari kejadian berikut, mana yang termasuk perubahan kimia: (1) air mendidih jadi uap, (2) susu berubah menjadi masam, (3) gula dilarutkan dalam teh, (4) petasan meledak?',
        steps: [
          { explanation: 'Air mendidih dan gula larut tidak membentuk zat baru — air tetap H₂O dan gula tetap manis jika diuapkan.', latex: '(1), (3) \\rightarrow \\text{Fisika}' },
          { explanation: 'Susu masam membentuk asam laktat baru dan petasan meledak menghasilkan gas, panas, dan abu baru.', latex: '(2), (4) \\rightarrow \\text{Kimia}' },
        ],
        finalAnswer: '(2) dan (4) termasuk perubahan kimia',
      },
      {
        id: 'kim-mat-e2',
        title: 'Memilih Cara Pemisahan yang Tepat',
        problem: 'Campuran pasir dengan air dan campuran etanol dengan air masing-masing paling tepat dipisahkan dengan metode apa?',
        steps: [
          { explanation: 'Pasir tidak larut dalam air sehingga bisa disaring dengan kertas saring.', latex: '\\text{Pasir + Air} \\rightarrow \\text{Filtrasi}' },
          { explanation: 'Etanol (titik didih ~78 °C) dan air (100 °C) sama-sama cair dan larut sempurna, jadi dipisahkan lewat perbedaan titik didih.', latex: '\\text{Etanol + Air} \\rightarrow \\text{Distilasi}' },
        ],
        finalAnswer: 'Filtrasi untuk pasir–air, distilasi untuk etanol–air',
      },
    ],
    tips: [
      'Uji cepat: kalau sifat asalnya hilang dan nggak bisa balik cuma dengan dipanasin/didinginin, hampir pasti itu perubahan kimia.',
      'Kaca atau lilin meleleh itu fisika, tapi sumbu lilin yang terbakar jadi asap itu kimia.',
    ],
  },
  {
    id: 'kim-atom',
    subjectId: 'kimia',
    order: 2,
    title: 'Atom & Tabel Periodik',
    level: 'SMP–SMA',
    durationMinutes: 10,
    summary: 'Hitung proton, neutron, elektron, susunan kulit, dan baca golongan–periode.',
    intro: [
      'Semua materi tersusun dari partikel super kecil bernama atom. Di tengah ada inti atom berisi proton (+) dan neutron (netral), sementara elektron (−) bergerak mengelilinginya di kulit-kulit elektron.',
      'Tabel periodik bukan cuma buat dihafal mati — letak sebuah unsur langsung ngasih tahu jumlah kulit dan elektron terluarnya!',
    ],
    keyConcepts: [
      {
        heading: 'Nomor Atom (Z) & Nomor Massa (A)',
        body: 'Nomor atom (Z) sama dengan jumlah proton. Pada atom netral, jumlah elektron juga sama dengan Z. Nomor massa (A) adalah jumlah proton ditambah neutron.',
      },
      {
        heading: 'Isotop',
        body: 'Atom-atom dari unsur yang sama (jumlah proton sama) tapi punya jumlah neutron berbeda sehingga nomor massanya beda. Contoh: Karbon-12 dan Karbon-14.',
      },
      {
        heading: 'Konfigurasi Kulit (Aturan Bohr)',
        body: 'Kapasitas maksimum tiap kulit: K = 2, L = 8, M = 18, N = 32 (rumus 2n²). Untuk unsur nomor 1–20, isi kulit secara berurutan dan elektron valensi (terluar) maksimal 8.',
      },
      {
        heading: 'Golongan & Periode',
        body: 'Jumlah kulit elektron menunjukkan nomor PERIODE (baris horizontal). Jumlah elektron valensi menunjukkan nomor GOLONGAN utama A (kolom vertikal).',
      },
    ],
    formulas: [
      {
        id: 'kim-ato-f1',
        name: 'Notasi Atom',
        latex: '{}^{A}_{Z}\\text{X}',
        note: 'A di atas (lebih besar/sama), Z di bawah.',
        variables: 'A = nomor massa (p + n); Z = nomor atom (p); X = lambang unsur',
      },
      {
        id: 'kim-ato-f2',
        name: 'Hitung Partikel Subatomik',
        latex: 'p = Z \\qquad n = A - Z \\qquad e_{\\text{netral}} = Z',
        note: 'Kalau menjadi ion: kation (+q) melepas q elektron, anion (−q) menerima q elektron.',
      },
      {
        id: 'kim-ato-f3',
        name: 'Kapasitas Maksimum Kulit',
        latex: 'e_{\\max} = 2n^2',
        note: 'n = 1 (K): 2; n = 2 (L): 8; n = 3 (M): 18; n = 4 (N): 32.',
      },
    ],
    examples: [
      {
        id: 'kim-ato-e1',
        title: 'Menentukan Proton, Neutron, Elektron',
        problem: 'Atom Natrium memiliki notasi berikut. Berapa jumlah proton, neutron, dan elektron pada atom netral Na?',
        problemLatex: '{}^{23}_{11}\\text{Na}',
        steps: [
          { explanation: 'Nomor atom Z = 11 menunjukkan jumlah proton.', latex: 'p = 11' },
          { explanation: 'Karena atom netral, jumlah elektron sama dengan proton.', latex: 'e = 11' },
          { explanation: 'Jumlah neutron adalah selisih nomor massa dengan nomor atom.', latex: 'n = A - Z = 23 - 11 = 12' },
        ],
        finalAnswer: '11 proton, 12 neutron, dan 11 elektron',
      },
      {
        id: 'kim-ato-e2',
        title: 'Letak Unsur di Tabel Periodik',
        problem: 'Unsur Klorin (Cl) memiliki nomor atom 17. Tentukan konfigurasi kulit elektron, golongan, dan periodenya.',
        steps: [
          { explanation: 'Susun 17 elektron mulai dari kulit K (2), L (8), sisanya masuk kulit M (7).', latex: '17\\text{Cl} : 2,\\ 8,\\ 7' },
          { explanation: 'Ada 3 kulit terisi (K, L, M), sehingga periode 3.', latex: '\\text{Periode} = 3' },
          { explanation: 'Elektron valensi (kulit paling luar) adalah 7, sehingga golongan VIIA.', latex: '\\text{Golongan} = \\text{VIIA}' },
        ],
        finalAnswer: 'Konfigurasi 2, 8, 7 — Golongan VIIA, Periode 3',
      },
    ],
    tips: [
      'Ingat trik cepat: Neutron = Atas kurang Bawah (A − Z).',
      'Coba buka Tabel Periodik Mini di tab Alat untuk langsung melihat konfigurasi kulit 32 unsur umum!',
    ],
  },
  {
    id: 'kim-unsur',
    subjectId: 'kimia',
    order: 3,
    title: 'Unsur, Senyawa & Campuran',
    level: 'SMP',
    durationMinutes: 8,
    summary: 'Bedakan zat tunggal vs campuran, plus cara baca rumus kimia sederhana.',
    intro: [
      'Gampangnya begini: unsur itu satu jenis balok Lego, senyawa itu gabungan beberapa jenis balok yang sudah dikunci rapat lewat reaksi kimia, sedangkan campuran itu balok yang cuma dicampur di satu kotak.',
      'Di bab ini juga kita rapikan cara membaca indeks dan koefisien dalam rumus kimia biar siap masuk bab penyetaraan reaksi.',
    ],
    keyConcepts: [
      {
        heading: 'Unsur',
        body: 'Zat tunggal paling sederhana yang tidak bisa diuraikan lagi secara kimia biasa. Hanya terdiri dari satu jenis atom. Contoh: Oksigen (O₂), Besi (Fe), Emas (Au), Karbon (C).',
      },
      {
        heading: 'Senyawa',
        body: 'Zat tunggal hasil gabungan dua unsur atau lebih dengan perbandingan tetap melalui reaksi kimia. Sifatnya berbeda dari unsur pembentuknya! Contoh: Natrium (logam reaktif) + Klorin (gas beracun) = Garam dapur (NaCl) yang aman dimakan.',
      },
      {
        heading: 'Campuran Homogen & Heterogen',
        body: 'Homogen (larutan) tercampur merata tanpa terlihat batas (air gula, udara, kuningan). Heterogen masih terlihat batas komponennya (air + minyak, air + kopi bubuk).',
      },
      {
        heading: 'Aturan Lambang Unsur (Berzelius)',
        body: 'Huruf pertama selalu kapital, huruf kedua (jika ada) selalu kecil. Contoh: Co adalah unsur Kobalt, sedangkan CO adalah senyawa Karbon Monoksida!',
      },
    ],
    formulas: [
      {
        id: 'kim-uns-f1',
        name: 'Cara Menghitung Atom dalam Rumus',
        latex: '2\\,\\text{H}_2\\text{O} \\Rightarrow \\text{4 atom H dan 2 atom O}',
        note: 'Koefisien (angka besar di depan) mengalikan seluruh indeks (angka kecil di bawah).',
      },
      {
        id: 'kim-uns-f2',
        name: 'Contoh Senyawa Umum',
        latex: '\\text{H}_2\\text{O (air)} \\quad \\text{CO}_2\\text{ (karbon dioksida)} \\quad \\text{NaCl (garam)}',
        note: 'Perbandingan atom dalam senyawa selalu tetap.',
      },
    ],
    examples: [
      {
        id: 'kim-uns-e1',
        title: 'Menghitung Jumlah Atom dalam Senyawa',
        problem: 'Berapa jumlah total atom yang menyusun satu molekul asam sulfat berikut?',
        problemLatex: '\\text{H}_2\\text{SO}_4',
        steps: [
          { explanation: 'Uraikan jumlah tiap jenis atom dari angka indeksnya (tanpa angka berarti 1).', latex: '\\text{H} = 2,\\quad \\text{S} = 1,\\quad \\text{O} = 4' },
          { explanation: 'Jumlahkan seluruh atom.', latex: '2 + 1 + 4 = 7\\text{ atom}' },
        ],
        finalAnswer: '7 atom (2 H, 1 S, dan 4 O)',
      },
      {
        id: 'kim-uns-e2',
        title: 'Mengklasifikasi Contoh Sehari-hari',
        problem: 'Kelompokkan: (a) tembaga, (b) air laut, (c) gula pasir murni, (d) udara bersih ke dalam unsur, senyawa, atau campuran.',
        steps: [
          { explanation: 'Tembaga hanya mengandung atom Cu → unsur.', latex: '\\text{Tembaga (Cu)} \\rightarrow \\text{Unsur}' },
          { explanation: 'Gula pasir murni (sukrosa, C₁₂H₂₂O₁₁) adalah zat tunggal dari gabungan C, H, O → senyawa.', latex: '\\text{Gula} \\rightarrow \\text{Senyawa}' },
          { explanation: 'Air laut (air + garam + mineral) dan udara bersih (N₂, O₂, Ar, CO₂) terdiri dari banyak zat tercampur merata.', latex: '\\text{Air laut \\& udara} \\rightarrow \\text{Campuran homogen}' },
        ],
        finalAnswer: 'a: unsur, b: campuran homogen, c: senyawa, d: campuran homogen',
      },
    ],
    tips: [
      'Awas bedakan huruf kapital: Co (unsur Kobalt) beda jauh sama CO (senyawa Karbon Monoksida).',
      'Kuningan (Cu + Zn) dan baja (Fe + C) adalah contoh campuran padat yang disebut paduan logam (aloi).',
    ],
  },
  {
    id: 'kim-asambasa',
    subjectId: 'kimia',
    order: 4,
    title: 'Asam, Basa & Garam',
    level: 'SMP–SMA',
    durationMinutes: 9,
    summary: 'Kenali sifat asam/basa, skala pH 0–14, warna lakmus, dan reaksi netralisasi.',
    intro: [
      'Jeruk terasa masam karena mengandung asam sitrat, sementara sabun terasa licin karena bersifat basa. Saat asam dan basa bertemu dengan takaran pas, keduanya saling menetralkan membentuk garam dan air.',
      'Untuk mengetahuinya di lab, jangan pernah dicicipi! Kita pakai indikator seperti kertas lakmus atau pH meter.',
    ],
    keyConcepts: [
      {
        heading: 'Ciri Larutan Asam (pH < 7)',
        body: 'Menghasilkan ion H⁺ di dalam air, terasa masam, korosif terhadap logam tertentu, dan mengubah lakmus biru menjadi merah.',
      },
      {
        heading: 'Ciri Larutan Basa (pH > 7)',
        body: 'Menghasilkan ion OH⁻ di dalam air, terasa pahit dan licin seperti sabun, bersifat kaustik, dan mengubah lakmus merah menjadi biru.',
      },
      {
        heading: 'Larutan Netral (pH = 7)',
        body: 'Contoh paling terkenal adalah air murni dan larutan garam dapur (NaCl). Tidak mengubah warna kertas lakmus merah maupun biru.',
      },
      {
        heading: 'Skala pH Bersifat Logaritmik',
        body: 'Setiap perubahan 1 angka pH berarti keasaman berubah 10 kali lipat! Jadi larutan pH 3 itu 10 kali lebih asam dari pH 4, dan 100 kali lebih asam dari pH 5.',
      },
    ],
    formulas: [
      {
        id: 'kim-ab-f1',
        name: 'Reaksi Netralisasi',
        latex: '\\text{Asam} + \\text{Basa} \\rightarrow \\text{Garam} + \\text{Air}',
        note: 'Contoh: HCl + NaOH → NaCl + H₂O.',
      },
      {
        id: 'kim-ab-f2',
        name: 'Definisi pH (Dasar SMA)',
        latex: '\\text{pH} = -\\log[\\text{H}^+]',
        note: 'Jika [H⁺] = 10⁻³ M, maka pH = 3.',
        variables: '[H⁺] = konsentrasi ion hidrogen (M)',
      },
      {
        id: 'kim-ab-f3',
        name: 'Hubungan pH dan pOH',
        latex: '\\text{pH} + \\text{pOH} = 14',
        note: 'Berlaku di suhu ruang (25 °C).',
      },
    ],
    examples: [
      {
        id: 'kim-ab-e1',
        title: 'Menentukan Sifat Larutan dari Kertas Lakmus',
        problem: 'Larutan A mengubah lakmus merah menjadi biru. Larutan B tidak mengubah warna lakmus merah maupun biru. Larutan C mengubah lakmus biru menjadi merah. Tentukan sifat masing-masing dan perkiraan pH-nya.',
        steps: [
          { explanation: 'Lakmus jadi BIRU → ingat huruf B untuk Basa.', latex: '\\text{A} = \\text{Basa (pH > 7)}' },
          { explanation: 'Tidak mengubah kedua lakmus → Netral.', latex: '\\text{B} = \\text{Netral (pH = 7)}' },
          { explanation: 'Lakmus jadi MERAH → Asam.', latex: '\\text{C} = \\text{Asam (pH < 7)}' },
        ],
        finalAnswer: 'A basa (pH > 7), B netral (pH = 7), C asam (pH < 7)',
      },
      {
        id: 'kim-ab-e2',
        title: 'Menghitung pH Asam Kuat Sederhana',
        problem: 'Berapakah pH dari larutan asam klorida (HCl) dengan konsentrasi 0,01 M?',
        steps: [
          { explanation: 'HCl adalah asam kuat bervalensi 1, jadi terionisasi sempurna menghasilkan [H⁺] yang sama.', latex: '[\\text{H}^+] = 0{,}01\\text{ M} = 10^{-2}\\text{ M}' },
          { explanation: 'Masukkan ke rumus pH = −log[H⁺].', latex: '\\text{pH} = -\\log(10^{-2}) = 2' },
        ],
        finalAnswer: 'pH = 2',
      },
    ],
    tips: [
      'Jembatan keledai lakmus: Basa = Biru (merah jadi biru). Asam = merah (biru jadi merah).',
      'Obat maag (antasida) bekerja dengan prinsip netralisasi: basa lemah menetralkan kelebihan asam lambung (HCl).',
    ],
  },
  {
    id: 'kim-reaksi',
    subjectId: 'kimia',
    order: 5,
    title: 'Reaksi Kimia Dasar',
    level: 'SMP–SMA',
    durationMinutes: 10,
    summary: 'Cara menyetarakan persamaan reaksi, Hukum Lavoisier, serta eksoterm vs endoterm.',
    intro: [
      'Dalam reaksi kimia, atom-atom nggak pernah lenyap atau muncul dari ketiadaan — mereka cuma berpindah pasangan membentuk susunan baru. Itulah inti Hukum Kekekalan Massa Lavoisier.',
      'Karena itu jumlah tiap atom di sisi kiri (reaktan) wajib sama persis dengan sisi kanan (produk).',
    ],
    keyConcepts: [
      {
        heading: 'Reaktan & Produk',
        body: 'Zat di sisi kiri tanda panah adalah reaktan (pereaksi). Zat di sisi kanan tanda panah adalah produk (hasil reaksi).',
      },
      {
        heading: 'Aturan Menyetarakan Reaksi',
        body: 'Kamu HANYA boleh mengubah angka koefisien di depan rumus. DILARANG mengubah angka indeks kecil di bawah karena itu bakal mengubah jenis senyawanya.',
      },
      {
        heading: 'Hukum Kekekalan Massa (Lavoisier)',
        body: 'Pada sistem tertutup, total massa zat sebelum reaksi sama persis dengan total massa zat sesudah reaksi.',
      },
      {
        heading: 'Eksoterm vs Endoterm',
        body: 'Reaksi eksoterm melepas panas ke lingkungan (wadah terasa hangat, contoh: pembakaran). Reaksi endoterm menyerap panas dari lingkungan (wadah terasa dingin).',
      },
    ],
    formulas: [
      {
        id: 'kim-rea-f1',
        name: 'Hukum Lavoisier',
        latex: '\\sum m_{\\text{reaktan}} = \\sum m_{\\text{produk}}',
        note: 'Berlaku ketat di sistem tertutup supaya tidak ada gas yang lolos.',
      },
      {
        id: 'kim-rea-f2',
        name: 'Contoh Persamaan Setara',
        latex: '2\\,\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\,\\text{H}_2\\text{O}',
        note: 'Kiri: 4 atom H dan 2 atom O. Kanan: 4 atom H dan 2 atom O.',
      },
    ],
    examples: [
      {
        id: 'kim-rea-e1',
        title: 'Menyetarakan Reaksi Pembakaran Metana',
        problem: 'Setarakan persamaan reaksi berikut:',
        problemLatex: '\\text{CH}_4 + \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O}',
        steps: [
          { explanation: 'Cek atom C dulu: kiri 1, kanan 1 (sudah setara).', latex: '\\text{C}: 1 = 1' },
          { explanation: 'Setarakan atom H: kiri 4, kanan baru 2, jadi beri koefisien 2 di depan H₂O.', latex: '\\text{CH}_4 + \\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}' },
          { explanation: 'Hitung atom O di kanan: 2 (dari CO₂) + 2 (dari 2H₂O) = 4. Jadi beri koefisien 2 di depan O₂.', latex: '\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}' },
        ],
        finalAnswer: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
      },
      {
        id: 'kim-rea-e2',
        title: 'Menerapkan Hukum Lavoisier',
        problem: 'Dalam ruang tertutup, 12 g karbon dibakar habis dengan 32 g oksigen menghasilkan gas karbon dioksida. Berapa massa CO₂ yang terbentuk?',
        steps: [
          { explanation: 'Total massa sebelum reaksi sama dengan massa sesudah reaksi.', latex: 'm_{\\text{C}} + m_{\\text{O}_2} = m_{\\text{CO}_2}' },
          { explanation: 'Jumlahkan massa kedua reaktan.', latex: 'm_{\\text{CO}_2} = 12 + 32 = 44\\text{ g}' },
        ],
        finalAnswer: '44 gram CO₂',
      },
    ],
    tips: [
      'Urutan penyetaraan paling enak: logam dulu, lalu nonlogam selain H dan O, lanjut H, terakhir baru O.',
      'Kalau pembakaran dilakukan di wadah terbuka dan gas kabur, massanya terlihat berkurang — padahal gasnya cuma pindah ke udara.',
    ],
  },
  {
    id: 'kim-larutan',
    subjectId: 'kimia',
    order: 6,
    title: 'Larutan & Konsentrasi',
    level: 'Dasar SMA',
    durationMinutes: 10,
    summary: 'Hitung kadar persen massa/volume, molaritas (M), dan rumus pengenceran.',
    intro: [
      'Pernah bikin sirup lalu rasanya terlalu manis atau malah hambar? Di Kimia, seberapa pekat sebuah larutan diukur secara pasti dengan namanya konsentrasi.',
      'Dua satuan yang paling sering dipakai adalah persen kadar (%) untuk produk harian dan molaritas (M) untuk perhitungan di laboratorium.',
    ],
    keyConcepts: [
      {
        heading: 'Zat Terlarut & Pelarut',
        body: 'Zat terlarut (solute) biasanya jumlahnya lebih sedikit (misalnya gula atau garam). Pelarut (solvent) jumlahnya lebih banyak (biasanya air). Gabungan keduanya disebut larutan.',
      },
      {
        heading: 'Persen Massa (% b/b)',
        body: 'Perbandingan massa zat terlarut terhadap MASSA TOTAL LARUTAN (ingat: zat terlarut ditambah pelarut!), bukan cuma massa airnya saja.',
      },
      {
        heading: 'Molaritas (M)',
        body: 'Menyatakan banyaknya mol zat terlarut di dalam 1 liter larutan. Mol sendiri bisa dihitung dari massa dibagi massa molar (Mr).',
      },
      {
        heading: 'Prinsip Pengenceran',
        body: 'Saat kita menambahkan air ke larutan pekat, volumenya bertambah dan konsentrasinya turun, tapi jumlah mol zat terlarutnya tetap sama.',
      },
    ],
    formulas: [
      {
        id: 'kim-lar-f1',
        name: 'Persen Massa',
        latex: '\\%\\text{ massa} = \\frac{m_{\\text{terlarut}}}{m_{\\text{larutan}}} \\times 100\\%',
        note: 'Pastikan m_larutan = m_terlarut + m_pelarut.',
      },
      {
        id: 'kim-lar-f2',
        name: 'Jumlah Mol & Molaritas',
        latex: 'n = \\frac{m}{M_r} \\qquad M = \\frac{n}{V}',
        note: 'V wajib dalam satuan liter (1 L = 1000 mL).',
        variables: 'n = mol; m = massa (g); Mr = massa molar (g/mol); V = volume (L)',
      },
      {
        id: 'kim-lar-f3',
        name: 'Rumus Pengenceran',
        latex: 'M_1 \\cdot V_1 = M_2 \\cdot V_2',
        note: 'Volume tambahan air = V₂ − V₁. Satuan V₁ dan V₂ cukup sama (sama-sama mL atau L).',
      },
    ],
    examples: [
      {
        id: 'kim-lar-e1',
        title: 'Kadar Persen Massa Larutan Garam',
        problem: '20 gram garam dilarutkan dalam 80 gram air. Berapa persen massa garam dalam larutan tersebut?',
        steps: [
          { explanation: 'Hitung massa total larutan terlebih dahulu.', latex: 'm_{\\text{larutan}} = 20 + 80 = 100\\text{ g}' },
          { explanation: 'Masukkan ke rumus persen massa.', latex: '\\%\\text{ massa} = \\frac{20}{100} \\times 100\\% = 20\\%' },
        ],
        finalAnswer: '20%',
      },
      {
        id: 'kim-lar-e2',
        title: 'Menghitung Molaritas & Pengenceran',
        problem: '4 gram NaOH (Mr = 40 g/mol) dilarutkan hingga volumenya 500 mL. Hitung molaritasnya, lalu berapa volume akhir jika ingin diencerkan menjadi 0,1 M?',
        steps: [
          { explanation: 'Cari mol NaOH dulu.', latex: 'n = \\frac{m}{M_r} = \\frac{4}{40} = 0{,}1\\text{ mol}' },
          { explanation: 'Ubah 500 mL menjadi 0,5 L lalu hitung molaritas.', latex: 'M_1 = \\frac{0{,}1}{0{,}5} = 0{,}2\\text{ M}' },
          { explanation: 'Gunakan rumus pengenceran M₁V₁ = M₂V₂.', latex: '0{,}2 \\times 500 = 0{,}1 \\times V_2 \\implies V_2 = 1000\\text{ mL} = 1\\text{ L}' },
        ],
        finalAnswer: 'Molaritas awal 0,2 M; volume akhir menjadi 1.000 mL (1 L)',
      },
    ],
    tips: [
      'Di persen massa, jebakan nomor satu adalah langsung membagi 20/80 padahal penyebut seharusnya 20 + 80 = 100.',
      'Pada rumus pengenceran, hati-hati membedakan pertanyaan "volume akhir (V₂)" dengan "volume air yang harus ditambahkan (V₂ − V₁)".',
    ],
  },
];
