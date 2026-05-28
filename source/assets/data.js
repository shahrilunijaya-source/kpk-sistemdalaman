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
  }
};
