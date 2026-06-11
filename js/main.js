document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMobile = document.querySelector('.nav-mobile');
  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
      navMobile.classList.toggle('open');
      document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
    });
    navMobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  document.querySelectorAll('.enquiry-form, .contact-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you! Your enquiry has been received. We will contact you shortly.');
      form.reset();
    });
  });
});

function renderPropertyCard(p) {
  return `
    <a href="property.html?id=${p.id}" class="property-card">
      <div class="property-card-image">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <span class="property-badge">${p.status}</span>
        <span class="property-type">${p.type}</span>
      </div>
      <div class="property-card-body">
        <div class="property-price">${p.price}</div>
        <h3>${p.title}</h3>
        <div class="property-location">📍 ${p.location}</div>
        <div class="property-meta">
          <span>🛏 ${p.beds} Beds</span>
          <span>🛁 ${p.baths} Baths</span>
          <span>📐 ${p.sqft.toLocaleString()} sqft</span>
        </div>
      </div>
    </a>`;
}

function initListings(containerId, filter = 'all', limit = null) {
  const el = document.getElementById(containerId);
  if (!el || typeof PROPERTIES === 'undefined') return;

  let list = filter === 'all' ? PROPERTIES : PROPERTIES.filter(p => p.type.toLowerCase() === filter.toLowerCase());
  if (limit) list = list.slice(0, limit);
  el.innerHTML = list.map(renderPropertyCard).join('');
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      initListings('listings-grid', btn.dataset.filter);
    });
  });
}

function initPropertyDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  const p = PROPERTIES.find(x => x.id === id);
  if (!p) {
    document.getElementById('property-detail').innerHTML = '<p>Property not found. <a href="listings.html">View all listings</a></p>';
    return;
  }

  document.title = `${p.title} — Prestige Homes`;
  const mainImg = document.getElementById('gallery-main');
  if (mainImg) mainImg.src = p.gallery[0];

  const thumbs = document.getElementById('gallery-thumbs');
  if (thumbs) {
    thumbs.innerHTML = p.gallery.map((src, i) =>
      `<img src="${src}" alt="Gallery ${i + 1}" class="${i === 0 ? 'active' : ''}" onclick="setMainImage('${src}', this)">`
    ).join('');
  }

  document.getElementById('detail-price').textContent = p.price;
  document.getElementById('detail-title').textContent = p.title;
  document.getElementById('detail-location').textContent = '📍 ' + p.location;
  document.getElementById('detail-beds').textContent = p.beds;
  document.getElementById('detail-baths').textContent = p.baths;
  document.getElementById('detail-sqft').textContent = p.sqft.toLocaleString();
  document.getElementById('detail-type').textContent = p.type;
  document.getElementById('detail-desc').textContent = p.description;
  document.getElementById('features-list').innerHTML = p.features.map(f => `<span class="feature-tag">${f}</span>`).join('');
  const propField = document.querySelector('input[name="property"]');
  if (propField) propField.value = p.title;
}

function setMainImage(src, el) {
  document.getElementById('gallery-main').src = src;
  document.querySelectorAll('#gallery-thumbs img').forEach(img => img.classList.remove('active'));
  el.classList.add('active');
}
