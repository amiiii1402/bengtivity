const activities = [
  {
    id: 1,
    category: 'beasiswa',
    title: 'Beasiswa Prestasi Mahasiswa',
    date: 'Pendaftaran terbuka',
    place: 'Informasi kampus',
    description: 'Kesempatan dukungan pendidikan bagi mahasiswa yang memiliki semangat akademik dan prestasi. Periksa persyaratan serta jadwal pada informasi resmi penyelenggara.',
    deadline: 'Cek pengumuman resmi',
    icon: '✦'
  },
  {
    id: 2,
    category: 'lomba',
    title: 'Kompetisi Inovasi Mahasiswa',
    date: 'Agenda kompetisi',
    place: 'Daring / sesuai panitia',
    description: 'Ajang untuk mengembangkan ide kreatif, kemampuan pemecahan masalah, dan kerja sama tim melalui karya inovatif mahasiswa.',
    deadline: 'Cek jadwal panitia',
    icon: '🏆'
  },
  {
    id: 3,
    category: 'seminar',
    title: 'Seminar Teknologi Digital',
    date: 'Agenda seminar',
    place: 'Kampus / daring',
    description: 'Kegiatan berbagi wawasan mengenai perkembangan teknologi digital dan penerapannya dalam dunia pendidikan maupun industri.',
    deadline: 'Cek jadwal penyelenggara',
    icon: '🎤'
  },
  {
    id: 4,
    category: 'beasiswa',
    title: 'Program Bantuan Pendidikan',
    date: 'Informasi bantuan',
    place: 'Informasi kampus',
    description: 'Informasi program bantuan pendidikan untuk mahasiswa. Pastikan membaca ketentuan, dokumen yang dibutuhkan, dan sumber pengumuman resmi.',
    deadline: 'Cek pengumuman resmi',
    icon: '🎓'
  },
  {
    id: 5,
    category: 'lomba',
    title: 'Lomba Karya Tulis Ilmiah',
    date: 'Agenda akademik',
    place: 'Daring / sesuai panitia',
    description: 'Kesempatan menuangkan gagasan dan hasil kajian dalam karya tulis ilmiah serta meningkatkan kemampuan berpikir kritis.',
    deadline: 'Cek jadwal panitia',
    icon: '📄'
  },
  {
    id: 6,
    category: 'seminar',
    title: 'Workshop Pengembangan Karier',
    date: 'Agenda pengembangan diri',
    place: 'Kampus / daring',
    description: 'Workshop untuk mengenal persiapan karier, komunikasi profesional, dan keterampilan yang dibutuhkan saat memasuki dunia kerja.',
    deadline: 'Cek jadwal penyelenggara',
    icon: '💡'
  }
];

const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem('bengtivity_' + key) || '[]');
    } catch {
      return [];
    }
  },
  set(key, value) {
    try {
      localStorage.setItem('bengtivity_' + key, JSON.stringify(value));
    } catch {}
  }
};

let favorites = storage.get('favorites');
let registrations = storage.get('registrations');
let selectedCategory = 'semua';
let searchText = '';

const $ = id => document.getElementById(id);

const categoryNames = {
  beasiswa: 'Beasiswa',
  lomba: 'Lomba',
  seminar: 'Seminar'
};

function toast(message) {
  const el = $('toast');
  if (!el) return;

  el.textContent = message;
  el.classList.add('show');

  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2500);
}

function card(activity) {
  const fav = favorites.includes(activity.id);

  return `
    <article class="activity-card">
      <div class="activity-card-top">
        <span class="activity-type type-${activity.category}">${categoryNames[activity.category]}</span>
        <button class="favorite-btn ${fav ? 'is-favorite' : ''}" data-favorite="${activity.id}" aria-label="${fav ? 'Hapus dari' : 'Tambah ke'} favorit">
          ${fav ? '♥' : '♡'}
        </button>
      </div>
      <h3>${activity.title}</h3>
      <p>${activity.description}</p>
      <div class="activity-meta">
        <span>◷ ${activity.date}</span>
        <span>⌖ ${activity.place}</span>
      </div>
      <div class="activity-card-bottom">
        <button data-detail="${activity.id}">Lihat detail →</button>
        <span class="activity-type type-${activity.category}">${activity.icon}</span>
      </div>
    </article>
  `;
}

