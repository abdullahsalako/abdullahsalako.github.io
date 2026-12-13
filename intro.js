/* Name-writing intro: plays on the first page of every new browser session, whichever page the visit starts on.
   Loaded as a blocking script right after <body> opens. The animation itself lives in script.js. */
(function () {
  var d = document.documentElement, seen = false, force = /[?&]intro=1(?:&|$)/.test(location.search);
  try { seen = !force && sessionStorage.getItem('rv-intro') === '1'; } catch (e) {}
  if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body) return;
  try { sessionStorage.setItem('rv-intro', '1'); } catch (e) {}
  d.classList.add('intro-on');
  // failsafe: never leave the page covered if script.js never runs
  setTimeout(function () { d.classList.remove('intro-on'); }, 6000);
  var holder = document.createElement('div');
  holder.innerHTML = '<div class="intro" id="intro"><div class="intro-hand-wrap"><span class="intro-hand" id="intro-hand" aria-label="Aderemi A. Salako">Aderemi A. Salako</span></div><button class="intro-skip" id="intro-skip" type="button">Skip</button></div>';
  document.body.insertBefore(holder.firstChild, document.body.firstChild);
})();
