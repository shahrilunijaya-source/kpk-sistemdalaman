/* KPK prototype shell renderer + interactions.
   Reads <body data-page="..." data-role="..." data-title="..." data-sub="...">
   and injects topbar + side-rail + slide-over notification. */

(function () {
  const NAV = {
    // TK
    pemohon: {
      brand: 'Sistem Tempahan Kenderaan',
      system: 'tk',
      items: [
        { id: 'tk-02', href: 'tk-02-dashboard-pemohon.html', label: 'Dashboard', icon: '◫' },
        { id: 'tk-04', href: 'tk-04-borang-tempahan.html', label: 'Tempah Baharu', icon: '+' },
        { id: 'tk-05', href: 'tk-05-senarai-tempahan.html', label: 'Tempahan Saya', icon: '≡' },
      ],
    },
    pengurus: {
      brand: 'Sistem Tempahan Kenderaan',
      system: 'tk',
      items: [
        { id: 'tk-03', href: 'tk-03-dashboard-pengurus.html', label: 'Dashboard', icon: '◫' },
        { id: 'tk-08', href: 'tk-08-kelulusan-inbox.html', label: 'Kelulusan', icon: '✓', badge: 4 },
        { id: 'tk-07', href: 'tk-07-kalendar.html', label: 'Kalendar', icon: '▦' },
        { id: 'tk-09', href: 'tk-09-pengurusan-kenderaan.html', label: 'Kenderaan', icon: '⛟' },
        { id: 'tk-11', href: 'tk-11-penugasan-pemandu.html', label: 'Penugasan Pemandu', icon: '◐' },
        { id: 'tk-13', href: 'tk-13-laporan.html', label: 'Laporan', icon: '▥' },
        { id: 'tk-14', href: 'tk-14-pengguna-peranan.html', label: 'Pengguna & Peranan', icon: '◉' },
      ],
    },
    pemandu: {
      brand: 'Sistem Tempahan Kenderaan',
      system: 'tk',
      items: [
        { id: 'tk-12', href: 'tk-12-tugasan-pemandu.html', label: 'Tugasan Saya', icon: '≡' },
      ],
    },
    // PS
    ps_pengguna: {
      brand: 'Sistem Pergerakan Surat',
      system: 'ps',
      items: [
        { id: 'ps-02', href: 'ps-02-dashboard.html', label: 'Dashboard', icon: '◫' },
        { id: 'ps-03', href: 'ps-03-daftar-masuk.html', label: 'Daftar Surat Masuk', icon: '✉' },
        { id: 'ps-04', href: 'ps-04-daftar-keluar.html', label: 'Daftar Surat Keluar', icon: '✐' },
        { id: 'ps-05', href: 'ps-05-inbox-bahagian.html', label: 'Inbox Bahagian', icon: '≡', badge: 6 },
        { id: 'ps-10', href: 'ps-10-carian-lanjutan.html', label: 'Carian Lanjutan', icon: '⚲' },
        { id: 'ps-12', href: 'ps-12-arkib-rekod.html', label: 'Arkib Rekod', icon: '■' },
      ],
    },
    ps_pengurus: {
      brand: 'Sistem Pergerakan Surat',
      system: 'ps',
      items: [
        { id: 'ps-02', href: 'ps-02-dashboard.html', label: 'Dashboard', icon: '◫' },
        { id: 'ps-05', href: 'ps-05-inbox-bahagian.html', label: 'Inbox Bahagian', icon: '≡' },
        { id: 'ps-11', href: 'ps-11-audit-trail.html', label: 'Audit Trail', icon: '▤' },
        { id: 'ps-12', href: 'ps-12-arkib-rekod.html', label: 'Arkib Rekod', icon: '■' },
        { id: 'ps-13', href: 'ps-13-laporan.html', label: 'Laporan', icon: '▥' },
        { id: 'ps-14', href: 'ps-14-pentadbiran.html', label: 'Pentadbiran', icon: '◉' },
      ],
    },
    // ALP
    alp_penyedia: {
      brand: 'Sistem Ahli Lembaga Pengarah',
      system: 'alp',
      items: [
        { id: 'alp-02', href: 'alp-02-dashboard-penyedia.html', label: 'Dashboard', icon: '◫' },
        { id: 'alp-10', href: 'alp-10-jawatan-kosong.html', label: 'Jawatan Kosong', icon: '⚬', badge: 3 },
        { id: 'alp-06', href: 'alp-06-wizard-pencalonan.html', label: 'Mulakan Pencalonan', icon: '+' },
        { id: 'alp-05', href: 'alp-05-profil-calon.html', label: 'Profil Calon', icon: '○' },
        { id: 'alp-04', href: 'alp-04-template-jawatan.html', label: 'Template Jawatan', icon: '□' },
        { id: 'alp-09', href: 'alp-09-tempoh-lantikan.html', label: 'Tempoh Lantikan', icon: '⧖' },
        { id: 'alp-11', href: 'alp-11-carta-hierarki.html', label: 'Carta Hierarki', icon: '▨' },
      ],
    },
    alp_pelulus: {
      brand: 'Sistem Ahli Lembaga Pengarah',
      system: 'alp',
      items: [
        { id: 'alp-03', href: 'alp-03-dashboard-pelulus.html', label: 'Dashboard', icon: '◫' },
        { id: 'alp-07', href: 'alp-07-kelulusan-inbox.html', label: 'Kelulusan Inbox', icon: '✓', badge: 8 },
        { id: 'alp-09', href: 'alp-09-tempoh-lantikan.html', label: 'Tempoh Lantikan', icon: '⧖' },
        { id: 'alp-12', href: 'alp-12-laporan.html', label: 'Laporan', icon: '▥' },
        { id: 'alp-13', href: 'alp-13-audit-log.html', label: 'Audit Log', icon: '▤' },
      ],
    },
  };

  const PERSONAS = {
    pemohon:      { name: 'Azman bin Ibrahim',         initials: 'AI', sub: 'Pemohon' },
    pengurus:     { name: 'Mariam binti Sallehuddin',  initials: 'MS', sub: 'Pengurus Sistem' },
    pemandu:      { name: 'Halim bin Saidin',          initials: 'HS', sub: 'Pemandu' },
    ps_pengguna:  { name: 'Roslan bin Hamzah',         initials: 'RH', sub: 'Setiausaha Pejabat' },
    ps_pengurus:  { name: 'Siti Nurhaliza binti Omar', initials: 'SN', sub: 'Pegawai Arkib & Rekod' },
    alp_penyedia: { name: 'Mohd Faridz bin Yusoff',    initials: 'MF', sub: 'Penyedia (Sektor Komoditi)' },
    alp_pelulus:  { name: 'Datuk Norizan binti Hassan', initials: 'NH', sub: 'Pelulus (KSU)' },
  };

  const SYS_ROLES = {
    tk: [
      { value: 'pemohon',  label: 'Demo: Pemohon (Azman)' },
      { value: 'pengurus', label: 'Demo: Pengurus (Mariam)' },
      { value: 'pemandu',  label: 'Demo: Pemandu (Halim)' },
    ],
    ps: [
      { value: 'ps_pengguna', label: 'Demo: Setiausaha Pejabat (Roslan)' },
      { value: 'ps_pengurus', label: 'Demo: Pegawai Arkib (Siti)' },
    ],
    alp: [
      { value: 'alp_penyedia', label: 'Demo: Penyedia (Faridz)' },
      { value: 'alp_pelulus',  label: 'Demo: Pelulus (Norizan)' },
    ],
  };

  const ROLE_HOME = {
    pemohon:      'tk-02-dashboard-pemohon.html',
    pengurus:     'tk-03-dashboard-pengurus.html',
    pemandu:      'tk-12-tugasan-pemandu.html',
    ps_pengguna:  'ps-02-dashboard.html',
    ps_pengurus:  'ps-13-laporan.html',
    alp_penyedia: 'alp-02-dashboard-penyedia.html',
    alp_pelulus:  'alp-03-dashboard-pelulus.html',
  };

  const SYS_HOME = {
    tk:  '../tk/tk-02-dashboard-pemohon.html',
    ps:  '../ps/ps-02-dashboard.html',
    alp: '../alp/alp-02-dashboard-penyedia.html',
    hub: '../index.html',
  };

  function el(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function renderShell() {
    const body = document.body;
    const page = body.dataset.page;
    const role = body.dataset.role || 'pemohon';
    const title = body.dataset.title || '';
    const sub = body.dataset.sub || '';

    if (!page) return;

    const navCfg = NAV[role] || NAV.pemohon;
    const persona = PERSONAS[role] || PERSONAS.pemohon;
    const sysCode = navCfg.system;
    const sysRoles = SYS_ROLES[sysCode] || SYS_ROLES.tk;
    const sysLabel = { tk: 'TK', ps: 'PS', alp: 'ALP' }[sysCode] || 'TK';

    const shell = el(`
      <div class="shell">
        <aside class="sidebar">
          <div class="brand">
            <img class="crest" src="../assets/jata.svg" alt="Jata Negara">
            <div class="name">${navCfg.brand}<small>Kementerian Perladangan dan Komoditi</small></div>
          </div>
          <nav>
            ${navCfg.items.map(n => `
              <a href="${n.href}" class="${n.id === page ? 'active' : ''}">
                <span class="icon" aria-hidden="true">${n.icon}</span>
                <span class="label">${n.label}</span>
                ${n.badge ? `<span class="badge">${n.badge}</span>` : ''}
              </a>`).join('')}
          </nav>
          <div class="sys-switch">
            <select onchange="window.__switchSys(this.value)">
              <option value="${sysCode}" selected>${navCfg.brand}</option>
              ${sysCode !== 'tk'  ? '<option value="tk">Sistem Tempahan Kenderaan</option>' : ''}
              ${sysCode !== 'ps'  ? '<option value="ps">Sistem Pergerakan Surat</option>' : ''}
              ${sysCode !== 'alp' ? '<option value="alp">Sistem Ahli Lembaga Pengarah</option>' : ''}
              <option value="hub">Hab Sistem</option>
            </select>
          </div>
        </aside>
        <header class="topbar">
          <div class="crumbs"><a href="../index.html">Hab</a><span class="sep">›</span><span>${sysLabel}</span><span class="sep">›</span><span class="last">${title}</span></div>
          <div class="search"><input placeholder="Cari..."/><span class="kbd">Ctrl+K</span></div>
          <div class="actions">
            <div class="role-switch">
              <select onchange="window.__setRole(this.value)">
                ${sysRoles.map(r => `<option value="${r.value}" ${r.value===role?'selected':''}>${r.label}</option>`).join('')}
              </select>
            </div>
            <button class="bell" aria-label="Notifikasi" onclick="window.__openNotif()">
              🔔<span class="badge">3</span>
            </button>
            <div class="avatar" title="${persona.name}">${persona.initials}</div>
          </div>
        </header>
        <main class="main">
          <div class="page-head">
            <div><h1>${title}</h1><div class="sub">${sub}</div></div>
            <div class="actions" id="page-actions"></div>
          </div>
          <div id="page-body"></div>
        </main>
      </div>
    `);

    const bodyContent = document.createElement('div');
    while (body.firstChild) bodyContent.appendChild(body.firstChild);
    body.appendChild(shell);
    const pageBody = shell.querySelector('#page-body');
    while (bodyContent.firstChild) pageBody.appendChild(bodyContent.firstChild);

    pageBody.querySelectorAll('[data-page-action]').forEach(node => {
      shell.querySelector('#page-actions').appendChild(node);
    });

    body.appendChild(buildNotif(sysCode));
    body.appendChild(el('<div class="slideover-backdrop" onclick="window.__closeNotif()"></div>'));
    body.appendChild(el('<div class="toast-wrap" id="toast-wrap"></div>'));
  }

  function buildNotif(sysCode) {
    const items = {
      tk: [
        { p: 'Tempahan #TK2026-0042 menunggu kelulusan anda.', t: '10 minit lalu', unread: true },
        { p: 'Kenderaan WPK 4521 K perlu servis dalam 7 hari.', t: '1 jam lalu', unread: true },
        { p: 'Laporan bulanan utiliti kenderaan tersedia.', t: '2 hari lalu', unread: false },
      ],
      ps: [
        { p: 'Surat baharu KPK/JPM/100-2/3 diedar ke BPM untuk tindakan.', t: '5 minit lalu', unread: true },
        { p: 'Surat KPK/MOF/50/2 menunggu tindakan > 3 hari.', t: '1 jam lalu', unread: true },
        { p: 'Audit log dieksport oleh Pengurus PS.', t: '3 hari lalu', unread: false },
      ],
      alp: [
        { p: 'KRITIKAL: Lantikan Tan Sri Ahmad tamat dalam 5 hari.', t: '30 minit lalu', unread: true },
        { p: 'Pencalonan PNC2026-018 menunggu kelulusan anda.', t: '2 jam lalu', unread: true },
        { p: '30 hari lagi: lantikan Dr. Kavitha akan tamat.', t: 'Semalam', unread: false },
      ],
    }[sysCode] || [];
    return el(`
      <aside class="slideover" id="notif-pane">
        <div class="head"><h3>Pusat Notifikasi</h3><button class="btn btn-ghost btn-sm" onclick="window.__closeNotif()">Tutup</button></div>
        <div class="body">
          <div class="group">
            <div class="group-title">Hari Ini</div>
            ${items.map(i => `<div class="notif ${i.unread?'unread':''}"><span class="dot" ${i.unread?'':'style="background:var(--n-300)"'}></span><div><p>${i.p}</p><time>${i.t}</time></div></div>`).join('')}
          </div>
        </div>
      </aside>
    `);
  }

  window.__openNotif = function () {
    document.getElementById('notif-pane').classList.add('open');
    document.querySelector('.slideover-backdrop').classList.add('open');
  };
  window.__closeNotif = function () {
    document.getElementById('notif-pane').classList.remove('open');
    document.querySelector('.slideover-backdrop').classList.remove('open');
  };
  window.__setRole = function (role) {
    const home = ROLE_HOME[role];
    if (!home) return;
    localStorage.setItem('kpk_role', role);
    location.href = home;
  };
  window.__switchSys = function (sys) {
    const dest = SYS_HOME[sys];
    if (dest) location.href = dest;
  };
  window.__toast = function (msg, kind) {
    kind = kind || 'success';
    const w = document.getElementById('toast-wrap');
    const t = el(`<div class="toast ${kind}">${msg}</div>`);
    w.appendChild(t);
    setTimeout(() => t.remove(), 4000);
  };
  window.__openModal = function (id) { document.getElementById(id).classList.add('open'); };
  window.__closeModal = function (id) { document.getElementById(id).classList.remove('open'); };

  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      const group = tab.closest('[data-tab-group]');
      group.querySelectorAll('[data-tab]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      group.parentElement.querySelectorAll('[data-tab-panel]').forEach(p => p.style.display = (p.dataset.tabPanel === target ? '' : 'none'));
    }
  });

  document.addEventListener('DOMContentLoaded', renderShell);
})();
