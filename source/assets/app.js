/* KPK prototype shell renderer + interactions.
   Reads <body data-page="tk-02" data-role="pemohon" data-title="..." data-sub="...">
   and injects topbar + side-rail + slide-over notification. */

(function () {
  const NAV = {
    pemohon: [
      { id: 'tk-02', href: 'tk-02-dashboard-pemohon.html', label: 'Dashboard', icon: '◫' },
      { id: 'tk-04', href: 'tk-04-borang-tempahan.html', label: 'Tempah Baharu', icon: '+' },
      { id: 'tk-05', href: 'tk-05-senarai-tempahan.html', label: 'Tempahan Saya', icon: '≡' },
    ],
    pengurus: [
      { id: 'tk-03', href: 'tk-03-dashboard-pengurus.html', label: 'Dashboard', icon: '◫' },
      { id: 'tk-08', href: 'tk-08-kelulusan-inbox.html', label: 'Kelulusan', icon: '✓', badge: 4 },
      { id: 'tk-07', href: 'tk-07-kalendar.html', label: 'Kalendar', icon: '▦' },
      { id: 'tk-09', href: 'tk-09-pengurusan-kenderaan.html', label: 'Kenderaan', icon: '⛟' },
      { id: 'tk-11', href: 'tk-11-penugasan-pemandu.html', label: 'Penugasan Pemandu', icon: '◐' },
      { id: 'tk-13', href: 'tk-13-laporan.html', label: 'Laporan', icon: '▥' },
      { id: 'tk-14', href: 'tk-14-pengguna-peranan.html', label: 'Pengguna & Peranan', icon: '◉' },
    ],
    pemandu: [
      { id: 'tk-12', href: 'tk-12-tugasan-pemandu.html', label: 'Tugasan Saya', icon: '≡' },
    ],
  };

  const PERSONAS = {
    pemohon:  { name: 'Azman bin Ibrahim',   initials: 'AI', sub: 'Pemohon' },
    pengurus: { name: 'Mariam binti Sallehuddin', initials: 'MS', sub: 'Pengurus Sistem' },
    pemandu:  { name: 'Halim bin Saidin',    initials: 'HS', sub: 'Pemandu' },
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

    if (!page) return; // login/mfa/hub pages opt out

    const nav = NAV[role] || [];
    const persona = PERSONAS[role];

    const shell = el(`
      <div class="shell">
        <aside class="sidebar">
          <div class="brand">
            <span class="crest">KPK</span>
            <div class="name">Sistem Tempahan Kenderaan<small>Bahagian Pengurusan Maklumat</small></div>
          </div>
          <nav>
            ${nav.map(n => `
              <a href="${n.href}" class="${n.id === page ? 'active' : ''}">
                <span class="icon" aria-hidden="true">${n.icon}</span>
                <span class="label">${n.label}</span>
                ${n.badge ? `<span class="badge">${n.badge}</span>` : ''}
              </a>`).join('')}
          </nav>
          <div class="sys-switch">
            <select onchange="if(this.value==='hub') location.href='../index.html';">
              <option value="tk" selected>Sistem Tempahan Kenderaan</option>
              <option disabled>Sistem Pergerakan Surat (Akan Datang)</option>
              <option disabled>Sistem Ahli Lembaga Pengarah (Akan Datang)</option>
              <option value="hub">Hab Sistem</option>
            </select>
          </div>
        </aside>
        <header class="topbar">
          <div class="crumbs"><a href="../index.html">Hab</a><span class="sep">›</span><span>TK</span><span class="sep">›</span><span class="last">${title}</span></div>
          <div class="search"><input placeholder="Cari..."/><span class="kbd">Ctrl+K</span></div>
          <div class="actions">
            <div class="role-switch">
              <select onchange="window.__setRole(this.value)">
                <option value="pemohon"  ${role==='pemohon' ?'selected':''}>Demo: Pemohon</option>
                <option value="pengurus" ${role==='pengurus'?'selected':''}>Demo: Pengurus</option>
                <option value="pemandu"  ${role==='pemandu' ?'selected':''}>Demo: Pemandu</option>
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

    // Move existing body contents into #page-body
    const bodyContent = document.createElement('div');
    while (body.firstChild) bodyContent.appendChild(body.firstChild);
    body.appendChild(shell);
    const pageBody = shell.querySelector('#page-body');
    while (bodyContent.firstChild) pageBody.appendChild(bodyContent.firstChild);

    // Hoist any [data-page-action] elements into the page-actions slot
    pageBody.querySelectorAll('[data-page-action]').forEach(node => {
      shell.querySelector('#page-actions').appendChild(node);
    });

    // Append slide-over
    body.appendChild(buildNotif());
    body.appendChild(el('<div class="slideover-backdrop" onclick="window.__closeNotif()"></div>'));
    body.appendChild(el('<div class="toast-wrap" id="toast-wrap"></div>'));
  }

  function buildNotif() {
    return el(`
      <aside class="slideover" id="notif-pane">
        <div class="head"><h3>Pusat Notifikasi</h3><button class="btn btn-ghost btn-sm" onclick="window.__closeNotif()">Tutup</button></div>
        <div class="body">
          <div class="group">
            <div class="group-title">Hari Ini</div>
            <div class="notif unread"><span class="dot"></span><div><p>Tempahan #TK2026-0042 menunggu kelulusan anda.</p><time>10 minit lalu</time></div></div>
            <div class="notif unread"><span class="dot"></span><div><p>Kenderaan WPK 4521 K perlu servis dalam 7 hari.</p><time>1 jam lalu</time></div></div>
          </div>
          <div class="group">
            <div class="group-title">Minggu Ini</div>
            <div class="notif"><span class="dot" style="background:var(--n-300)"></span><div><p>Laporan bulanan utiliti kenderaan tersedia.</p><time>2 hari lalu</time></div></div>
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
    const map = { pemohon: 'tk-02-dashboard-pemohon.html', pengurus: 'tk-03-dashboard-pengurus.html', pemandu: 'tk-12-tugasan-pemandu.html' };
    location.href = map[role];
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

  // Tab strip helper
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
