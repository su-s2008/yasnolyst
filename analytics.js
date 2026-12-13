// ID створює дорослий у своєму акаунті Google Analytics, вигляд: G-XXXXXXXXXX
const GA_ID = '';

(() => {
  if (!GA_ID) return;
  const read = () => { try { return localStorage.getItem('ga-consent'); } catch { return null; } };
  const start = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(s);
  };
  const ask = () => {
    const box = document.createElement('div');
    box.className = 'sheet';
    box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:10';
    box.append('Дозволити Google Analytics рахувати відвідування? Для цього Google використовує cookie. Фото й текст листів ми туди не передаємо. ');
    for (const [label, value] of [['Дозволити', 'yes'], ['Відмовитися', 'no']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.onclick = () => {
        try { localStorage.setItem('ga-consent', value); } catch {}
        box.remove();
        if (value === 'yes') start();
      };
      box.append(b, ' ');
    }
    document.body.append(box);
  };
  // кнопка, щоб змінити свій вибір
  const change = document.createElement('button');
  change.type = 'button';
  change.textContent = 'Налаштування cookie';
  change.onclick = () => {
    try { localStorage.removeItem('ga-consent'); } catch {}
    window[`ga-disable-${GA_ID}`] = true;
    for (const c of document.cookie.split(';')) {
      const name = c.split('=')[0].trim();
      if (name.startsWith('_ga')) {
        for (const domain of ['', `;domain=${location.hostname}`]) document.cookie = `${name}=;max-age=0;path=/${domain}`;
      }
    }
    location.reload();
  };
  document.body.append(change);
  const choice = read();
  if (choice === 'yes') start();
  else if (choice !== 'no') ask();
})();
