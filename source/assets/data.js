/* Sample data. PRD sec 15.5, 28. No real KPK staff. No em-dashes. */
window.DATA = {
  vehicles: [
    { plate: 'WPK 4521 K', jenis: 'Sedan', model: 'Toyota Vios', kelas: 1, status: 'Tersedia', service: '2026-03-12' },
    { plate: 'WPK 4522 K', jenis: 'Sedan', model: 'Honda Civic', kelas: 1, status: 'Dalam Tempahan', service: '2026-01-20' },
    { plate: 'WPK 7710 K', jenis: 'MPV',   model: 'Toyota Innova', kelas: 2, status: 'Tersedia', service: '2026-04-02' },
    { plate: 'WPK 7711 K', jenis: 'MPV',   model: 'Toyota Innova', kelas: 2, status: 'Tersedia', service: '2026-02-18' },
    { plate: 'WPK 8830 K', jenis: 'Van',   model: 'Toyota Hiace', kelas: 3, status: 'Servis', service: '2026-05-20' },
    { plate: 'WPK 8831 K', jenis: 'Van',   model: 'Toyota Hiace', kelas: 3, status: 'Tersedia', service: '2026-04-15' },
    { plate: 'WPK 9920 K', jenis: '4WD',   model: 'Toyota Hilux', kelas: 4, status: 'Tersedia', service: '2026-03-30' },
    { plate: 'WPK 9921 K', jenis: '4WD',   model: 'Mitsubishi Triton', kelas: 4, status: 'Dalam Tempahan', service: '2026-04-25' },
  ],
  drivers: [
    { id: 'D001', name: 'Halim bin Saidin', license: 'D, E', status: 'Bertugas' },
    { id: 'D002', name: 'Rosli bin Karim', license: 'D', status: 'Tersedia' },
    { id: 'D003', name: 'Faiz bin Othman', license: 'D, E', status: 'Tersedia' },
    { id: 'D004', name: 'Suhaila binti Razak', license: 'D', status: 'Cuti' },
  ],
  users: [
    { id: 'U001', name: 'Azman bin Ibrahim',  bahagian: 'BPM',  peranan: 'Pemohon',         email: 'azman@kpk.gov.my' },
    { id: 'U002', name: 'Mariam binti Sallehuddin', bahagian: 'BPM',  peranan: 'Pengurus Sistem', email: 'mariam@kpk.gov.my' },
    { id: 'U003', name: 'Halim bin Saidin',   bahagian: 'BPM',  peranan: 'Pemandu',          email: 'halim@kpk.gov.my' },
    { id: 'U004', name: 'Aisyah binti Yusoff', bahagian: 'BKPP', peranan: 'Pemohon',         email: 'aisyah@kpk.gov.my' },
    { id: 'U005', name: 'Lim Wei Chong',      bahagian: 'PSM',  peranan: 'Pemohon',         email: 'limwc@kpk.gov.my' },
    { id: 'U006', name: 'Suhaila binti Razak', bahagian: 'BPM', peranan: 'Pemandu',          email: 'suhaila@kpk.gov.my' },
  ],
  bookings: [
    { id: 'TK2026-0042', pemohon: 'Azman bin Ibrahim',  destinasi: 'KLIA Terminal 1', tarikh: '2026-05-29', masa: '08:00', kenderaan: 'WPK 4521 K', status: 'menunggu' },
    { id: 'TK2026-0041', pemohon: 'Aisyah binti Yusoff', destinasi: 'Putrajaya, MOF',  tarikh: '2026-05-28', masa: '09:30', kenderaan: 'WPK 7710 K', status: 'diluluskan' },
    { id: 'TK2026-0040', pemohon: 'Lim Wei Chong',      destinasi: 'Cyberjaya MDEC',   tarikh: '2026-05-27', masa: '14:00', kenderaan: 'WPK 8831 K', status: 'perjalanan' },
    { id: 'TK2026-0039', pemohon: 'Azman bin Ibrahim',  destinasi: 'Shah Alam UiTM',  tarikh: '2026-05-26', masa: '10:00', kenderaan: 'WPK 4522 K', status: 'selesai' },
    { id: 'TK2026-0038', pemohon: 'Mariam binti Sallehuddin', destinasi: 'Putrajaya, KPK HQ', tarikh: '2026-05-25', masa: '13:00', kenderaan: 'WPK 9920 K', status: 'selesai' },
    { id: 'TK2026-0037', pemohon: 'Aisyah binti Yusoff', destinasi: 'Subang Airport', tarikh: '2026-05-24', masa: '07:00', kenderaan: 'WPK 7711 K', status: 'selesai' },
    { id: 'TK2026-0036', pemohon: 'Lim Wei Chong',      destinasi: 'Klang Port',     tarikh: '2026-05-23', masa: '08:30', kenderaan: 'WPK 9921 K', status: 'ditolak' },
    { id: 'TK2026-0035', pemohon: 'Azman bin Ibrahim',  destinasi: 'Bangi UKM',      tarikh: '2026-05-22', masa: '09:00', kenderaan: '-',           status: 'draf' },
    { id: 'TK2026-0034', pemohon: 'Azman bin Ibrahim',  destinasi: 'Senai Airport',  tarikh: '2026-05-30', masa: '06:00', kenderaan: 'WPK 7710 K', status: 'menunggu' },
    { id: 'TK2026-0033', pemohon: 'Mariam binti Sallehuddin', destinasi: 'Putrajaya, MOA', tarikh: '2026-06-02', masa: '14:30', kenderaan: 'WPK 4521 K', status: 'menunggu' },
    { id: 'TK2026-0032', pemohon: 'Aisyah binti Yusoff', destinasi: 'KLIA Terminal 2', tarikh: '2026-06-05', masa: '11:00', kenderaan: 'WPK 7711 K', status: 'diluluskan' },
    { id: 'TK2026-0031', pemohon: 'Lim Wei Chong',      destinasi: 'Genting Highlands', tarikh: '2026-06-08', masa: '08:00', kenderaan: 'WPK 9920 K', status: 'menunggu' },
  ],
  chipFor(status) {
    return {
      draf:        ['chip-draf', 'Draf'],
      menunggu:    ['chip-menunggu', 'Menunggu Kelulusan'],
      diluluskan:  ['chip-diluluskan', 'Diluluskan'],
      perjalanan:  ['chip-perjalanan', 'Dalam Perjalanan'],
      selesai:     ['chip-selesai', 'Selesai'],
      ditolak:     ['chip-ditolak', 'Ditolak'],
      dibatalkan:  ['chip-dibatalkan', 'Dibatalkan'],
    }[status];
  },

  /* PS data. PRD sec 16.5 */
  bahagian: ['BPM', 'BKPP', 'PSM', 'Sektor Komoditi', 'Sektor Perladangan', 'Unit Komunikasi Korporat'],
  jenisSurat: ['Surat Rasmi', 'Memo Dalaman', 'Pekeliling Perkhidmatan', 'Notis Mesyuarat', 'Surat Persaraan'],
  pengirimLuar: ['Jabatan Perdana Menteri', 'Kementerian Kewangan', 'Lembaga Hasil Dalam Negeri', 'MARDI', 'FELDA', 'MPOB'],
  surat: [
    { id: 'SM2026-0231', rujukan: 'JPM/100-2/3 Jld.2 (12)', tarikh: '2026-05-28', perkara: 'Permohonan maklumat statistik pengeluaran sawit suku tahun pertama', pengirim: 'Jabatan Perdana Menteri', jenis: 'Surat Rasmi', prioriti: 'Tinggi', status: 'didaftar', bahagian: 'Sektor Komoditi' },
    { id: 'SM2026-0230', rujukan: 'MOF/SUL/50-1/4 (7)', tarikh: '2026-05-28', perkara: 'Maklumat tambahan bajet operasi 2027', pengirim: 'Kementerian Kewangan', jenis: 'Surat Rasmi', prioriti: 'Tinggi', status: 'diedar', bahagian: 'BPM' },
    { id: 'SM2026-0229', rujukan: 'LHDN/CK/40-2/8', tarikh: '2026-05-27', perkara: 'Pemberitahuan audit cukai badan korporat', pengirim: 'Lembaga Hasil Dalam Negeri', jenis: 'Surat Rasmi', prioriti: 'Sederhana', status: 'diterima', bahagian: 'BPM' },
    { id: 'SM2026-0228', rujukan: 'MARDI/PEN/30-1/2 (3)', tarikh: '2026-05-27', perkara: 'Cadangan kolaborasi penyelidikan padi MR297', pengirim: 'MARDI', jenis: 'Memo Dalaman', prioriti: 'Sederhana', status: 'tindakan', bahagian: 'Sektor Perladangan' },
    { id: 'SM2026-0227', rujukan: 'FELDA/PEN/20-2/1', tarikh: '2026-05-26', perkara: 'Laporan pencapaian program peneroka', pengirim: 'FELDA', jenis: 'Surat Rasmi', prioriti: 'Rendah', status: 'tindakan', bahagian: 'Sektor Komoditi' },
    { id: 'SM2026-0226', rujukan: 'MPOB/REG/80-1/9', tarikh: '2026-05-25', perkara: 'Pemberitahuan pengeluaran lesen pengilang baharu', pengirim: 'MPOB', jenis: 'Pekeliling Perkhidmatan', prioriti: 'Sederhana', status: 'susulan', bahagian: 'Sektor Komoditi' },
    { id: 'SM2026-0225', rujukan: 'JPM/10-1/7 (15)', tarikh: '2026-05-22', perkara: 'Jemputan mesyuarat penyelarasan dasar komoditi', pengirim: 'Jabatan Perdana Menteri', jenis: 'Notis Mesyuarat', prioriti: 'Tinggi', status: 'selesai', bahagian: 'BPM' },
    { id: 'SM2026-0224', rujukan: 'MOF/SUL/50-1/3', tarikh: '2026-05-20', perkara: 'Pengesahan peruntukan tambahan perbelanjaan modal', pengirim: 'Kementerian Kewangan', jenis: 'Surat Rasmi', prioriti: 'Tinggi', status: 'selesai', bahagian: 'BPM' },
  ],
  staffPS: [
    { name: 'Roslan bin Hamzah', jawatan: 'Setiausaha Pejabat KSU', bahagian: 'BPM' },
    { name: 'Datin Mariam binti Sallehuddin', jawatan: 'PA KSU', bahagian: 'BPM' },
    { name: 'Siti Nurhaliza binti Omar', jawatan: 'Pegawai Arkib & Rekod', bahagian: 'BPM' },
    { name: 'Cik Aiman binti Razali', jawatan: 'PA Bahagian', bahagian: 'BKPP' },
  ],
  chipForSurat(status) {
    return {
      didaftar:  ['chip-baharu', 'Didaftar'],
      diedar:    ['chip-baharu', 'Diedar'],
      diterima:  ['chip-menunggu', 'Diterima'],
      tindakan:  ['chip-menunggu', 'Dalam Tindakan'],
      susulan:   ['chip-kritikal', 'Memerlukan Susulan'],
      selesai:   ['chip-diluluskan', 'Selesai'],
      diarkib:   ['chip-draf', 'Diarkib'],
    }[status];
  },

  /* ALP data. PRD sec 17.5 */
  agensi: [
    { kod: 'LGM',   nama: 'Lembaga Getah Malaysia',           akta: 'Akta Lembaga Getah Malaysia 1996' },
    { kod: 'MPOB',  nama: 'Lembaga Minyak Sawit Malaysia',     akta: 'Akta Lembaga Minyak Sawit Malaysia 1998' },
    { kod: 'FELDA', nama: 'Lembaga Kemajuan Tanah Persekutuan', akta: 'Akta Lembaga Kemajuan Tanah Persekutuan 1956' },
    { kod: 'LPP',   nama: 'Lembaga Pertubuhan Peladang',        akta: 'Akta Lembaga Pertubuhan Peladang 1973' },
    { kod: 'RISDA', nama: 'Pihak Berkuasa Kemajuan Pekebun Kecil Perusahaan Getah', akta: 'Akta RISDA 1972' },
    { kod: 'MARDI', nama: 'Institut Penyelidikan dan Kemajuan Pertanian Malaysia', akta: 'Akta MARDI 1969' },
  ],
  jawatan: ['Pengerusi', 'Timbalan Pengerusi', 'Ahli Lembaga', 'Pengarah Urusan', 'Ahli Tetap', 'Ahli Ganti'],
  calon: [
    { id: 'C001', nama: 'Tan Sri Dr. Ahmad bin Daud',       no: '600412-08-5421', umur: 65, kelayakan: 'PhD Ekonomi (Cambridge)' },
    { id: 'C002', nama: 'Datuk Seri Norizan binti Hassan',  no: '630815-10-2018', umur: 62, kelayakan: 'MBA (INSEAD)' },
    { id: 'C003', nama: 'Dato Lim Beng Hock',                no: '590302-07-5512', umur: 67, kelayakan: 'Sarjana Pertanian (UPM)' },
    { id: 'C004', nama: 'Dr. Kavitha a/p Krishnan',          no: '710920-14-3204', umur: 54, kelayakan: 'PhD Bioteknologi (USM)' },
    { id: 'C005', nama: 'En. Mohd Faridz bin Yusoff',        no: '750228-04-5301', umur: 51, kelayakan: 'Sarjana Pengurusan (UM)' },
  ],
  pencalonan: [
    { id: 'PNC2026-018', calon: 'Tan Sri Dr. Ahmad bin Daud',      agensi: 'MPOB',  jawatan: 'Pengerusi',        tempoh: '3 tahun', mula: '2026-07-01', tamat: '2029-06-30', status: 'menunggu_kelulusan' },
    { id: 'PNC2026-017', calon: 'Datuk Seri Norizan binti Hassan', agensi: 'FELDA', jawatan: 'Timbalan Pengerusi', tempoh: '3 tahun', mula: '2026-06-15', tamat: '2029-06-14', status: 'menunggu_kelulusan' },
    { id: 'PNC2026-016', calon: 'Dr. Kavitha a/p Krishnan',        agensi: 'MARDI', jawatan: 'Ahli Lembaga',     tempoh: '2 tahun', mula: '2026-05-01', tamat: '2028-04-30', status: 'diluluskan' },
    { id: 'PNC2026-015', calon: 'En. Mohd Faridz bin Yusoff',      agensi: 'LPP',   jawatan: 'Ahli Lembaga',     tempoh: '3 tahun', mula: '2026-04-15', tamat: '2029-04-14', status: 'aktif' },
    { id: 'PNC2026-014', calon: 'Dato Lim Beng Hock',              agensi: 'RISDA', jawatan: 'Pengarah Urusan',  tempoh: '2 tahun', mula: '2024-06-10', tamat: '2026-06-03', status: 'hampir_5' },
    { id: 'PNC2026-013', calon: 'Tan Sri Dr. Ahmad bin Daud',      agensi: 'LGM',   jawatan: 'Pengerusi',        tempoh: '3 tahun', mula: '2023-06-01', tamat: '2026-06-28', status: 'hampir_30' },
    { id: 'PNC2026-012', calon: 'Datuk Seri Norizan binti Hassan', agensi: 'MARDI', jawatan: 'Timbalan Pengerusi', tempoh: '3 tahun', mula: '2023-04-01', tamat: '2026-05-21', status: 'tamat' },
    { id: 'PNC2026-011', calon: 'En. Mohd Faridz bin Yusoff',      agensi: 'LGM',   jawatan: 'Ahli Ganti',       tempoh: '1 tahun', mula: '2026-03-10', tamat: '2027-03-09', status: 'draf' },
    { id: 'PNC2026-010', calon: 'Dr. Kavitha a/p Krishnan',        agensi: 'MPOB',  jawatan: 'Ahli Tetap',       tempoh: '3 tahun', mula: '2026-05-15', tamat: '2029-05-14', status: 'ditolak' },
    { id: 'PNC2026-009', calon: 'Dato Lim Beng Hock',              agensi: 'FELDA', jawatan: 'Ahli Lembaga',     tempoh: '3 tahun', mula: '2026-06-01', tamat: '2029-05-31', status: 'menunggu_pengesahan' },
  ],
  chipForPenc(status) {
    return {
      draf:                 ['chip-draf', 'Draf'],
      menunggu_pengesahan:  ['chip-menunggu', 'Menunggu Pengesahan'],
      disahkan:             ['chip-diluluskan', 'Disahkan'],
      dipulangkan:          ['chip-ditolak', 'Dipulangkan'],
      menunggu_kelulusan:   ['chip-menunggu', 'Menunggu Kelulusan'],
      diluluskan:           ['chip-diluluskan', 'Diluluskan'],
      ditolak:              ['chip-ditolak', 'Ditolak'],
      aktif:                ['chip-diluluskan', 'Lantikan Aktif'],
      hampir_30:            ['chip-menunggu', 'Hampir Tamat (30 hari)'],
      hampir_5:             ['chip-kritikal', 'Hampir Tamat (5 hari)'],
      tamat:                ['chip-draf', 'Tamat Tempoh'],
      dibubar:              ['chip-draf', 'Dibubar'],
    }[status];
  },
};

