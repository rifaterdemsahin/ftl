(function renderSharedHeader() {
  const mount = document.getElementById('shared-header');
  if (!mount) return;

  const path = window.location.pathname.split('/').pop() || 'index.html';
  const links = [
    { href: 'index.html', label: '🛸 FTL Simulation Lab' },
    { href: 'physics-laws.html', label: '⚖️ Newton & Thermodynamics' },
    { href: 'propulsion.html', label: '🚀 Current Propulsion' },
    { href: 'sci-fi.html', label: '🎬 Sci-Fi FTL' }
  ];

  const subtitle = mount.dataset.subtitle || '🌌 Spacetime Metric Simulation & Interstellar Drive Architecture';
  const title = mount.dataset.title || '🚀 BEYOND THE STARS // FTL PROPULSION LAB';

  const navHtml = links.map(l => {
    const active = path === l.href || (path === '' && l.href === 'index.html') ? ' active' : '';
    return `<a href="${l.href}" class="nav-pill${active}">${l.label}</a>`;
  }).join('');

  mount.innerHTML = `
    <header>
      <div class="brand">
        <a href="index.html" class="brand-badge" style="text-decoration:none;">🛸</a>
        <div>
          <h1>${title}</h1>
          <p>${subtitle}</p>
        </div>
      </div>
      <nav class="nav-pills">${navHtml}</nav>
    </header>
  `;
})();