function empty(message) {
  return `<div class="empty-state">${message}</div>`;
}

function renderCards(target, list, message) {
  if ($(target)) {
    $(target).innerHTML = list.length
      ? list.map(card).join('')
      : empty(message);
  }
}

function updateStats() {
  if ($('favoriteCount')) $('favoriteCount').textContent = favorites.length;
  if ($('statActivities')) $('statActivities').textContent = activities.length;
  if ($('statFavorites')) $('statFavorites').textContent = favorites.length;
  if ($('statRegistrations')) $('statRegistrations').textContent = registrations.length;
}

function renderAll() {
  renderCards('homeActivities', activities.slice(0, 3), 'Belum ada kegiatan.');

  const filtered = activities.filter(activity =>
    (selectedCategory === 'semua' || activity.category === selectedCategory) &&
    (`${activity.title} ${activity.description} ${activity.category}`.toLowerCase().includes(searchText))
  );

  renderCards(
    'allActivities',
    filtered,
    'Kegiatan tidak ditemukan. Coba kata kunci atau kategori lain.'
  );

  renderCards(
    'favoriteActivities',
    activities.filter(activity => favorites.includes(activity.id)),
    'Belum ada kegiatan favorit. Tekan ikon ♡ pada kegiatan untuk menyimpannya.'
  );

  renderRegistrations();
  updateStats();
}

function renderRegistrations() {
  const el = $('registrationList');
  if (!el) return;

  el.innerHTML = registrations.length
    ? registrations.map(registration => `
      <article class="registration-item">
        <div>
          <h3>${registration.title}</h3>
          <p>Nama: ${registration.name} · Email: ${registration.email}</p>
        </div>
        <span class="status-pill">Tersimpan (demo)</span>
      </article>
    `).join('')
    : empty('Belum ada pendaftaran demo. Buka detail kegiatan untuk mencoba formulir pendaftaran.');
}

function showView(view) {
  document.querySelectorAll('.dashboard-view').forEach(el => {
    el.classList.add('hidden');
  });

  const target = $('view-' + view);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.side-link').forEach(button => {
    button.classList.toggle('active', button.dataset.view === view);
  });

  const names = {
    home: 'Beranda',
    activities: 'Daftar Kegiatan',
    favorites: 'Favorit',
    registrations: 'Pendaftaran',
    profile: 'Profil Mahasiswa'
  };

  if ($('pageTitle')) {
    $('pageTitle').textContent = names[view] || 'Beranda';
  }
}

function openDetail(id) {
  const activity = activities.find(item => item.id === Number(id));
  if (!activity) return;

  const fav = favorites.includes(activity.id);

  $('modalContent').innerHTML = `
    <span class="activity-type type-${activity.category}">${categoryNames[activity.category]}</span>
    <h2 id="modalTitle">${activity.title}</h2>
    <p>${activity.description}</p>
    <div class="modal-detail">
      <span>◷ ${activity.date}</span>
      <span>⌖ ${activity.place}</span>
      <span>Deadline: ${activity.deadline}</span>
    </div>
    <p><strong>Catatan:</strong> Ini adalah konten demonstrasi. Untuk informasi dan pendaftaran yang sebenarnya, periksa pengumuman resmi penyelenggara.</p>
    <button class="button button-primary" id="openRegistration">Isi formulir demo <span>→</span></button>
    <button class="text-link" id="modalFavorite">${fav ? '♥ Hapus favorit' : '♡ Simpan favorit'}</button>
  `;

  $('activityModal').classList.remove('hidden');

  $('openRegistration').onclick = () => showRegistrationForm(activity);

  $('modalFavorite').onclick = () => {
    toggleFavorite(activity.id);
    openDetail(activity.id);
  };
}

