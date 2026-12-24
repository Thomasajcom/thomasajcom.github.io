/* The ten enemies: the page. It only shows them. Nothing is saved. */
{
  const $ = (s) => document.querySelector(s), E = globalThis.ENEMIES;
  const ICON = { hit: '<path d="M5 19 16 8M13 4c4 0 7 3 7 7l-5-1-2-2z"/>', huge: '<path d="M4 20 13 11M11 3c5 0 10 5 10 10l-6-2-3-3zM3 9l3 1M8 3l1 3M15 21l-1-3"/>', move: '<path d="M3 12h16M13 6l6 6-6 6"/>', brace: '<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/>', mend: '<path d="M12 5v14M5 12h14"/>', junk: '<path d="M6 4h12v16H6zM9 9l6 6M15 9l-6 6"/>', quiet: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>' };

  $('#list').innerHTML = E.map((e) => `<article id="${e.id}">${enemyPicture(e)}<div><h2>${e.name}<small>Starts ${e.start}</small><small>${e.leaves ? 'Leaves when beaten back' : 'Never leaves'}</small></h2><p class="line">${e.line}</p><ol aria-label="Turn by turn, over and over">${e.loop.map((t) => `<li class="${t[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t[0]]}</svg><b>${t[1]}</b><span>${t[2]}</span></li>`).join('')}</ol><dl><dt>Aims for</dt><dd>${e.target}</dd><dt>Punishes</dt><dd>${e.habit}</dd><dt>How you win</dt><dd>${e.win}</dd><dt>Captains</dt><dd>${e.who}</dd></dl></div></article>`).join('');
  $('#jump').innerHTML = E.map((e) => `<a href="#${e.id}">${e.name}</a>`).join('');
}
