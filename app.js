{
/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#contenido'), nav = $('#nav');
const mezcla = ops => { // baraja las opciones, pero deja al final «todas…» y «ninguna…»
  const fin = o => /^(todas|ningun[ao])\b/i.test(o[0]); return [...baraja(ops.filter(o => !fin(o))), ...ops.filter(fin)]; };
const baraja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plano = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content.textContent; };
const norm = s => plano(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const hoy = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

/* ---------- datos derivados ---------- */
const SEC = TEMAS.flatMap(t => t.s.map(s => Object.assign(s, { tema: t })));
const CARTAS = SEC.flatMap(s => [
  ...(s.d || []).map(([f, r]) => ({ id: s.id + '/' + f, f, r, s, def: true })),
  ...(s.c || []).map(([f, r]) => ({ id: s.id + '/' + f, f, r, s }))]);
const PREG = SEC.flatMap(s => s.q.map(([e, ok, mal, ex], i) => ({ id: s.id + '#' + i, e, ok, mal, ex, s })));
/* preguntas del cuestionario: ok2 es otra respuesta que también se acepta */
const CUES = CUESTIONARIO.map(k => ({ id: 'k' + k.n, k: true, e: k.e, o: k.o, ok: k.o[k.ok], ok2: k.o[k.ok2], mal: k.o.filter((_, i) => i !== k.ok), ex: k.ex, av: k.av, img: k.img, p: k.p, s: SEC.find(s => s.id === k.s) }));
/* dibujos: DIB da el de cada tarjeta; DIBQ son preguntas de reconocer el dibujo */
const DIB = {}, DIBQ = [];
SEC.forEach(s => {
  const v = (DIBUJOS[s.id] || []).map(([t, d, r]) => [t.split(':')[0], d, r === 0 ? null : (s.d || []).find(x => plano(x[0]) === (r || t))]);
  v.forEach(([, d, def]) => { if (def) DIB[s.id + '/' + def[0]] = d; });
  const con = v.filter(x => x[2]);
  if (con.length >= 4) con.forEach(([t, d, def]) => DIBQ.push({ id: s.id + '^' + t, e: '¿Qué concepto representa este dibujo?', dib: d, ok: t, mal: baraja(con.map(x => x[0]).filter(x => x !== t)).slice(0, 3), ex: `<b>${t}</b>: ${def[1]}`, s }));
});
/* los dibujos se mueven tres vueltas al aparecer y se quedan en la última viñeta */
const mueve = svg => {
  const g = $$('g', svg); if (g.length < 2 || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  clearInterval(svg._t); let i = -1;
  const paso = () => { if (!svg.isConnected || ++i >= g.length * 3) return clearInterval(svg._t); g.forEach((x, k) => x.classList.toggle('on', k === i % g.length)); };
  svg._t = setInterval(paso, 750); paso();
};
const mira = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { mira.unobserve(e.target); mueve(e.target); } }), { threshold: .6 });
const anima = el => $$('.pto', el).forEach(x => mira.observe(x));
const viñetas = s => { const v = DIBUJOS[s.id]; return v ? `<div class="vin">${v.map(([t, d]) => `<button type="button" class="vi">${pintaDibujo(d)}<span>${t}</span></button>`).join('')}</div>${v.length > 2 ? '<button type="button" class="b lig adivina" aria-pressed="false">Adivinar por el dibujo</button>' : ''}` : ''; };
/* preguntas generadas: dada la definición, elegir el término */
const AUTO = SEC.filter(s => (s.d || []).length >= 4).flatMap(s => s.d.map(([f, r]) => ({
  id: s.id + '~' + f, e: `¿A qué corresponde?<br>${r}`, ok: f, mal: baraja(s.d.map(x => x[0]).filter(x => x !== f)).slice(0, 3), ex: `<b>${f}</b>: ${r}`, s })));
AUTO.push(...DIBQ);

/* ---------- progreso (se guarda en este navegador) ----------
   c: tarjeta -> [nivel 1..5, día en que toca]   s: secciones superadas   f: preguntas falladas
   k: pregunta del cuestionario -> 1 acertada, 0 fallada   run: test del cuestionario a medias */
const KEY = 'apuntes-is1';
const VACIO = () => ({ c: {}, s: {}, f: {}, k: {}, run: null });
let P = VACIO();
try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY))); } catch {}
const guarda = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch {} };
const nivel = c => P.c[c.id]?.[0] || 0;
const toca = c => nivel(c) && P.c[c.id][1] <= hoy();
const ESPERA = [0, 0, 2, 4, 8, 15];
const DOMINIO = 3;
const punt = (q, ok) => { if (q.k) P.k[q.id] = +ok; else if (ok) delete P.f[q.id]; else P.f[q.id] = 1; guarda(); };