function showRegistrationForm(activity) {
  $('modalContent').innerHTML = `
    <span class="eyebrow">FORMULIR DEMO</span>
    <h2 id="modalTitle">Pendaftaran kegiatan</h2>
    <p>${activity.title}</p>

    <form class="registration-form" id="registrationForm">
      <label>Nama mahasiswa
        <input name="name" required placeholder="Masukkan nama">
      </label>
      <label>Email mahasiswa
        <input name="email" type="email" required placeholder="nama@email.com">
      </label>
      <label>Catatan (opsional)
        <textarea name="note" placeholder="Tulis catatan singkat"></textarea>
      </label>
      <button class="button button-primary" type="submit">Simpan pendaftaran demo</button>
    </form>

    <p>Formulir ini hanya menyimpan data demo pada browser, tidak mengirim ke server.</p>
  `;

  $('registrationForm').onsubmit = event => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    registrations.push({
      id: Date.now(),
      activityId: activity.id,
      title: activity.title,
      name: String(formData.get('name')).trim(),
      email: String(formData.get('email')).trim()
    });

    storage.set('registrations', registrations);
    renderAll();
    $('activityModal').classList.add('hidden');
    toast('Pendaftaran demo tersimpan di browser.');
  };
}

function toggleFavorite(id) {
  id = Number(id);

  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites, id];

  storage.set('favorites', favorites);
  renderAll();

  toast(favorites.includes(id)
    ? 'Ditambahkan ke favorit.'
    : 'Dihapus dari favorit.'
  );
}

document.addEventListener('click', event => {
  const favoriteButton = event.target.closest('[data-favorite]');
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
    return;
  }

  const detailButton = event.target.closest('[data-detail]');
  if (detailButton) {
    openDetail(detailButton.dataset.detail);
    return;
  }

  const navButton = event.target.closest('[data-view]');
  if (navButton) {
    showView(navButton.dataset.view);
    return;
  }

  const gotoButton = event.target.closest('[data-goto]');
  if (gotoButton) {
    showView(gotoButton.dataset.goto);
    return;
  }

  const filterButton = event.target.closest('[data-category]');
  if (filterButton) {
    selectedCategory = filterButton.dataset.category;

    document.querySelectorAll('.filter-tab').forEach(button => {
      button.classList.toggle('active', button === filterButton);
    });

    renderAll();
  }
});

if ($('activitySearch')) {
  $('activitySearch').addEventListener('input', event => {
    searchText = event.target.value.toLowerCase().trim();
    renderAll();
  });
}

if ($('closeModal')) {
  $('closeModal').onclick = () => {
    $('activityModal').classList.add('hidden');
  };
}

if ($('activityModal')) {
  $('activityModal').addEventListener('click', event => {
    if (event.target === $('activityModal')) {
      $('activityModal').classList.add('hidden');
    }
  });
}

if ($('saveProfile')) {
  $('saveProfile').onclick = () => {
    const name = $('profileName').value.trim();

    if (!name) {
      toast('Nama tidak boleh kosong.');
      return;
    }

    const avatar = document.querySelector('.student-avatar');
    if (avatar) avatar.textContent = name.charAt(0).toUpperCase();

    const profileName = document.querySelector('.student-chip strong');
    if (profileName) profileName.textContent = name;

    toast('Nama profil demo diperbarui.');
  };
}

renderAll();

const params = new URLSearchParams(location.search);
const category = params.get('category');

if (category && ['beasiswa', 'lomba', 'seminar'].includes(category)) {
  showView('activities');
  selectedCategory = category;

  document.querySelectorAll('.filter-tab').forEach(button => {
    button.classList.toggle('active', button.dataset.category === category);
  });

  renderAll();
}
