(() => {
  const DB_KEY = 'ipas_smkn4_db_v1';
  const SESSION_KEY = 'ipas_smkn4_session_v1';

  // Real themed images with clean SVG fallback if offline
  const GAME_THEMES = {
    sampah: {
      label: 'Pengelolaan Sampah & Daur Ulang',
      items: [
        {
          id: 'plastik',
          title: 'Botol Plastik',
          category: 'Anorganik',
          img: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=400&q=80',
          color: '#0284c7',
          emoji: '🧴'
        },
        {
          id: 'organik',
          title: 'Sisa Sayur & Buah',
          category: 'Organik',
          img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
          color: '#16a34a',
          emoji: '🍌'
        },
        {
          id: 'kaleng',
          title: 'Kaleng Bekas',
          category: 'Logam / Daur Ulang',
          img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80',
          color: '#d97706',
          emoji: '🥫'
        },
        {
          id: 'kertas',
          title: 'Kertas & Kardus',
          category: 'Daur Ulang',
          img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80',
          color: '#0f766e',
          emoji: '📦'
        },
        {
          id: 'b3',
          title: 'Baterai Bekas',
          category: 'Limbah B3',
          img: 'https://images.unsplash.com/photo-1619641805634-b867f535071c?auto=format&fit=crop&w=400&q=80',
          color: '#dc2626',
          emoji: '🔋'
        },
        {
          id: 'kaca',
          title: 'Botol Kaca',
          category: 'Anorganik',
          img: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=400&q=80',
          color: '#0d9488',
          emoji: '🍾'
        }
      ]
    },
    energi: {
      label: 'Energi & Perubahannya',
      items: [
        {
          id: 'surya',
          title: 'Panel Surya',
          category: 'Energi Matahari',
          img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80',
          color: '#eab308',
          emoji: '☀️'
        },
        {
          id: 'angin',
          title: 'Turbin Angin',
          category: 'Energi Angin',
          img: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=400&q=80',
          color: '#0284c7',
          emoji: '🌬️'
        },
        {
          id: 'air',
          title: 'PLTA Bendungan',
          category: 'Energi Air',
          img: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?auto=format&fit=crop&w=400&q=80',
          color: '#0f766e',
          emoji: '💧'
        },
        {
          id: 'listrik',
          title: 'Lampu Hemat Energi',
          category: 'Energi Listrik',
          img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=400&q=80',
          color: '#d97706',
          emoji: '💡'
        },
        {
          id: 'panasbumi',
          title: 'Panas Bumi',
          category: 'Geotermal',
          img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80',
          color: '#dc2626',
          emoji: '🌋'
        },
        {
          id: 'biomassa',
          title: 'Biomassa',
          category: 'Energi Hayati',
          img: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=400&q=80',
          color: '#16a34a',
          emoji: '🌿'
        }
      ]
    },
    ekosistem: {
      label: 'Ekosistem & Lingkungan',
      items: [
        {
          id: 'hutan',
          title: 'Hutan Tropis',
          category: 'Produsen',
          img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=80',
          color: '#16a34a',
          emoji: '🌳'
        },
        {
          id: 'sungai',
          title: 'Ekosistem Sungai',
          category: 'Air Tawar',
          img: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=400&q=80',
          color: '#0284c7',
          emoji: '🏞️'
        },
        {
          id: 'terumbu',
          title: 'Terumbu Karang',
          category: 'Ekosistem Laut',
          img: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=400&q=80',
          color: '#0d9488',
          emoji: '🐠'
        },
        {
          id: 'lebah',
          title: 'Lebah Penyerbuk',
          category: 'Konsumen',
          img: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=400&q=80',
          color: '#eab308',
          emoji: '🐝'
        },
        {
          id: 'jamur',
          title: 'Jamur Pengurai',
          category: 'Dekomposer',
          img: 'https://images.unsplash.com/photo-1504198266287-1659872e6590?auto=format&fit=crop&w=400&q=80',
          color: '#d97706',
          emoji: '🍄'
        },
        {
          id: 'mangrove',
          title: 'Hutan Mangrove',
          category: 'Pesisir',
          img: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=400&q=80',
          color: '#0f766e',
          emoji: '🌱'
        }
      ]
    }
  };

  function getActiveDeckItems(db) {
    if (db.game && Array.isArray(db.game.deckItems) && db.game.deckItems.length > 0) {
      return db.game.deckItems;
    }
    return GAME_THEMES.sampah.items;
  }

  const QUIZ_THEMES = {
    sampah: [
      { q: 'Sampah botol plastik dan kaleng bekas termasuk ke dalam jenis sampah...', options: ['Organik', 'Anorganik', 'Limbah B3', 'Kompos'], answer: 1 },
      { q: 'Baterai bekas dan lampu neon rusak termasuk kategori limbah...', options: ['Organik', 'Daur Ulang Kertas', 'Limbah B3 (Berbahaya & Beracun)', 'Sampah Basah'], answer: 2 },
      { q: 'Sisa sayuran dan buah dari kantin sekolah paling tepat diolah menjadi...', options: ['Pupuk Kompos', 'Briket Plastik', 'Limbah B3', 'Kaca Daur Ulang'], answer: 0 },
      { q: 'Prinsip 3R dalam pengelolaan sampah terdiri dari...', options: ['Read, Write, Run', 'Reduce, Reuse, Recycle', 'Remove, Return, Repair', 'React, Reuse, Reduce'], answer: 1 },
      { q: 'Contoh tindakan Reuse (menggunakan kembali) adalah...', options: ['Membakar sampah plastik', 'Menggunakan botol minum isi ulang', 'Membuang sampah ke sungai', 'Menimbun kaleng di tanah'], answer: 1 },
      { q: 'Warna tempat sampah yang umum digunakan untuk sampah organik adalah...', options: ['Merah', 'Kuning', 'Hijau', 'Biru'], answer: 2 }
    ],
    energi: [
      { q: 'Panel surya mengubah energi cahaya matahari menjadi energi...', options: ['Gerak', 'Listrik', 'Bunyi', 'Kimia'], answer: 1 },
      { q: 'Sumber energi terbarukan yang memanfaatkan aliran air bendungan adalah...', options: ['PLTU', 'PLTA', 'PLTD', 'PLTN'], answer: 1 },
      { q: 'Energi yang tersimpan dalam bahan bakar fosil dan makanan adalah energi...', options: ['Kimia', 'Kinetik', 'Potensial Gravitasi', 'Nuklir'], answer: 0 },
      { q: 'Turbin angin menghasilkan listrik dengan memanfaatkan energi...', options: ['Panas Bumi', 'Kinetik Angin', 'Pasang Surut', 'Biomassa'], answer: 1 },
      { q: 'Contoh perubahan energi listrik menjadi energi cahaya dan kalor terjadi pada...', options: ['Kipas angin', 'Lampu pijar', 'Blender', 'Setrika'], answer: 1 },
      { q: 'Energi panas bumi yang dimanfaatkan untuk pembangkit listrik disebut...', options: ['Biomassa', 'Geotermal', 'Hidroelektrik', 'Solar Thermal'], answer: 1 }
    ],
    ekosistem: [
      { q: 'Dalam rantai makanan, tumbuhan hijau berperan sebagai...', options: ['Konsumen I', 'Produsen', 'Dekomposer', 'Predator'], answer: 1 },
      { q: 'Jamur dan bakteri yang menguraikan sisa makhluk hidup disebut...', options: ['Produsen', 'Konsumen II', 'Dekomposer (Pengurai)', 'Herbivora'], answer: 2 },
      { q: 'Hutan mangrove di daerah pesisir berfungsi penting untuk...', options: ['Mencegah abrasi pantai', 'Menambah polusi udara', 'Mengeringkan air laut', 'Mengurangi oksigen'], answer: 0 },
      { q: 'Hubungan saling menguntungkan antara lebah dan bunga disebut simbiosis...', options: ['Parasitisme', 'Komensalisme', 'Mutualisme', 'Netralisme'], answer: 2 },
      { q: 'Komponen abiotik dalam ekosistem sungai meliputi...', options: ['Ikan dan lumut', 'Air, batu, dan cahaya matahari', 'Katak dan serangga', 'Teratai dan eceng gondok'], answer: 1 },
      { q: 'Terumbu karang merupakan ekosistem penting yang berada di...', options: ['Pegunungan', 'Laut dangkal', 'Gurun pasir', 'Rawa gambut'], answer: 1 }
    ]
  };

  function createFallbackSvg(item) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="220" viewBox="0 0 300 220">
      <rect width="300" height="220" fill="${item.color}18"/>
      <circle cx="150" cy="100" r="54" fill="${item.color}30"/>
      <text x="150" y="118" font-size="52" text-anchor="middle">${item.emoji}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function getDefaultDB() {
    return {
      users: [
        { username: 'guru', password: '123', name: 'Ibu Sari (Guru IPAS)', role: 'guru' },
        { username: 'guru1', password: 'guru123', name: 'Pak Budi (Guru IPAS)', role: 'guru' },
        { username: 'siswa1', password: 'siswa123', name: 'Andi Pratama', role: 'siswa' },
        { username: 'siswa2', password: 'siswa123', name: 'Siti Rahma', role: 'siswa' },
        { username: 'siswa3', password: 'siswa123', name: 'Bima Sakti', role: 'siswa' }
      ],
      tasks: [
        {
          id: 't1',
          title: 'Observasi Pemilahan Sampah di Lingkungan Sekolah',
          topic: 'Pengelolaan Sampah & Daur Ulang',
          deadline: '2026-12-15',
          desc: 'Amati jenis sampah organik, anorganik, dan B3 di area SMKN 4, lalu tuliskan solusi pengelolaannya.',
          createdAt: Date.now() - 86400000
        }
      ],
      submissions: [
        {
          id: 's1',
          taskId: 't1',
          username: 'siswa1',
          studentName: 'Andi Pratama',
          answer: 'Sampah organik dari kantin dapat dijadikan kompos, sedangkan botol plastik dikumpulkan ke bank sampah.',
          submittedAt: Date.now() - 3600000,
          grade: 90,
          feedback: 'Analisis sangat baik dan relevan.'
        }
      ],
      game: {
        status: 'waiting', // 'waiting' | 'playing' | 'finished'
        gameType: 'pairs', // 'pairs' | 'quiz'
        sessionId: 1,
        startedAt: null,
        themeLabel: GAME_THEMES.sampah.label,
        deckItems: GAME_THEMES.sampah.items,
        quizItems: QUIZ_THEMES.sampah,
        players: {}
      }
    };
  }

  // Ensure demo guru/guru123 also works
  function loadDB() {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const db = getDefaultDB();
      db.users[0].password = 'guru123';
      saveDB(db);
      return db;
    }
    try {
      return JSON.parse(raw);
    } catch {
      const db = getDefaultDB();
      db.users[0].password = 'guru123';
      saveDB(db);
      return db;
    }
  }

  function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  function getSession() {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  function setSession(user) {
    if (user) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }

  // Toast helper
  function showToast(msg, type = 'success') {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  // State for local Pairs Game
  let selectedRole = 'siswa';
  let currentTab = '';
  let localGameSessionId = null;
  let cards = [];
  let flippedIndices = [];
  let matchedIds = new Set();
  let moves = 0;
  let isLocked = false;
  let timerInterval = null;
  let localStartTime = null;

  // DOM Elements
  const loginView = document.getElementById('login-view');
  const mainShell = document.getElementById('main-shell');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const roleTabs = document.querySelectorAll('.role-tab');

  // Role tab switching on login
  roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      roleTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      selectedRole = tab.dataset.role;
      loginError.classList.add('hidden');
    });
  });

  // Login submit
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const db = loadDB();

    const user = db.users.find(
      u => u.username.toLowerCase() === username.toLowerCase() && u.password === password && u.role === selectedRole
    );

    if (!user) {
      loginError.textContent = `Username atau password ${selectedRole} salah.`;
      loginError.classList.remove('hidden');
      return;
    }

    setSession({ username: user.username, name: user.name, role: user.role });

    // If student logs in, register them in the game waiting room if not already present
    if (user.role === 'siswa') {
      registerStudentInGame(user);
    }

    showToast(`Selamat datang, ${user.name}!`);
    renderApp();
  });

  // Logout
  document.getElementById('logout-btn').addEventListener('click', () => {
    clearInterval(timerInterval);
    setSession(null);
    localGameSessionId = null;
    renderApp();
  });

  function registerStudentInGame(user) {
    const db = loadDB();
    if (!db.game.players[user.username]) {
      db.game.players[user.username] = {
        username: user.username,
        name: user.name,
        status: db.game.status === 'playing' ? 'playing' : 'waiting',
        pairsFound: 0,
        moves: 0,
        score: 0,
        finishedAt: null,
        durationSec: null
      };
      saveDB(db);
    }
  }

  function renderApp() {
    const session = getSession();
    if (!session) {
      loginView.classList.remove('hidden');
      mainShell.classList.add('hidden');
      return;
    }

    loginView.classList.add('hidden');
    mainShell.classList.remove('hidden');

    document.getElementById('user-display-name').textContent = session.name;
    document.getElementById('user-avatar').textContent = session.name.charAt(0).toUpperCase();
    document.getElementById('user-role-tag').textContent = session.role === 'guru' ? 'Guru IPAS' : 'Siswa SMK';
    document.getElementById('user-role-label').textContent =
      session.role === 'guru' ? 'Dashboard Guru — IPAS SMKN 4' : 'Halaman Siswa — IPAS SMKN 4';

    const guruView = document.getElementById('guru-view');
    const siswaView = document.getElementById('siswa-view');
    const nav = document.getElementById('topbar-nav');

    if (session.role === 'guru') {
      guruView.classList.remove('hidden');
      siswaView.classList.add('hidden');
      if (!currentTab || !currentTab.startsWith('guru-')) {
        currentTab = 'guru-tab-tugas';
      }
      nav.innerHTML = `
        <button class="nav-btn ${currentTab === 'guru-tab-tugas' ? 'active' : ''}" data-target="guru-tab-tugas">Tugas &amp; Penilaian</button>
        <button class="nav-btn ${currentTab === 'guru-tab-game' ? 'active' : ''}" data-target="guru-tab-game">Pantau Game Pairs</button>
      `;
    } else {
      siswaView.classList.remove('hidden');
      guruView.classList.add('hidden');
      if (!currentTab || !currentTab.startsWith('siswa-')) {
        currentTab = 'siswa-tab-game';
      }
      nav.innerHTML = `
        <button class="nav-btn ${currentTab === 'siswa-tab-game' ? 'active' : ''}" data-target="siswa-tab-game">Game Pairs Sampah</button>
        <button class="nav-btn ${currentTab === 'siswa-tab-tugas' ? 'active' : ''}" data-target="siswa-tab-tugas">Tugas IPAS</button>
      `;
    }

    nav.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.target;
        renderApp();
      });
    });

    // Show active tab panel
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
    const activePanel = document.getElementById(currentTab);
    if (activePanel) activePanel.classList.remove('hidden');

    if (session.role === 'guru') {
      renderGuruTasks();
      renderGuruGameMonitor();
    } else {
      registerStudentInGame(session);
      renderSiswaTasks(session);
      syncSiswaGameView(session);
    }
  }

  // ==================== GURU: TASKS & GRADING ====================
  document.getElementById('add-task-form').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('task-title').value.trim();
    const topic = document.getElementById('task-topic').value;
    const deadline = document.getElementById('task-deadline').value;
    const desc = document.getElementById('task-desc').value.trim();

    if (!title || !deadline || !desc) return;

    const db = loadDB();
    db.tasks.unshift({
      id: 't_' + Date.now(),
      title,
      topic,
      deadline,
      desc,
      createdAt: Date.now()
    });
    saveDB(db);
    e.target.reset();
    showToast('Tugas baru berhasil diterbitkan!');
    renderGuruTasks();
  });

  function renderGuruTasks() {
    const db = loadDB();
    const list = document.getElementById('guru-task-list');
    document.getElementById('guru-task-count').textContent = `${db.tasks.length} Tugas`;

    if (db.tasks.length === 0) {
      list.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">Belum ada tugas yang dibuat.</p>';
      return;
    }

    list.innerHTML = db.tasks
      .map(task => {
        const subs = db.submissions.filter(s => s.taskId === task.id);
        const subsHtml =
          subs.length === 0
            ? '<p style="font-size:0.8rem; color:var(--text-muted);">Belum ada siswa yang mengumpulkan.</p>'
            : subs
                .map(
                  s => `
              <div class="submission-row">
                <div class="submission-header">
                  <strong>${escapeHtml(s.studentName)}</strong>
                  <span class="badge ${s.grade !== null && s.grade !== undefined ? 'badge-accent' : ''}">
                    ${s.grade !== null && s.grade !== undefined ? `Nilai: ${s.grade}` : 'Belum Dinilai'}
                  </span>
                </div>
                <div style="font-size:0.84rem; color:var(--text);">${escapeHtml(s.answer)}</div>
                <div class="grade-controls">
                  <input type="number" min="0" max="100" placeholder="Nilai" value="${s.grade ?? ''}" id="grade-val-${s.id}" />
                  <input type="text" placeholder="Catatan / feedback guru" value="${escapeHtml(s.feedback || '')}" id="grade-fb-${s.id}" />
                  <button type="button" class="btn btn-primary btn-sm" onclick="window.saveGrade('${s.id}')">Simpan Nilai</button>
                </div>
              </div>
            `
                )
                .join('');

        return `
          <div class="task-item">
            <div class="task-item-top">
              <div class="task-title">${escapeHtml(task.title)}</div>
              <span class="badge">${escapeHtml(task.topic)}</span>
            </div>
            <div class="task-meta">Batas waktu: ${task.deadline} • ${subs.length} pengumpulan</div>
            <div class="task-desc">${escapeHtml(task.desc)}</div>
            <div class="submissions-box">
              <strong style="font-size:0.82rem;">Pengumpulan Siswa:</strong>
              ${subsHtml}
            </div>
          </div>
        `;
      })
      .join('');
  }

  window.saveGrade = function (subId) {
    const valEl = document.getElementById(`grade-val-${subId}`);
    const fbEl = document.getElementById(`grade-fb-${subId}`);
    const grade = Number(valEl.value);
    if (isNaN(grade) || grade < 0 || grade > 100 || valEl.value === '') {
      showToast('Masukkan nilai antara 0 - 100', 'error');
      return;
    }
    const db = loadDB();
    const sub = db.submissions.find(s => s.id === subId);
    if (sub) {
      sub.grade = grade;
      sub.feedback = fbEl.value.trim();
      saveDB(db);
      showToast(`Nilai untuk ${sub.studentName} disimpan!`);
      renderGuruTasks();
    }
  };

  // ==================== SISWA: TASKS ====================
  function renderSiswaTasks(session) {
    const db = loadDB();
    const container = document.getElementById('siswa-task-list');

    if (db.tasks.length === 0) {
      container.innerHTML = '<div class="card"><p>Belum ada tugas dari guru.</p></div>';
      return;
    }

    container.innerHTML = db.tasks
      .map(task => {
        const mySub = db.submissions.find(s => s.taskId === task.id && s.username === session.username);
        return `
          <div class="card">
            <div class="task-item-top">
              <div class="task-title">${escapeHtml(task.title)}</div>
              <span class="badge">${escapeHtml(task.topic)}</span>
            </div>
            <div class="task-meta">Batas waktu: ${task.deadline}</div>
            <p class="task-desc">${escapeHtml(task.desc)}</p>
            ${
              mySub
                ? `
              <div class="submission-row" style="background: var(--surface-alt);">
                <div class="submission-header">
                  <span style="color: var(--success); font-weight:700;">✓ Sudah Dikumpulkan</span>
                  <span class="badge badge-accent">${mySub.grade !== null && mySub.grade !== undefined ? `Nilai: ${mySub.grade}/100` : 'Menunggu Penilaian'}</span>
                </div>
                <div style="font-size:0.84rem;"><strong>Jawaban Anda:</strong> ${escapeHtml(mySub.answer)}</div>
                ${mySub.feedback ? `<div style="font-size:0.82rem; color:var(--primary);"><strong>Catatan Guru:</strong> ${escapeHtml(mySub.feedback)}</div>` : ''}
              </div>
            `
                : `
              <form onsubmit="window.submitTask(event, '${task.id}')">
                <div class="form-group">
                  <label>Jawaban / Ringkasan Tugas</label>
                  <textarea id="ans-${task.id}" rows="3" placeholder="Tulis jawaban tugas IPAS Anda di sini..." required></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-sm">Kirim Tugas</button>
              </form>
            `
            }
          </div>
        `;
      })
      .join('');
  }

  window.submitTask = function (e, taskId) {
    e.preventDefault();
    const session = getSession();
    const answer = document.getElementById(`ans-${taskId}`).value.trim();
    if (!answer) return;

    const db = loadDB();
    db.submissions.push({
      id: 'sub_' + Date.now(),
      taskId,
      username: session.username,
      studentName: session.name,
      answer,
      submittedAt: Date.now(),
      grade: null,
      feedback: ''
    });
    saveDB(db);
    showToast('Tugas berhasil dikirim!');
    renderSiswaTasks(session);
  };

  // ==================== GURU: GAME CONTROLS & MONITOR ====================
  document.getElementById('generate-game-form').addEventListener('submit', e => {
    e.preventDefault();
    const gameType = document.getElementById('gen-game-type').value;
    const themeKey = document.getElementById('gen-game-theme').value;
    const count = Number(document.getElementById('gen-game-pairs').value) || 6;
    const theme = GAME_THEMES[themeKey] || GAME_THEMES.sampah;

    const db = loadDB();
    db.game.status = 'waiting';
    db.game.gameType = gameType;
    db.game.sessionId += 1;
    db.game.startedAt = null;
    db.game.themeLabel = theme.label;

    if (gameType === 'pairs') {
      db.game.deckItems = [...theme.items].sort(() => Math.random() - 0.5).slice(0, count);
    } else {
      const qPool = QUIZ_THEMES[themeKey] || QUIZ_THEMES.sampah;
      db.game.quizItems = [...qPool].sort(() => Math.random() - 0.5).slice(0, count);
    }

    Object.values(db.game.players).forEach(p => {
      p.status = 'waiting';
      p.pairsFound = 0;
      p.moves = 0;
      p.score = 0;
      p.finishedAt = null;
      p.durationSec = null;
    });
    saveDB(db);
    showToast(`Game ${gameType === 'pairs' ? 'Pairs' : 'Kuis'} "${theme.label}" dibuat! Silakan edit jika perlu.`);
    renderGuruGameMonitor();

    // Arahkan langsung ke Editor Konten Game
    const editorEl = document.getElementById('guru-game-editor');
    if (editorEl) {
      editorEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  function renderGuruGameEditor() {
    const db = loadDB();
    const gameType = db.game.gameType || 'pairs';
    const editorList = document.getElementById('guru-editor-list');
    const typeBadge = document.getElementById('guru-editor-type-badge');
    if (!editorList || !typeBadge) return;

    typeBadge.textContent = gameType === 'pairs' ? 'Mode: Game Pairs' : 'Mode: Kuis Pilihan Ganda';

    if (gameType === 'pairs') {
      const items = getActiveDeckItems(db);
      editorList.innerHTML = items
        .map(
          (item, idx) => `
        <div class="submission-row">
          <div class="submission-header">
            <strong>Kartu #${idx + 1}</strong>
            <button type="button" class="btn btn-outline btn-sm" onclick="window.deleteEditorItem(${idx})">Hapus</button>
          </div>
          <div class="grade-controls">
            <input type="text" id="ed-title-${idx}" value="${escapeHtml(item.title)}" placeholder="Nama kartu" />
            <input type="text" id="ed-cat-${idx}" value="${escapeHtml(item.category)}" placeholder="Kategori" />
          </div>
        </div>
      `
        )
        .join('');
    } else {
      const qItems = db.game.quizItems || QUIZ_THEMES.sampah;
      editorList.innerHTML = qItems
        .map(
          (q, idx) => `
        <div class="submission-row">
          <div class="submission-header">
            <strong>Soal #${idx + 1}</strong>
            <button type="button" class="btn btn-outline btn-sm" onclick="window.deleteEditorItem(${idx})">Hapus</button>
          </div>
          <input type="text" id="ed-q-${idx}" value="${escapeHtml(q.q)}" placeholder="Pertanyaan" style="width:100%; margin-bottom:0.4rem;" />
          <div class="grade-controls">
            ${q.options
              .map(
                (opt, oIdx) => `
              <input type="text" id="ed-opt-${idx}-${oIdx}" value="${escapeHtml(opt)}" placeholder="Opsi ${oIdx + 1}" />
            `
              )
              .join('')}
            <select id="ed-ans-${idx}">
              ${q.options
                .map((_, oIdx) => `<option value="${oIdx}" ${q.answer === oIdx ? 'selected' : ''}>Kunci: Opsi ${oIdx + 1}</option>`)
                .join('')}
            </select>
          </div>
        </div>
      `
        )
        .join('');
    }
  }

  window.deleteEditorItem = function (idx) {
    const db = loadDB();
    if ((db.game.gameType || 'pairs') === 'pairs') {
      if (db.game.deckItems.length <= 2) {
        showToast('Minimal harus ada 2 pasang kartu.', 'error');
        return;
      }
      db.game.deckItems.splice(idx, 1);
    } else {
      if (db.game.quizItems.length <= 1) {
        showToast('Minimal harus ada 1 soal kuis.', 'error');
        return;
      }
      db.game.quizItems.splice(idx, 1);
    }
    saveDB(db);
    renderGuruGameEditor();
    renderGuruGameMonitor();
  };

  document.getElementById('guru-add-item-btn').addEventListener('click', () => {
    const db = loadDB();
    if ((db.game.gameType || 'pairs') === 'pairs') {
      db.game.deckItems.push({
        id: 'custom_' + Date.now(),
        title: 'Item Baru',
        category: 'IPAS',
        img: '',
        color: '#0f766e',
        emoji: '♻️'
      });
    } else {
      db.game.quizItems.push({
        q: 'Pertanyaan baru IPAS...',
        options: ['Pilihan A', 'Pilihan B', 'Pilihan C', 'Pilihan D'],
        answer: 0
      });
    }
    saveDB(db);
    renderGuruGameEditor();
  });

  document.getElementById('guru-save-editor-btn').addEventListener('click', () => {
    const db = loadDB();
    if ((db.game.gameType || 'pairs') === 'pairs') {
      db.game.deckItems = db.game.deckItems.map((item, idx) => ({
        ...item,
        title: document.getElementById(`ed-title-${idx}`)?.value.trim() || item.title,
        category: document.getElementById(`ed-cat-${idx}`)?.value.trim() || item.category
      }));
    } else {
      db.game.quizItems = db.game.quizItems.map((q, idx) => ({
        q: document.getElementById(`ed-q-${idx}`)?.value.trim() || q.q,
        options: [0, 1, 2, 3].map(oIdx => document.getElementById(`ed-opt-${idx}-${oIdx}`)?.value.trim() || q.options[oIdx]),
        answer: Number(document.getElementById(`ed-ans-${idx}`)?.value ?? q.answer)
      }));
    }
    saveDB(db);
    showToast('Perubahan konten game berhasil disimpan!');
    renderGuruGameMonitor();
  });

  document.getElementById('guru-start-game-btn').addEventListener('click', () => {
    const db = loadDB();
    db.game.status = 'playing';
    db.game.startedAt = Date.now();
    Object.values(db.game.players).forEach(p => {
      p.status = 'playing';
      p.pairsFound = 0;
      p.moves = 0;
      p.score = 0;
      p.finishedAt = null;
      p.durationSec = null;
    });
    saveDB(db);
    showToast('Game dimulai serentak untuk semua siswa!');
    renderGuruGameMonitor();
  });

  document.getElementById('guru-finish-game-btn').addEventListener('click', () => {
    const db = loadDB();
    db.game.status = 'finished';
    saveDB(db);
    showToast('Game diakhiri. Podium juara ditampilkan!');
    renderGuruGameMonitor();
  });

  document.getElementById('guru-reset-game-btn').addEventListener('click', () => {
    const db = loadDB();
    db.game.status = 'waiting';
    db.game.sessionId += 1;
    db.game.startedAt = null;
    Object.values(db.game.players).forEach(p => {
      p.status = 'waiting';
      p.pairsFound = 0;
      p.moves = 0;
      p.score = 0;
      p.finishedAt = null;
      p.durationSec = null;
    });
    saveDB(db);
    showToast('Sesi game direset ke ruang tunggu.');
    renderGuruGameMonitor();
  });

  function getSortedLeaderboard(playersObj) {
    const list = Object.values(playersObj);
    return list.sort((a, b) => {
      // Finished players always rank above unfinished
      if (a.finishedAt && !b.finishedAt) return -1;
      if (!a.finishedAt && b.finishedAt) return 1;
      // Both finished: earlier finishedAt (duluan) is on top, then higher score
      if (a.finishedAt && b.finishedAt) {
        if (a.finishedAt !== b.finishedAt) return a.finishedAt - b.finishedAt;
        return b.score - a.score;
      }
      // Neither finished: more pairsFound, then higher score
      if (b.pairsFound !== a.pairsFound) return b.pairsFound - a.pairsFound;
      return b.score - a.score;
    });
  }

  function renderLeaderboardHtml(players) {
    if (players.length === 0) {
      return '<p style="color:var(--text-muted); font-size:0.875rem;">Belum ada siswa yang bergabung.</p>';
    }
    return players
      .map((p, idx) => {
        const timeStr = p.durationSec !== null ? `${p.durationSec} detik` : `${p.pairsFound}/6 pasang`;
        return `
          <div class="leader-row">
            <div class="leader-left">
              <div class="leader-rank">${idx + 1}</div>
              <div>
                <div style="font-weight:700;">${escapeHtml(p.name)}</div>
                <div class="leader-time">${p.finishedAt ? '✓ Selesai duluan' : p.status === 'playing' ? 'Sedang mengerjakan...' : 'Menunggu'}</div>
              </div>
            </div>
            <div class="leader-score">
              <div>${p.score} pts</div>
              <div class="leader-time">${timeStr}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderPodiumHtml(players) {
    const top3 = players.filter(p => p.score > 0 || p.finishedAt).slice(0, 3);
    if (top3.length === 0) {
      return '<p style="color:var(--text-muted);">Belum ada skor untuk ditampilkan di podium.</p>';
    }
    // Order visually: 2nd, 1st, 3rd
    const slots = [
      { player: top3[1], rank: 2, cls: 'podium-2', medal: '🥈' },
      { player: top3[0], rank: 1, cls: 'podium-1', medal: '🏆' },
      { player: top3[2], rank: 3, cls: 'podium-3', medal: '🥉' }
    ];

    return slots
      .filter(s => s.player)
      .map(
        s => `
        <div class="podium-slot ${s.cls}">
          <div class="podium-name">${s.medal} ${escapeHtml(s.player.name)}</div>
          <div class="podium-meta">${s.player.score} pts ${s.player.durationSec !== null ? `• ${s.player.durationSec}d` : ''}</div>
          <div class="podium-block">#${s.rank}</div>
        </div>
      `
      )
      .join('');
  }

  function renderGuruGameMonitor() {
    const db = loadDB();
    const { status, players } = db.game;
    const deckItems = getActiveDeckItems(db);
    const playerList = Object.values(players);

    const themeBadge = document.getElementById('guru-active-theme-badge');
    if (themeBadge) {
      const typeLabel = (db.game.gameType || 'pairs') === 'pairs' ? 'Pairs' : 'Kuis';
      const itemCount = (db.game.gameType || 'pairs') === 'pairs' ? deckItems.length : (db.game.quizItems || []).length;
      themeBadge.textContent = `${typeLabel}: ${db.game.themeLabel || GAME_THEMES.sampah.label} (${itemCount} Item)`;
    }
    renderGuruGameEditor();

    const statusPill = document.getElementById('guru-game-status-pill');
    const startBtn = document.getElementById('guru-start-game-btn');
    const finishBtn = document.getElementById('guru-finish-game-btn');
    const podiumSection = document.getElementById('guru-podium-section');

    if (status === 'waiting') {
      statusPill.textContent = 'Status: Menunggu';
      statusPill.className = 'status-pill';
      startBtn.classList.remove('hidden');
      finishBtn.classList.add('hidden');
      podiumSection.classList.add('hidden');
    } else if (status === 'playing') {
      statusPill.textContent = 'Status: Sedang Berlangsung';
      statusPill.className = 'status-pill playing';
      startBtn.classList.add('hidden');
      finishBtn.classList.remove('hidden');
      podiumSection.classList.add('hidden');
    } else {
      statusPill.textContent = 'Status: Selesai';
      statusPill.className = 'status-pill finished';
      startBtn.classList.add('hidden');
      finishBtn.classList.add('hidden');
      podiumSection.classList.remove('hidden');
    }

    document.getElementById('guru-player-count').textContent = `${playerList.length} Siswa`;

    const liveEl = document.getElementById('guru-live-players');
    if (playerList.length === 0) {
      liveEl.innerHTML = '<p style="color:var(--text-muted); font-size:0.875rem;">Belum ada siswa di ruang tunggu.</p>';
    } else {
      liveEl.innerHTML = playerList
        .map(
          p => `
          <div class="player-row">
            <div>
              <strong>${escapeHtml(p.name)}</strong>
              <div style="font-size:0.75rem; color:var(--text-muted);">@${escapeHtml(p.username)}</div>
            </div>
            <span class="badge ${p.finishedAt ? 'badge-accent' : ''}">
              ${p.finishedAt ? `Selesai (${p.durationSec}d)` : p.status === 'playing' ? `Main: ${p.pairsFound}/6` : 'Siap di Lobi'}
            </span>
          </div>
        `
        )
        .join('');
    }

    const sorted = getSortedLeaderboard(players);
    document.getElementById('guru-leaderboard').innerHTML = renderLeaderboardHtml(sorted);
    if (status === 'finished') {
      document.getElementById('guru-podium-stage').innerHTML = renderPodiumHtml(sorted);
    }
  }

  // ==================== SISWA: WAITING ROOM & PAIRS GAME ====================
  function syncSiswaGameView(session) {
    const db = loadDB();
    const { status, sessionId, players } = db.game;
    const me = players[session.username];

    const waitingRoom = document.getElementById('siswa-waiting-room');
    const gameArea = document.getElementById('siswa-game-area');
    const resultArea = document.getElementById('siswa-result-area');

    document.getElementById('siswa-waiting-count').textContent = `${Object.keys(players).length} siswa siap di ruang tunggu`;

    if (status === 'waiting') {
      clearInterval(timerInterval);
      localGameSessionId = null;
      waitingRoom.classList.remove('hidden');
      gameArea.classList.add('hidden');
      resultArea.classList.add('hidden');
      return;
    }

    if (status === 'playing' && (!me || !me.finishedAt)) {
      waitingRoom.classList.add('hidden');
      gameArea.classList.remove('hidden');
      resultArea.classList.add('hidden');

      const gameType = db.game.gameType || 'pairs';
      const pairsBoard = document.getElementById('pairs-board');
      const quizBoard = document.getElementById('quiz-board');

      if (gameType === 'pairs') {
        pairsBoard.classList.remove('hidden');
        quizBoard.classList.add('hidden');
        if (localGameSessionId !== sessionId) {
          initPairsGame(sessionId, db.game.startedAt);
        }
      } else {
        pairsBoard.classList.add('hidden');
        quizBoard.classList.remove('hidden');
        if (localGameSessionId !== sessionId) {
          initQuizGame(sessionId, db.game.startedAt, db.game.quizItems || QUIZ_THEMES.sampah);
        }
      }
      return;
    }

    // Either game is finished OR this student already finished
    clearInterval(timerInterval);
    waitingRoom.classList.add('hidden');
    gameArea.classList.add('hidden');
    resultArea.classList.remove('hidden');

    const sorted = getSortedLeaderboard(players);
    const myRank = sorted.findIndex(p => p.username === session.username) + 1;
    document.getElementById('siswa-my-rank-badge').textContent = myRank > 0 ? `Peringkat #${myRank}` : 'Selesai';
    document.getElementById('siswa-podium-stage').innerHTML = renderPodiumHtml(sorted);
    document.getElementById('siswa-leaderboard').innerHTML = renderLeaderboardHtml(sorted);
  }

  function initPairsGame(sessionId, startedAt) {
    const db = loadDB();
    const deckItems = getActiveDeckItems(db);
    localGameSessionId = sessionId;
    flippedIndices = [];
    matchedIds = new Set();
    moves = 0;
    isLocked = false;
    localStartTime = startedAt || Date.now();

    // Duplicate & shuffle
    const deck = [...deckItems, ...deckItems].map((item, idx) => ({
      ...item,
      uid: idx
    }));
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    cards = deck;

    updateHud(0, 0, 0);
    renderPairsBoard();

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - localStartTime) / 1000);
      const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const secs = String(elapsed % 60).padStart(2, '0');
      document.getElementById('hud-timer').textContent = `${mins}:${secs}`;
    }, 500);
  }

  // ==================== SISWA: QUIZ GAME ====================
  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;

  function initQuizGame(sessionId, startedAt, items) {
    localGameSessionId = sessionId;
    quizQuestions = items || [];
    quizIndex = 0;
    quizScore = 0;
    localStartTime = startedAt || Date.now();

    document.getElementById('hud-pairs').textContent = `0 / ${quizQuestions.length}`;
    document.getElementById('hud-moves').textContent = '0';
    document.getElementById('hud-score').textContent = '0';

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - localStartTime) / 1000);
      const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const secs = String(elapsed % 60).padStart(2, '0');
      document.getElementById('hud-timer').textContent = `${mins}:${secs}`;
    }, 500);

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const board = document.getElementById('quiz-board');
    if (quizIndex >= quizQuestions.length) {
      syncStudentProgress(quizQuestions.length, quizQuestions.length, quizScore, true);
      return;
    }

    const q = quizQuestions[quizIndex];
    board.innerHTML = `
      <div class="card-header">
        <h3>Soal ${quizIndex + 1} dari ${quizQuestions.length}</h3>
        <span class="badge badge-accent">Kuis Cepat IPAS</span>
      </div>
      <p style="font-size:1.05rem; font-weight:600; margin-bottom:1.25rem;">${escapeHtml(q.q)}</p>
      <div style="display:grid; gap:0.65rem;">
        ${q.options
          .map(
            (opt, oIdx) => `
          <button type="button" class="btn btn-outline" style="justify-content:flex-start; text-align:left; padding:0.85rem 1rem;" onclick="window.answerQuiz(${oIdx})">
            <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${escapeHtml(opt)}
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  window.answerQuiz = function (selectedIdx) {
    const q = quizQuestions[quizIndex];
    if (!q) return;
    if (selectedIdx === q.answer) {
      quizScore += 100;
      showToast('Jawaban benar! +100 poin');
    } else {
      showToast('Kurang tepat!', 'error');
    }
    quizIndex += 1;
    document.getElementById('hud-pairs').textContent = `${quizIndex} / ${quizQuestions.length}`;
    document.getElementById('hud-moves').textContent = quizIndex;
    document.getElementById('hud-score').textContent = quizScore;

    const isFinished = quizIndex >= quizQuestions.length;
    syncStudentProgress(quizIndex, quizIndex, quizScore, isFinished);
    if (!isFinished) {
      renderQuizQuestion();
    }
  };

  function updateHud(pairsCount, movesCount, score) {
    const totalPairs = cards.length / 2 || 6;
    document.getElementById('hud-pairs').textContent = `${pairsCount} / ${totalPairs}`;
    document.getElementById('hud-moves').textContent = movesCount;
    document.getElementById('hud-score').textContent = score;
  }

  function renderPairsBoard() {
    const board = document.getElementById('pairs-board');
    board.innerHTML = cards
      .map(
        (card, index) => `
      <div class="pair-card" data-index="${index}" id="pcard-${index}">
        <div class="card-face card-front">
          <div class="card-front-icon">♻️</div>
          <div class="card-front-label">IPAS SMKN 4</div>
        </div>
        <div class="card-face card-back">
          <img src="${card.img}" alt="${escapeHtml(card.title)}" data-id="${card.id}" />
          <div class="card-back-caption">
            <div class="card-back-title">${escapeHtml(card.title)}</div>
            <div class="card-back-cat">${escapeHtml(card.category)}</div>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    // Attach image fallback & click handlers
    board.querySelectorAll('img').forEach(img => {
      img.addEventListener('error', () => {
        const item = cards.find(w => w.id === img.dataset.id);
        if (item) img.src = createFallbackSvg(item);
      });
    });

    board.querySelectorAll('.pair-card').forEach(el => {
      el.addEventListener('click', () => handleCardClick(Number(el.dataset.index)));
    });
  }

  function handleCardClick(index) {
    if (isLocked) return;
    const cardEl = document.getElementById(`pcard-${index}`);
    if (!cardEl || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

    cardEl.classList.add('flipped');
    flippedIndices.push(index);

    if (flippedIndices.length === 2) {
      moves += 1;
      isLocked = true;
      const [i1, i2] = flippedIndices;
      const c1 = cards[i1];
      const c2 = cards[i2];

      if (c1.id === c2.id) {
        // Match!
        setTimeout(() => {
          document.getElementById(`pcard-${i1}`).classList.add('matched');
          document.getElementById(`pcard-${i2}`).classList.add('matched');
          matchedIds.add(c1.id);
          flippedIndices = [];
          isLocked = false;

          const totalPairs = cards.length / 2;
          const currentScore = Math.max(100, matchedIds.size * 100 - Math.max(0, moves - matchedIds.size) * 5);
          updateHud(matchedIds.size, moves, currentScore);
          syncStudentProgress(matchedIds.size, moves, currentScore, matchedIds.size === totalPairs);
        }, 280);
      } else {
        // Mismatch
        setTimeout(() => {
          const el1 = document.getElementById(`pcard-${i1}`);
          const el2 = document.getElementById(`pcard-${i2}`);
          el1.classList.add('mismatch');
          el2.classList.add('mismatch');
          setTimeout(() => {
            el1.classList.remove('flipped', 'mismatch');
            el2.classList.remove('flipped', 'mismatch');
            flippedIndices = [];
            isLocked = false;
            const currentScore = Math.max(0, matchedIds.size * 100 - Math.max(0, moves - matchedIds.size) * 5);
            updateHud(matchedIds.size, moves, currentScore);
          }, 380);
        }, 520);
      }
    }
  }

  function syncStudentProgress(pairsFound, totalMoves, score, isFinished) {
    const session = getSession();
    if (!session) return;
    const db = loadDB();
    const p = db.game.players[session.username];
    if (!p) return;

    p.pairsFound = pairsFound;
    p.moves = totalMoves;
    p.score = score;

    if (isFinished) {
      p.finishedAt = Date.now();
      p.durationSec = Math.max(1, Math.round((p.finishedAt - localStartTime) / 1000));
      p.status = 'finished';
      showToast('Selamat! Anda menyelesaikan Game Pairs!');
    }
    saveDB(db);

    if (isFinished) {
      syncSiswaGameView(session);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Cross-tab live sync
  window.addEventListener('storage', e => {
    if (e.key === DB_KEY) {
      const session = getSession();
      if (!session) return;
      if (session.role === 'guru') {
        renderGuruGameMonitor();
        renderGuruTasks();
      } else {
        syncSiswaGameView(session);
      }
    }
  });

  // Periodic light sync for same-tab or missed storage events
  setInterval(() => {
    const session = getSession();
    if (!session) return;
    if (session.role === 'guru' && currentTab === 'guru-tab-game') {
      renderGuruGameMonitor();
    } else if (session.role === 'siswa' && currentTab === 'siswa-tab-game') {
      syncSiswaGameView(session);
    }
  }, 1500);

  // Initial render
  renderApp();
})();
