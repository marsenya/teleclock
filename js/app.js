(() => {
  const $ = id => document.getElementById(id);
  const tick = () => { $('now').textContent = new Date().toLocaleTimeString('ru-RU'); };
  tick();
  setInterval(tick, 250);

  let pct = 0, ready = false;
  const loaded = () => { ready = true; };
  if (document.readyState === 'complete') loaded();
  else addEventListener('load', loaded);
  setTimeout(loaded, 6000); // не держим пользователя, если что-то зависло

  const timer = setInterval(() => {
    pct = Math.min(pct + 2, ready ? 100 : 90);
    $('pct').textContent = pct;
    $('fill').style.width = pct + '%';
    if (pct === 100) {
      clearInterval(timer);
      $('loader').classList.add('done');
      document.body.classList.remove('loading');
    }
  }, 40);
})();
