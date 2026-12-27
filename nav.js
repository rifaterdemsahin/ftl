(function renderSharedChrome() {
  const LAST_DEPLOYED = '2026-12-27 12:48 UTC';

  const mount = document.getElementById('shared-header');
  if (mount) {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const links = [
      { href: 'index.html', label: '🛸 FTL Lab' },
      { href: 'physics-laws.html', label: '⚖️ Newton & Thermo' },
      { href: 'propulsion.html', label: '🚀 Propulsion' },
      { href: 'sci-fi.html', label: '🎬 Sci-Fi FTL' },
      { href: 'skateboard.html', label: '🛹 Skateboard' },
      { href: 'internal-stiction-theory.html', label: '🧲 Engine Theory' },
      { href: 'spherical-rotation.html', label: '🔮 Sphere Rotation' },
      { href: 'two-ball-orientations.html', label: '🔴🔵 2-Ball Orientations' },
      { href: 'orthogonal-90-variation.html', label: '📐 90° Orthogonal' },
      { href: 'variable-speed-com.html', label: '⚡ Variable Speeds' },
      { href: 'atomic-electron-drive.html', label: '⚛️ Atomic Orbit' },
      { href: 'agents.html', label: '🤖 Agents' },
      { href: 'whitepaper.html', label: '📄 Whitepaper' }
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
  }

  function injectFooter() {
    const footerMount = document.getElementById('shared-footer') || document.querySelector('footer');
    if (!footerMount) return;
    footerMount.outerHTML = `
      <footer id="shared-footer" style="margin-top:32px; padding-top:18px; border-top:1px solid #1e293b; display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; font-size:0.8rem; color:#94a3b8;">
        <div>🚀 FTL // Beyond the Stars — Interstellar Propulsion &amp; Physics Lab</div>
        <div>🕒 Last Deployed: <strong style="color:#38bdf8; font-family:monospace;">${LAST_DEPLOYED}</strong> | <a href="agents.html" style="color:#34d399; text-decoration:none;">🤖 Agents</a> | <a href="whitepaper.html" style="color:#c084fc; text-decoration:none;">📄 Whitepaper</a> | <a href="https://github.com/rifaterdemsahin/ftl" style="color:#38bdf8; text-decoration:none;">📦 GitHub</a></div>
      </footer>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectFooter);
  } else {
    injectFooter();
  }
})();
