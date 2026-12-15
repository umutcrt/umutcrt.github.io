// The URL carries the language between pages. No cookies or local storage.
(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.lang');
  const trigger = menu.querySelector('summary');
  const options = [...menu.querySelectorAll('[data-language]')];
  const lang = value => {
    const code = (value || '').toLowerCase().split(/[-_]/)[0];
    return options.some(o => o.dataset.language === code) ? code : '';
  };
  function sync() {
    const url = new URL(location.href);
    const code = lang(url.hash.slice(1)) || lang(url.searchParams.get('lang')) ||
      (navigator.languages || [navigator.language]).map(lang).find(Boolean) || 'en';
    root.lang = code;
    root.dir = code === 'ar' ? 'rtl' : 'ltr';
    document.title = document.querySelector('#titles [data-l="'+code+'"]').textContent;
    for (const o of options) {
      const current = o.dataset.language === code;
      if (current) {
        o.setAttribute('aria-current','true');
        trigger.querySelector('span').textContent = o.dataset.short;
        trigger.setAttribute('aria-label',o.textContent);
      } else o.removeAttribute('aria-current');
      const choice = new URL(url);
      if (lang(choice.hash.slice(1))) choice.hash = '';
      choice.searchParams.set('lang',o.dataset.language);
      o.href = choice.href;
    }
    document.querySelectorAll('a[data-route]').forEach(a => {
      const to = new URL(a.href);
      to.searchParams.set('lang',code);
      a.href = to.href;
    });
  }
  const close = () => { menu.open = false; trigger.focus({preventScroll:true}); };
  for (const o of options) o.addEventListener('click',event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null,'',o.href);
    sync();
    close();
  });
  document.addEventListener('click',e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown',e => { if (e.key === 'Escape' && menu.open) close(); });
  menu.addEventListener('focusout',e => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
  window.addEventListener('hashchange',sync);
  window.addEventListener('popstate',sync);
  sync();
  root.classList.add('js');
})();
