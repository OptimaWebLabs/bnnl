/**
 * Structured Corporate Data — PT. Bhinneka Niaga Nusa Lestari
 * Sourced strictly from original company profile SVGs (09.svg–15.svg).
 */
(() => {
  'use strict';

  const BNNL = (window.BNNL = window.BNNL || {});

  /**
   * 44 Completed & Ongoing Projects (2020–2026)
   * Source: 09.svg, 10.svg, 11.svg
   */
  BNNL.PROJECTS = [
    { no: 1, year: '2020', name: 'Kansai Paint', scope: 'Installation Power Wiring & Panel', category: 'Electrical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 2, year: '2020', name: 'Mitsuba 2', scope: 'Piping Work Shot Blast', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 3, year: '2020', name: 'Mitsuba 2', scope: 'Electrical Work Compressor', category: 'Electrical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 4, year: '2020', name: 'Oji Sinarmas', scope: 'Air Conditioning Work', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 5, year: '2020', name: 'Oji Sinarmas', scope: 'Electrical Work Control Panel & Pump Room', category: 'Electrical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 6, year: '2020', name: 'Oji Sinarmas', scope: 'Pipe Work During Construction', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 7, year: '2020', name: 'Yamazaki', scope: 'Installation Sanitary, Chiller, Fire Fighting, WTP & RO', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 8, year: '2020', name: 'Shindengen', scope: 'PCB Room Electrical Work', category: 'Electrical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 9, year: '2020', name: 'Tambak Lorok HVAC', scope: 'Electrical Work (Lighting)', category: 'Electrical Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 10, year: '2020', name: 'PAID - Mid Plaza', scope: 'Supply & Installation Mechanical Electrical Work', category: 'M & E Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 11, year: '2020', name: 'Diamond Electric', scope: 'Electrical Work Termination Power Cable', category: 'Electrical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 12, year: '2020', name: 'Panasonic Healthcare', scope: 'Electrical & Control Wiring Work', category: 'Electrical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 13, year: '2020', name: 'Mitsui Kinzoku', scope: 'Air Conditioning Work', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 14, year: '2020', name: 'NTT JKT-03', scope: 'Supply & Installation of Plumbing', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 15, year: '2020', name: 'Epson Indonesia', scope: 'Change Feeder Cable', category: 'Electrical Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 16, year: '2021', name: 'Supernova Flexible Packaging', scope: 'Spider Frame Steel, Electrical Work Wiring, Mechanical Work', category: 'M & E Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 17, year: '2021', name: 'NTT-JKT03 (DC 1)', scope: 'Piping Work Underslab Drainage System', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 18, year: '2021', name: 'Supernova Flexible Packaging', scope: 'Fingerprint Access & PAC', category: 'Electrical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 19, year: '2021', name: 'Yamazaki Cold RO', scope: 'Replacement Water Level', category: 'Mechanical Work', customer: 'PT. Takasago Thermal Engineering' },
    { no: 20, year: '2021', name: 'Kansai Paint', scope: 'Relocation Small Agitator', category: 'Electrical Work', customer: 'PT. Kansai Paint' },
    { no: 21, year: '2021', name: 'Kansai Paint', scope: 'Exhaust System & Ventilation System', category: 'Mechanical Work', customer: 'PT. Kansai Paint' },
    { no: 22, year: '2021', name: 'Kansai Paint', scope: 'Modification N2 Piping Route 2', category: 'Mechanical Work', customer: 'PT. Kansai Paint' },
    { no: 23, year: '2021', name: 'Kansai Paint', scope: 'Installation CA Connection Piping Pressurize Tank', category: 'Mechanical Work', customer: 'PT. Kansai Paint' },
    { no: 24, year: '2021', name: 'Kansai Paint', scope: 'Sprinkler Foam Testing', category: 'Mechanical Work', customer: 'PT. Kansai Paint' },
    { no: 25, year: '2021', name: 'Kurita Indonesia', scope: 'Repairing Roof & Install Replacement Window', category: 'Mechanical Work', customer: 'PT. Kurita Indonesia' },
    { no: 26, year: '2021', name: 'RDTX Tower', scope: 'Lighting Fixture Works', category: 'Electrical Work', customer: 'PT. Panasonic Gobel Life' },
    { no: 27, year: '2022', name: 'Apartemen Upper West', scope: 'Plumbing & Fire Stop', category: 'Mechanical Work', customer: 'PT. Tatamulia Nusantara Indah' },
    { no: 28, year: '2022', name: 'Saint-Gobain Abrasives Diamas', scope: 'Air Ventilation Furnace Area', category: 'M & E Work', customer: 'PT. Saint-Gobain Abrasives Diamas' },
    { no: 29, year: '2022', name: 'Global Shinsei Indonesia', scope: 'Mechanical & Electrical Works', category: 'M & E Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 30, year: '2023', name: 'Garudafood Pati', scope: 'ME, HVAC & Electrical Works', category: 'M & E Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 31, year: '2023', name: 'Paramount Bed', scope: 'Utility Room MEP Works', category: 'Mechanical Work', customer: 'PT. Taikisha Indonesia Engineering' },
    { no: 32, year: '2023', name: 'Kansai Paint Indonesia', scope: 'Modification Exhaust Ducting Haizen & Cooling Water Pipe', category: 'Mechanical Work', customer: 'PT. Kansai Paint Indonesia' },
    { no: 33, year: '2023', name: 'PHC Indonesia', scope: 'Replacement All Chilled Water Pipe with SUS 304 Sch 10', category: 'Mechanical Work', customer: 'PT. PHC Indonesia' },
    { no: 34, year: '2023', name: 'Saint-Gobain Abrasives Diamas', scope: 'HVAC Ventilation (Mixing Room)', category: 'M & E Work', customer: 'PT. Saint-Gobain Abrasives Diamas' },
    { no: 35, year: '2024', name: 'SAMI Semarang', scope: 'Electrical HVAC', category: 'Electrical Work', customer: 'PT. Techno Ryowa Engineering' },
    { no: 36, year: '2025', name: 'MSP Gresik', scope: 'Instalasi Pipa GRE & GRVE, Instalasi Pipa FRP', category: 'Mechanical Work', customer: 'PT. Asindo' },
    { no: 37, year: '2025', name: 'Lotte', scope: 'Mechanical & Electrical, HDPE Piping', category: 'Mechanical Work', customer: 'PT. Taikisha Indonesia' },
    { no: 38, year: '2025', name: 'Kawai', scope: 'Mechanical HVAC Ducting', category: 'Mechanical Work', customer: 'PT. Techno Ryowa Engineering' },
    { no: 39, year: '2026', name: 'Tiger Shas', scope: 'Instalasi Lampu, Instal Panel, Wiring Cable + Connection', category: 'Electrical Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 40, year: '2026', name: 'Proyek MBR', scope: 'Hidran, sprinkler, RO, steam, lampu, pompa, alarm, LAN', category: 'M & E Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 41, year: '2026', name: 'Proyek SFF', scope: 'Instalasi pipa steam & jacketing pipa steam', category: 'Mechanical Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 42, year: '2026', name: 'House Food', scope: 'Drain, hidran, vent, sanitary unit, lampu, penangkal petir, power', category: 'M & E Work', customer: 'PT. Techno Ryowa Engineering' },
    { no: 43, year: '2026', name: 'Garudafood', scope: 'Lampu, rack ladder, penangkal petir, pemasangan panel', category: 'Electrical Work', customer: 'PT. Asahi Synchrotech Indonesia' },
    { no: 44, year: '2026', name: 'Chateraise New Factory No. 2', scope: 'Sanitary Fixtures Installation & Production Drainage', category: 'M & E Work', customer: 'PT. Asahi Synchrotech Indonesia' }
  ];

  /**
   * 16 Original Work Documentation Photographs
   * Source: 12.svg, 13.svg, 14.svg, 15.svg
   */
  BNNL.DOCUMENTATION = [
    {
      id: 'doc-01',
      title: 'Instalasi Pipa Galvanis',
      category: 'mekanikal',
      categoryLabel: 'Mekanikal & Pemipaan',
      src: 'assets/images/doc-01-pipa-galvanis.jpg',
      width: 768,
      height: 1024,
      alt: 'Tim teknisi mengerjakan instalasi pipa galvanis di area proyek'
    },
    {
      id: 'doc-02',
      title: 'Instalasi Pipa HDPE',
      category: 'mekanikal',
      categoryLabel: 'Mekanikal & Pemipaan',
      src: 'assets/images/doc-02-pipa-hdpe.jpg',
      width: 768,
      height: 1024,
      alt: 'Penyambungan dan instalasi pipa HDPE menggunakan mesin butt fusion'
    },
    {
      id: 'doc-03',
      title: 'Instalasi Pompa Diesel',
      category: 'proteksi-k3',
      categoryLabel: 'Proteksi Kebakaran & K3',
      src: 'assets/images/doc-03-pompa-diesel.jpg',
      width: 1024,
      height: 575,
      alt: 'Instalasi unit pompa diesel pemadam kebakaran dan panel kontrol di ruang pompa'
    },
    {
      id: 'doc-04',
      title: 'Instalasi Pipa Hidran',
      category: 'proteksi-k3',
      categoryLabel: 'Proteksi Kebakaran & K3',
      src: 'assets/images/doc-04-pipa-hidran.jpg',
      width: 475,
      height: 1024,
      alt: 'Dokumentasi instalasi sistem dan kontrol panel proteksi hidran'
    },
    {
      id: 'doc-05',
      title: 'Instalasi Sistem Kompresor',
      category: 'mekanikal',
      categoryLabel: 'Mekanikal & Pemipaan',
      src: 'assets/images/doc-05-sistem-kompresor.jpg',
      width: 765,
      height: 1024,
      alt: 'Instalasi jalur pemipaan dan katup sistem kompresor udara industri'
    },
    {
      id: 'doc-06',
      title: 'Instalasi Transformer',
      category: 'elektrikal',
      categoryLabel: 'Elektrikal',
      src: 'assets/images/doc-06-transformer.jpg',
      width: 1024,
      height: 485,
      alt: 'Instalasi unit transformer daya listrik di ruang gardu industri'
    },
    {
      id: 'doc-07',
      title: 'Pengukuran Partikel di Clean Room',
      category: 'hvac',
      categoryLabel: 'HVAC & Clean Room',
      src: 'assets/images/doc-07-clean-room.jpg',
      width: 765,
      height: 1024,
      alt: 'Pengukuran partikel udara di dalam ruang steril clean room'
    },
    {
      id: 'doc-08',
      title: 'Instalasi Ducting Dust Collector',
      category: 'hvac',
      categoryLabel: 'HVAC & Clean Room',
      src: 'assets/images/doc-08-dust-collector.jpg',
      width: 472,
      height: 1024,
      alt: 'Pemasangan rangka baja dan ducting dust collector industri di area atap'
    },
    {
      id: 'doc-09',
      title: 'Instalasi Pipa Chiller',
      category: 'hvac',
      categoryLabel: 'HVAC & Clean Room',
      src: 'assets/images/doc-09-pipa-chiller.jpg',
      width: 765,
      height: 1024,
      alt: 'Teknisi memasang insulasi pada instalasi pipa chiller di atas perancah'
    },
    {
      id: 'doc-10',
      title: 'Instalasi Kabel Ladder',
      category: 'elektrikal',
      categoryLabel: 'Elektrikal',
      src: 'assets/images/doc-10-kabel-ladder.jpg',
      width: 485,
      height: 1024,
      alt: 'Pemasangan jalur kabel ladder baja di bawah struktur atap pabrik'
    },
    {
      id: 'doc-11',
      title: 'Penarikan Kabel Listrik',
      category: 'elektrikal',
      categoryLabel: 'Elektrikal',
      src: 'assets/images/doc-11-penarikan-kabel.jpg',
      width: 765,
      height: 1024,
      alt: 'Penarikan kabel feeder listrik berkapasitas besar pada jalur instalasi gedung'
    },
    {
      id: 'doc-12',
      title: 'Pengelasan Pipa Carbon Steel',
      category: 'mekanikal',
      categoryLabel: 'Mekanikal & Pemipaan',
      src: 'assets/images/doc-12-pengelasan-carbon-steel.jpg',
      width: 765,
      height: 1024,
      alt: 'Proses pengelasan sambungan pipa carbon steel oleh juru las bersertifikat'
    },
    {
      id: 'doc-13',
      title: 'Instalasi Ducting',
      category: 'hvac',
      categoryLabel: 'HVAC & Clean Room',
      src: 'assets/images/doc-13-instalasi-ducting.jpg',
      width: 1024,
      height: 434,
      alt: 'Jaringan instalasi ducting tata udara sepanjang fasilitas pergudangan dan produksi'
    },
    {
      id: 'doc-14',
      title: 'Instalasi Tanki & Pemipaan',
      category: 'mekanikal',
      categoryLabel: 'Mekanikal & Pemipaan',
      src: 'assets/images/doc-14-tanki-pemipaan.jpg',
      width: 765,
      height: 1024,
      alt: 'Instalasi tangki proses stainless steel dan pemipaan sanitasi industri'
    },
    {
      id: 'doc-15',
      title: 'Pengecekan Fasa Listrik',
      category: 'elektrikal',
      categoryLabel: 'Elektrikal',
      src: 'assets/images/doc-15-pengecekan-fasa-listrik.jpg',
      width: 1024,
      height: 1024,
      alt: 'Pengujian dan pengecekan fasa listrik pada panel menggunakan phase indicator'
    },
    {
      id: 'doc-16',
      title: 'Toolbox Meeting',
      category: 'proteksi-k3',
      categoryLabel: 'Proteksi Kebakaran & K3',
      src: 'assets/images/doc-16-toolbox-meeting.jpg',
      width: 1024,
      height: 768,
      alt: 'Pelaksanaan toolbox meeting dan pengarahan keselamatan kerja (K3) sebelum pekerjaan dimulai'
    }
  ];
})();
