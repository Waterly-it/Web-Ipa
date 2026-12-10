/* ═══════════════════════════════════════════════════════════
   Digital Human Body Explorer — JavaScript
   Interactive features: particles, reveal, quiz, diagrams
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Navigation ── */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll shadow
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('nav--scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
      navToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── 2. Hero particles ── */
  const heroParticles = document.getElementById('heroParticles');
  if (heroParticles) {
    for (let i = 0; i < 24; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = 4 + Math.random() * 10;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + '%';
      p.style.animationDelay = (Math.random() * 4) + 's';
      p.style.animationDuration = (3 + Math.random() * 3) + 's';
      heroParticles.appendChild(p);
    }
  }

  /* ── 3. Scroll reveal (progressive + failsafe) ── */
  const reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && 'IntersectionObserver' in window) {
    const revealEl = (el) => el.classList.add('revealed');

    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      reveals.forEach(el => {
        if (el.classList.contains('revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 80 && rect.bottom > -80) {
          revealEl(el);
        }
      });
    };

    // Mark anything already in view BEFORE enabling .js-reveal so there is no flash
    revealVisible();
    document.documentElement.classList.add('js-reveal');

    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          revealEl(e.target);
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

    reveals.forEach(el => {
      if (!el.classList.contains('revealed')) {
        revealObs.observe(el);
      }
    });

    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('resize', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisible, 120));
  }

  /* ── 4. Sistem Saraf visual explorer & Function flow ── */
  const sarafData = [
    {
      badge: '🧠 Sistem Saraf Pusat',
      title: 'Otak',
      lightboxTitle: 'Anatomi & Fungsi Bagian Otak Manusia',
      image: 'saraf-otak.jpg',
      alt: 'Diagram anatomi bagian dan fungsi otak manusia',
      desc: 'Pusat pengolahan informasi dan koordinasi seluruh tubuh. Terdiri atas otak besar (serebrum), otak kecil (serebelum), dan batang otak.',
      points: [
        'Menerima dan memproses rangsangan',
        'Mengatur gerakan sadar',
        'Pusat memori dan emosi'
      ],
      example: 'Memutuskan mengangkat tangan saat guru bertanya.',
      exampleImage: 'contoh-saraf-otak.jpg',
      exampleAlt: 'Para siswa mengangkat tangan di kelas saat guru bertanya sebagai contoh gerak sadar oleh otak',
      exampleLightboxTitle: 'Contoh Kerja Otak — Mengangkat Tangan saat Guru Bertanya'
    },
    {
      badge: '🦴 Sistem Saraf Pusat',
      title: 'Sumsum Tulang Belakang',
      lightboxTitle: 'Anatomi Sumsum Tulang Belakang',
      image: 'saraf-sumsum.jpg',
      alt: 'Ilustrasi anatomi sumsum tulang belakang dan akar saraf',
      desc: 'Jalur utama penghantaran impuls saraf antara otak dan tubuh, sekaligus pusat kendali gerak refleks tertentu.',
      points: [
        'Menghantarkan sinyal dari dan ke otak',
        'Pusat refleks sederhana',
        'Dilindungi oleh ruas-ruas tulang belakang'
      ],
      example: 'Menarik tangan saat menyentuh benda panas — refleks tanpa menunggu otak.',
      exampleImage: 'contoh-saraf-sumsum.jpg',
      exampleAlt: 'Tangan spontan menjauh dari uap dan ceret panas sebagai contoh gerak refleks sumsum tulang belakang',
      exampleLightboxTitle: 'Contoh Kerja Sumsum Tulang Belakang — Refleks Menarik Tangan dari Benda Panas'
    },
    {
      badge: '⚡ Sistem Saraf Tepi',
      title: 'Saraf Tepi',
      lightboxTitle: 'Diagram Sistem Saraf Tepi (Simpatik & Parasimpatik)',
      image: 'saraf-tepi.jpg',
      alt: 'Diagram sistem saraf tepi simpatik dan parasimpatik',
      desc: 'Jaringan saraf yang menghubungkan sistem saraf pusat (otak dan sumsum tulang belakang) dengan seluruh bagian tubuh, termasuk sistem saraf otonom (simpatik & parasimpatik).',
      points: [
        'Saraf sensorik: membawa rangsangan ke SSP',
        'Saraf motorik: membawa perintah ke efektor',
        'Menjangkau seluruh organ dan otot'
      ],
      example: 'Kulit jari merasakan sentuhan lalu mengirim sinyal ke otak.',
      exampleImage: 'contoh-saraf-tepi.jpg',
      exampleAlt: 'Ujung jari menyentuh tekstur kain dari dekat sebagai contoh kerja reseptor dan saraf tepi',
      exampleLightboxTitle: 'Contoh Kerja Saraf Tepi — Kulit Jari Merasakan Sentuhan'
    }
  ];

  const sarafBtns = document.querySelectorAll('.saraf-btn[data-saraf]');
  const sarafDetail = document.getElementById('sarafDetail');
  sarafBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sarafBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const idx = parseInt(btn.dataset.saraf, 10);
      const item = sarafData[idx];
      if (!item || !sarafDetail) return;

      const listHtml = item.points.map(p => `<li>${p}</li>`).join('');
      sarafDetail.innerHTML = `
        <div class="saraf-detail__grid">
          <button
            type="button"
            class="saraf-detail__media"
            data-lightbox-src="${item.image}"
            data-lightbox-title="${item.lightboxTitle}"
            aria-label="Perbesar gambar anatomi ${item.title}"
          >
            <img src="${item.image}" alt="${item.alt}">
            <span class="saraf-detail__zoom" aria-hidden="true">🔍 Perbesar</span>
          </button>

          <div class="saraf-detail__body">
            <span class="saraf-detail__badge">${item.badge}</span>
            <h3 class="saraf-detail__title">${item.title}</h3>
            <p class="saraf-detail__desc">${item.desc}</p>
            <ul class="card__list">${listHtml}</ul>
            <div class="card__example card__example--media">
              <button
                type="button"
                class="card__example-thumb"
                data-lightbox-src="${item.exampleImage}"
                data-lightbox-title="${item.exampleLightboxTitle}"
                aria-label="Perbesar foto contoh kerja ${item.title}"
              >
                <img src="${item.exampleImage}" alt="${item.exampleAlt}">
                <span class="card__example-zoom" aria-hidden="true">🔍</span>
              </button>
              <div class="card__example-content">
                <span class="card__example-label">Contoh Nyata</span>
                <p class="card__example-text">${item.example}</p>
              </div>
            </div>
          </div>
        </div>
      `;
      sarafDetail.style.animation = 'none';
      sarafDetail.offsetHeight;
      sarafDetail.style.animation = 'fadeSlide .32s ease';
    });
  });

  document.querySelectorAll('.function-step').forEach(step => {
    step.addEventListener('click', () => {
      document.querySelectorAll('.function-step').forEach(s =>
        s.classList.remove('function-step--active')
      );
      step.classList.add('function-step--active');
    });
  });

  /* ── 5. Sistem Gerak visual explorer & Arm collab demo ── */
  const gerakData = [
    {
      badge: '🦴 Alat Gerak Pasif',
      title: 'Tulang',
      lightboxTitle: 'Bagian-Bagian Rangka & Tulang Manusia',
      image: 'gerak-tulang.jpg',
      alt: 'Diagram bagian-bagian rangka tulang manusia',
      desc: 'Rangka tubuh yang menopang, melindungi organ vital, dan menjadi tempat melekatnya otot.',
      stats: [
        { label: 'Jumlah', value: '206 tulang' },
        { label: 'Fungsi', value: 'Penopang & pelindung' }
      ],
      example: 'Tulang tengkorak melindungi otak, tulang rusuk melindungi jantung dan paru.',
      exampleMedia: [
        {
          src: 'contoh-gerak-tengkorak.jpg',
          alt: 'Ilustrasi penampang tulang tengkorak manusia yang melindungi organ otak di dalamnya',
          lightboxTitle: 'Contoh Fungsi Tulang — Tulang Tengkorak Melindungi Otak',
          caption: 'Tulang Tengkorak (Otak)'
        },
        {
          src: 'contoh-gerak-tulang.jpg',
          alt: 'Ilustrasi tulang rusuk manusia yang melindungi organ vital jantung dan paru-paru di rongga dada',
          lightboxTitle: 'Contoh Fungsi Tulang — Tulang Rusuk Melindungi Jantung dan Paru-Paru',
          caption: 'Tulang Rusuk (Jantung & Paru)',
          fill: true
        }
      ]
    },
    {
      badge: '🔗 Penghubung Tulang',
      title: 'Sendi',
      lightboxTitle: 'Jenis-Jenis Sendi Gerak (Diarthrosis) Manusia',
      image: 'gerak-sendi.jpg',
      alt: 'Diagram jenis-jenis sendi gerak diarthrosis pada manusia',
      desc: 'Penghubung antar tulang yang memungkinkan gerakan tertentu. Setiap sendi memiliki jangkauan gerak yang berbeda.',
      stats: [
        { label: 'Pelumas', value: 'Cairan sinovial' },
        { label: 'Jenis', value: 'Engsel, peluru, putar, pelana' }
      ],
      example: 'Sendi lutut (engsel) untuk menekuk kaki, sendi bahu (peluru) untuk memutar lengan.',
      exampleMedia: [
        {
          src: 'contoh-gerak-sendi-lutut.jpg',
          alt: 'Ilustrasi gerakan menekuk lutut menggunakan sendi engsel pada kaki',
          lightboxTitle: 'Contoh Sendi Engsel — Menekuk Kaki pada Sendi Lutut',
          caption: 'Sendi Lutut (Engsel)'
        },
        {
          src: 'contoh-gerak-sendi-bahu.jpg',
          alt: 'Foto gerakan merentangkan dan memutar lengan menggunakan sendi peluru di bahu',
          lightboxTitle: 'Contoh Sendi Peluru — Memutar Lengan pada Sendi Bahu',
          caption: 'Sendi Bahu (Peluru)'
        }
      ]
    },
    {
      badge: '💪 Alat Gerak Aktif',
      title: 'Otot',
      lightboxTitle: 'Anatomi Otot-Otot Utama Tubuh Manusia',
      image: 'gerak-otot.jpg',
      alt: 'Diagram anatomi otot-otot utama tubuh manusia',
      desc: 'Penggerak utama tubuh — berkontraksi dan relaksasi untuk menghasilkan gerakan pada tulang melalui sendi.',
      stats: [
        { label: 'Jumlah', value: '600+ otot' },
        { label: 'Jenis', value: 'Lurik, polos, jantung' }
      ],
      example: 'Otot bisep berkontraksi untuk menekuk lengan, otot trisep relaksasi.',
      exampleMedia: [
        {
          src: 'contoh-gerak-otot.jpg',
          alt: 'Diagram kerja otot bisep berkontraksi saat lengan terangkat dan otot trisep berkontraksi saat lengan lurus kembali',
          lightboxTitle: 'Contoh Kerja Otot Antagonis — Bisep & Trisep saat Menekuk dan Meluruskan Lengan',
          contain: true
        }
      ]
    }
  ];

  const gerakBtns = document.querySelectorAll('.gerak-btn[data-gerak]');
  const gerakDetail = document.getElementById('gerakDetail');
  gerakBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      gerakBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const idx = parseInt(btn.dataset.gerak, 10);
      const item = gerakData[idx];
      if (!item || !gerakDetail) return;

      const statsHtml = item.stats.map(st => `
        <div class="detail-item">
          <span class="detail-item__label">${st.label}</span>
          <span class="detail-item__value">${st.value}</span>
        </div>
      `).join('');

      let exampleHtml = `
        <div class="card__example">
          <strong>Contoh:</strong> ${item.example}
        </div>
      `;

      if (item.exampleMedia && item.exampleMedia.length === 1) {
        const m = item.exampleMedia[0];
        const modClass = m.square
          ? ' card__example-thumb--square'
          : (m.contain ? ' card__example-thumb--contain' : '');
        exampleHtml = `
          <div class="card__example card__example--media">
            <button
              type="button"
              class="card__example-thumb${modClass}"
              data-lightbox-src="${m.src}"
              data-lightbox-title="${m.lightboxTitle}"
              aria-label="Perbesar gambar contoh ${item.title}"
            >
              <img src="${m.src}" alt="${m.alt}">
              <span class="card__example-zoom" aria-hidden="true">🔍</span>
            </button>
            <div class="card__example-content">
              <span class="card__example-label">Contoh Nyata</span>
              <p class="card__example-text">${item.example}</p>
            </div>
          </div>
        `;
      } else if (item.exampleMedia && item.exampleMedia.length > 1) {
        const thumbsHtml = item.exampleMedia.map(m => `
          <button
            type="button"
            class="card__example-item"
            data-lightbox-src="${m.src}"
            data-lightbox-title="${m.lightboxTitle}"
            aria-label="Perbesar gambar ${m.caption || item.title}"
          >
            <span class="card__example-item-img${m.fill ? ' card__example-item-img--fill' : ''}">
              <img src="${m.src}" alt="${m.alt}">
              <span class="card__example-zoom" aria-hidden="true">🔍</span>
            </span>
            ${m.caption ? `<span class="card__example-caption">${m.caption}</span>` : ''}
          </button>
        `).join('');

        exampleHtml = `
          <div class="card__example card__example--multi">
            <div class="card__example-content">
              <span class="card__example-label">Contoh Nyata</span>
              <p class="card__example-text">${item.example}</p>
            </div>
            <div class="card__example-gallery">${thumbsHtml}</div>
          </div>
        `;
      }

      gerakDetail.innerHTML = `
        <div class="saraf-detail__grid">
          <button
            type="button"
            class="saraf-detail__media"
            data-lightbox-src="${item.image}"
            data-lightbox-title="${item.lightboxTitle}"
            aria-label="Perbesar gambar anatomi ${item.title}"
          >
            <img src="${item.image}" alt="${item.alt}">
            <span class="saraf-detail__zoom" aria-hidden="true">🔍 Perbesar</span>
          </button>

          <div class="saraf-detail__body">
            <span class="saraf-detail__badge">${item.badge}</span>
            <h3 class="saraf-detail__title">${item.title}</h3>
            <p class="saraf-detail__desc">${item.desc}</p>
            <div class="card__detail">${statsHtml}</div>
            ${exampleHtml}
          </div>
        </div>
      `;
      gerakDetail.style.animation = 'none';
      gerakDetail.offsetHeight;
      gerakDetail.style.animation = 'fadeSlide .32s ease';
    });
  });

  const collabBtn = document.getElementById('collabBtn');
  const armStage = document.getElementById('collabVisual');
  const armDiagram = document.getElementById('armDiagram');
  const armStateLabel = document.getElementById('armStateLabel');
  const bisepStatus = document.getElementById('bisepStatus');
  const trisepStatus = document.getElementById('trisepStatus');
  const bisepStatusMobile = document.getElementById('bisepStatusMobile');
  const trisepStatusMobile = document.getElementById('trisepStatusMobile');
  const collabMuscleStep = document.getElementById('collabMuscleStep');
  const collabSteps = document.querySelectorAll('.collab-step');
  let armBent = false;
  let stepTimers = [];

  function setMuscleStatus(el, contracted) {
    if (!el) return;
    el.textContent = contracted ? 'Kontraksi · memendek' : 'Relaksasi · memanjang';
    el.classList.toggle('arm-callout__status--contract', contracted);
    el.classList.toggle('arm-callout__status--relax', !contracted);
  }

  function updateArmDemo() {
    armDiagram.classList.toggle('bent', armBent);
    if (armStage) armStage.classList.toggle('is-bent', armBent);
    collabBtn.classList.toggle('active', armBent);
    collabBtn.setAttribute('aria-pressed', String(armBent));

    const btnText = collabBtn.querySelector('.collab-demo__btn-text');
    const btnIcon = collabBtn.querySelector('.collab-demo__btn-icon');
    if (btnText) {
      btnText.textContent = armBent
        ? 'Klik lagi untuk meluruskan lengan'
        : 'Klik untuk simulasi menekuk lengan';
    }
    if (btnIcon) {
      btnIcon.textContent = armBent ? '↩️' : '💪';
    }

    if (armStateLabel) {
      armStateLabel.textContent = armBent
        ? 'Lengan Ditekuk (Fleksi)'
        : 'Lengan Lurus (Ekstensi)';
    }

    // Antagonis: ditekuk -> bisep kontraksi, trisep relaksasi; lurus -> sebaliknya
    setMuscleStatus(bisepStatus, armBent);
    setMuscleStatus(bisepStatusMobile, armBent);
    setMuscleStatus(trisepStatus, !armBent);
    setMuscleStatus(trisepStatusMobile, !armBent);

    if (collabMuscleStep) {
      collabMuscleStep.innerHTML = armBent
        ? '<strong>Saat ditekuk:</strong> otot bisep berkontraksi (menebal), otot trisep relaksasi'
        : '<strong>Saat lurus:</strong> otot trisep berkontraksi, otot bisep relaksasi';
    }

    // Clear previous animation timers to avoid flicker on rapid clicks
    stepTimers.forEach(t => clearTimeout(t));
    stepTimers = [];

    if (armBent) {
      collabSteps.forEach((s, i) => {
        stepTimers.push(setTimeout(() => s.classList.add('collab-step--active'), i * 240));
      });
    } else {
      collabSteps.forEach(s => s.classList.remove('collab-step--active'));
      stepTimers.push(setTimeout(() => collabSteps[0].classList.add('collab-step--active'), 180));
    }
  }

  function toggleArmDemo() {
    armBent = !armBent;
    updateArmDemo();
  }

  if (collabBtn && armDiagram) {
    collabBtn.addEventListener('click', toggleArmDemo);

    armDiagram.addEventListener('click', (e) => {
      if (e.target.closest('.arm-callout')) return;
      toggleArmDemo();
    });

    armDiagram.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleArmDemo();
      }
    });

    // Hover callout to highlight corresponding anatomical part
    armDiagram.querySelectorAll('.arm-callout[data-part]').forEach(callout => {
      const part = callout.dataset.part;
      callout.addEventListener('mouseenter', () => {
        armDiagram.dataset.highlight = part;
      });
      callout.addEventListener('mouseleave', () => {
        delete armDiagram.dataset.highlight;
      });
    });
  }

  /* ── 6. Scenario picker (Hubungan) ── */
  const scenarios = [
    {
      type: 'sadar',
      image: 'skenario-buku.jpg',
      imgClass: 'buku',
      alt: 'Anak meraih buku di rak perpustakaan',
      title: 'Mengambil Buku di Rak — Gerak Sadar',
      text: 'Mata melihat buku → sinyal dikirim ke otak → otak memproses dan memutuskan mengambil buku → perintah dikirim melalui saraf motorik → otot lengan berkontraksi → tangan mengambil buku. Proses ini melibatkan kesadaran penuh dan keputusan dari otak besar (serebrum).'
    },
    {
      type: 'refleks',
      image: 'skenario-wajan.jpg',
      imgClass: 'wajan',
      alt: 'Luka bakar ringan pada tangan akibat menyentuh wajan panas',
      title: 'Menyentuh Wajan Panas — Gerak Refleks',
      text: 'Kulit tangan menyentuh wajan panas → reseptor rasa nyeri di kulit mengirim sinyal → sinyal langsung diproses di sumsum tulang belakang → perintah segera dikirim ke otot → tangan ditarik dengan cepat. Otak baru "tahu" setelah tangan sudah ditarik. Ini adalah mekanisme perlindungan tubuh yang sangat cepat.'
    },
    {
      type: 'sadar',
      image: 'skenario-bola.jpg',
      imgClass: 'bola',
      alt: 'Pemain sepak bola menendang bola di lapangan',
      title: 'Menendang Bola — Gerak Sadar',
      text: 'Mata melihat bola mendekat → sinyal visual dikirim ke otak → otak menghitung waktu dan arah tendangan → perintah dikirim melalui saraf motorik → otot paha dan betis berkontraksi secara terkoordinasi → kaki menendang bola. Seluruh proses dikendalikan secara sadar oleh otak.'
    },
    {
      type: 'refleks',
      image: 'skenario-pupil.jpg',
      imgClass: 'pupil',
      alt: 'Perbandingan pupil mata mengecil saat cahaya terang dan melebar saat gelap',
      title: 'Pupil Mengecil di Cahaya Terang — Gerak Refleks',
      text: 'Cahaya terang masuk ke mata → reseptor cahaya di retina mengirim sinyal → sinyal diproses di batang otak (bukan serebrum) → perintah dikirim ke otot iris → pupil mengecil otomatis. Kita tidak bisa mengontrol ini secara sadar — ini adalah refleks pupil yang melindungi retina dari kerusakan.'
    }
  ];

  const scenarioBtns = document.querySelectorAll('.scenario-btn');
  scenarioBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      scenarioBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const idx = parseInt(btn.dataset.scenario, 10);
      const s = scenarios[idx];
      const resultEl = document.getElementById('scenarioResult');
      if (!s || !resultEl) return;

      const mediaModifier = s.imgClass === 'pupil' ? ' scenario-result__media--pupil' : '';

      resultEl.classList.add('scenario-result--filled');
      resultEl.innerHTML = `
        <div class="scenario-result__grid">
          <button
            type="button"
            class="scenario-result__media${mediaModifier}"
            data-lightbox-src="${s.image}"
            data-lightbox-title="${s.title}"
            aria-label="Perbesar foto ${s.title}"
          >
            <img src="${s.image}" alt="${s.alt}" class="scenario-btn__img scenario-btn__img--${s.imgClass}">
            <span class="scenario-result__zoom" aria-hidden="true">🔍 Perbesar</span>
          </button>
          <div class="scenario-result__body">
            <span class="scenario-result__type scenario-result__type--${s.type}">
              ${s.type === 'sadar' ? '🧠 Gerak Sadar' : '⚡ Gerak Refleks'}
            </span>
            <h4 class="scenario-result__title">${s.title}</h4>
            <p class="scenario-result__text">${s.text}</p>
          </div>
        </div>
      `;
      resultEl.style.animation = 'none';
      resultEl.offsetHeight; // reflow
      resultEl.style.animation = 'fadeSlide .35s ease';
    });
  });

  /* ── 7. Flow diagram ── */
  const flowData = [
    {
      step: 'Tahap 1 dari 6 · Stimulus',
      title: 'Rangsangan (Stimulus)',
      lightboxTitle: 'Tahap 1: Rangsangan (Stimulus) pada Lengkung Refleks',
      image: 'alur-rangsangan.jpg',
      alt: 'Diagram lengkung refleks menunjukkan rangsangan duri kaktus menyentuh ujung jari',
      isPhoto: false,
      text: 'Perubahan di lingkungan yang dapat dideteksi oleh tubuh. Contoh: cahaya matahari, suara bel, sentuhan benda panas, bau makanan, rasa manis. Rangsangan bisa berasal dari luar tubuh (eksternal) maupun dari dalam tubuh (internal seperti rasa lapar).',
      note: '<strong>Contoh pada gambar:</strong> Duri kaktus yang menyentuh ujung jari bertindak sebagai <em>Stimulus</em> (rangsangan nyeri) yang langsung memicu sinyal saraf.'
    },
    {
      step: 'Tahap 2 dari 6 · Penerima Indra',
      title: 'Reseptor (Penerima Rangsangan)',
      lightboxTitle: 'Tahap 2: Reseptor pada Mata Manusia',
      image: 'alur-reseptor.jpg',
      alt: 'Foto close-up mata manusia sebagai organ reseptor cahaya',
      isPhoto: true,
      text: 'Ujung saraf khusus di organ indra yang menangkap rangsangan dan mengubahnya menjadi impuls saraf (sinyal listrik). Contoh: sel kerucut di mata (cahaya), sel rambut di telinga (suara), ujung saraf bebas di kulit (nyeri dan suhu).',
      note: '<strong>Contoh pada gambar:</strong> Mata memiliki sel reseptor cahaya (fotoreseptor) di retina yang menangkap cahaya dan mengubahnya menjadi impuls listrik ke otak.'
    },
    {
      step: 'Tahap 3 dari 6 · Jalur Aferen',
      title: 'Saraf Sensorik (Aferen)',
      lightboxTitle: 'Tahap 3: Jalur Saraf Sensorik (Aferen) & Motorik (Eferen)',
      image: 'alur-sensorik.jpg',
      alt: 'Diagram saraf aferen membawa impuls dari kulit menuju sumsum tulang belakang',
      isPhoto: false,
      text: 'Neuron yang membawa impuls dari reseptor menuju sistem saraf pusat (otak atau sumsum tulang belakang). Sinyal bergerak sebagai impuls listrik yang merambat sepanjang serabut saraf dengan kecepatan hingga 120 m/detik.',
      note: '<strong>Contoh pada gambar:</strong> Lihat jalur panah atas (<em>Afferent nerve</em>) yang mengalirkan impuls dari kulit (<em>Skin</em>) menuju sumsum tulang belakang (<em>Spinal cord</em>).'
    },
    {
      step: 'Tahap 4 dari 6 · Pemrosesan',
      title: 'Pusat Saraf (Otak / Sumsum Tulang Belakang)',
      lightboxTitle: 'Tahap 4: Anatomi Otak sebagai Pusat Saraf',
      image: 'alur-pusat.jpg',
      alt: 'Diagram anatomi bagian-bagian otak manusia sebagai pusat pengolahan informasi',
      isPhoto: false,
      text: 'Tempat pemrosesan informasi. Otak memproses rangsangan untuk gerak sadar — menganalisis situasi dan memutuskan respons. Sumsum tulang belakang memproses gerak refleks — memberikan respons cepat tanpa menunggu analisis otak.',
      note: '<strong>Contoh pada gambar:</strong> Bagian otak seperti <em>Cerebrum</em>, <em>Thalamus</em>, <em>Cerebellum</em>, dan <em>Medulla</em> bekerja sama mengolah informasi dan mengambil keputusan gerak.'
    },
    {
      step: 'Tahap 5 dari 6 · Jalur Eferen',
      title: 'Saraf Motorik (Eferen)',
      lightboxTitle: 'Tahap 5: Bentuk Neuron Motorik Multipolar & Jenis Neuron Lainnya',
      image: 'alur-motorik.webp',
      alt: 'Diagram perbandingan bipolar interneuron, unipolar sensory neuron, dan multipolar motor neuron',
      isPhoto: false,
      text: 'Neuron yang membawa perintah dari pusat saraf menuju efektor (organ pelaksana). Saraf motorik menerjemahkan "keputusan" menjadi instruksi konkret bagi otot atau kelenjar untuk melakukan tindakan.',
      note: '<strong>Contoh pada gambar:</strong> <em>Multipolar Motor Neuron</em> (kanan) memiliki banyak dendrit dan akson panjang untuk menghantarkan perintah gerak langsung menuju serabut otot.'
    },
    {
      step: 'Tahap 6 dari 6 · Pelaksana Gerak',
      title: 'Efektor (Pelaksana Respons)',
      lightboxTitle: 'Tahap 6: Organ Efektor (Otot Lengan) Melaksanakan Respons Gerak',
      image: 'alur-rangsangan.jpg',
      alt: 'Diagram organ efektor otot lengan menarik tangan menjauhi stimulus duri kaktus',
      isPhoto: false,
      text: 'Organ yang melaksanakan respons berdasarkan perintah dari pusat saraf. Efektor utama adalah otot (menghasilkan gerakan) dan kelenjar (menghasilkan sekresi). Contoh: otot bisep berkontraksi untuk menekuk lengan, kelenjar keringat menghasilkan keringat saat panas.',
      note: '<strong>Contoh pada gambar:</strong> Perhatikan bagian bawah bertanda <em>Effector Organ</em> — otot lengan berkontraksi menghasilkan <em>Response</em> menarik tangan menjauhi duri.'
    }
  ];

  const flowNodes = document.querySelectorAll('.flow-node');
  const flowCard = document.getElementById('flowCard');
  const flowMediaBtn = document.getElementById('flowMediaBtn');
  const flowImg = document.getElementById('flowImg');
  const flowStepEl = document.getElementById('flowStep');
  const flowTitleEl = document.getElementById('flowTitle');
  const flowTextEl = document.getElementById('flowText');
  const flowNoteEl = document.getElementById('flowNote');
  const flowPrevBtn = document.getElementById('flowPrev');
  const flowNextBtn = document.getElementById('flowNext');
  let activeFlowIdx = 0;

  function selectFlowStep(idx) {
    if (idx < 0 || idx >= flowData.length) return;
    activeFlowIdx = idx;
    const d = flowData[idx];

    flowNodes.forEach((n, i) => {
      const isCurrent = i === idx;
      n.classList.toggle('flow-node--active', isCurrent);
      n.setAttribute('aria-selected', String(isCurrent));
    });

    if (flowStepEl) flowStepEl.textContent = d.step;
    if (flowTitleEl) flowTitleEl.textContent = d.title;
    if (flowTextEl) flowTextEl.textContent = d.text;
    if (flowNoteEl) flowNoteEl.innerHTML = d.note;

    if (flowImg) {
      flowImg.src = d.image;
      flowImg.alt = d.alt;
    }
    if (flowMediaBtn) {
      flowMediaBtn.dataset.lightboxSrc = d.image;
      flowMediaBtn.dataset.lightboxTitle = d.lightboxTitle;
      flowMediaBtn.setAttribute('aria-label', `Perbesar gambar ${d.title}`);
      flowMediaBtn.classList.toggle('flow-detail__media--photo', Boolean(d.isPhoto));
    }

    if (flowPrevBtn) flowPrevBtn.disabled = idx === 0;
    if (flowNextBtn) flowNextBtn.disabled = idx === flowData.length - 1;

    if (flowCard) {
      flowCard.style.animation = 'none';
      flowCard.offsetHeight;
      flowCard.style.animation = 'fadeSlide .3s ease';
    }
  }

  flowNodes.forEach(node => {
    node.addEventListener('click', () => {
      const idx = parseInt(node.dataset.flow, 10);
      selectFlowStep(idx);
    });
  });

  if (flowPrevBtn) {
    flowPrevBtn.addEventListener('click', () => selectFlowStep(activeFlowIdx - 1));
  }
  if (flowNextBtn) {
    flowNextBtn.addEventListener('click', () => selectFlowStep(activeFlowIdx + 1));
  }

  /* ── 8. Quiz ── */
  const quizQuestions = [
    {
      question: 'Bagian sistem saraf yang berfungsi sebagai pusat pengolahan informasi dan koordinasi seluruh tubuh adalah…',
      options: ['Saraf tepi', 'Sumsum tulang belakang', 'Otak', 'Saraf motorik'],
      correct: 2,
      explanation: 'Otak merupakan pusat pengolahan informasi utama. Otak menerima rangsangan dari seluruh tubuh, memprosesnya, dan mengkoordinasikan respons yang tepat.'
    },
    {
      question: 'Pada gerak refleks, sinyal diproses di bagian…',
      options: ['Otak besar (serebrum)', 'Otak kecil (serebelum)', 'Sumsum tulang belakang', 'Saraf tepi'],
      correct: 2,
      explanation: 'Gerak refleks diproses di sumsum tulang belakang untuk menghasilkan respons yang sangat cepat tanpa menunggu perintah dari otak. Ini adalah mekanisme perlindungan tubuh.'
    },
    {
      question: 'Urutan yang benar pada mekanisme gerak sadar adalah…',
      options: [
        'Rangsangan → efektor → otak → saraf motorik → reseptor',
        'Rangsangan → reseptor → saraf sensorik → otak → saraf motorik → efektor',
        'Reseptor → rangsangan → sumsum tulang belakang → otot',
        'Otot → saraf → otak → reseptor → rangsangan'
      ],
      correct: 1,
      explanation: 'Gerak sadar dimulai dari rangsangan yang ditangkap reseptor, dikirim melalui saraf sensorik ke otak untuk diproses, lalu perintah dikirim melalui saraf motorik ke efektor (otot).'
    },
    {
      question: 'Otot bisep dan trisep bekerja secara berlawanan (antagonis). Saat lengan ditekuk, yang terjadi adalah…',
      options: [
        'Bisep dan trisep sama-sama berkontraksi',
        'Bisep relaksasi, trisep berkontraksi',
        'Bisep berkontraksi, trisep relaksasi',
        'Bisep dan trisep sama-sama relaksasi'
      ],
      correct: 2,
      explanation: 'Saat menekuk lengan, otot bisep berkontraksi (memendek) untuk menarik tulang lengan bawah, sementara otot trisep relaksasi (memanjang) untuk memungkinkan gerakan tersebut.'
    },
    {
      question: 'Manakah contoh gerak refleks dalam kehidupan sehari-hari?',
      options: [
        'Menulis catatan di buku tulis',
        'Menarik tangan saat menyentuh benda panas',
        'Berjalan menuju kantin saat istirahat',
        'Mengangkat tangan untuk bertanya di kelas'
      ],
      correct: 1,
      explanation: 'Menarik tangan saat menyentuh benda panas adalah gerak refleks — terjadi secara otomatis dan sangat cepat, diproses di sumsum tulang belakang tanpa menunggu perintah otak, untuk melindungi tubuh dari cedera.'
    }
  ];

  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  const quizEl = document.getElementById('quiz');
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const feedbackEl = document.getElementById('quizFeedback');
  const nextBtn = document.getElementById('quizNext');
  const progressBar = document.getElementById('quizProgress');
  const currentSpan = document.getElementById('quizCurrent');
  const resultEl = document.getElementById('quizResult');

  function renderQuestion() {
    const q = quizQuestions[currentQuestion];
    answered = false;
    nextBtn.disabled = true;
    feedbackEl.className = 'quiz__feedback';
    feedbackEl.textContent = '';

    questionEl.textContent = q.question;
    currentSpan.textContent = currentQuestion + 1;
    progressBar.style.width = ((currentQuestion + 1) / quizQuestions.length * 100) + '%';

    optionsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz__option';
      btn.innerHTML = `<span class="quiz__option-letter">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener('click', () => selectAnswer(i, btn));
      optionsEl.appendChild(btn);
    });
  }

  function selectAnswer(idx, btn) {
    if (answered) return;
    answered = true;

    const q = quizQuestions[currentQuestion];
    const allBtns = optionsEl.querySelectorAll('.quiz__option');
    allBtns.forEach(b => b.disabled = true);

    if (idx === q.correct) {
      btn.classList.add('correct');
      score++;
      feedbackEl.className = 'quiz__feedback quiz__feedback--correct';
      feedbackEl.innerHTML = `<strong>✓ Benar!</strong> ${q.explanation}`;
    } else {
      btn.classList.add('wrong');
      allBtns[q.correct].classList.add('correct');
      feedbackEl.className = 'quiz__feedback quiz__feedback--wrong';
      feedbackEl.innerHTML = `<strong>✗ Kurang tepat.</strong> ${q.explanation}`;
    }

    nextBtn.disabled = false;
    nextBtn.textContent = currentQuestion < quizQuestions.length - 1
      ? 'Soal Berikutnya'
      : 'Lihat Hasil';
  }

  function showResult() {
    questionEl.style.display = 'none';
    optionsEl.style.display = 'none';
    feedbackEl.style.display = 'none';
    nextBtn.style.display = 'none';
    document.querySelector('.quiz__counter').style.display = 'none';

    const iconEl = document.getElementById('resultIcon');
    const titleEl = document.getElementById('resultTitle');
    const textEl = document.getElementById('resultText');
    const scoreEl = document.getElementById('resultScore');

    scoreEl.textContent = score;
    resultEl.hidden = false;

    if (score === 5) {
      iconEl.textContent = '🏆';
      titleEl.textContent = 'Sempurna!';
      textEl.textContent = 'Luar biasa! Kamu memahami hubungan sistem saraf dan gerak manusia dengan sangat baik.';
    } else if (score >= 3) {
      iconEl.textContent = '🌟';
      titleEl.textContent = 'Bagus!';
      textEl.textContent = 'Pemahamanmu sudah cukup baik. Coba pelajari lagi materi yang kurang tepat.';
    } else {
      iconEl.textContent = '📚';
      titleEl.textContent = 'Tetap Semangat!';
      textEl.textContent = 'Yuk pelajari kembali materi di atas lalu coba lagi kuisnya.';
    }
  }

  if (quizEl && questionEl && optionsEl && nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentQuestion++;
      if (currentQuestion < quizQuestions.length) {
        renderQuestion();
      } else {
        showResult();
      }
    });

    const quizRetryBtn = document.getElementById('quizRetry');
    if (quizRetryBtn) {
      quizRetryBtn.addEventListener('click', () => {
        currentQuestion = 0;
        score = 0;
        resultEl.hidden = true;
        questionEl.style.display = '';
        optionsEl.style.display = '';
        feedbackEl.style.display = '';
        nextBtn.style.display = '';
        document.querySelector('.quiz__counter').style.display = '';
        renderQuestion();
      });
    }

    // Start quiz
    renderQuestion();
  }

  /* ── 9. Hero Image Lightbox ── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  let lastTrigger = null;

  function openLightbox(trigger) {
    const src = trigger.dataset.lightboxSrc;
    const title = trigger.dataset.lightboxTitle || 'Diagram Anatomi';
    const img = trigger.querySelector('img');
    if (!src || !lightbox) return;

    lastTrigger = trigger;
    lightboxImg.src = src;
    lightboxImg.alt = img ? img.alt : title;
    lightboxTitle.textContent = title;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox-src]');
    if (trigger) openLightbox(trigger);
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ── 10. Spine disorder category filter (Kelainan Tulang Belakang page) ── */
  const spineFilterBtns = document.querySelectorAll('.spine-filter-btn[data-spine-filter]');
  const spineCards = document.querySelectorAll('.spine-card[data-category]');

  if (spineFilterBtns.length && spineCards.length) {
    spineFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.spineFilter || 'all';

        spineFilterBtns.forEach(b => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        spineCards.forEach(card => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.hidden = !match;
          if (match) {
            card.classList.add('revealed');
          }
        });
      });
    });
  }

});

