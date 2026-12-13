// Pon aquí tus enlaces de afiliación cuando los tengas. Las tarjetas sin enlace no se muestran.
var ENLACES = {tarifas: '', enchufe: '', solar: '', aerotermia: '', eficiente: ''};
var OF = {"tarifas": ["Compara tarifas de luz", "El precio del kWh cambia mucho de una compañía a otra. Compara y mira si puedes pagar menos por cada hora que lo usas.", "Comparar tarifas"], "enchufe": ["Mide lo que gasta de verdad", "Un enchufe inteligente con medidor te dice el consumo real del aparato y te deja programarlo para las horas baratas.", "Ver enchufes con medidor"], "solar": ["Pide presupuesto de placas solares", "Si lo usas mucho de día, con placas solares buena parte de ese consumo te sale gratis.", "Pedir presupuesto"], "aerotermia": ["Calienta con bomba de calor", "Por cada kWh de luz da tres o cuatro de calor, así que gasta mucho menos que un radiador o un calefactor.", "Pedir presupuesto"], "eficiente": ["Cambia a un modelo más eficiente", "", "Ver modelos eficientes"]};
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (v) { var d = (v > 0 && v < 0.1) ? 3 : 2; return v.toLocaleString('es-ES', {style: 'currency', currency: 'EUR', minimumFractionDigits: d, maximumFractionDigits: d}); };
  var n1 = function (v) { return v.toLocaleString('es-ES', {maximumFractionDigits: 1}); };
  var PAISES = {es:['España','EUR',0.28,'es-ES'],mx:['México','MXN',2.09,'es-MX'],ar:['Argentina','ARS',150,'es-AR'],co:['Colombia','COP',891,'es-CO'],cl:['Chile','CLP',273,'es-CL'],pe:['Perú','PEN',0.64,'es-PE'],us:['Estados Unidos','USD',0.18,'es-US']};
  var pk = 'es'; try { pk = localStorage.getItem('cg-pais') || 'es'; } catch (e) {}
  if (!PAISES[pk]) pk = 'es';
  var PZ = function () { return PAISES[pk]; };
  var nf = {};
  fmt = function (v) {
    var c = PZ()[1], d = (v > 0 && v < 0.1) ? 3 : ((c === 'CLP' || c === 'COP') && v >= 1 ? 0 : 2);
    var key = c + d; if (!nf[key]) nf[key] = new Intl.NumberFormat(PZ()[3], {style: 'currency', currency: c, minimumFractionDigits: d, maximumFractionDigits: d});
    return nf[key].format(v);
  };
  var sym = function () { var p = new Intl.NumberFormat(PZ()[3], {style: 'currency', currency: PZ()[1]}).formatToParts(0); for (var i = 0; i < p.length; i++) if (p[i].type === 'currency') return p[i].value; return PZ()[1]; };
  var GLOS = {"frigorifico":{"mx":["Refrigerador",false],"ar":["Heladera",true],"co":["Nevera",true],"cl":["Refrigerador",false],"pe":["Refrigeradora",true],"us":["Refrigerador",false]},"congelador":{"ar":["Freezer",false],"cl":["Freezer",false]},"lavadora":{"ar":["Lavarropas",false]},"secadora":{"ar":["Secarropas",false]},"lavavajillas":{"co":["Lavaplatos",false]},"termo-electrico":{"mx":["Calentador de agua eléctrico",false],"ar":["Termotanque eléctrico",false],"co":["Calentador de agua eléctrico",false],"pe":["Terma eléctrica",true],"us":["Calentador de agua eléctrico",false]},"calefactor":{"ar":["Caloventor",false],"cl":["Termoventilador",false]},"estufa-halogena":{"mx":["Calentador halógeno",false],"co":["Calentador halógeno",false],"us":["Calentador halógeno",false]},"manta-electrica":{"mx":["Cobija eléctrica",true],"ar":["Frazada eléctrica",true],"co":["Cobija eléctrica",true],"cl":["Frazada eléctrica",true],"pe":["Frazada eléctrica",true],"us":["Cobija eléctrica",true]},"induccion":{"mx":["Parrilla de inducción",true],"ar":["Anafe de inducción",false],"co":["Estufa de inducción",true],"cl":["Encimera de inducción",true],"pe":["Cocina de inducción",true],"us":["Estufa de inducción",true]},"hervidor-de-agua":{"mx":["Hervidor eléctrico",false],"ar":["Pava eléctrica",true],"cl":["Hervidor eléctrico",false]},"ordenador-gaming":{"mx":["Computadora gamer",true],"ar":["Computadora gamer",true],"co":["Computador gamer",false],"cl":["Computador gamer",false],"pe":["Computadora gamer",true],"us":["Computadora gamer",true]},"portatil":{"mx":["Laptop",true],"ar":["Notebook",true],"co":["Portátil",false],"cl":["Notebook",false],"pe":["Laptop",true],"us":["Laptop",true]},"cargador-de-movil":{"mx":["Cargador de celular",false],"ar":["Cargador de celular",false],"co":["Cargador de celular",false],"cl":["Cargador de celular",false],"pe":["Cargador de celular",false],"us":["Cargador de celular",false]},"bombilla-led":{"mx":["Foco LED",false],"ar":["Lámpara LED",true],"co":["Bombillo LED",false],"cl":["Ampolleta LED",true],"pe":["Foco LED",false],"us":["Foco LED",false]},"depuradora-de-piscina":{"mx":["Bomba de alberca",true],"ar":["Bomba de pileta",true],"co":["Bomba de piscina",true],"cl":["Bomba de piscina",true],"pe":["Bomba de piscina",true],"us":["Bomba de piscina",true]},"coche-electrico":{"mx":["Auto eléctrico",false],"ar":["Auto eléctrico",false],"co":["Carro eléctrico",false],"cl":["Auto eléctrico",false],"pe":["Auto eléctrico",false],"us":["Auto eléctrico",false]},"patinete-electrico":{"mx":["Scooter eléctrico",false],"ar":["Monopatín eléctrico",false],"co":["Patineta eléctrica",true],"cl":["Scooter eléctrico",false],"pe":["Scooter eléctrico",false],"us":["Scooter eléctrico",false]},"secador-de-pelo":{"mx":["Secadora de pelo",true],"us":["Secadora de pelo",true]},"plancha-de-pelo":{"mx":["Plancha para el cabello",true],"co":["Plancha para el cabello",true],"us":["Plancha para el cabello",true]},"horno":{}}, POPS = {"es":["aire-acondicionado","radiador-de-aceite","secadora","calefactor","termo-electrico","frigorifico","freidora-de-aire","horno"],"mx":["aire-acondicionado","ventilador","frigorifico","lavadora","aire-acondicionado-portatil","microondas","televisor","bombilla-led"],"ar":["aire-acondicionado","calefactor","termo-electrico","frigorifico","lavadora","estufa-halogena","hervidor-de-agua","radiador-de-aceite"],"co":["frigorifico","televisor","lavadora","ventilador","plancha","termo-electrico","aire-acondicionado","bombilla-led"],"cl":["calefactor","estufa-halogena","termo-electrico","frigorifico","lavadora","manta-electrica","radiador-de-aceite","hervidor-de-agua"],"pe":["termo-electrico","frigorifico","lavadora","televisor","plancha","ventilador","aire-acondicionado","microondas"],"us":["aire-acondicionado","secadora","frigorifico","lavavajillas","termo-electrico","coche-electrico","televisor","ordenador-gaming"]};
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
    var z = PZ(), pr = z[2];
    var pe = $('p'); if (pe) { try { var sp = localStorage.getItem('cg-precio-' + pk); pr = sp ? +sp : z[2]; } catch (e) {} pe.value = pr; }
    document.querySelectorAll('.mo').forEach(function (el) { el.textContent = fmt(+el.getAttribute('data-k') * z[2]); });
    document.querySelectorAll('.pp').forEach(function (el) { el.textContent = fmt(z[2]); });
    document.querySelectorAll('.pn').forEach(function (el) { el.textContent = z[0]; });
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
      if (u) { a.href = u; a.target = '_blank'; a.rel = 'sponsored noopener'; } else { a.href = '#ahorro'; }
      el.appendChild(h3); el.appendChild(p); el.appendChild(a); $('ah-cards').appendChild(el);
    });
  }
  var q = $('buscar');
  if (q) {
    q.addEventListener('input', function () {
      var t = q.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), any = false;
      document.querySelectorAll('.cat').forEach(function (cat) {
        var vis = 0;
        cat.querySelectorAll('.card').forEach(function (c) {
          var ok = !t || c.getAttribute('data-q').normalize('NFD').replace(/[̀-ͯ]/g, '').indexOf(t) > -1;
          c.hidden = !ok; if (ok) vis++;
        });
        cat.hidden = !vis; if (vis) any = true;
      });
      $('sin').hidden = any;
      var pp = $('populares'); if (pp) pp.hidden = !!t;
    });
  }
})();