/* ---------- navegación ---------- */
let teclas = null;
const pintaNav = (vista, tema) => {
  const l = (h, t, on) => `<a href="#${h}"${on ? ' aria-current="page"' : ''}>${t}</a>`;
  nav.innerHTML = l('inicio', 'Inicio', vista === 'inicio') + '<hr>' +
    TEMAS.map(t => l('tema-' + t.n, `Tema ${t.n}<span class="largo">. ${t.t}</span>`, tema === t) +
      (tema === t ? `<div class="sub">${t.s.map(s => `<a href="#${s.id}" data-sec="${s.id}" class="${P.s[s.id] ? 'hecha' : ''}">${s.t}</a>`).join('')}</div>` : '')).join('') +
    '<hr>' + l('cuestionario', 'Cuestionario', vista === 'cuestionario') + l('tarjetas', 'Tarjetas', vista === 'tarjetas') + l('test', 'Test', vista === 'test') + l('buscar', 'Buscar', vista === 'buscar');
  const a = $('[aria-current]', nav); if (a && innerWidth <= 900) nav.scrollLeft = a.offsetLeft - nav.offsetLeft - 40;
};
let temaVisto = null;
const ruta = () => {
  const h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  if (h === 'contenido') return main.focus();
  teclas = null; clearInterval(reloj);
  const s = SEC.find(x => x.id === h), t = s ? s.tema : TEMAS.find(x => 'tema-' + x.n === h);
  if (t) {
    if (temaVisto !== t) { pintaNav('tema', t); lección(t); temaVisto = t; }
    if (s) document.getElementById(s.id).scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  temaVisto = null;
  const V = { inicio, cuestionario, tarjetas, test, buscar }, v = V[h] ? h : 'inicio';
  pintaNav(v); V[v]();
  scrollTo({ top: 0, behavior: 'instant' });
};

/* ---------- inicio: el IS1 de puntos de luz ---------- */
const LETRAS = ['###..####..#.', '.#..#.....##.', '.#..#......#.', '.#...###...#.', '.#......#..#.', '.#......#..#.', '###.####..###'];
const CELDAS = LETRAS.flatMap((f, y) => [...f].flatMap((c, x) => c === '#' ? Array.from({ length: 9 }, (_, k) => [x * 3 + k % 3, y * 3 + (k / 3 | 0)]) : []))
  .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const inicio = () => {
  const vistas = CARTAS.filter(c => nivel(c)).length, dom = CARTAS.filter(c => nivel(c) >= DOMINIO).length, pend = CARTAS.filter(toca).length;
  const sig = SEC.find(s => !P.s[s.id]), kBien = Object.values(P.k).filter(Boolean).length;
  const pie = vistas ? `${vistas} de ${CARTAS.length} conceptos en marcha y ${dom} dominados.${pend ? ` En rojo, ${pend === 1 ? 'el que toca' : `los ${pend} que tocan`} hoy.` : ''}` : `Cada punto es un concepto. Se enciende a medias cuando lo empiezas, del todo cuando lo dominas y en rojo el día que toca repasarlo.`;
  const W = innerWidth > 700 ? 59 : 41; // columnas de la matriz
  main.innerHTML = `<h1>Ingeniería del Software I</h1>
    <p>Lee una sección corta, responde sus preguntas y repasa las tarjetas otro día.</p>
    <div class="pantalla"><svg class="mapa" viewBox="0 0 ${W} 23" role="img" aria-label="${pie}"><defs><pattern id="red" width="1" height="1" patternUnits="userSpaceOnUse"><circle class="r" cx=".5" cy=".5" r=".15"/></pattern></defs><rect width="${W}" height="23" fill="url(#red)"/>${CELDAS.map(([x, y], k) => {
      const i = Math.floor(k * CARTAS.length / CELDAS.length), c = CARTAS[i], n = nivel(c);
      return `<circle data-i="${i}" cx="${x + (W - 38) / 2}" cy="${y + 1.5}" r=".42" style="--x:${x}" class="c ${toca(c) ? 'toca' : n >= DOMINIO ? 'n2' : n ? 'n1' : ''}"/>`; }).join('')}</svg>
    <p id="pie">${pie}</p></div>
    <div class="wid">
      <a class="w sigue" href="#${sig ? sig.id : 'test'}"><b>${sig ? sig.t : 'Test de los seis temas'}</b><span>${sig ? (vistas ? 'Seguir' : 'Empezar') + ` por el tema ${sig.tema.n}` : 'Ya has leído todo'}<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M14 22h16M23 15l7 7-7 7"/></svg></span></a>
      <a class="w bola${pend ? ' hoy' : ''}" href="#tarjetas"><span class="num">${pend}</span><span>${pend === 1 ? 'tarjeta' : 'tarjetas'} para hoy</span></a>
      <a class="w" href="#cuestionario"><span>${P.run ? 'Seguir el cuestionario' : 'Cuestionario de examen'}</span><span class="num">${kBien}</span><span><span class="seg" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${kBien / CUES.length * 10 > i ? 'on' : ''}"></i>`).join('')}</span>de ${CUES.length} acertadas</span></a>
    </div>
    ${Object.keys(P.f).length ? `<div class="fila"><a class="b lig" href="#test">Repasar ${plural(Object.keys(P.f).length, 'fallo', 'fallos')} del test</a></div>` : ''}
    <div class="temas">${TEMAS.map(t => { const h = t.s.filter(s => P.s[s.id]).length; return `<a href="#tema-${t.n}"><span class="num">${t.n}</span><b>${t.t}</b><span class="av">${h} de ${t.s.length} secciones</span><small>${t.r}<span class="pts" aria-hidden="true">${t.s.map(s => `<i class="${P.s[s.id] ? 'on' : ''}"></i>`).join('')}</span></small></a>`; }).join('')}</div>
    <p class="sub-t" style="margin-top:32px">Tu progreso se guarda solo en este navegador.</p>
    ${vistas || Object.keys(P.s).length || Object.keys(P.k).length ? `<div class="fila"><button type="button" class="b lig" id="borra">Borrar progreso</button></div>` : ''}`;
  const m = $('.mapa'), p = $('#pie');
  m.addEventListener('pointerover', e => { const c = CARTAS[e.target.dataset?.i]; if (c) p.textContent = `Tema ${c.s.tema.n}, ${c.s.t}: ${plano(c.f)}`; });
  m.addEventListener('pointerleave', () => p.textContent = pie);
  m.addEventListener('click', e => { const c = CARTAS[e.target.dataset?.i]; if (c) location.hash = c.s.id; });
  let seguro = false;
  $('#borra')?.addEventListener('click', e => {
    if (!seguro) { seguro = true; e.target.textContent = 'Pulsa otra vez para borrarlo todo'; return; }
    P = VACIO(); guarda(); ruta();
  });
};

/* ---------- pregunta de test ---------- */
const vale = (q, t) => t === q.ok || (!!q.ok2 && t === q.ok2);
const foto = q => q.dib ? `<div class="vin una"><div class="vi">${pintaDibujo(q.dib)}</div></div>` : q.img ? `<figure class="mini"><button type="button" data-zoom="${q.img}" aria-label="Ampliar el diagrama"><img src="img/${q.img}.webp" alt="Diagrama de la pregunta"></button></figure>` : '';
const porque = q => q.ex + (q.k ? `${q.av ? `</p><p class="duda"><b>${q.ok2 ? 'Respuesta discutible.' : 'Ten en cuenta.'}</b> ${q.av}` : ''}</p><p class="sub-t"><a href="#${q.s.id}">Repasar: ${q.s.t}</a>` : '');
const pregunta = (el, q, alResponder, cola = '') => {
  const ops = mezcla([[q.ok, 1], ...q.mal.map(m => [m, +vale(q, m)])]);
  el.innerHTML = `<p class="enun">${q.e}</p>${foto(q)}<div class="ops">${ops.map(([t, ok], i) => `<button type="button" class="${ok ? 'ok' : 'x'}"><kbd>${i + 1}</kbd><span>${t}</span></button>`).join('')}</div><div aria-live="polite" class="exp"></div>${cola}`;
  anima(el);
  const bs = $$('.ops button', el);
  bs.forEach((b, i) => b.onclick = () => {
    const ok = !!ops[i][1]; if (!ok) b.className = 'mal';
    bs.forEach(x => x.disabled = true);
    $('.exp', el).innerHTML = `<p><b class="${ok ? 'si' : 'no'}">${ok ? 'Correcto.' : 'No.'}</b> ${porque(q)}</p>`;
    punt(q, ok); alResponder(ok);
  });
  return bs;
};

/* ---------- lección ----------
   clasificar y ordenar van al final de la sección; los simuladores, junto a la explicación */
const tras = s => s.g.k === 'cla' || s.g.k === 'ord';
const lección = t => {
  const i = TEMAS.indexOf(t), sigT = TEMAS[i + 1];
  main.innerHTML = `<h1>${t.t}</h1><p>${t.r}</p>
    <details class="indice"><summary>Índice: ${t.s.length} secciones</summary>${t.s.map(s => `<a href="#${s.id}">${s.t}</a>`).join("")}</details>
    <div id="lec">${t.s.map(s => `<section id="${s.id}"><h2>${s.t}</h2>${(s.i || '').replace(/(<h3>[^<]*<\/h3>)?\s*$/, m => viñetas(s) + m)}${s.g && !tras(s) ? '<div class="juego"></div>' : ''}
      ${s.d ? `${s.d.length > 1 ? '<button type="button" class="b lig tapar" aria-pressed="false">Tapar y recordar</button>' : ''}<dl>${s.d.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}
      ${s.x || ''}${s.g && tras(s) ? '<div class="juego"></div>' : ''}<div class="quiz"></div></section>`).join('')}</div>
    <div class="fila" style="margin-top:48px"><a class="b pri" href="#${sigT ? 'tema-' + sigT.n : 'test'}">${sigT ? `Tema ${sigT.n}: ${sigT.t}` : 'Hacer un test de todo'}</a><a class="b" href="#tarjetas">Repasar con tarjetas</a></div>`;
  t.s.forEach(s => { const el = document.getElementById(s.id); if (s.g) JUEGOS[s.g.k]($('.juego', el), s.g); comprueba($('.quiz', el), s); });
  const lec = $('#lec'); anima(lec);
  $$('.adivina', lec).forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true', v = $$('.vi', b.previousElementSibling);
    b.setAttribute('aria-pressed', on); b.textContent = on ? 'Mostrar los nombres' : 'Adivinar por el dibujo';
    v.forEach(x => { x.classList.toggle('oculta', on); on ? x.setAttribute('aria-label', 'Nombre oculto. Pulsa para verlo') : x.removeAttribute('aria-label'); });
  });
  $$('.vi', lec).forEach(x => x.onclick = () => { x.classList.remove('oculta'); x.removeAttribute('aria-label'); mueve($('.pto', x)); });
  const tapa = (d, on) => {
    d.classList.toggle('tapada', on);
    if (on) { d.tabIndex = 0; d.setAttribute('role', 'button'); d.setAttribute('aria-label', 'Definición tapada. Pulsa para verla'); }
    else ['tabindex', 'role', 'aria-label'].forEach(a => d.removeAttribute(a));
  };
  $$('.tapar', lec).forEach(b => b.onclick = () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on); b.textContent = on ? 'Destapar todo' : 'Tapar y recordar';
    $$('dd', b.nextElementSibling).forEach(d => tapa(d, on));
  });
  const destapa = e => { const d = e.target.closest('.tapada'); if (!d || (e.key && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); tapa(d, false); };
  lec.addEventListener('click', destapa); lec.addEventListener('keydown', destapa);
};
const comprueba = (el, s) => {
  let cola = s.q.length ? PREG.filter(q => q.s === s) : baraja(CUES.filter(q => q.s === s && !q.ok2)).slice(0, 6), total = cola.length, bien = 0;
  const sigue = () => {
    if (!cola.length) {
      P.s[s.id] = 1; CARTAS.filter(c => c.s === s && !nivel(c)).forEach(c => P.c[c.id] = [1, hoy()]); guarda();
      $(`[data-sec="${s.id}"]`)?.classList.add('hecha');
      const n = s.tema.s[s.tema.s.indexOf(s) + 1], k = CARTAS.filter(c => c.s === s).length;
      el.innerHTML = `<h3>Sección superada</h3><p>${k ? `Has añadido ${plural(k, 'tarjeta', 'tarjetas')} a tu repaso.` : ''}</p><div class="fila" style="margin:0">${n ? `<a class="b pri" href="#${n.id}">Siguiente: ${n.t}</a>` : ''}<button type="button" class="b lig">Repetir</button></div>`;
      $('button', el).onclick = () => comprueba(el, s); return;
    }
    const q = cola.shift();
    el.innerHTML = `<h3>Compruébalo <span class="sub-t">${bien} de ${total}</span></h3><div></div>`;
    const c = el.lastElementChild;
    pregunta(c, q, ok => {
      if (ok) bien++; else cola.push(q);
      c.insertAdjacentHTML('beforeend', `<button type="button" class="b pri">${ok ? (cola.length ? 'Siguiente' : 'Terminar') : 'Seguir (volverá a salir)'}</button>`);
      const b = c.lastElementChild; b.onclick = () => { sigue(); el.querySelector('button,a')?.focus({ preventScroll: true }); }; b.focus({ preventScroll: true });
    });
  };
  sigue();
};

