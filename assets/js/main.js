(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem('lantern-' + k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem('lantern-' + k, v); } catch { /* storage is off */ } },
  };

  /* Color scheme */
  const schemeButtons = $$('[data-scheme-set]');
  const showScheme = () => schemeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.schemeSet === root.dataset.scheme)));
  schemeButtons.forEach((b) => b.addEventListener('click', () => {
    root.dataset.scheme = b.dataset.schemeSet;
    store.set('scheme', b.dataset.schemeSet);
    showScheme();
    b.closest('details').open = false;
  }));
  showScheme();

  /* Dropdowns close on a click elsewhere and on Escape */
  document.addEventListener('click', (e) => {
    $$('.dropdown[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('.dropdown[open]').forEach((d) => {
      if (d.contains(document.activeElement)) $('summary', d).focus();
      d.open = false;
    });
  });

  /* Sidebar: a column that can be hidden on wide screens, a drawer on narrow ones */
  const toggle = $('[data-sidebar-toggle]');
  if (toggle) {
    const wide = matchMedia('(min-width: 1012px)');
    const isOpen = () => (wide.matches ? root.dataset.sidebar !== 'closed' : root.dataset.drawer === 'open');
    const show = () => toggle.setAttribute('aria-expanded', String(isOpen()));
    const closeDrawer = () => { delete root.dataset.drawer; show(); };
    toggle.addEventListener('click', () => {
      const open = !isOpen();
      if (wide.matches) {
        root.dataset.sidebar = open ? 'open' : 'closed';
        store.set('sidebar', root.dataset.sidebar);
      } else if (open) root.dataset.drawer = 'open';
      else delete root.dataset.drawer;
      show();
    });
    wide.addEventListener('change', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && root.dataset.drawer) { closeDrawer(); toggle.focus(); }
    });
    show();
    const bar = $('.sidebar');
    const current = $('.tree [aria-current]', bar);
    if (current && current.offsetTop > bar.clientHeight - 80) bar.scrollTop = current.offsetTop - bar.clientHeight / 2;
  }

  /* Copy buttons */
  const report = (button, ok) => {
    const text = ok ? button.dataset.copied : button.dataset.failed;
    button.restore ??= [...button.childNodes];
    clearTimeout(button.timer);
    button.textContent = text;
    button.timer = setTimeout(() => button.replaceChildren(...button.restore), 2000);
  };
  $$('[data-copy-code]').forEach((b) => b.addEventListener('click', async () => {
    const code = $$('pre code', b.closest('.code')).pop().cloneNode(true);
    $$('.ln, .lnt', code).forEach((n) => n.remove());
    try { await navigator.clipboard.writeText(code.textContent.replace(/\n$/, '')); report(b, true); } catch { report(b, false); }
  }));
  $$('[data-copy-url]').forEach((b) => b.addEventListener('click', async () => {
    try {
      const text = fetch(b.dataset.copyUrl).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); });
      // Safari only allows a copy that starts during the click, so hand it the promise.
      if (window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then((t) => new Blob([t], { type: 'text/plain' })) })]);
      } else await navigator.clipboard.writeText(await text);
      report(b, true);
    } catch { report(b, false); }
  }));

  /* Tabs: sets with the same group switch together, and the choice is kept */
  const tabSets = $$('[data-tabs]').map((set) => {
    const panels = $$(':scope > .tab', set);
    const list = document.createElement('div');
    list.className = 'tab-list';
    list.setAttribute('role', 'tablist');
    const buttons = panels.map((panel, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = panel.dataset.label;
      b.id = `${set.id}-tab-${i}`;
      panel.id = `${set.id}-panel-${i}`;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', b.id);
      list.append(b);
      return b;
    });
    const select = (label) => {
      const at = panels.findIndex((p) => p.dataset.label === label);
      if (at < 0) return;
      panels.forEach((p, i) => { p.hidden = i !== at; });
      buttons.forEach((b, i) => { b.setAttribute('aria-selected', String(i === at)); b.tabIndex = i === at ? 0 : -1; });
    };
    const group = set.dataset.tabs;
    const choose = (b) => {
      const before = b.getBoundingClientRect().top;
      if (group) {
        store.set('tab-' + group, b.textContent);
        tabSets.filter((s) => s.group === group).forEach((s) => s.select(b.textContent));
      } else select(b.textContent);
      window.scrollBy({ top: b.getBoundingClientRect().top - before, behavior: 'instant' });
    };
    buttons.forEach((b, i) => {
      b.addEventListener('click', () => choose(b));
      b.addEventListener('keydown', (e) => {
        const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: buttons.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        const next = buttons[(to + buttons.length) % buttons.length];
        next.focus();
        choose(next);
      });
    });
    set.prepend(list);
    set.classList.add('tabs-ready');
    if (panels.length) select(panels[0].dataset.label);
    if (group) select(store.get('tab-' + group));
    return { group, select };
  });

  /* Table of contents: mark the section being read */
  const tocLinks = $$('[data-toc] a');
  if (tocLinks.length) {
    const targets = tocLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    let waiting = false;
    const mark = () => {
      waiting = false;
      let at = 0;
      targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < 160) at = i; });
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) at = targets.length - 1;
      tocLinks.forEach((a, i) => a.classList.toggle('active', i === at));
    };
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }

  /* Recommended row */
  $$('[data-carousel]').forEach((el) => {
    const track = $('[data-carousel-track]', el);
    const back = $('[data-carousel-back]', el);
    const next = $('[data-carousel-next]', el);
    const update = () => {
      const room = track.scrollWidth - track.clientWidth;
      back.parentElement.hidden = room < 2;
      const at = Math.abs(track.scrollLeft);
      back.disabled = at < 2;
      next.disabled = at > room - 2;
    };
    const move = (dir) => {
      const rtl = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
      track.scrollBy({ left: dir * rtl * track.firstElementChild.offsetWidth, behavior: 'smooth' });
    };
    back.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });

  /* Article filter on landing pages */
  const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  $$('[data-articles]').forEach((el) => {
    const query = $('[data-articles-query]', el);
    const category = $('[data-articles-category]', el);
    const empty = $('[data-articles-empty]', el);
    const cells = $$('.cell', el).map((node) => ({ node, text: fold(node.textContent), category: node.dataset.category }));
    const filter = () => {
      const words = fold(query.value).split(/\s+/).filter(Boolean);
      const wanted = category ? category.value : '';
      let shown = 0;
      cells.forEach((c) => {
        const ok = (!wanted || c.category === wanted) && words.every((w) => c.text.includes(w));
        c.node.hidden = !ok;
        if (ok) shown += 1;
      });
      empty.textContent = shown ? '' : empty.dataset.text;
    };
    query.addEventListener('input', filter);
    if (category) category.addEventListener('change', filter);
    filter();
  });

  /* Feedback */
  $$('[data-feedback]').forEach((form) => form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = $('[data-feedback-status]', form);
    const button = $('.button', form);
    button.disabled = true;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      $$('fieldset, .feedback-more', form).forEach((n) => { n.hidden = true; });
      status.textContent = form.dataset.thanks;
    } catch {
      status.textContent = form.dataset.error;
      button.disabled = false;
    }
  }));

  /* Search */
  const dialog = $('#search');
  if (!dialog) return;
  const input = $('input', dialog);
  const status = $('.search-status', dialog);
  const results = $('.search-results', dialog);
  let index = null;
  let selected = -1;

  const load = () => {
    index ??= fetch(dialog.dataset.index)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((pages) => pages.map((p) => ({ ...p, ft: fold(p.t), fd: fold(p.d), fc: fold(p.c), fb: fold(p.b) })));
    index.catch(() => { index = null; });
    return index;
  };

  // Every word has to be somewhere in the page. Titles count most, then descriptions, then text.
  const score = (p, words, phrase) => {
    let total = 0;
    for (const w of words) {
      const at = p.ft.indexOf(w);
      let s = 0;
      if (at === 0 || (at > 0 && /[^\p{L}\p{N}]/u.test(p.ft[at - 1]))) s = 12;
      else if (at > 0) s = 7;
      if (p.fd.includes(w)) s += 4;
      if (p.fc.includes(w)) s += 2;
      if (p.fb.includes(w)) s += 1;
      if (!s) return 0;
      total += s;
    }
    if (p.ft === phrase) total += 30;
    else if (p.ft.includes(phrase)) total += 10;
    else if (p.fb.includes(phrase)) total += 3;
    return total;
  };

  const highlight = (el, text, words) => {
    const pattern = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|');
    text.split(new RegExp(`(${pattern})`, 'giu')).forEach((part, i) => {
      if (i % 2) { const m = document.createElement('mark'); m.textContent = part; el.append(m); } else el.append(part);
    });
    return el;
  };

  const excerpt = (p, words) => {
    if (p.d && words.some((w) => p.fd.includes(w) || p.ft.includes(w))) return p.d;
    const at = Math.min(...words.map((w) => p.fb.indexOf(w)).filter((i) => i >= 0));
    if (!Number.isFinite(at)) return p.d || p.b.slice(0, 140);
    const start = Math.max(0, p.b.lastIndexOf(' ', Math.max(0, at - 50)) + 1);
    const end = start + 160;
    return (start ? '… ' : '') + p.b.slice(start, end) + (end < p.b.length ? ' …' : '');
  };

  const select = (at) => {
    const items = [...results.children];
    selected = items.length ? (at + items.length) % items.length : -1;
    items.forEach((li, i) => li.setAttribute('aria-selected', String(i === selected)));
    if (selected >= 0) {
      input.setAttribute('aria-activedescendant', items[selected].id);
      items[selected].scrollIntoView({ block: 'nearest', behavior: 'instant' });
    } else input.removeAttribute('aria-activedescendant');
  };

  const run = async () => {
    const typed = input.value.trim();
    const phrase = fold(typed);
    const words = [...new Set(phrase.split(/\s+/).filter(Boolean))];
    const finish = (message, items = []) => {
      status.textContent = message;
      results.replaceChildren(...items);
      input.setAttribute('aria-expanded', String(items.length > 0));
      select(0);
    };
    if (!words.length) { finish(dialog.dataset.hint); return; }
    const slow = setTimeout(() => { status.textContent = dialog.dataset.loading; }, 200);
    let pages;
    try { pages = await load(); } catch { clearTimeout(slow); finish(dialog.dataset.error); return; }
    clearTimeout(slow);
    if (input.value.trim() !== typed) return;
    const found = pages.map((p) => ({ p, s: score(p, words, phrase) })).filter((r) => r.s).sort((a, b) => b.s - a.s).slice(0, 20);
    if (!found.length) { finish(dialog.dataset.empty.replace('%s', () => typed)); return; }
    finish('', found.map(({ p }, i) => {
      const li = document.createElement('li');
      li.id = `search-result-${i}`;
      li.setAttribute('role', 'option');
      const a = document.createElement('a');
      a.href = p.u;
      a.tabIndex = -1;
      if (p.c) { const c = document.createElement('small'); c.textContent = p.c; a.append(c); }
      a.append(highlight(document.createElement('strong'), p.t, words), highlight(document.createElement('span'), excerpt(p, words), words));
      li.append(a);
      li.addEventListener('mousemove', () => { if (selected !== i) select(i); });
      return li;
    }));
  };

  const open = () => {
    if (dialog.open) return;
    dialog.showModal();
    input.select();
    load().catch(() => {});
  };
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', open));
  $('[data-search-close]', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target.closest('.search-results a')) dialog.close(); });
  input.addEventListener('input', run);
  input.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    // A search field would only clear its text on Escape.
    if (e.key === 'Escape') { e.preventDefault(); dialog.close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); select(selected + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); select(selected - 1); }
    else if (e.key === 'Enter' && selected >= 0) { e.preventDefault(); $('a', results.children[selected]).click(); }
  });
  document.addEventListener('keydown', (e) => {
    const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
    if ((e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
      e.preventDefault();
      open();
    }
  });
})();
