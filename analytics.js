(() => {
  const id = document.currentScript.dataset.measurement;
  if (!/^G-[A-Z0-9]+$/.test(id)) return;
  const panel = document.getElementById('consent');
  const settings = document.getElementById('privacy');
  const key = 'wooajang-stats';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  panel.hidden = ['yes','no'].includes(choice);
  settings.hidden = false;
  settings.onclick = () => {
    panel.hidden = false;
    document.getElementById('deny').focus();
  };
  let active = false;
  function choose(allow) {
    try { localStorage.setItem(key, allow ? 'yes' : 'no'); } catch {}
    panel.hidden = true;
    window['ga-disable-' + id] = !allow;
    if (allow) start();
    else {
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.trim().split('=')[0];
        if (name === '_ga' || name === '_ga_' + id.slice(2)) {
          for (const domain of ['', '; Domain=' + location.hostname])
            document.cookie = name + '=; Path=/; Max-Age=0' + domain;
        }
      }
    }
  }
  document.getElementById('allow').onclick = () => choose(true);
  document.getElementById('deny').onclick = () => choose(false);
  if (choice === 'yes') start();
  function start() {
    if (active || location.origin !== 'https://ottomantic1-hash.github.io') return;
    active = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false});
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(tag);
  document.addEventListener('click', e => {
    if (window['ga-disable-' + id]) return;
    const target = e.target.closest('a.book,a.talk,.gallery button');
    if (!target) return;
    if (target.matches('.gallery button')) {
      const item_name = target.querySelector('b').textContent.trim();
      const item_id = target.querySelector('img').getAttribute('src').split('/').pop();
      gtag('event', 'view_item', {items:[{item_id,item_name}]});
      return;
    }
    const placement = ['dialog','.dock','.hero','#visit'].find(sel => target.closest(sel)) || 'other';
    gtag('event', target.matches('.book') ? 'booking_click' : 'talk_click', {placement});
  });
  }
})();
