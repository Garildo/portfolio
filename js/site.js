/* Portfolio — render de datos + interacción y motion sobre Canvas/Porto
   (capa de impacto adaptada de redmar-porto) */
(function () {
	'use strict';

	var P = window.PERFIL, N = window.NICHOS, PR = window.PROYECTOS, ST = window.ESTADOS, PASOS = window.PASOS;
	var $ = function (s, r) { return (r || document).querySelector(s); };
	var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
	var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var finePointer = window.matchMedia('(any-pointer: fine)').matches;
	var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
	var cuenta = function (k) { return PR.filter(function (p) { return p.n.indexOf(k) > -1; }).length; };
	var vivos = PR.filter(function (p) { return ['live', 'uso', 'aprob'].indexOf(p.st) > -1; }).length;

	/* ---------- Datos personales ---------- */
	var ini = P.nombre.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase() || 'DS';
	$$('[data-ini]').forEach(function (e) { e.textContent = ini; });
	$$('[data-nombre]').forEach(function (e) { e.textContent = P.nombre; });
	$$('[data-ciudad]').forEach(function (e) { e.textContent = P.ciudad; });
	if (P.nombre !== 'Tu Nombre') document.title = P.nombre + ' · Sistemas a medida, automatización y sitios web';
	$('#copy').textContent = '© ' + new Date().getFullYear() + ' ' + P.nombre + ' · ' + P.ciudad;

	var wa = 'https://wa.me/' + P.whatsapp + '?text=' + encodeURIComponent('¡Hola! Vi tu portfolio y quiero consultarte por un proyecto.');
	$('#contact-actions').innerHTML =
		'<a class="btn-x btn-accent" data-magnetic href="' + wa + '" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Escribime por WhatsApp</a>' +
		'<a class="btn-x btn-ghost" href="mailto:' + esc(P.email) + '"><i data-lucide="mail"></i> ' + esc(P.email) + '</a>' +
		(P.workana ? '<a class="btn-x btn-ghost" href="' + esc(P.workana) + '" target="_blank" rel="noopener"><i data-lucide="briefcase"></i> Workana</a>' : '') +
		(P.linkedin ? '<a class="btn-x btn-ghost" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener"><i data-lucide="linkedin"></i> LinkedIn</a>' : '');

	/* ---------- Bento de servicios ---------- */
	$('#bento').innerHTML = Object.keys(N).filter(function (k) { return k !== 'lab'; }).map(function (k) {
		var n = N[k];
		return '<button type="button" class="bento-card ' + (n.size === 'wide' ? 'b-wide' : '') + '" style="--c:' + n.c + '" data-k="' + k + '">' +
			'<span class="b-ico"><i data-lucide="' + n.icon + '"></i></span>' +
			'<span class="b-title">' + n.t + '</span>' +
			'<span class="b-desc">' + n.d + '</span>' +
			'<span class="b-list">' + n.l.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</span>' +
			'<span class="b-go">Ver ' + cuenta(k) + ' proyectos <i data-lucide="arrow-right"></i></span>' +
			'</button>';
	}).join('');

	/* ---------- Filtros ---------- */
	$('#filters').innerHTML = ['all'].concat(Object.keys(N)).map(function (k) {
		return '<button type="button" class="chip-f' + (k === 'all' ? ' on' : '') + '" aria-pressed="' + (k === 'all') + '" data-k="' + k + '">' +
			(k === 'all' ? 'Todos' : N[k].corto) + '<span>' + (k === 'all' ? PR.length : cuenta(k)) + '</span></button>';
	}).join('');

	/* ---------- Dibujos SVG de cada tarjeta ---------- */
	function vis(type) {
		/* Colores por clase (definidos en CSS para claro y oscuro):
		   sw = ventana, sb = caja, sl = línea de texto, a = acento (--c), as = trazo acento, s2 = trazo secundario, st = texto */
		function box(x, y, w, h, cls, r) { return '<rect class="' + (cls || 'sb') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 8) + '"/>'; }
		function ln(x, y, w, o, cls) { return '<rect class="' + (cls || 'sl') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="7" rx="3.5" opacity="' + (o == null ? .5 : o) + '"/>'; }
		function a(x, y, w, h, o, r, extra) { return '<rect class="a' + (extra ? ' ' + extra : '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 4 : r) + '" opacity="' + (o == null ? 1 : o) + '"/>'; }
		function win(inner) { return '<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">' + box(40, 26, 320, 210, 'sw', 12) + '<circle class="sd" cx="58" cy="42" r="4"/><circle class="sd" cx="72" cy="42" r="4"/><circle class="sd" cx="86" cy="42" r="4"/>' + inner + '</svg>'; }
		function bars(x, y, h, n, w) { var s = ''; for (var i = 0; i < n; i++) { var v = .3 + .7 * Math.abs(Math.sin(i * 1.7 + x)); s += a(x + i * (w + 6), y + h - h * v, w, h * v, .45 + .55 * v, 3, 'vb'); } return s; }
		function rep(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i); return s; }
		function svg(inner) { return '<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">' + inner + '</svg>'; }
		switch (type) {
			case 'dash': return win(box(56, 60, 90, 44) + box(155, 60, 90, 44) + box(254, 60, 90, 44) + ln(66, 72, 40) + ln(165, 72, 40) + ln(264, 72, 40) + a(66, 86, 55, 9, 1) + a(165, 86, 45, 9, .7) + a(264, 86, 60, 9, .85) + box(56, 114, 288, 100) + bars(72, 126, 78, 11, 18));
			case 'line': return win(box(56, 60, 288, 154) + '<path class="a" d="M70 190 L110 160 L150 172 L190 128 L230 140 L270 96 L326 82 L326 205 L70 205Z" opacity=".12"/><path class="as vl" d="M70 190 L110 160 L150 172 L190 128 L230 140 L270 96 L326 82" stroke-width="3.5" stroke-linecap="round"/><path class="s2" d="M70 200 L110 186 L150 190 L190 170 L230 176 L270 156 L326 150" stroke-width="2.5" stroke-dasharray="5 6"/><circle class="a" cx="110" cy="160" r="5"/><circle class="a" cx="190" cy="128" r="5"/><circle class="a" cx="270" cy="96" r="5"/>');
			case 'pipe': return svg(rep(4, function (i) { return '<g transform="translate(' + (30 + i * 8) + ',' + (44 + i * 30) + ')">' + box(0, 0, 70, 44, 'sw') + a(10, 10, 20, 24, .5, 3) + ln(36, 14, 24, .4) + ln(36, 26, 18, .3) + '</g>'; }) + '<path class="as" d="M130 110 L200 110" stroke-width="3" stroke-dasharray="6 6"/><circle class="sw as" cx="235" cy="110" r="34" stroke-width="2"/><path class="as" d="M221 104h28M221 112h28M221 120h18" stroke-width="3" stroke-linecap="round"/><path class="as" d="M272 110h30" stroke-width="3" stroke-dasharray="6 6"/><ellipse class="sw as" cx="340" cy="82" rx="32" ry="11" stroke-width="2"/><path class="sw as" d="M308 82v58c0 6 14 11 32 11s32-5 32-11V82" stroke-width="2"/><path class="as" d="M308 110c0 6 14 11 32 11s32-5 32-11" stroke-width="2" opacity=".5"/>');
			case 'table': return win(box(56, 60, 288, 154) + a(56, 60, 288, 26, .2, 8) + rep(5, function (r) { return rep(4, function (k) { return ln(70 + k * 70, 96 + r * 22, 40 + ((r + k) % 3) * 8, r % 2 ? .3 : .45); }); }) + '<circle class="a" cx="320" cy="99" r="8"/><path class="on-a" d="M316 99l3 3 5-6" stroke-width="2"/>');
			case 'form': return win(box(56, 60, 130, 164) + ln(68, 74, 80, .6) + rep(4, function (i) { return box(68, 92 + i * 28, 106, 20, 'sw', 6); }) + a(68, 200, 70, 16, 1, 8) + box(196, 60, 148, 76) + ln(208, 74, 90, .6) + '<circle class="a" cx="222" cy="110" r="12" opacity=".25"/><path class="as" d="M216 110l4 4 8-8" stroke-width="2.4"/>' + ln(242, 102, 80, .4) + ln(242, 116, 60, .3) + box(196, 146, 148, 78) + ln(208, 160, 70, .6) + a(208, 182, 58, 24, .85, 6) + '<rect class="s2" x="274" y="182" width="58" height="24" rx="6" stroke-width="1.5"/>');
			case 'portal': return win('<rect class="sb" x="41" y="54" width="70" height="181" stroke="none"/>' + rep(5, function (i) { return i === 1 ? a(54, 72 + i * 24, 44, 7, 1, 3.5) : ln(54, 72 + i * 24, 44, .35); }) + box(122, 62, 222, 48) + ln(134, 76, 110, .6) + ln(134, 92, 70, .35) + rep(3, function (i) { return box(122 + i * 76, 120, 70, 100) + a(136 + i * 76, 134, 22, 28, .45, 3) + ln(134 + i * 76, 172, 46, .4) + ln(134 + i * 76, 186, 32, .3); }));
			case 'site': case 'site2': return win(ln(60, 58, 50, .7) + rep(3, function (i) { return ln(250 + i * 34, 58, 26, .35); }) + '<text class="st" x="60" y="104" font-family="Plus Jakarta Sans,Segoe UI" font-weight="800" font-size="22">Tu negocio,</text><text class="a" x="60" y="130" font-family="Plus Jakarta Sans,Segoe UI" font-weight="800" font-size="22">en línea.</text>' + ln(60, 146, 150, .35) + ln(60, 160, 120, .25) + a(60, 182, 84, 24, 1, 12) + (type === 'site' ? a(236, 84, 108, 130, .15, 12) + '<circle class="a" cx="290" cy="140" r="30" opacity=".4"/>' : rep(2, function (i) { return a(236 + i * 58, 84, 50, 60, .18 + i * .14, 8) + a(236 + i * 58, 152, 50, 62, .32 - i * .1, 8); })));
			case 'blog': return win(ln(60, 58, 70, .7) + box(56, 76, 288, 52) + '<text class="st" x="70" y="108" font-family="Georgia,serif" font-size="18">Estudio &amp; Asociados</text>' + rep(3, function (i) { return box(56 + i * 98, 138, 90, 82) + a(64 + i * 98, 146, 74, 30, .22 + i * .12, 4) + ln(64 + i * 98, 184, 60, .45) + ln(64 + i * 98, 198, 40, .3); }));
			case 'cal': return win(ln(60, 58, 80, .6) + rep(28, function (i) { var x = 60 + (i % 7) * 41, y = 76 + Math.floor(i / 7) * 36, on = [3, 9, 10, 16, 22, 24].indexOf(i) > -1; return on ? a(x, y, 35, 30, .85, 6) : box(x, y, 35, 30, 'sb', 6); }));
			case 'game': return svg([-1, 0, 1].map(function (i) { return '<g transform="translate(' + (200 + i * 92) + ',118) rotate(' + (i * 10) + ')"><rect class="sw' + (i === 0 ? ' as' : '') + '" x="-34" y="-62" width="68" height="124" rx="14" stroke-width="' + (i === 0 ? 2.5 : 1) + '"/>' + a(-24, -48, 48, 64, i === 0 ? .45 : .18, 8) + '<circle class="sb" cx="0" cy="-16" r="12" opacity=".8"/>' + ln(-22, 28, 44, .4) + ln(-16, 40, 32, .3) + '</g>'; }).join(''));
			case 'game2': return svg('<g transform="translate(70,40)">' + box(0, 0, 130, 150, 'sw', 14) + a(14, 16, 102, 70, .35, 8) + ln(14, 100, 90, .5) + ln(14, 116, 60, .35) + '</g><g transform="translate(220,40)">' + box(0, 0, 120, 150, 'sw', 14) + ln(14, 18, 60, .7) + rep(5, function (i) { return '<circle class="a" cx="24" cy="' + (48 + i * 20) + '" r="6" opacity="' + (1 - i * .15) + '"/>' + ln(38, 44 + i * 20, 70 - i * 8, .4); }) + '</g>');
			case 'market': return win(box(56, 60, 170, 164) + '<path class="as vl" d="M72 196 C110 156 140 176 160 126 S200 96 214 80" stroke-width="2.5" stroke-dasharray="4 5"/><circle class="a" cx="72" cy="196" r="7"/><circle class="s2f" cx="214" cy="80" r="7"/>' + rep(3, function (i) { return box(236, 60 + i * 55, 108, 46) + ln(246, 70 + i * 55, 50, .5) + a(296, 86 + i * 55, 38, 10, 1 - i * .3, 5); }));
		}
		return '';
	}

	/* ---------- Tarjetas de proyecto ---------- */
	/* Captura real dentro de un navegador (y opcionalmente un celular o una segunda ventana) */
	function bar(txt, mini) { return '<div class="bbar' + (mini ? ' mini' : '') + '"><i></i><i></i><i></i>' + (txt ? '<span class="burl"><i data-lucide="lock"></i>' + txt + '</span>' : '') + '</div>'; }
	function shot(p) {
		var alt = 'Captura: ' + p.t.replace(/"/g, '');
		var img = function (src, extra) { return '<img src="' + src + '" alt="' + (extra || alt) + '" loading="lazy" decoding="async">'; };
		if (p.k2 === 'phones') return '<div class="phones"><div class="mphone p1">' + img(p.img) + '</div><div class="mphone p2">' + img(p.img2, '') + '</div></div>';
		var h = '<div class="device">' + bar(p.dom) + '<div class="shot' + (p.fixed ? ' fixed' : '') + '">' + img(p.img) + '</div></div>';
		if (p.k2 === 'phone') h += '<div class="dev2 phone">' + img(p.img2, '') + '</div>';
		if (p.k2 === 'win') h += '<div class="dev2 win">' + bar('', true) + img(p.img2, '') + '</div>';
		return h;
	}
	$('#pgrid').innerHTML = PR.map(function (p, i) {
		var c = N[p.n[0]].c, st = ST[p.st];
		return '<article class="pcard' + (p.feat ? ' feat' : '') + '" style="--c:' + c + '" data-n="' + p.n.join(' ') + '" data-i="' + i + '"' + (p.feat ? ' data-wide' : '') + '>' +
			'<div class="pvis' + (p.img ? ' has-shot' : '') + '"><span class="pstatus"><i style="background:' + st[1] + '"></i>' + st[0] + '</span>' +
			'<span class="pidx" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '<em>/' + (PR.length < 10 ? '0' : '') + PR.length + '</em></span>' +
			(p.img ? shot(p) + '<span class="hud" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="scan" aria-hidden="true"></span>'
				: (p.feat ? vis(p.vis).replace('xMidYMid slice', 'xMidYMid meet') : vis(p.vis))) + '</div>' +
			'<div class="pbody">' +
				'<p class="ptag">' + p.n.map(function (k) { return N[k].corto; }).join(' · ') + '</p>' +
				'<h3>' + p.t + '</h3><p class="pdesc">' + p.p + '</p>' +
				'<ul class="pres">' + p.r.map(function (x) { return '<li><i data-lucide="check"></i><span>' + x + '</span></li>'; }).join('') + '</ul>' +
				'<div class="pfoot"><div class="pchips">' + p.ch.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
				'<div class="pacts">' + (p.img ? '<button type="button" class="pcase" data-case="' + i + '">Ver caso <i data-lucide="maximize-2"></i></button>' : '') +
				(p.url ? '<a class="plink" href="' + p.url + '" target="_blank" rel="noopener">Online <i data-lucide="arrow-up-right"></i></a>' : '') + '</div>' +
			'</div></div></article>';
	}).join('');

	/* ---------- Caso ampliado (modal con galería navegable) ---------- */
	document.body.insertAdjacentHTML('beforeend',
		'<dialog class="case" id="case" aria-labelledby="case-t"><div class="case-in">' +
			'<button type="button" class="case-x" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
			'<div class="case-view"><div class="case-frame"><div class="case-bar"></div><div class="case-scroll" tabindex="0" aria-label="Captura, se puede desplazar"><img alt=""></div></div>' +
				'<div class="case-thumbs" aria-label="Capturas"></div><p class="case-hint"><i data-lucide="mouse"></i> Desplazá la captura para recorrer la pantalla</p></div>' +
			'<div class="case-info"><div class="case-meta"><span class="case-n mono"></span><span class="case-st"></span></div>' +
				'<p class="ptag case-tag"></p><h2 id="case-t"></h2>' +
				'<h3 class="case-h">El desafío</h3><p class="case-p"></p>' +
				'<h3 class="case-h">Qué resolví</h3><ul class="pres case-r"></ul><div class="pchips case-ch"></div>' +
				'<div class="case-cta"><a href="#contacto" class="btn-x btn-accent btn-sm case-go">Quiero algo así <i data-lucide="arrow-right"></i></a><a class="btn-x btn-ghost btn-sm case-url" target="_blank" rel="noopener">Ver online <i data-lucide="arrow-up-right"></i></a></div>' +
				'<div class="case-nav"><button type="button" class="case-prev" aria-label="Proyecto anterior"><i data-lucide="arrow-left"></i></button><span class="mono">Más proyectos</span><button type="button" class="case-next" aria-label="Proyecto siguiente"><i data-lucide="arrow-right"></i></button></div>' +
			'</div></div></dialog>');
	var dlg = $('#case'), cur = 0, lastFocus = null;
	function caseShots(p) {
		var a = [{ src: p.img, phone: p.k2 === 'phones', bar: p.dom }];
		if (p.img2) a.push({ src: p.img2, phone: p.k2 === 'phone' || p.k2 === 'phones', bar: 'vista secundaria' });
		return a;
	}
	function showShot(p, k) {
		var sh = caseShots(p)[k], img = $('.case-scroll img', dlg);
		$('.case-frame', dlg).classList.toggle('is-phone', !!sh.phone);
		$('.case-bar', dlg).innerHTML = sh.phone ? '' : bar(sh.bar || p.dom);
		img.src = sh.src; img.alt = 'Captura ' + (k + 1) + ': ' + p.t.replace(/"/g, '');
		$('.case-scroll', dlg).scrollTop = 0;
		$$('.case-thumbs button', dlg).forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === k)); });
		if (window.lucide) lucide.createIcons();
	}
	function openCase(i) {
		cur = (i + PR.length) % PR.length;
		var p = PR[cur], st = ST[p.st];
		dlg.style.setProperty('--c', N[p.n[0]].c);
		$('.case-n', dlg).innerHTML = (cur < 9 ? '0' : '') + (cur + 1) + '<em>/' + (PR.length < 10 ? '0' : '') + PR.length + '</em>';
		$('.case-st', dlg).innerHTML = '<i style="background:' + st[1] + '"></i>' + st[0];
		$('.case-tag', dlg).textContent = p.n.map(function (k) { return N[k].corto; }).join(' · ');
		$('#case-t').textContent = p.t;
		$('.case-p', dlg).textContent = p.p;
		$('.case-r', dlg).innerHTML = p.r.map(function (x) { return '<li><i data-lucide="check"></i><span>' + x + '</span></li>'; }).join('');
		$('.case-ch', dlg).innerHTML = p.ch.map(function (x) { return '<span>' + x + '</span>'; }).join('');
		var u = $('.case-url', dlg); u.hidden = !p.url; if (p.url) u.href = p.url;
		var shots = caseShots(p);
		$('.case-thumbs', dlg).innerHTML = shots.length > 1 ? shots.map(function (sh, k) { return '<button type="button" class="' + (sh.phone ? 'ph' : '') + '" aria-label="Ver captura ' + (k + 1) + '"><img src="' + sh.src + '" alt=""></button>'; }).join('') : '';
		$('.case-hint', dlg).hidden = !!shots[0].phone || !!p.fixed;
		showShot(p, 0);
		if (!dlg.open) { lastFocus = document.activeElement; dlg.showModal(); document.documentElement.classList.add('case-open'); }
	}
	function closeCase() { if (dlg.open) dlg.close(); }
	dlg.addEventListener('close', function () { document.documentElement.classList.remove('case-open'); if (lastFocus && lastFocus.focus) lastFocus.focus(); });
	dlg.addEventListener('click', function (e) {
		if (e.target === dlg || e.target.closest('.case-x')) return closeCase();
		if (e.target.closest('.case-prev')) return openCase(cur - 1);
		if (e.target.closest('.case-next')) return openCase(cur + 1);
		if (e.target.closest('.case-go')) return closeCase();
		var t = e.target.closest('.case-thumbs button');
		if (t) showShot(PR[cur], $$('.case-thumbs button', dlg).indexOf(t));
	});
	dlg.addEventListener('keydown', function (e) {
		if (e.target.closest('.case-scroll')) return;
		if (e.key === 'ArrowRight') openCase(cur + 1);
		if (e.key === 'ArrowLeft') openCase(cur - 1);
	});
	$('#pgrid').addEventListener('click', function (e) {
		var b = e.target.closest('.pcase'), v = e.target.closest('.pvis.has-shot');
		if (b) openCase(+b.dataset.case);
		else if (v) openCase(+v.closest('.pcard').dataset.i);
	});

	/* ---------- Pasos ---------- */
	$('#steps').innerHTML = PASOS.map(function (s, i) {
		return '<li class="rstep on' + (s.last ? ' rstep-last' : '') + '">' +
			'<span class="rnode" aria-hidden="true"><span>0' + (i + 1) + '</span></span>' +
			'<div class="rcard"><span class="rico"><i data-lucide="' + s.icon + '"></i></span><h3>' + s.t + '</h3><p>' + s.d + '</p>' +
			(s.last ? '<a href="#contacto" class="btn-x btn-accent btn-sm">Empezar <i data-lucide="arrow-right"></i></a>' : '') + '</div></li>';
	}).join('');

	$('[data-count-proj]').setAttribute('data-count', PR.length);
	$('[data-count-proj]').textContent = PR.length;
	$('[data-count-live]').setAttribute('data-count', vivos);
	$('[data-count-live]').textContent = vivos;

	/* barras del tablero del hero */
	$('.dash-bars').innerHTML = [42, 58, 51, 73, 66, 88, 79, 94, 70, 85, 97, 90].map(function (h, i) {
		return '<rect x="' + (6 + i * 29.5) + '" y="' + (140 - h * 1.2) + '" width="18" height="' + (h * 1.2) + '" rx="3" class="hb"/>';
	}).join('');

	/* ---------- Tema claro / oscuro ---------- */
	var root = document.documentElement, tbtn = $('#theme-toggle');
	function setTheme(t, guardar) {
		root.setAttribute('data-theme', t);
		$('meta[name="theme-color"]').setAttribute('content', t === 'light' ? '#F8FAFC' : '#0B1220');
		if (tbtn) { tbtn.setAttribute('aria-label', t === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'); tbtn.setAttribute('aria-pressed', String(t === 'dark')); }
		if (guardar) { try { localStorage.setItem('tema', t); } catch (e) {} }
		document.dispatchEvent(new Event('themechange'));
	}
	setTheme(root.getAttribute('data-theme') || 'dark', false);
	if (tbtn) tbtn.addEventListener('click', function () { setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true); });

	if (window.lucide) lucide.createIcons();

	/* ---------- Filtrado ---------- */
	var cards = $$('.pcard');
	function filtrar(k) {
		$$('.chip-f').forEach(function (b) { var on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
		var vis = [];
		cards.forEach(function (c) {
			var show = k === 'all' || c.dataset.n.split(' ').indexOf(k) > -1;
			c.hidden = !show;
			// las tarjetas anchas ocupan 2 columnas solo en "Todos" (así la grilla cierra pareja)
			c.classList.toggle('feat', show && k === 'all' && c.hasAttribute('data-wide'));
			if (show) vis.push(c);
		});
		$('#filter-status').textContent = vis.length + ' proyectos' + (k === 'all' ? '' : ' de ' + N[k].corto);
		if (window.gsap && !reduced) gsap.fromTo(vis, { opacity: 0, y: 24, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .5, stagger: .05, ease: 'power3.out', clearProps: 'transform' });
		if (window.ScrollTrigger) ScrollTrigger.refresh();
	}
	$('#filters').addEventListener('click', function (e) { var b = e.target.closest('.chip-f'); if (b) filtrar(b.dataset.k); });
	$('#bento').addEventListener('click', function (e) {
		var b = e.target.closest('.bento-card'); if (!b) return;
		filtrar(b.dataset.k);
		$('#proyectos').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
	});

	/* ---------- Menú mobile accesible ---------- */
	var trigger = document.getElementById('primary-menu-trigger');
	if (trigger) {
		trigger.setAttribute('aria-expanded', 'false');
		trigger.addEventListener('click', function () {
			setTimeout(function () {
				var abierto = $('#primary-menu > ul').classList.contains('d-block');
				trigger.setAttribute('aria-expanded', String(abierto));
			}, 0);
		});
		trigger.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger.click(); } });
		$$('#primary-menu a').forEach(function (a) { a.addEventListener('click', function () { if ($('#primary-menu > ul').classList.contains('d-block')) trigger.click(); }); });
	}

	/* ---------- Red de datos en canvas (hero) ---------- */
	$$('[data-net]').forEach(function (canvas) {
		var ctx = canvas.getContext('2d'), host = canvas.closest('section');
		var dpr = Math.min(window.devicePixelRatio || 1, 2);
		var W, H, nodes = [], mouse = { x: -9999, y: -9999 }, visible = true, raf = null;
		var PAL;
		// colores desde CSS (--net-*) para que la red cambie con el tema
		function readColors() { var cs = getComputedStyle(document.documentElement), g = function (n) { return cs.getPropertyValue(n).trim(); }; PAL = { nodes: [g('--net-1'), g('--net-2'), g('--net-3')], link: g('--net-link'), mouse: g('--net-mouse'), la: +g('--net-link-a') || .22 }; }
		readColors();
		document.addEventListener('themechange', function () { readColors(); if (!raf) frame(false); });
		function build() {
			W = canvas.clientWidth; H = canvas.clientHeight;
			canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			var n = Math.min(90, Math.round(W * H / 16000)); nodes = [];
			for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8, k: i % 3 });
		}
		function frame(step) {
			ctx.clearRect(0, 0, W, H);
			var LINK = 150, M = 190;
			for (var i = 0; i < nodes.length; i++) {
				var a = nodes[i];
				if (step) {
					var dxm = a.x - mouse.x, dym = a.y - mouse.y, dm = Math.sqrt(dxm * dxm + dym * dym);
					if (dm < M && dm > 0) { a.x += dxm / dm * .6; a.y += dym / dm * .6; }
					a.x += a.vx; a.y += a.vy;
					if (a.x < 0 || a.x > W) a.vx *= -1;
					if (a.y < 0 || a.y > H) a.vy *= -1;
				}
				for (var j = i + 1; j < nodes.length; j++) {
					var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
					if (d < LINK * LINK) { ctx.strokeStyle = 'rgba(' + PAL.link + ',' + (1 - Math.sqrt(d) / LINK) * PAL.la + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
				}
				var dxc = a.x - mouse.x, dyc = a.y - mouse.y, dc = Math.sqrt(dxc * dxc + dyc * dyc);
				if (dc < M) { ctx.strokeStyle = 'rgba(' + PAL.mouse + ',' + (1 - dc / M) * .55 + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
				ctx.fillStyle = 'rgba(' + PAL.nodes[a.k] + ',.85)'; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
			}
		}
		function loop() { frame(true); raf = requestAnimationFrame(loop); }
		function start() { if (!raf && visible && !document.hidden && !reduced) loop(); }
		function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
		build(); frame(false); start();
		var rt;
		window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { build(); frame(false); }, 150); });
		document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
		if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; visible ? start() : stop(); }).observe(host);
		if (finePointer) {
			host.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
			host.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
		}
	});

	/* Spotlight del hero y brillo de tarjetas que sigue al cursor */
	if (finePointer) {
		$$('[data-spotlight]').forEach(function (sp) {
			var host = sp.closest('section');
			host.addEventListener('pointermove', function (e) { var r = host.getBoundingClientRect(); sp.style.setProperty('--mx', (e.clientX - r.left) + 'px'); sp.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
		});
		$$('.bento-card, .pcard').forEach(function (c) {
			c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px'); });
		});
		/* Captura en 3D: el navegador se inclina siguiendo al cursor */
		if (!reduced) $$('.pvis.has-shot').forEach(function (v) {
			v.addEventListener('pointermove', function (e) {
				var r = v.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
				v.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg'); v.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
			});
			v.addEventListener('pointerleave', function () { v.style.setProperty('--ry', '0deg'); v.style.setProperty('--rx', '0deg'); });
		});
	} else if (!reduced && 'IntersectionObserver' in window) {
		/* Pantallas táctiles: la captura se recorre sola cuando la tarjeta está a la vista */
		var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('autoplay', e.isIntersecting); }); }, { threshold: .6 });
		$$('.pcard').forEach(function (c) { if ($('.has-shot', c)) io.observe(c); });
	}

	if (!window.gsap || reduced) return;
	gsap.registerPlugin(ScrollTrigger);

	/* Divide un elemento en palabras (conserva spans con clase, ej. .grad-text) */
	function splitWords(el, wrapClass) {
		var out = [];
		function walk(node, parent, cls) {
			Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
				if (ch.nodeType === 3) {
					ch.textContent.split(/(\s+)/).forEach(function (part) {
						if (!part) return;
						if (/^\s+$/.test(part)) { parent.appendChild(document.createTextNode(part)); return; }
						var inner = document.createElement('span'); inner.textContent = part;
						if (cls) inner.className = cls;
						if (wrapClass) { var w = document.createElement('span'); w.className = wrapClass; w.appendChild(inner); parent.appendChild(w); }
						else parent.appendChild(inner);
						out.push(inner);
					});
				} else if (ch.nodeType === 1) walk(ch, parent, ch.className);
			});
		}
		var frag = document.createDocumentFragment(); walk(el, frag, '');
		el.textContent = ''; el.appendChild(frag);
		return out;
	}

	// Titular: palabras que suben desde una máscara
	$$('[data-split]').forEach(function (h) {
		h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
		var words = splitWords(h, 'w');
		$$('.w', h).forEach(function (w) { w.setAttribute('aria-hidden', 'true'); });
		gsap.from(words, { yPercent: 115, rotate: 4, duration: 1, stagger: .06, ease: 'expo.out', delay: .15 });
	});
	gsap.from('[data-hero]', { opacity: 0, y: 24, duration: .8, stagger: .09, ease: 'expo.out', delay: .45 });

	var visual = $('[data-hero-visual]');
	if (visual) {
		gsap.from(visual, { opacity: 0, x: 60, rotateY: -14, duration: 1.3, ease: 'expo.out', delay: .3 });
		gsap.from('.flow-card', { opacity: 0, y: 40, duration: .9, ease: 'back.out(1.5)', delay: .9 });
		gsap.from('.float-chip', { opacity: 0, y: -20, duration: .8, ease: 'back.out(1.5)', delay: 1.1 });
		gsap.from('.dash-bars rect', { scaleY: 0, transformOrigin: '50% 100%', duration: .7, stagger: .05, ease: 'power3.out', delay: .9 });
		var hl = $('.dash-chart .line'), len = hl.getTotalLength();
		gsap.fromTo(hl, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', delay: 1 });
		gsap.from('.dash-chart .area', { opacity: 0, duration: 1.2, delay: 1.8 });
		$$('[data-ticker]').forEach(function (el) { var o = { v: 0 }, to = +el.dataset.ticker; gsap.to(o, { v: to, duration: 2.2, delay: .8, ease: 'power3.out', onUpdate: function () { el.textContent = Math.round(o.v).toLocaleString('es-AR'); } }); });
		gsap.to('.hero-copy', { yPercent: -12, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

		if (finePointer) {
			var heroSec = visual.closest('section');
			heroSec.addEventListener('pointermove', function (e) {
				var r = heroSec.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
				gsap.to(visual, { rotateY: px * 12, rotateX: -py * 9, duration: .8, ease: 'power3.out' });
			});
			heroSec.addEventListener('pointerleave', function () { gsap.to(visual, { rotateY: 0, rotateX: 0, duration: 1.2, ease: 'elastic.out(1, .5)' }); });
		}
	}

	// Botones magnéticos
	if (finePointer) $$('[data-magnetic], .menu-cta > a').forEach(function (b) {
		b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' }); });
		b.addEventListener('pointerleave', function () { gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1, .4)' }); });
	});

	// Reveal por bloque
	gsap.utils.toArray('[data-reveal]').forEach(function (el) {
		gsap.from(el, { opacity: 0, y: 36, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
	});
	// Stagger en grillas (patrón del design system: Stagger List)
	gsap.utils.toArray('[data-stagger]').forEach(function (grid) {
		gsap.from(grid.children, { opacity: 0, y: 40, scale: .94, duration: .7, ease: 'back.out(1.4)', clearProps: 'transform', stagger: { each: .09, grid: 'auto', from: 'start' }, scrollTrigger: { trigger: grid, start: 'top 82%' } });
	});
	// Tarjetas de proyecto: entran de a una + sus gráficos se dibujan
	cards.forEach(function (c) {
		var tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 88%' } });
		tl.from(c, { opacity: 0, y: 50, duration: .8, ease: 'expo.out', clearProps: 'transform' });
		var vb = $$('.vb', c); if (vb.length) tl.from(vb, { scaleY: 0, transformOrigin: '50% 100%', duration: .6, stagger: .03, ease: 'power3.out' }, '-=.4');
		$$('.vl', c).forEach(function (l) { var L2 = l.getTotalLength(); tl.fromTo(l, { strokeDasharray: L2, strokeDashoffset: L2 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, '-=.5'); });
	});

	// Proceso: la ruta se dibuja y cada paso se enciende en orden (una vez, al entrar)
	var route = $('[data-route]');
	if (route) {
		var steps = $$('.rstep', route);
		var tl = gsap.timeline({ scrollTrigger: { trigger: route, start: 'top 75%' } });
		tl.fromTo('.route-line span', { '--p': 0 }, { '--p': 1, duration: 1.6, ease: 'power2.inOut' }, 0);
		steps.forEach(function (st, i) {
			var t = .15 + i * .3;
			st.classList.remove('on');
			tl.add(function () { st.classList.add('on'); }, t);
			tl.from($('.rnode', st), { scale: .4, opacity: 0, duration: .5, ease: 'back.out(2.2)', clearProps: 'transform' }, t);
			tl.from($('.rcard', st), { y: 36, opacity: 0, duration: .7, ease: 'expo.out', clearProps: 'transform' }, t + .08);
		});
	}

	// Statement: palabras que se encienden con el scroll
	$$('[data-scrub-words]').forEach(function (p) {
		var words = splitWords(p, null), from = words.length - 5; // "trabaje menos y decida mejor."
		words.forEach(function (w, i) { if (i >= from) w.classList.add('hl'); });
		gsap.fromTo(words, { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true } });
	});

	// Contadores (valores reales)
	$$('[data-count]').forEach(function (el) {
		var o = { v: 0 }, to = +el.getAttribute('data-count');
		el.textContent = '0';
		gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: function () { el.textContent = Math.round(o.v); } });
	});

	window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
