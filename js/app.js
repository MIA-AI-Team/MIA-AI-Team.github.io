(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const ar = document.documentElement.lang === 'ar';
  const theme = $('#theme-toggle-btn');
  function icons() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#theme-icon-sun').style.display = dark ? 'block' : 'none';
    $('#theme-icon-moon').style.display = dark ? 'none' : 'block';
  }
  icons();
  theme.onclick = () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mia-theme', root.dataset.theme); } catch {}
    icons();
  };
  const menu = $('#mobile-menu-btn'), drawer = $('#mobile-drawer');
  function toggle(open) {
    drawer.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    drawer.setAttribute('aria-hidden', !open);
    $('main').inert = $('footer').inert = open;
  }
  menu.onclick = () => toggle(!drawer.classList.contains('open'));
  matchMedia('(max-width:1024px)').onchange = () => toggle(false);
  window.addEventListener('pageshow', () => toggle(false));

  const dialog = $('#finder'), input = $('#search-input');
  function results() {
    const query = input.value.trim().toLowerCase();
    const matches = window.siteSearch.filter(p => (p.title+' '+p.keywords).toLowerCase().includes(query));
    const box = $('#search-results');
    box.replaceChildren();
    if (!matches.length) box.textContent = ar ? 'لا توجد نتائج' : 'No results found';
    for (const p of matches) {
      const a = document.createElement('a');
      a.href = p.url;
      a.textContent = p.title;
      box.append(a);
    }
  }
  function find() {
    toggle(false);
    dialog.showModal();
    input.select();
    results();
  }
  $('#open-search-btn').onclick = find;
  input.oninput = results;
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  input.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('#search-results a')?.click();
    }
  };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggle(false);
      menu.focus();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      find();
    }
  });
  const pipeline = $('.pipeline');
  if (pipeline) {
    const button = pipeline.querySelector('[data-expand]');
    const stages = [...pipeline.querySelectorAll('details')];
    const expanded = () => stages.every(stage => stage.open);
    function syncLabel() {
      button.textContent = expanded() ? button.dataset.collapse : button.dataset.expand;
    }
    stages.forEach(stage => stage.addEventListener('toggle', syncLabel));
    button.onclick = () => {
      const open = !expanded();
      stages.forEach(stage => stage.open = open);
      syncLabel();
    };
    syncLabel();
    button.hidden = false;
  }
  all('[data-filter]').forEach(btn => btn.onclick = () => {
    all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    all('[data-category]').forEach(card => {
      card.hidden = btn.dataset.filter !== 'all' && card.dataset.category !== btn.dataset.filter;
    });
  });
  all('[data-step]').forEach(btn => btn.onclick = () => {
    const card = btn.closest('article');
    card.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    card.querySelectorAll('.step-copy').forEach((p,i) => p.hidden = i !== Number(btn.dataset.step));
  });
  all('[data-copy]').forEach(btn => {
    const initial = btn.textContent;
    btn.onclick = async () => {
      const block = document.getElementById(btn.dataset.copy);
      try {
        await navigator.clipboard.writeText(block.textContent);
        btn.textContent = ar ? 'تم النسخ' : 'Copied';
      } catch {
        const details = block.closest('details');
        if (details) details.open = true;
        const range = document.createRange();
        range.selectNodeContents(block);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        btn.textContent = ar ? 'انسخ النص المحدد' : 'Copy selected text';
      }
      setTimeout(() => btn.textContent = initial, 2400);
    };
  });
  // Keep the initial viewport and all no-script content visible.
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!motion.matches && 'IntersectionObserver' in window) {
    const reveals = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        reveals.unobserve(el);
        if (motion.matches || el.contains(document.activeElement)) continue;
        el.animate([
          {opacity:0.18, transform:'translateY(16px)'},
          {opacity:1, transform:'translateY(0)'}
        ], {duration:440, easing:'cubic-bezier(.22,1,.36,1)'});
      }
    }, {rootMargin:'0px 0px -24px'});
    document.querySelectorAll('.section-header, .section article, .timeline li, .demo, .technical, .quiz-card').forEach(el => {
      if (el.getBoundingClientRect().top >= innerHeight) reveals.observe(el);
    });
    motion.addEventListener('change', () => {
      if (motion.matches) reveals.disconnect();
    });
  }
  async function updateStats() {
    if (!$('[data-repo]')) return;
    const key = 'mia-repositories-v2';
    let cached;
    try { cached = JSON.parse(sessionStorage.getItem(key)); } catch {}
    if (!cached || Date.now() - cached.time > 1800000) {
      const res = await fetch('https://api.github.com/orgs/MIA-AI-Team/repos?per_page=100');
      if (!res.ok) return;
      const repos = await res.json();
      cached = {time:Date.now(), stats:Object.fromEntries(repos.map(r=>[r.name.toLowerCase(), [r.stargazers_count,r.forks_count]]))};
      try { sessionStorage.setItem(key, JSON.stringify(cached)); } catch {}
    }
    all('[data-repo]').forEach(el => {
      const stats = cached.stats[el.dataset.repo.toLowerCase()];
      if (stats) el.textContent = `★ ${stats[0]} · ${stats[1]} ${ar?'تفرعات':'forks'}`;
    });
  }
  updateStats().catch(()=>{}); // Site remains available offline.
})();
