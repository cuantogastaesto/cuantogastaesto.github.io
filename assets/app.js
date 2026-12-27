// Pon aquí tus enlaces de afiliación cuando los tengas. Las tarjetas sin enlace no se muestran.
var ENLACES = {tarifas: '', enchufe: '', solar: '', aerotermia: '', eficiente: ''};
// Productos recomendados por aparato, cuando tengas afiliación. Ejemplo:
// PRODUCTOS['radiador-de-aceite'] = [{n: 'Nombre del producto', d: 'Por qué ayuda a ahorrar', u: 'https://enlace-de-afiliado'}];
var PRODUCTOS = {};
var OF = {"tarifas": ["Compara tarifas de luz", "El precio del kWh cambia mucho de una compañía a otra. Compara y mira si puedes pagar menos por cada hora que lo usas.", "Comparar tarifas"], "enchufe": ["Mide lo que gasta de verdad", "Un enchufe inteligente con medidor te dice el consumo real del aparato y te deja programarlo para las horas baratas.", "Ver enchufes con medidor"], "solar": ["Pide presupuesto de placas solares", "Si lo usas mucho de día, con placas solares buena parte de ese consumo te sale gratis.", "Pedir presupuesto"], "aerotermia": ["Calienta con bomba de calor", "Por cada kWh de luz da tres o cuatro de calor, así que gasta mucho menos que un radiador o un calefactor.", "Pedir presupuesto"], "eficiente": ["Cambia a un modelo más eficiente", "", "Ver modelos eficientes"]};
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (v) { var d = (v > 0 && v < 0.1) ? 3 : 2; return v.toLocaleString('es-ES', {style: 'currency', currency: 'EUR', minimumFractionDigits: d, maximumFractionDigits: d}); };
  var n1 = function (v) { return v.toLocaleString('es-ES', {maximumFractionDigits: 1}); };
  var PAISES = {es:["España", "EUR", 0.28, "es-ES", "Media del PVPC de noviembre de 2026 (0,220 €/kWh sin impuestos, datos de Red Eléctrica recogidos por la OCU), con impuesto eléctrico e IVA."],mx:["México", "MXN", 2.4, "es-MX", "Tarifa 1 de CFE (junio de 2026): 1,125, 1,369 y 4,004 pesos por kWh según el bloque de consumo. Media para un hogar de 200 kWh al mes, con IVA."],ar:["Argentina", "ARS", 190, "es-AR", "Edesur, tarifa residencial sin subsidio (agosto de 2026, ENRE): 157,37 pesos por kWh más IVA del 21 %."],co:["Colombia", "COP", 1017, "es-CO", "Enel Colombia, Bogotá, estrato 4 (pliego tarifario de noviembre de 2026): 1.016,94 pesos por kWh."],cl:["Chile", "CLP", 257, "es-CL", "Promedio nacional de la tarifa residencial BT1 (junio de 2026): 257,31 pesos por kWh."],pe:["Perú", "PEN", 0.74, "es-PE", "Tarifa residencial BT5B en Lima (noviembre de 2026), consumo mayor de 140 kWh: S/ 0,72 Luz del Sur y S/ 0,76 Pluz, con IGV."],us:["Estados Unidos", "USD", 0.18, "es-US", "Precio medio residencial de la EIA (Administración de Información Energética de EE. UU.) para 2026: 18,2 centavos por kWh."]};
  var detecta = function () {
    var tz = '', lg = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    try { lg = (navigator.languages && navigator.languages[0]) || navigator.language || ''; } catch (e) {}
    var Z = {
      es: ['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta'],
      mx: ['America/Mexico_City', 'America/Cancun', 'America/Merida', 'America/Monterrey', 'America/Matamoros', 'America/Chihuahua', 'America/Ciudad_Juarez', 'America/Ojinaga', 'America/Mazatlan', 'America/Bahia_Banderas', 'America/Hermosillo', 'America/Tijuana'],
      co: ['America/Bogota'], cl: ['America/Santiago', 'America/Punta_Arenas', 'Pacific/Easter'], pe: ['America/Lima'],
      us: ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix', 'America/Anchorage', 'Pacific/Honolulu', 'America/Detroit', 'America/Boise', 'America/Juneau', 'America/Sitka', 'America/Menominee', 'America/Adak', 'America/Nome', 'America/Yakutat', 'America/Metlakatla']
    };
    if (tz.indexOf('America/Argentina/') === 0 || tz === 'America/Buenos_Aires') return 'ar';
    if (/^America\/(Indiana|Kentucky|North_Dakota)\//.test(tz)) return 'us';
    for (var k in Z) if (Z[k].indexOf(tz) > -1) return k;
    var r = (lg.split('-')[1] || '').toUpperCase();
    var R = {ES: 'es', MX: 'mx', AR: 'ar', CO: 'co', CL: 'cl', PE: 'pe', US: 'us'};
    return R[r] || 'es';
  };
  var pk = null; try { pk = localStorage.getItem('cg-pais'); } catch (e) {}
  if (!pk) pk = detecta();
  if (!PAISES[pk]) pk = 'es';
  var PZ = function () { return PAISES[pk]; };
  var nf = {};
  fmt = function (v) {
    var c = PZ()[1], d = (v > 0 && v < 0.1) ? 3 : ((c === 'CLP' || c === 'COP') && v >= 1 ? 0 : 2);
    var key = c + d; if (!nf[key]) nf[key] = new Intl.NumberFormat(PZ()[3], {style: 'currency', currency: c, minimumFractionDigits: d, maximumFractionDigits: d});
    return nf[key].format(v);
  };
  var sym = function () { var p = new Intl.NumberFormat(PZ()[3], {style: 'currency', currency: PZ()[1]}).formatToParts(0); for (var i = 0; i < p.length; i++) if (p[i].type === 'currency') return p[i].value; return PZ()[1]; };
  var GLOS = {"frigorifico":{"mx":["Refrigerador",false],"ar":["Heladera",true],"co":["Nevera",true],"cl":["Refrigerador",false],"pe":["Refrigeradora",true],"us":["Refrigerador",false]},"congelador":{"ar":["Freezer",false],"cl":["Freezer",false]},"lavadora":{"ar":["Lavarropas",false]},"secadora":{"ar":["Secarropas",false]},"lavavajillas":{"co":["Lavaplatos",false]},"termo-electrico":{"mx":["Calentador de agua eléctrico",false],"ar":["Termotanque eléctrico",false],"co":["Calentador de agua eléctrico",false],"pe":["Terma eléctrica",true],"us":["Calentador de agua eléctrico",false]},"calefactor":{"ar":["Caloventor",false],"cl":["Termoventilador",false]},"estufa-halogena":{"mx":["Calentador halógeno",false],"co":["Calentador halógeno",false],"us":["Calentador halógeno",false]},"manta-electrica":{"mx":["Cobija eléctrica",true],"ar":["Frazada eléctrica",true],"co":["Cobija eléctrica",true],"cl":["Frazada eléctrica",true],"pe":["Frazada eléctrica",true],"us":["Cobija eléctrica",true]},"induccion":{"mx":["Parrilla de inducción",true],"ar":["Anafe de inducción",false],"co":["Estufa de inducción",true],"cl":["Encimera de inducción",true],"pe":["Cocina de inducción",true],"us":["Estufa de inducción",true]},"hervidor-de-agua":{"mx":["Hervidor eléctrico",false],"ar":["Pava eléctrica",true],"cl":["Hervidor eléctrico",false]},"ordenador-gaming":{"mx":["Computadora gamer",true],"ar":["Computadora gamer",true],"co":["Computador gamer",false],"cl":["Computador gamer",false],"pe":["Computadora gamer",true],"us":["Computadora gamer",true]},"portatil":{"mx":["Laptop",true],"ar":["Notebook",true],"co":["Portátil",false],"cl":["Notebook",false],"pe":["Laptop",true],"us":["Laptop",true]},"cargador-de-movil":{"mx":["Cargador de celular",false],"ar":["Cargador de celular",false],"co":["Cargador de celular",false],"cl":["Cargador de celular",false],"pe":["Cargador de celular",false],"us":["Cargador de celular",false]},"bombilla-led":{"mx":["Foco LED",false],"ar":["Lámpara LED",true],"co":["Bombillo LED",false],"cl":["Ampolleta LED",true],"pe":["Foco LED",false],"us":["Foco LED",false]},"depuradora-de-piscina":{"mx":["Bomba de alberca",true],"ar":["Bomba de pileta",true],"co":["Bomba de piscina",true],"cl":["Bomba de piscina",true],"pe":["Bomba de piscina",true],"us":["Bomba de piscina",true]},"coche-electrico":{"mx":["Auto eléctrico",false],"ar":["Auto eléctrico",false],"co":["Carro eléctrico",false],"cl":["Auto eléctrico",false],"pe":["Auto eléctrico",false],"us":["Auto eléctrico",false]},"patinete-electrico":{"mx":["Scooter eléctrico",false],"ar":["Monopatín eléctrico",false],"co":["Patineta eléctrica",true],"cl":["Scooter eléctrico",false],"pe":["Scooter eléctrico",false],"us":["Scooter eléctrico",false]},"secador-de-pelo":{"mx":["Secadora de pelo",true],"us":["Secadora de pelo",true]},"plancha-de-pelo":{"mx":["Plancha para el cabello",true],"co":["Plancha para el cabello",true],"us":["Plancha para el cabello",true]},"horno":{}}, POPS = {"es":["aire-acondicionado","ventilador","frigorifico","lavadora","bomba-de-calor","horno","ordenador-gaming","coche-electrico"],"mx":["frigorifico","aire-acondicionado","bombilla-led","lavadora","ventilador","portatil"],"ar":["frigorifico","aire-acondicionado","termo-electrico","horno","ventilador","calefactor","freidora-de-aire","microondas"],"co":["aire-acondicionado","frigorifico","ventilador","vitroceramica"],"cl":["aire-acondicionado","frigorifico","ventilador","termo-electrico","televisor","horno","microondas","calefactor"],"pe":["aire-acondicionado","frigorifico","ventilador","lavadora","aire-acondicionado-portatil"],"us":["aire-acondicionado","televisor","ventilador","frigorifico","secadora","ordenador-gaming"]}, FLAGS = {"es": "<rect width=\"30\" height=\"20\" fill=\"#AA151B\"/><rect y=\"5\" width=\"30\" height=\"10\" fill=\"#F1BF00\"/>", "mx": "<rect x=\"0.000\" width=\"10.050\" height=\"20\" fill=\"#006847\"/><rect x=\"10.000\" width=\"10.050\" height=\"20\" fill=\"#fff\"/><rect x=\"20.000\" width=\"10.050\" height=\"20\" fill=\"#CE1126\"/><circle cx=\"15\" cy=\"10\" r=\"2.6\" fill=\"#8C5A2B\"/>", "ar": "<rect y=\"0.000\" width=\"30\" height=\"6.717\" fill=\"#74ACDF\"/><rect y=\"6.667\" width=\"30\" height=\"6.717\" fill=\"#fff\"/><rect y=\"13.333\" width=\"30\" height=\"6.717\" fill=\"#74ACDF\"/><circle cx=\"15\" cy=\"10\" r=\"2.2\" fill=\"#F6B40E\"/>", "co": "<rect width=\"30\" height=\"20\" fill=\"#FCD116\"/><rect y=\"10\" width=\"30\" height=\"5\" fill=\"#003893\"/><rect y=\"15\" width=\"30\" height=\"5\" fill=\"#CE1126\"/>", "cl": "<rect width=\"30\" height=\"20\" fill=\"#fff\"/><rect y=\"10\" width=\"30\" height=\"10\" fill=\"#D52B1E\"/><rect width=\"10\" height=\"10\" fill=\"#0039A6\"/><path d=\"M5 2.6l1.1 3.3h3.4l-2.8 2 1.1 3.3L5 9.2l-2.8 2 1.1-3.3-2.8-2h3.4z\" transform=\"translate(0 -0.6) scale(1)\" fill=\"#fff\"/>", "pe": "<rect x=\"0.000\" width=\"10.050\" height=\"20\" fill=\"#D91023\"/><rect x=\"10.000\" width=\"10.050\" height=\"20\" fill=\"#fff\"/><rect x=\"20.000\" width=\"10.050\" height=\"20\" fill=\"#D91023\"/>", "us": "<rect y=\"0.000\" width=\"30\" height=\"2.907\" fill=\"#B22234\"/><rect y=\"2.857\" width=\"30\" height=\"2.907\" fill=\"#fff\"/><rect y=\"5.714\" width=\"30\" height=\"2.907\" fill=\"#B22234\"/><rect y=\"8.571\" width=\"30\" height=\"2.907\" fill=\"#fff\"/><rect y=\"11.429\" width=\"30\" height=\"2.907\" fill=\"#B22234\"/><rect y=\"14.286\" width=\"30\" height=\"2.907\" fill=\"#fff\"/><rect y=\"17.143\" width=\"30\" height=\"2.907\" fill=\"#B22234\"/><rect width=\"13\" height=\"10.8\" fill=\"#3C3B6E\"/>"};
  var lowc = function (t) { return t.charAt(0).toLowerCase() + t.slice(1); };
  var nombres = function () {
    document.querySelectorAll('.nm').forEach(function (el) {
      if (!el.hasAttribute('data-o')) el.setAttribute('data-o', el.textContent);
      var g = GLOS[el.getAttribute('data-id')], v = g && g[pk];
      if (!v) { el.textContent = el.getAttribute('data-o'); return; }
      var n = v[0], fem = v[1], f = el.getAttribute('data-f'), t;
      if (f === 'n') t = n;
      else if (f === 'l') t = lowc(n);
      else if (f === 'a') t = (fem ? 'una ' : 'un ') + lowc(n);
      else if (f === 'A') t = (fem ? 'Una ' : 'Un ') + lowc(n);
      else if (f === 'e') t = (fem ? 'esta ' : 'este ') + lowc(n);
      else if (f === 'u') t = fem ? 'Usándola' : 'Usándolo';
      el.textContent = t;
    });
    var pg = $('popgrid'), lista = POPS[pk] || POPS.es;
    if (pg) {
      var cs = {}; pg.querySelectorAll('.card').forEach(function (c) { cs[c.getAttribute('data-id')] = c; c.hidden = true; });
      lista.forEach(function (id) { if (cs[id]) { cs[id].hidden = false; pg.appendChild(cs[id]); } });
    }
  };
  var pinta = function () {
    nombres();
    document.querySelectorAll('svg.flag').forEach(function (f) { if (FLAGS[pk]) f.innerHTML = FLAGS[pk]; });
    var z = PZ(), pr = z[2];
    var pe = $('p'); if (pe) { try { var sp = localStorage.getItem('cg-precio-' + pk); pr = sp ? +sp : z[2]; } catch (e) {} pe.value = pr; }
    document.querySelectorAll('.mo').forEach(function (el) { el.textContent = fmt(+el.getAttribute('data-k') * z[2]); });
    document.querySelectorAll('.pp').forEach(function (el) { el.textContent = fmt(z[2]); });
    document.querySelectorAll('.psrc').forEach(function (el) { el.textContent = z[4]; });
    document.querySelectorAll('.pn').forEach(function (el) { el.textContent = z[0]; });
    document.querySelectorAll('.pns').forEach(function (el) { el.textContent = pk === 'us' ? 'EE. UU.' : z[0]; });
    document.querySelectorAll('#pais option').forEach(function (o) { if (o.value === pk) o.setAttribute('selected', ''); else o.removeAttribute('selected'); });
    document.querySelectorAll('.pu').forEach(function (el) { el.textContent = sym(); });
    var nt = $('paisnota'); if (nt) nt.hidden = pk === 'es';
    if (typeof run === 'function') run();
  };
  var sel = $('pais');
  if (sel) {
    sel.value = pk;
    sel.addEventListener('change', function () { pk = sel.value; try { localStorage.setItem('cg-pais', pk); } catch (e) {} pinta(); });
  }
  document.querySelectorAll('.cambiar').forEach(function (a) { a.addEventListener('click', function (ev) { ev.preventDefault(); if (sel) { sel.focus(); if (sel.showPicker) { try { sel.showPicker(); } catch (e) {} } window.scrollTo({top: 0, behavior: 'smooth'}); } }); });
  var calc = $('calc');
  if (calc) {
    var run = function () {
      var w = +$('w').value || 0, h = Math.min(24, (+$('h').value || 0) + (+$('m').value || 0) / 60), d = +$('d').value || 0, p = +$('p').value || 0;
      var kd = w / 1000 * h, km = kd * d;
      $('rd').textContent = fmt(kd * p); $('rm').textContent = fmt(km * p); $('ry').textContent = fmt(km * p * 12);
      $('rk').textContent = 'Consumo: ' + n1(kd) + ' kWh al día · ' + n1(km) + ' kWh al mes';
      var s = $('ah-s'), sec = $('ahorro');
      if (s && sec) { s.textContent = 'Con el uso que has puesto te cuesta unos '; var bb = document.createElement('b'); bb.textContent = fmt(km * p * 12) + ' al año'; s.appendChild(bb); s.appendChild(document.createTextNode('. Estas son las formas más directas de bajarlo:')); }
      try { if (+$('p').value !== PZ()[2]) localStorage.setItem('cg-precio-' + pk, $('p').value); else localStorage.removeItem('cg-precio-' + pk); } catch (e) {}
    };
    ['w', 'h', 'm', 'd', 'p'].forEach(function (id) { $(id).addEventListener('input', run); });
  }
  pinta();
  var sec = $('ahorro');
  if (sec) {
    var list = []; try { list = JSON.parse(sec.getAttribute('data-of') || '[]'); } catch (e) {}
    list.forEach(function (o) {
      var b = OF[o.k], u = ENLACES[o.k], el = document.createElement('article'); el.className = 'ah-c';
      var h3 = document.createElement('h3'); h3.textContent = b[0];
      var p = document.createElement('p'); p.textContent = o.x || b[1];
      var a = document.createElement('a'); a.textContent = b[2] + ' →';
      if (u) { a.href = u; a.target = '_blank'; a.rel = 'sponsored noopener'; if ($('ah-disc')) $('ah-disc').hidden = false; } else { a.href = '#consejos'; a.textContent = 'Ver cómo ahorrar ↓'; }
      el.appendChild(h3); el.appendChild(p); el.appendChild(a); $('ah-cards').appendChild(el);
    });
  }
  var rs = $('recomendados');
  if (rs) {
    var ps = PRODUCTOS[rs.getAttribute('data-id')] || [];
    ps.forEach(function (o) {
      var el = document.createElement('a'); el.className = 'card'; el.href = o.u; el.target = '_blank'; el.rel = 'sponsored noopener';
      var b = document.createElement('b'); b.textContent = o.n; var p = document.createElement('p'); p.textContent = o.d;
      var s2 = document.createElement('span'); s2.className = 'pr'; s2.textContent = 'Ver producto →';
      el.appendChild(b); el.appendChild(p); el.appendChild(s2); $('reco-grid').appendChild(el);
    });
    rs.hidden = !ps.length;
  }
  var q = $('buscar'), sg = $('sug');
  if (q && sg) {
    var norm = function (t) { return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var items = [].slice.call(document.querySelectorAll('#aparatos .card.mini')).map(function (c) {
      return {c: c, href: c.getAttribute('href'), q: norm(c.getAttribute('data-q'))};
    });
    var act = -1, res = [];
    var cierra = function () { sg.hidden = true; q.setAttribute('aria-expanded', 'false'); act = -1; };
    var marca = function () { [].forEach.call(sg.children, function (el, i) { el.classList.toggle('on', i === act); el.setAttribute('aria-selected', i === act ? 'true' : 'false'); }); };
    var pinta2 = function () {
      var t = norm(q.value.trim());
      sg.innerHTML = ''; act = -1;
      if (!t) { cierra(); return; }
      res = items.filter(function (o) { return o.q.indexOf(t) > -1; }).sort(function (a, b) {
        var sa = (' ' + a.q).indexOf(' ' + t) > -1 ? 0 : 1, sb = (' ' + b.q).indexOf(' ' + t) > -1 ? 0 : 1;
        return sa - sb;
      }).slice(0, 6);
      if (!res.length) {
        var no = document.createElement('div'); no.className = 'sug-no'; no.textContent = 'Todavía no tenemos ese aparato. Prueba con otro nombre.'; sg.appendChild(no);
      }
      res.forEach(function (o, i) {
        var a = document.createElement('a'); a.href = o.href; a.className = 'sug-i'; a.setAttribute('role', 'option'); a.id = 'sug-' + i;
        var ic = o.c.querySelector('.ic').cloneNode(true);
        var nm = o.c.querySelector('b').textContent, pr = o.c.querySelector('.pr').textContent;
        var b = document.createElement('b'); var k = norm(nm).indexOf(t);
        if (k > -1) { b.appendChild(document.createTextNode(nm.slice(0, k))); var mk = document.createElement('mark'); mk.textContent = nm.slice(k, k + t.length); b.appendChild(mk); b.appendChild(document.createTextNode(nm.slice(k + t.length))); }
        else b.textContent = nm;
        var sp = document.createElement('span'); sp.className = 'sug-p'; sp.textContent = pr;
        a.appendChild(ic); a.appendChild(b); a.appendChild(sp);
        a.addEventListener('mousemove', function () { act = i; marca(); });
        sg.appendChild(a);
      });
      sg.hidden = false; q.setAttribute('aria-expanded', 'true');
    };
    q.addEventListener('input', pinta2);
    q.addEventListener('focus', function () { if (q.value.trim()) pinta2(); });
    q.addEventListener('keydown', function (ev) {
      if (sg.hidden) return;
      if (ev.key === 'ArrowDown') { ev.preventDefault(); act = Math.min(act + 1, res.length - 1); marca(); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); act = Math.max(act - 1, 0); marca(); }
      else if (ev.key === 'Enter') { var o = res[act > -1 ? act : 0]; if (o) { ev.preventDefault(); location.href = o.href; } }
      else if (ev.key === 'Escape') { cierra(); }
      if (act > -1) q.setAttribute('aria-activedescendant', 'sug-' + act); else q.removeAttribute('aria-activedescendant');
    });
    document.addEventListener('click', function (ev) { if (!ev.target.closest || !ev.target.closest('.sbox')) cierra(); });
  }
  document.querySelectorAll('.btn-l,.btn-w').forEach(function (bt) {
    bt.addEventListener('click', function (ev) {
      bt.classList.remove('gira'); void bt.offsetWidth; bt.classList.add('gira');
      if (bt.classList.contains('btn-l') && q) { ev.preventDefault(); q.scrollIntoView({behavior: 'smooth', block: 'center'}); setTimeout(function () { q.focus({preventScroll: true}); }, 450); }
    });
    bt.addEventListener('animationend', function () { bt.classList.remove('gira'); });
  });
})();
