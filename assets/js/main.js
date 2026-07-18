(() => {
  const root = document.documentElement;
  const body = document.body;
  const menu = document.querySelector('[data-menu]');
  const search = document.querySelector('[data-search]');
  const searchInput = document.querySelector('[data-search-input]');
  const searchItems = [...document.querySelectorAll('[data-search-item]')];
  const searchCount = document.querySelector('[data-search-count]');
  const searchEmpty = document.querySelector('[data-search-empty]');
  let activeOverlay = null;
  let lastFocused = null;

  const normalize = (value) => value
    .toLocaleLowerCase('en-US')
    .trim();

  const setOverlay = (overlay, open) => {
    if (!overlay) return;

    if (open && activeOverlay && activeOverlay !== overlay) {
      setOverlay(activeOverlay, false);
    }

    overlay.setAttribute('aria-hidden', String(!open));
    overlay.inert = !open;
    overlay.classList.toggle('is-open', open);
    body.classList.toggle('overlay-open', open);
    activeOverlay = open ? overlay : null;

    if (open) {
      lastFocused = document.activeElement;
      window.setTimeout(() => {
        const target = overlay === search ? searchInput : overlay.querySelector('a, button');
        target?.focus();
      }, 80);
    } else {
      lastFocused?.focus?.();
    }
  };

  document.querySelectorAll('[data-menu-open]').forEach((button) => {
    button.addEventListener('click', () => setOverlay(menu, true));
  });
  document.querySelectorAll('[data-menu-close]').forEach((button) => {
    button.addEventListener('click', () => setOverlay(menu, false));
  });
  document.querySelectorAll('[data-search-open]').forEach((button) => {
    button.addEventListener('click', () => setOverlay(search, true));
  });
  document.querySelectorAll('[data-search-close]').forEach((button) => {
    button.addEventListener('click', () => setOverlay(search, false));
  });

  const filterSearch = () => {
    const query = normalize(searchInput?.value || '');
    let visible = 0;

    searchItems.forEach((item) => {
      const match = !query || normalize(item.dataset.searchText || '').includes(query);
      item.hidden = !match;
      if (match) visible += 1;
    });

    if (searchCount) {
      const label = visible === 1 ? 'entry' : 'entries';
      searchCount.textContent = `${visible} ${label}`;
    }
    if (searchEmpty) searchEmpty.hidden = visible !== 0;
  };

  searchInput?.addEventListener('input', filterSearch);

  document.addEventListener('keydown', (event) => {
    const isTyping = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');

    if (event.key === 'Escape' && activeOverlay) {
      event.preventDefault();
      setOverlay(activeOverlay, false);
      return;
    }

    if (!isTyping && event.key.toLowerCase() === 'f') {
      event.preventDefault();
      setOverlay(search, true);
    }

    if (!isTyping && event.key.toLowerCase() === 'm') {
      event.preventDefault();
      setOverlay(menu, true);
    }
  });

  [menu, search].forEach((overlay) => {
    overlay?.addEventListener('click', (event) => {
      if (event.target === overlay) setOverlay(overlay, false);
    });
  });

  const updateClock = () => {
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Moscow',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
    document.querySelectorAll('[data-live-clock]').forEach((node) => {
      node.textContent = time;
    });
  };
  updateClock();
  window.setInterval(updateClock, 30000);

  document.querySelectorAll('[data-current-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const progress = document.querySelector('[data-reading-progress]');
  const article = document.querySelector('[data-post-content]');
  if (progress && article) {
    const updateProgress = () => {
      const bounds = article.getBoundingClientRect();
      const total = Math.max(article.offsetHeight - window.innerHeight * 0.45, 1);
      const read = Math.min(Math.max(-bounds.top + window.innerHeight * 0.25, 0), total);
      progress.style.transform = `scaleX(${read / total})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  const revealNodes = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('has-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealNodes.forEach((node) => observer.observe(node));
  }
})();
