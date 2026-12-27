(function renderSharedHeader() {
  const mount = document.getElementById('shared-header');
  if (!mount) return;

  const path = window.location.pathname.split('/').pop() || 'index.html';
  const links = [
    { href: 'index.html', label: '🛸 FTL Lab' },
    { href: 'physics-laws.html', label: '⚖️ Newton & Thermo' },
    { href: 'propulsion.html', label: '🚀 Propulsion' },
    { href: 'sci-fi.html', label: '🎬 Sci-Fi FTL' },
    { href: 'skateboard.html', label: '🛹 Skateboard Stiction' },
    { href: 'internal-stiction-theory.html', label: '🧲 AI Stiction Theory' }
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