/* ---------- juegos ---------- */
const JUEGOS = {
  cla(el, g) { // clasificar
    const it = baraja(g.items), r = []; let msg = '';
    const pinta = () => {
      const n = r.length, fin = n === it.length, ok = r.filter(Boolean).length;
      el.innerHTML = `<h3>${g.t}</h3><div class="px" aria-hidden="true">${it.map((_, i) => `<i class="${i < n ? (r[i] ? 'ok' : 'mal') : i === n ? 'ya' : ''}"></i>`).join('')}</div>
        <p class="item">${fin ? `${ok} de ${it.length}${ok === it.length ? '. Perfecto.' : ''}` : it[n][0]}</p>
        <div class="fila" style="margin-bottom:14px">${fin ? '<button type="button" class="b">Repetir</button>' : g.cats.map(c => `<button type="button" class="b">${c}</button>`).join('')}</div>
        <p class="res" aria-live="polite">${msg}</p>`;
      $$('button', el).forEach((b, i) => b.onclick = () => {
        if (fin) return JUEGOS.cla(el, g);
        const [t, c] = it[n], bien = c === i; r.push(bien);
        msg = `<b class="${bien ? 'si' : 'no'}">${bien ? 'Correcto.' : 'No.'}</b> ${t}: <b>${g.cats[c]}</b>.`;
        pinta(); $$('button', el)[fin ? 0 : i]?.focus({ preventScroll: true });
      });
    };
    pinta();
  },
  ord(el, g) { // ordenar
    let n = 0, err = 0, msg = 'Pulsa el primer paso.'; const mez = baraja(g.items);
    const pinta = () => {
      const fin = n === g.items.length;
      el.innerHTML = `<h3>${g.t}</h3>${n ? `<ol>${g.items.slice(0, n).map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
        <div class="fila" style="margin-bottom:14px">${fin ? '<button type="button" class="b">Repetir</button>' : mez.filter(x => g.items.indexOf(x) >= n).map(x => `<button type="button" class="b lig">${x}</button>`).join('')}</div>
        <p class="res" aria-live="polite">${fin ? `<b class="si">Orden completo</b>${err ? `, con ${plural(err, 'fallo', 'fallos')}` : ' y sin fallos'}.` : msg}</p>`;
      $$('button', el).forEach(b => b.onclick = () => {
        if (fin) return JUEGOS.ord(el, g);
        if (b.textContent === g.items[n]) { n++; msg = '<b class="si">Bien.</b> ¿Y después?'; } else { err++; msg = `<b class="no">Todavía no.</b> «${b.textContent}» va más tarde.`; }
        pinta(); $('button', el).focus({ preventScroll: true });
      });
    };
    pinta();
  },
  mult(el) { // multiplicidad
    const F = { '1': 'exactamente 1', '0..1': 'ninguno o 1', '*': 'todos los que quiera, incluso 0', '1..*': '1 como mínimo', '2..5': 'entre 2 y 5' };
    let a = '1', b = '*';
    const pinta = () => {
      const grupo = (n, v) => `<div class="fila">${Object.keys(F).map(k => `<button type="button" class="b" data-n="${n}" data-v="${k}" aria-pressed="${v === k}">${k}</button>`).join('')}</div>`;
      el.innerHTML = `<h3>Lee el extremo contrario</h3><div class="par"><b>Persona</b><span><i style="font-style:normal">${a}</i><i style="font-style:normal" class="lee">${b}</i></span><b>Coche</b></div>
        <p>Una <b>persona</b> puede tener <b class="lee">${F[b]}</b> en coches: se lee junto a Coche.<br>Un <b>coche</b> puede tener <b>${F[a]}</b> en personas: se lee junto a Persona.</p>
        <div class="multi"><div>Junto a Persona${grupo('a', a)}</div><div>Junto a Coche${grupo('b', b)}</div></div>`;
      $$('button', el).forEach((x, i) => x.onclick = () => { if (x.dataset.n === 'a') a = x.dataset.v; else b = x.dataset.v; pinta(); $$('button', el)[i].focus({ preventScroll: true }); });
    };
    pinta();
  },
  colec(el) { // set, ordered, bag, sequence
    let log = ['B', 'A', 'B'];
    const T = [['{set}', 'Sin orden, sin repetir', 0, 0], ['{ordered}', 'Con orden, sin repetir', 1, 0], ['{bag}', 'Sin orden, con repetidas', 0, 1], ['{sequence}', 'Con orden, con repetidas', 1, 1]];
    const pinta = () => {
      const u = log.at(-1), rep = u && log.indexOf(u) < log.length - 1;
      el.innerHTML = `<h3>Has añadido: ${log.join(', ') || 'nada todavía'}</h3><div class="col">${T.map(([n, d, o, r]) => {
        let v = r ? [...log] : [...new Set(log)]; if (!o) v = [...v].sort(); 
        return `<div><b>${n}</b><small>${d}</small>${v.map(x => `<i>${x}</i>`).join('')}</div>`; }).join('')}</div>
        <p class="res" aria-live="polite">${rep ? `${u} ya estaba: <code>{set}</code> y <code>{ordered}</code> la ignoran.` : u ? `${u} es nueva: entra en las cuatro.` : ''} En <code>{set}</code> y <code>{bag}</code> no se guarda en qué orden llegaron.</p>
        <div class="fila" style="margin:14px 0 0">${['A', 'B', 'C'].map(x => `<button type="button" class="b">Canción ${x}</button>`).join('')}<button type="button" class="b lig">Vaciar</button></div>`;
      $$('button', el).forEach((b, i) => b.onclick = () => { if (i < 3) { if (log.length < 9) log.push('ABC'[i]); } else log = []; pinta(); $$('button', el)[i].focus({ preventScroll: true }); });
    };
    pinta();
  },
  rel(el) { // chuleta de líneas
    const R = [
      ['Asociación', 'M130 60H310', '', 'Relación simple. Puede llevar roles y multiplicidad.', 'Persona', 'Coche'],
      ['Navegable', 'M130 60H308M296 53l13 7-13 7M136 53l14 14M150 53l-14 14', '', 'La flecha dice hacia dónde se puede acceder. La x lo prohíbe.', 'Empleado', 'Contrato'],
      ['Herencia', 'M130 60H290', '<path class="hueco" d="M290 49l19 11-19 11z"/>', 'Triángulo vacío, del hijo al padre.', 'Círculo', 'Figura'],
      ['Agregación', 'M154 60H310', '<path class="hueco" d="M130 60l12-9 12 9-12 9z"/>', 'Rombo vacío junto al todo. La parte sobrevive sin él.', 'Conductor', 'Gorro'],
      ['Composición', 'M154 60H310', '<path class="lleno" d="M130 60l12-9 12 9-12 9z"/>', 'Rombo relleno junto al todo. La parte no existe sin él.', 'Persona', 'Cabeza'],
      ['Restricción', '', '<path class="dis" d="M130 60H310"/>', 'Línea discontinua hasta una nota con la esquina doblada.', 'Relación', '{nota}']];
    let k = 0;
    const pinta = () => {
      const [, d, x, t, A, B] = R[k];
      el.innerHTML = `<div class="fila">${R.map((r, i) => `<button type="button" class="b" aria-pressed="${i === k}">${r[0]}</button>`).join('')}</div>
        <svg class="linea" viewBox="0 0 440 120" style="width:100%;max-width:560px" role="img" aria-label="${R[k][0]} entre ${A} y ${B}"><rect x="10" y="36" width="120" height="48"/>${k === 5 ? '<path d="M310 36H416L430 50V84H310ZM416 36V50H430"/>' : '<rect x="310" y="36" width="120" height="48"/>'}<text x="70" y="65">${A}</text><text x="370" y="65">${B}</text><path d="${d}"/>${x}</svg><p class="res"><b>${R[k][0]}.</b> ${t}</p>`;
      $$('button', el).forEach((b, i) => b.onclick = () => { k = i; pinta(); $$('button', el)[i].focus({ preventScroll: true }); });
    };
    pinta();
  },
  ciclo(el) { // el retrato según el modelo
    const Q = ['................', '.....#####......', '....#######.....', '...##ooooo##....', '...#ooooooo#....', '...#o##o##o#....', '...#ooooooo#....', '...#oooxooo#....', '...##ommmo##....', '...##ooooo##....', '...####o####....', '..ddddoooddddd..', '.ddddddooddddddd', 'dddddddddddddddd', 'ddddoooooooodddd', 'dddddddddddddddd'];
    const V = { '.': .1, o: .28, x: .45, m: .8, d: .66, '#': 1 };
    const M = {
      Predictivo: { t: ['Requisitos cerrados. El cliente no ve nada.', 'Análisis y diseño. Todavía nada que enseñar.', 'Implementación. Un cambio ahora obliga a rehacer.', 'Pruebas. Falta muy poco.', 'Entrega única: todo de golpe, al final.'], b: (x, y, p) => p < 4 ? 0 : 1 },
      Iterativo: { t: ['Primera entrega: el retrato entero, muy tosco.', 'Con el feedback, se refina todo.', 'Se empieza a reconocer.', 'Última iteración: el mismo retrato, con todo el detalle.'], b: (x, y, p) => 8 >> p },
      Incremental: { t: ['Primera entrega: una parte, ya terminada.', 'Se añade otra parte.', 'Y otra más. Las anteriores no cambian.', 'Última pieza: el producto está completo.'], b: (x, y, p) => (y > 7 ? 2 : 0) + (x > 7 ? 1 : 0) <= p ? 1 : 0 },
      'Iterativo e incremental': { t: ['Una parte, todavía tosca.', 'Se mejora esa parte y se añade otra.', 'Se vuelve a mejorar y crece.', 'Casi todo está, con distinto nivel de detalle.', 'Completo y con calidad en todas sus partes.'], b: (x, y, p) => { const q = (y > 7 ? 2 : 0) + (x > 7 ? 1 : 0); return q > p ? 0 : Math.max(1, p === 4 ? 1 : 4 >> (p - q)); } }
    };
    let m = 'Iterativo', p = 0;
    const media = (x, y, b) => { let s = 0; const X = x - x % b, Y = y - y % b; for (let j = 0; j < b; j++) for (let i = 0; i < b; i++) s += V[Q[Y + j][X + i]]; return s / b / b; };
    const pinta = () => {
      const o = M[m], n = o.t.length; let r = '';
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const b = o.b(x, y, p); if (b) r += `<circle cx="${x + .5}" cy="${y + .5}" r=".46" fill="#0b0b0b" fill-opacity="${media(x, y, b).toFixed(2)}"/>`; }
      el.innerHTML = `<div class="fila">${Object.keys(M).map(k => `<button type="button" class="b" data-m="${k}" aria-pressed="${k === m}">${k}</button>`).join('')}</div>
        <div class="retrato"><svg viewBox="0 0 16 16" role="img" aria-label="${m}, paso ${p + 1}: ${o.t[p]}">${r}</svg><div><div class="px" aria-hidden="true">${o.t.map((_, i) => `<i style="${i <= p ? 'background:var(--ink)' : ''}"></i>`).join('')}</div>
        <p aria-live="polite" style="min-height:5em"><b>Paso ${p + 1} de ${n}.</b> ${o.t[p]}</p><div class="fila" style="margin:0"><button type="button" class="b" data-p="-1"${p ? '' : ' disabled style="opacity:.35"'}>Anterior</button><button type="button" class="b pri" data-p="1">${p < n - 1 ? 'Siguiente' : 'Volver a empezar'}</button></div></div></div>`;
      $$('button', el).forEach((b, i) => b.onclick = () => { if (b.dataset.m) { m = b.dataset.m; p = 0; } else p = (p + +b.dataset.p) % n; pinta(); $$('button', el)[i].focus({ preventScroll: true }); });
    };
    pinta();
  }
};

/* ---------- filtro por tema ---------- */
const filtro = (v, cb) => {
  const d = document.createElement('div'); d.className = 'fila';
  d.innerHTML = ['Todo', ...TEMAS.map(t => 'Tema ' + t.n)].map((t, i) => `<button type="button" class="b lig" aria-pressed="${i === v}">${t}</button>`).join('');
  $$('button', d).forEach((b, i) => b.onclick = () => cb(i)); return d;
};

/* ---------- tarjetas ---------- */
let fT = 0;
const tarjetas = () => {
  const pool = CARTAS.filter(c => !fT || c.s.tema.n === fT);
  const pend = baraja(pool.filter(toca)), nuevas = pool.filter(c => !nivel(c));
  let cola = [...pend, ...nuevas].slice(0, 20), vistas = 0, bien = 0; const total = cola.length;
  main.innerHTML = `<h1>Tarjetas</h1><p>Di la respuesta en voz alta antes de girarla. Las que sabes tardan más en volver.</p>`;
  main.append(filtro(fT, i => { fT = i; tarjetas(); }));
  const z = document.createElement('div'); main.append(z);
  const carta = () => {
    if (!cola.length) {
      teclas = null;
      const quedan = pool.filter(c => toca(c) || !nivel(c)).length;
      z.innerHTML = total ? `<p class="num total">${bien}/${total}</p><p>Sabidas a la primera. ${quedan ? `Quedan ${plural(quedan, 'tarjeta', 'tarjetas')} por ver hoy.` : 'No queda nada pendiente hoy.'}</p><div class="fila">${quedan ? '<button type="button" class="b pri">Otra ronda</button>' : ''}<a class="b" href="#inicio">Ver mi progreso</a></div>`
        : `<p><b>No tienes nada pendiente hoy.</b> Vuelve mañana o prueba con un test.</p><div class="fila"><a class="b pri" href="#test">Hacer un test</a></div>`;
      $('button', z)?.addEventListener('click', tarjetas); return;
    }
    const c = cola[0]; let vuelta = false;
    const n = nivel(c), dias = d => d < 1 ? 'hoy' : d === 1 ? 'mañana' : `en ${d} días`;
    const sube = Math.min(5, Math.max(1, n) + 1);
    const gira = () => {
      vuelta = !vuelta;
      z.innerHTML = `<p class="sub-t">Quedan ${cola.length}</p><button type="button" class="carta"><small>Tema ${c.s.tema.n}, ${c.s.t}</small><span class="${vuelta ? 'r' : c.def ? 'f pt' : 'f'}">${vuelta ? c.r : c.f}</span>${vuelta && DIB[c.id] ? `<span class="vi">${pintaDibujo(DIB[c.id])}</span>` : ''}<small>${vuelta ? c.f : 'Pulsa o usa la barra espaciadora para girar'}</small></button>
        ${vuelta ? `<div class="val"><button type="button" class="b">No la sabía<small>${dias(0)}</small></button><button type="button" class="b">He dudado<small>${dias(1)}</small></button><button type="button" class="b pri">La sabía<small style="color:inherit">${dias(ESPERA[sube])}</small></button></div>` : ''}`;
      $('.carta', z).onclick = gira; anima(z);
      $$('.val button', z).forEach((b, i) => b.onclick = () => vota(i));
    };
    const vota = i => {
      cola.shift();
      const primera = !c._rep;
      if (i === 0) { P.c[c.id] = [1, hoy()]; c._rep = 1; cola.splice(Math.min(4, cola.length), 0, c); }
      else { P.c[c.id] = i === 1 ? [Math.max(1, n), hoy() + 1] : [c._rep ? 1 : sube, hoy() + (c._rep ? 1 : ESPERA[sube])]; if (i === 2 && primera) bien++; delete c._rep; }
      guarda(); vuelta = false; carta();
    };
    vuelta = true; gira();
    teclas = e => { if (e.key === ' ' || (e.key === 'Enter' && !vuelta)) { e.preventDefault(); gira(); } else if (vuelta && '123'.includes(e.key)) vota(e.key - 1); };
  };
  carta();
};

/* ---------- test ---------- */
let fX = 0;
const test = () => {
  teclas = null;
  const falladas = [...PREG, ...AUTO].filter(q => P.f[q.id]);
  main.innerHTML = `<h1>Test</h1><p>${PREG.length + AUTO.length} preguntas. Salen mezcladas y cada respuesta se explica al momento.</p>`;
  main.append(filtro(fX, i => { fX = i; test(); }));
  const pool = [...PREG, ...AUTO].filter(q => !fX || q.s.tema.n === fX);
  main.insertAdjacentHTML('beforeend', `<div class="fila">${[10, 20, 40].map((n, i) => `<button type="button" class="b${i ? '' : ' pri'}" data-n="${n}">${n} preguntas</button>`).join('')}${falladas.length ? `<button type="button" class="b" data-n="f">Solo mis fallos (${falladas.length})</button>` : ''}</div>`);
  $$('[data-n]', main).forEach(b => b.onclick = () => {
    if (b.dataset.n === 'f') return examen(baraja(falladas).slice(0, 40));
    const n = +b.dataset.n, a = baraja(pool.filter(q => q.id.includes('#'))), z = baraja(pool.filter(q => !q.id.includes('#'))), k = Math.min(a.length, Math.ceil(n * .7));
    examen(baraja([...a.slice(0, k), ...z, ...a.slice(k)].slice(0, n)));
  });
};
const examen = qs => {
  const r = [];
  const fin = () => {
    teclas = null; const ok = r.filter(Boolean).length, mal = qs.filter((_, i) => !r[i]);
    main.innerHTML = `<h1>Resultado</h1><p class="num total">${ok}/${qs.length}</p><p>${mal.length ? 'Esto es lo que toca repasar:' : 'Todo bien. Prueba con más preguntas o con otro tema.'}</p>
      ${mal.length ? `<dl>${mal.map(q => `<div><dt><a href="#${q.s.id}">${q.s.t}</a></dt><dd>${q.e}${foto(q)}<br><b>${q.ok}</b></dd></div>`).join('')}</dl>` : ''}
      <div class="fila">${mal.length ? '<button type="button" class="b pri" id="rep">Repetir los fallos</button>' : ''}<button type="button" class="b" id="otro">Otro test</button></div>`;
    $('#rep')?.addEventListener('click', () => examen(baraja(mal))); $('#otro').onclick = test; scrollTo({ top: 0, behavior: 'instant' });
  };
  const una = () => {
    const i = r.length; if (i === qs.length) return fin();
    main.innerHTML = `<h1>Test</h1><div class="px" aria-hidden="true">${qs.map((_, k) => `<i class="${k < i ? (r[k] ? 'ok' : 'mal') : k === i ? 'ya' : ''}"></i>`).join('')}</div><p class="sub-t">Pregunta ${i + 1} de ${qs.length}. Tema ${qs[i].s.tema.n}</p><div class="quiz"></div>`;
    const el = $('.quiz'); let lista = false;
    const bs = pregunta(el, qs[i], ok => {
      r.push(ok); lista = true;
      el.insertAdjacentHTML('beforeend', `<button type="button" class="b pri">${r.length < qs.length ? 'Siguiente' : 'Ver resultado'}</button>`);
      el.lastElementChild.onclick = una; el.lastElementChild.focus({ preventScroll: true }); el.lastElementChild.scrollIntoView({ block: 'nearest' });
    });
    teclas = e => { if (!lista && bs[e.key - 1]) bs[e.key - 1].click(); };
  };
  una(); scrollTo({ top: 0, behavior: 'instant' });
};

/* ---------- cuestionario: preguntas de examen con marcador, tiempo y nota ---------- */
let reloj = 0;
const CONF = { n: 20, que: 'todas', tema: 0, al: 'momento', resta: 0 };
const hora = t => `${t / 60 | 0}:${String(t % 60).padStart(2, '0')}`;
const deK = id => CUES.find(q => q.id === id);
const poolK = c => CUES.filter(q => (!c.tema || q.s.tema.n === c.tema) && (c.que === 'todas' || (c.que === 'nuevas' ? !(q.id in P.k) : c.que === 'falladas' ? P.k[q.id] === 0 : !!q.ok2)));

const cuestionario = () => {
  clearInterval(reloj); teclas = null;
  const v = Object.values(P.k), bien = v.filter(Boolean).length, c = CONF, r = P.run;
  const pinta = (foco) => {
    const pool = poolK(c), n = Math.min(c.n || Infinity, pool.length);
    const op = (k, val, t, off) => `<button type="button" class="b lig" data-k="${k}" data-v="${val}" aria-pressed="${c[k] === val}"${off ? ' disabled' : ''}>${t}</button>`;
    const cuantas = que => poolK({ ...c, que }).length;
    main.innerHTML = `<h1>Cuestionario</h1><p>Las ${CUES.length} preguntas de tu cuestionario, sin las repetidas. Elige cómo quieres hacerlo y al final te pone nota.</p>
      ${r ? `<div class="fila"><button type="button" class="b pri" id="sigue">Seguir por la pregunta ${r.i + 1} de ${r.q.length}</button><button type="button" class="b lig" id="deja">Descartar ese test</button></div>` : ''}
      <div class="mosaico" aria-hidden="true">${CUES.map(q => `<i class="${q.id in P.k ? (P.k[q.id] ? 'ok' : 'mal') : ''}"></i>`).join('')}</div>
      <p class="sub-t" style="margin-bottom:28px">${v.length ? `${plural(bien, 'acertada', 'acertadas')}, ${plural(v.length - bien, 'fallada', 'falladas')} y ${CUES.length - v.length} sin responder.` : 'Cada punto es una pregunta: se enciende si la aciertas y se pone rojo si la fallas.'}</p>
      <div class="conf">
        <fieldset><legend>Tema</legend><div class="fila">${op('tema', 0, 'Todos')}${TEMAS.map(t => op('tema', t.n, t.n)).join('')}</div>${c.tema ? `<small>${TEMAS[c.tema - 1].t}</small>` : ''}</fieldset>
        <fieldset><legend>Preguntas</legend><div class="fila">${op('que', 'todas', `Todas (${cuantas('todas')})`)}${op('que', 'nuevas', `Sin responder (${cuantas('nuevas')})`, !cuantas('nuevas'))}${op('que', 'falladas', `Falladas (${cuantas('falladas')})`, !cuantas('falladas'))}${op('que', 'dudosas', `Discutibles (${cuantas('dudosas')})`, !cuantas('dudosas'))}</div>${c.que === 'dudosas' ? '<small>La respuesta del cuestionario no cuadra con la teoría o con otra pregunta. Se aceptan las dos.</small>' : ''}</fieldset>
        <fieldset><legend>Cuántas</legend><div class="fila">${[10, 20, 40].map(x => op('n', x, x)).join('')}${op('n', 0, 'Sin límite')}</div></fieldset>
        <fieldset><legend>Corregir</legend><div class="fila">${op('al', 'momento', 'Al momento')}${op('al', 'final', 'Al final')}</div><small>${c.al === 'final' ? 'Como en el examen: puedes volver atrás y cambiar respuestas.' : 'Ves si has acertado, y por qué, en cada pregunta.'}</small></fieldset>
        <fieldset><legend>Fallos</legend><div class="fila">${op('resta', 0, 'No restan')}${op('resta', 1, 'Restan')}</div>${c.resta ? '<small>Un fallo resta 1/3 en preguntas de cuatro opciones, 1/2 en las de tres y 1 en las de verdadero o falso.</small>' : ''}</fieldset>
      </div>
      <button type="button" class="b${r ? '' : ' pri'}" id="empieza"${n ? '' : ' disabled'}>${n ? `Empezar con ${plural(n, 'pregunta', 'preguntas')}` : 'No hay preguntas así'}</button>`;
    $$('[data-k]', main).forEach(b => b.onclick = () => {
      const k = b.dataset.k; c[k] = typeof c[k] === 'number' ? +b.dataset.v : b.dataset.v;
      if (!poolK(c).length) c.que = 'todas';
      pinta(`[data-k="${k}"][data-v="${b.dataset.v}"]`);
    });
    $('#empieza').onclick = () => empiezaK(baraja(poolK(c)).slice(0, c.n || Infinity), c.al, c.resta);
    $('#sigue')?.addEventListener('click', juegaK);
    $('#deja')?.addEventListener('click', () => { P.run = null; guarda(); cuestionario(); });
    if (foco) $(foco, main)?.focus({ preventScroll: true });
  };
  pinta();
};

/* run: q ids, o orden de las opciones, r índice elegido (null en blanco), i pregunta actual, t segundos */
const empiezaK = (qs, al, resta) => {
  P.run = { q: qs.map(q => q.id), o: qs.map(q => mezcla(q.o.map((t, i) => [t, i])).map(x => x[1])), r: qs.map(() => null), i: 0, t: 0, al, resta };
  guarda(); juegaK();
};
const juegaK = () => {
  const R = P.run, qs = R.q.map(deK), N = qs.length, final = R.al === 'final';
  const estado = i => R.r[i] === null ? null : vale(qs[i], qs[i].o[R.r[i]]);
  clearInterval(reloj);
  reloj = setInterval(() => { R.t++; const t = $('#reloj'); if (t) t.textContent = hora(R.t); if (R.t % 5 === 0) guarda(); }, 1000);
  const ve = i => { if (i >= N) return finK(); R.i = i; guarda(); una(); scrollTo({ top: 0, behavior: 'instant' }); };
  const una = () => {
    const i = R.i, q = qs[i], hechas = R.r.filter(x => x !== null).length, bien = qs.filter((_, k) => estado(k)).length;
    const corregida = !final && R.r[i] !== null, ok = estado(i);
    main.innerHTML = `<h1 class="sub-t" style="font-family:inherit">Cuestionario, tema ${q.s.tema.n}</h1>
      <div class="marcador"><div><small>Pregunta</small><b>${i + 1}/${N}</b></div>${final ? `<div><small>Hechas</small><b>${hechas}</b></div><div><small>En blanco</small><b>${N - hechas}</b></div>` : `<div><small>Aciertos</small><b class="si">${bien}</b></div><div><small>Fallos</small><b class="no">${hechas - bien}</b></div>`}<div><small>Tiempo</small><b id="reloj">${hora(R.t)}</b></div></div>
      <div class="tira${N > 60 ? ' muchas' : ''}" aria-hidden="true">${qs.map((_, k) => `<i class="${k === i ? 'ya' : R.r[k] === null ? '' : final ? 'hecho' : estado(k) ? 'ok' : 'mal'}"></i>`).join('')}</div>
      <div class="quiz"><p class="enun">${q.e}</p>${foto(q)}<div class="ops">${R.o[i].map((x, k) => {
        const cl = corregida ? (vale(q, q.o[x]) ? 'ok' : x === R.r[i] ? 'mal' : '') : '';
        return `<button type="button" data-x="${x}" class="${cl}"${corregida ? ' disabled' : final ? ` aria-pressed="${R.r[i] === x}"` : ''}><kbd>${k + 1}</kbd><span>${q.o[x]}</span></button>`; }).join('')}</div>
        <div class="exp" aria-live="polite">${corregida ? `<p><b class="${ok ? 'si' : 'no'}">${ok ? 'Correcto.' : 'No.'}</b> ${porque(q)}</p>` : ''}</div>
        <div class="fila">${i ? '<button type="button" class="b lig" id="ant">Anterior</button>' : ''}<button type="button" class="b${corregida || (final && R.r[i] !== null) ? ' pri' : ''}" id="sig">${i === N - 1 ? 'Terminar' : R.r[i] === null ? 'Dejar en blanco' : 'Siguiente'}</button></div></div>
      ${i < N - 1 ? '<button type="button" class="b lig" id="fin">Terminar aquí y ver la nota</button>' : ''}`;
    $$('.ops button', main).forEach(b => b.onclick = () => {
      const x = +b.dataset.x; R.r[i] = final && R.r[i] === x ? null : x;
      if (!final) punt(q, vale(q, q.o[x]));
      guarda(); una();
      const f = final ? $(`[data-x="${x}"]`) : $('#sig'); f.focus({ preventScroll: true }); if (!final) f.scrollIntoView({ block: 'nearest' });
    });
    $('#ant')?.addEventListener('click', () => ve(i - 1));
    $('#sig').onclick = () => ve(i + 1);
    $('#fin')?.addEventListener('click', () => finK());
  };
  teclas = e => {
    const b = $$('.ops button', main)[e.key - 1];
    if (b && !b.disabled) b.click(); else if (e.key === 'ArrowRight' && R.i < N - 1) $('#sig').click(); else if (e.key === 'ArrowLeft') $('#ant')?.click();
  };
  una(); scrollTo({ top: 0, behavior: 'instant' });
};
const finK = () => {
  clearInterval(reloj); teclas = null;
  /* si se termina antes, solo cuentan las preguntas a las que se ha llegado */
  const R = P.run, n = Math.max(R.i, R.r.findLastIndex(x => x !== null)) + 1, tope = R.r[n - 1] === null && n < R.q.length ? n - 1 : n;
  const qs = R.q.slice(0, tope).map(deK), dada = qs.map((q, i) => R.r[i] === null ? null : q.o[R.r[i]]);
  P.run = null;
  if (!qs.length) { guarda(); return cuestionario(); }
  const est = qs.map((q, i) => dada[i] === null ? null : vale(q, dada[i]));
  if (R.al === 'final') qs.forEach((q, i) => { if (est[i] !== null) punt(q, est[i]); });
  guarda();
  const bien = est.filter(x => x === true).length, mal = est.filter(x => x === false).length, blanco = est.length - bien - mal;
  const puntos = bien - (R.resta ? qs.reduce((s, q, i) => s + (est[i] === false ? 1 / (q.o.length - 1) : 0), 0) : 0);
  const nota = (Math.max(0, puntos) / qs.length * 10).toFixed(1).replace('.', ',').replace(',0', '');
  const ficha = i => `<div><b>${qs[i].e}</b>${foto(qs[i])}${est[i] === false ? `<p class="no">Tu respuesta: ${dada[i]}</p>` : est[i] === null ? '<p class="sub-t">La dejaste en blanco</p>' : ''}<p class="si">${est[i] ? 'Tu respuesta' : qs[i].ok2 ? 'Según el cuestionario' : 'Correcta'}: ${est[i] ? dada[i] : qs[i].ok}</p>${!est[i] && qs[i].ok2 ? `<p class="si">También vale: ${qs[i].ok2}</p>` : ''}<p>${porque(qs[i])}</p></div>`;
  const pend = qs.map((_, i) => i).filter(i => !est[i]), sab = qs.map((_, i) => i).filter(i => est[i]);
  main.innerHTML = `<h1>Tu nota</h1><p class="num total nota">${nota}</p>
    <div class="marcador"><div><small>Aciertos</small><b class="si">${bien}</b></div><div><small>Fallos</small><b class="no">${mal}</b></div><div><small>En blanco</small><b>${blanco}</b></div><div><small>Tiempo</small><b>${hora(R.t)}</b></div></div>
    <p class="sub-t">Sobre ${plural(qs.length, 'pregunta', 'preguntas')}. ${R.resta ? 'Los fallos restan.' : 'Los fallos no restan.'}</p>
    <div class="fila">${pend.length ? `<button type="button" class="b pri" id="rep">Repetir ${plural(pend.length, 'pregunta', 'preguntas')}</button>` : ''}<button type="button" class="b${pend.length ? '' : ' pri'}" id="otro">Otro test</button></div>
    ${pend.length ? `<h2>Lo que toca repasar</h2><dl class="rev">${pend.map(ficha).join('')}</dl>` : '<p><b>Todo bien.</b> Prueba con más preguntas o con otro tema.</p>'}
    ${sab.length ? `<details><summary>Ver las acertadas (${sab.length})</summary><dl class="rev">${sab.map(ficha).join('')}</dl></details>` : ''}`;
  $('#rep')?.addEventListener('click', () => empiezaK(baraja(pend.map(i => qs[i])), R.al, R.resta));
  $('#otro').onclick = cuestionario; scrollTo({ top: 0, behavior: 'instant' });
};

/* ---------- buscar ---------- */
const buscar = () => {
  main.innerHTML = `<h1>Buscar</h1><p>Todos los conceptos de los seis temas.</p><label for="q" class="sub-t">Concepto o palabra</label><input type="search" id="q" placeholder="Por ejemplo, composición" autocomplete="off"><p class="sub-t" id="nq" aria-live="polite"></p><dl class="busca"></dl>`;
  const idx = CARTAS.map(c => [norm(c.f + ' ' + c.r + ' ' + c.s.t), c]), q = $('#q');
  const pinta = () => {
    const w = norm(q.value.replace(/</g, '&lt;')).split(/\s+/).filter(Boolean), r = idx.filter(([t]) => w.every(x => t.includes(x))).map(x => x[1]);
    $('#nq').textContent = r.length ? plural(r.length, 'concepto', 'conceptos') : 'Nada con esas palabras. Prueba con una más corta.';
    $('.busca').innerHTML = r.map(c => `<div><dt>${c.f}</dt><dd>${c.r}<br><a href="#${c.s.id}">Tema ${c.s.tema.n}: ${c.s.t}</a></dd></div>`).join('');
  };
  q.oninput = pinta; pinta();
};

/* ---------- arranque ---------- */
const dlg = $('#zoom');
document.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]');
  if (z) { $('.scroll', dlg).replaceChildren(Object.assign($('img', z).cloneNode(), { loading: 'eager' })); dlg.showModal(); }
  else if (e.target === dlg || e.target.id === 'cerrar') dlg.close();
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href') === location.hash) ruta();
});
document.addEventListener('keydown', e => { if (teclas && !e.ctrlKey && !e.metaKey && !e.altKey && !dlg.open && !/INPUT|TEXTAREA/.test(e.target.tagName) && !(e.key === 'Enter' && e.target.closest('a,.fila button'))) teclas(e); });
/* en su página web (no en el archivo suelto) se guarda entera para leerla sin conexión */
if ('serviceWorker' in navigator && /\.github\.io$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
addEventListener('hashchange', ruta);
ruta();
}
