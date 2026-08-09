  const products = [
    {
      name: "Kitchen Set Minimalis Modern",
      price: "Rp 1.750.000",
      image: "images/Kitchen-set.jpg",
      desc: "Kitchen set custom dengan desain minimalis yang memaksimalkan ruang penyimpanan. Menggunakan material berkualitas, dilengkapi kabinet atas dan bawah sehingga dapur terlihat lebih rapi, modern, dan fungsional.",
      detail: "Ukuran 100 x 35 x 80 cm (P x L x T). Material blockmin, finishing HPL.",
      custom: ["Ukuran dan warna custom"]
    },
    {
      name: "Meja Rias LED Modern",
      price: "Rp 4.750.000",
      image: "images/Meja-rias.jpg",
      desc: "Meja rias dengan cermin LED dan display cabinet kaca di kedua sisi. Dilengkapi laci penyimpanan yang luas sehingga perlengkapan makeup dan aksesori tetap tertata rapi dengan pencahayaan yang optimal.",
      detail: "Ukuran 150 x 40 x 170 cm. Material blockmin, finishing HPL.",
      custom: ["Ukuran dan warna custom"]
    },
    {
      name: "Lemari Sliding 2 Pintu + Display Cabinet",
      price: "Rp 8.750.000",
      image: "images/Lemari-2-pintu.jpg",
      desc: "Lemari pakaian pintu geser dengan kombinasi display cabinet kaca dan rak terbuka di sisi samping. Desain modern yang memberikan ruang penyimpanan luas sekaligus area untuk memajang dekorasi atau koleksi favorit.",
      detail: "Ukuran 200 x 55 x 240 cm, bisa dipesan lebih pendek/tinggi. Material blockmin, finishing HPL.",
      custom: ["Ukuran dan warna custom"]
    },
    {
      name: "Lemari Sliding Gantung 2 Pintu Cermin + Display Kaca",
      price: "Rp 9.850.000",
      image: "images/Lemari-2-pintu-cabinet.jpg",
      desc: "Lemari pakaian custom dengan pintu cermin full body yang membuat ruangan terasa lebih luas. Dilengkapi display cabinet kaca di samping untuk menampilkan koleksi, tas, atau dekorasi dengan tampilan elegan.",
      detail: "Ukuran 240 x 55 x 244 cm. Material blockmin, finishing HPL.",
      custom: ["Ukuran dan warna custom"]
    },
    {
      name: "Lemari Sliding 3 Pintu Full Cermin",
      price: "Rp 7.550.000",
      image: "images/Lemari-3-pintu-cabinet.jpg",
      desc: "Lemari pakaian tiga pintu geser dengan desain minimalis dan cermin penuh. Memiliki kapasitas penyimpanan yang besar sehingga cocok untuk kamar utama maupun keluarga.",
      detail: "Ukuran 240 x 55 x 250 cm. Material blockboard, finishing lamination paper.",
      custom: ["Ukuran dan warna custom"]
    },
    {
      name: "Lemari Sliding 6 Pintu Full Cermin",
      price: "Rp 5.550.000",
      image: "images/Lemari-6-pintu.jpg",
      desc: "Lemari pakaian berukuran besar dengan enam panel pintu geser bercermin. Solusi ideal untuk kebutuhan penyimpanan maksimal tanpa mengurangi kesan modern dan elegan pada ruangan.",
      detail: "Ukuran 240 x 55 x 190 cm. Material blockboard, finishing lamination paper.",
      custom: ["Ukuran dan warna custom"]
    }
  ];

  const waNumber = "6289531727127";
  const grid = document.getElementById('productGrid');

  const phSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="10" r="1.5"/><path d="M3 16l5-4 4 3 3-2 6 5"/></svg>`;
  const phFallback = `Ganti dengan foto produk<br>(.jpg)`;

  // Render foto asli (p.image) jika filenya ada; kalau file belum ditemukan,
  // otomatis kembali ke placeholder ikon lewat onerror -> showPlaceholder().
  function showPlaceholder(imgEl){
    imgEl.parentElement.innerHTML = `${phSvg}<small>${phFallback}</small>`;
  }
  window.showPlaceholder = showPlaceholder;

  function renderPhoto(p){
    if(!p.image){
      return `<div class="ph">${phSvg}<small>${phFallback}</small></div>`;
    }
    return `<div class="ph ph-img">
      <img src="${p.image}" alt="${p.name}" onerror="showPlaceholder(this)">
    </div>`;
  }

  function waLink(productName){
    const text = encodeURIComponent(`Halo Furniture Ollshop, saya ingin pesan "${productName}". Apakah masih tersedia?`);
    return `https://wa.me/${waNumber}?text=${text}`;
  }

  products.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'card reveal';
    card.innerHTML = `
      ${renderPhoto(p)}
      <div class="card-body">
        <h3>${p.name}</h3>
        <span class="price">${p.price}</span>
        <p class="desc">${p.desc}</p>
        <div class="tags">
          ${p.custom.slice(0,2).map(c => `<span class="tag">${c}</span>`).join('')}
        </div>
        <div class="card-actions">
          <button class="btn btn-outline btn-sm" onclick="openModal(${i})">Lihat Detail</button>
          <a class="btn btn-primary btn-sm" href="${waLink(p.name)}" target="_blank" rel="noopener">Pesan via WA</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  function openModal(i){
    const p = products[i];
    const backdrop = document.getElementById('modalBackdrop');
    document.getElementById('modalContent').innerHTML = `
      <button class="modal-close" onclick="closeModal()">✕</button>
      ${renderPhoto(p)}
      <h3>${p.name}</h3>
      <span class="price">${p.price}</span>
      <p style="color:var(--ink-soft); font-size:14.5px;">${p.detail}</p>
      <div class="opt-title">Pilihan Custom</div>
      <div class="opt-list">${p.custom.map(c => `<span class="opt-chip">${c}</span>`).join('')}</div>
      <a class="btn btn-primary" style="margin-top:22px; width:100%; justify-content:center;" href="${waLink(p.name)}" target="_blank" rel="noopener">Pesan Produk Ini via WhatsApp</a>
    `;
    backdrop.classList.add('open');
  }
  function closeModal(){ document.getElementById('modalBackdrop').classList.remove('open'); }
  document.getElementById('modalBackdrop').addEventListener('click', (e) => {
    if(e.target.id === 'modalBackdrop') closeModal();
  });

  // scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); observer.unobserve(e.target); } });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
