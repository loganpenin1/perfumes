// Perfumería — lista, filtros, ficha con tinte, "lo mío" y apariencia.
// Todo es JavaScript sin dependencias. Los datos vienen de data.js.
"use strict";

const P = window.PERFUMES, PF = window.PERFILES;
const BY = new Map(P.map((p) => [p.id, p]));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const TIENDAS = "https://docs.google.com/spreadsheets/d/1wQ_tyonlzAS4KDtf0eooRKnpSdDDptmhWgAu7IC3mOI/edit?gid=1084011378#gid=1084011378";
const SEASONS = {
	verano: { name: "Primavera / verano", short: "Prim. / verano" },
	entretiempo: { name: "Entretiempo", short: "Entretiempo" },
	invierno: { name: "Otoño / invierno", short: "Otoño / inv." },
	todo: { name: "Todo el año", short: "Todo el año" },
};
const ESTADOS = { "por-probar": "Por probar", probado: "Probado", decant: "Tengo decant", frasco: "Tengo frasco" };
const TIERS = ["S", "A", "B", "C", "D"];
const ORDEN = { perfil: "Perfil", nombre: "Nombre", casa: "Casa", puntaje: "Puntaje", tier: "Tier" };
const PERFIL = Object.fromEntries(PF.map((f) => [f.id, f]));

// ---------- Lo mío (se guarda en este navegador) ----------
let MINE = load("mp.mine", {});
const mine = (p) => ({ estado: p.estado, tier: p.tier, puntaje: p.puntaje, favorito: p.favorito, opinion: p.opinion, ...(MINE[p.id] || {}) });
function setMine(id, patch) {
	MINE[id] = { ...(MINE[id] || {}), ...patch, editado: new Date().toISOString() };
	save("mp.mine", MINE);
}

// ---------- Estado de la pantalla ----------
const UI = Object.assign({ vista: "grilla", orden: "perfil" }, load("mp.ui", {}));
const F = { perfil: new Set(), temporada: new Set(), estado: new Set(), tier: new Set(), casa: new Set(), fav: false };
let Q = "", openPop = null, listScroll = 0;

// ---------- Piezas ----------
const c1 = (p) => p.colorFrasco || p.color;
const c2 = (p) => (p.colorFrasco ? `color-mix(in srgb, ${p.colorFrasco} 62%, #0c0c0c)` : p.acordes[1]?.c || c1(p));
const allNotes = (p) => (p.piramide ? [...p.piramide.salida, ...p.piramide.corazon, ...p.piramide.fondo] : p.notasPlano || p.notas);
const showPhoto = (p) => p.foto && AP.frascos !== "dibujos";
const vars = (p) => `--c1:${c1(p)};--c2:${c2(p)}`;
const sdot = (k) => `<span class="sdot" style="background:var(--s-${k})"></span>`;
const fmt = (n) => (n == null || n === "" ? "—" : String(n).replace(".", ","));
const ICON = {
	heart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>`,
	chev: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
	ext: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5"/></svg>`,
	left: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>`,
	right: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`,
};

function stripe(p) {
	const a = p.acordes.slice(0, 4), tot = a.reduce((s, x) => s + x.v, 0) || 1;
	return `<div class="stripe" aria-hidden="true">${a.map((x) => `<i style="width:${(x.v / tot) * 100}%;background:${x.c}"></i>`).join("")}</div>`;
}
function visual(p) {
	if (showPhoto(p)) return `<img src="${esc(p.foto)}" alt="Frasco de ${esc(p.nombre)}" loading="lazy" decoding="async">`;
	return `<div class="bottle" aria-hidden="true"><span class="cap"></span><span class="neck"></span><span class="body"></span></div>`;
}
// Si una foto no carga (la fuente la movió o la bloqueó), queda el dibujo con el color del frasco
const DRAWN = `<div class="bottle" aria-hidden="true"><span class="cap"></span><span class="neck"></span><span class="body"></span></div>`;
document.addEventListener("error", (e) => {
	const img = e.target;
	if (img.tagName !== "IMG" || !img.closest(".tile, .pdp-visual")) return;
	const box = img.closest(".tile, .pdp-visual"); box.classList.remove("photo"); img.outerHTML = DRAWN;
}, true);
const favBtn = (p, m, cls) => `<button class="${cls}${m.favorito ? " on" : ""}" data-fav="${p.id}" aria-pressed="${m.favorito}" aria-label="${m.favorito ? "Quitar de favoritos" : "Agregar a favoritos"}">${ICON.heart}</button>`;

// ---------- Filtrar y ordenar ----------
function matches(p) {
	const m = mine(p);
	if (F.perfil.size && !F.perfil.has(p.perfil)) return false;
	if (F.temporada.size && !F.temporada.has(p.temporada)) return false;
	if (F.estado.size && !F.estado.has(m.estado)) return false;
	if (F.tier.size && !F.tier.has(m.tier || "sin")) return false;
	if (F.casa.size && !F.casa.has(p.casa)) return false;
	if (F.fav && !m.favorito) return false;
	if (Q) {
		const hay = norm([p.nombre, p.casa, p.insp, p.inspCasa, p.notas.join(" "), allNotes(p).join(" "), PERFIL[p.perfil].name, p.ocasiones.join(" "),
			p.acordes.map((a) => a.n).join(" "), m.opinion].join(" "));
		if (!norm(Q).split(/\s+/).filter(Boolean).every((w) => hay.includes(w))) return false;
	}
	return true;
}
function sorted(list) {
	const by = UI.orden, tierIdx = (p) => { const t = mine(p).tier; return t ? TIERS.indexOf(t) : 9; };
	const cmp = {
		perfil: (a, b) => a.n - b.n,
		nombre: (a, b) => a.nombre.localeCompare(b.nombre, "es"),
		casa: (a, b) => a.casa.localeCompare(b.casa, "es") || a.nombre.localeCompare(b.nombre, "es"),
		puntaje: (a, b) => (mine(b).puntaje ?? -1) - (mine(a).puntaje ?? -1) || a.n - b.n,
		tier: (a, b) => tierIdx(a) - tierIdx(b) || (mine(b).puntaje ?? -1) - (mine(a).puntaje ?? -1) || a.n - b.n,
	}[by];
	return [...list].sort(cmp);
}
const activeCount = () => F.perfil.size + F.temporada.size + F.estado.size + F.tier.size + F.casa.size + (F.fav ? 1 : 0);

// ---------- Lista ----------
function filterDefs() {
	const count = (fn) => (k) => P.filter((p) => fn(p) === k).length;
	const casas = [...new Set(P.map((p) => p.casa))].sort((a, b) => a.localeCompare(b, "es"));
	return {
		perfil: { label: "Perfil", opts: PF.map((f) => [f.id, `${f.id} · ${f.name}`]), n: count((p) => p.perfil) },
		temporada: { label: "Temporada", opts: Object.entries(SEASONS).map(([k, v]) => [k, v.name, sdot(k)]), n: count((p) => p.temporada) },
		estado: { label: "Estado", opts: Object.entries(ESTADOS), n: count((p) => mine(p).estado) },
		tier: { label: "Tier", opts: [...TIERS.map((t) => [t, `Tier ${t}`]), ["sin", "Sin tier"]], n: count((p) => mine(p).tier || "sin") },
		casa: { label: "Casa", opts: casas.map((c) => [c, c]), n: count((p) => p.casa) },
	};
}
function pills() {
	const D = filterDefs();
	const pill = (k) => {
		const on = F[k].size, d = D[k];
		const txt = on === 1 ? d.opts.find((o) => o[0] === [...F[k]][0])[1] : on ? `${d.label} · ${on}` : d.label;
		return `<button class="pill${on ? " on" : ""}" data-pop="${k}" aria-expanded="${openPop === k}">${esc(txt.length > 28 ? txt.slice(0, 26) + "…" : txt)} ${ICON.chev}</button>`;
	};
	const pop = openPop ? (() => {
		const d = D[openPop];
		return `<div class="pop" id="pop" role="dialog" aria-label="Filtrar por ${d.label.toLowerCase()}">
			${d.opts.map(([k, name, pre]) => `<label><input type="checkbox" data-f="${openPop}" value="${esc(k)}" ${F[openPop].has(k) ? "checked" : ""}>${pre || ""}<span>${esc(name)}</span><span class="n">${d.n(k)}</span></label>`).join("")}
			<div class="pop-foot"><button class="link" data-clear="${openPop}">Limpiar</button></div>
		</div>`;
	})() : "";
	return `<div class="filters" id="filters">
		${["perfil", "temporada", "estado", "tier", "casa"].map(pill).join("")}
		<button class="pill${F.fav ? " on" : ""}" data-favf aria-pressed="${F.fav}">${ICON.heart.replace("<svg", '<svg style="width:13px;height:13px;fill:' + (F.fav ? "currentColor" : "none") + ';stroke:currentColor;stroke-width:2"')} Favoritos</button>
		<label class="sort">Ordenar
			<select id="orden">${Object.entries(ORDEN).map(([k, v]) => `<option value="${k}" ${UI.orden === k ? "selected" : ""}>${v}</option>`).join("")}</select>
		</label>
		${pop}
	</div>`;
}
function activeTags() {
	const D = filterDefs(), tags = [];
	for (const k of ["perfil", "temporada", "estado", "tier", "casa"]) for (const v of F[k]) tags.push([k, v, D[k].label, D[k].opts.find((o) => o[0] === v)[1]]);
	if (!tags.length && !F.fav && !Q) return "";
	return `<div class="active">
		${Q ? `<span class="tag"><b>Búsqueda</b> “${esc(Q)}” <button data-unq aria-label="Quitar búsqueda">×</button></span>` : ""}
		${tags.map(([k, v, l, n]) => `<span class="tag"><b>${l}</b> ${esc(n)} <button data-untag="${k}" data-v="${esc(v)}" aria-label="Quitar ${esc(n)}">×</button></span>`).join("")}
		${F.fav ? `<span class="tag">Favoritos <button data-favf aria-label="Quitar favoritos">×</button></span>` : ""}
		<button class="link" data-clearall>Limpiar todo</button>
	</div>`;
}
function card(p) {
	const m = mine(p);
	return `<article class="card" style="${vars(p)}">
		<a class="tile${showPhoto(p) ? " photo" : ""}" href="#/p/${p.id}" aria-label="${esc(p.nombre)}, ${esc(p.casa)}">${visual(p)}</a>
		${m.tier ? `<span class="badge" aria-label="Tier ${m.tier}">${m.tier}</span>` : ""}
		${favBtn(p, m, "card-fav")}
		<a class="card-txt" href="#/p/${p.id}" tabindex="-1">
			<span class="card-casa">${esc(p.casa)}</span>
			<span class="card-name">${esc(p.nombre)}</span>
			<span class="meta">${sdot(p.temporada)}${SEASONS[p.temporada].short}${m.puntaje != null ? ` · ${fmt(m.puntaje)}/10` : ""}${m.estado !== "por-probar" ? ` · ${ESTADOS[m.estado]}` : ""}</span>
		</a>
		${stripe(p)}
	</article>`;
}
function row(p) {
	const m = mine(p);
	return `<a class="trow" href="#/p/${p.id}" style="${vars(p)}">
		<span class="tnum">${String(p.n).padStart(2, "0")}</span>
		<span class="sw" aria-hidden="true"></span>
		<span class="tname"><b>${esc(p.nombre)}</b><span>${esc(p.casa)}</span></span>
		${stripe(p)}
		<span class="meta">${sdot(p.temporada)}${SEASONS[p.temporada].short}</span>
		<span class="meta">${ESTADOS[m.estado]}</span>
		<span class="tmono">${m.tier || "—"}</span>
		<span class="tmono">${fmt(m.puntaje)}</span>
		${favBtn(p, m, "tfav")}
	</a>`;
}
function groups(list) {
	if (UI.orden !== "perfil") return [[null, list]];
	return PF.map((f) => [f, list.filter((p) => p.perfil === f.id)]).filter(([, l]) => l.length);
}
function listBody(list) {
	if (!list.length) return `<div class="empty"><p>Nada coincide con esos filtros.</p><button class="btn" data-clearall>Limpiar filtros</button></div>`;
	if (UI.vista === "lista") {
		return `<div class="table" role="table">
			<div class="trow thead" role="row"><span>#</span><span></span><span>Perfume</span><span>Acordes</span><span>Temporada</span><span>Estado</span><span>Tier</span><span>Nota</span><span></span></div>
			${groups(list).map(([f, l]) => (f ? `<div class="list-group">${f.id} · ${esc(f.name)}</div>` : "") + l.map(row).join("")).join("")}
		</div>`;
	}
	return groups(list).map(([f, l]) => `<section class="group">
		${f ? `<div class="group-head"><span class="num">${f.id}</span><h2>${esc(f.name)}</h2><p>${esc(f.desc)}</p></div>` : ""}
		<div class="grid">${l.map(card).join("")}</div>
	</section>`).join("");
}
function listView() {
	const list = sorted(P.filter(matches));
	const probados = P.filter((p) => mine(p).estado !== "por-probar").length, favs = P.filter((p) => mine(p).favorito).length;
	const filtered = list.length !== P.length;
	return `<div class="head">
			<div><h1>${F.estado.size === 1 ? ESTADOS[[...F.estado][0]] : "Perfumes"}</h1>
			<p>${filtered ? `${list.length} de ${P.length} perfumes` : `${P.length} perfumes · ${PF.length} perfiles`} · ${probados} probados · ${favs} favoritos</p></div>
		</div>
		${pills()}
		${activeTags()}
		<div id="list-body">${listBody(list)}</div>`;
}

// ---------- Ficha ----------
function pdpView(p) {
	const m = mine(p), f = PERFIL[p.perfil];
	const i = P.indexOf(p), prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
	const insp = /^(original|sin |comparado|perfil)/i.test(p.insp) ? p.insp : `Inspirado en ${p.insp}`;
	const ref = p.link ? (p.link.includes("parfumo") ? "Parfumo" : p.link.includes("fragrantica") ? "Fragrantica" : "Ficha oficial") : "";
	return `<nav class="pdp-nav" aria-label="Navegación de la ficha">
			<a href="#/" data-back>← Volver a la lista</a>
			<div class="pdp-step"><a href="#/p/${prev.id}" aria-label="Anterior: ${esc(prev.nombre)}">${ICON.left}</a><span>${i + 1} / ${P.length}</span><a href="#/p/${next.id}" aria-label="Siguiente: ${esc(next.nombre)}">${ICON.right}</a></div>
		</nav>
		<div class="pdp" style="${vars(p)}">
			<div class="pdp-visual${showPhoto(p) ? " photo" : ""}">${visual(p)}</div>
			<div class="pdp-info">
				<div class="pdp-title">
					<span class="label">${f.id} · ${esc(f.name)}</span>
					<span class="label" style="color:var(--fg)">${esc(p.casa)}</span>
					<h1>${esc(p.nombre)}</h1>
					<p class="pdp-insp">${esc(insp)}${p.inspCasa ? ` · ${esc(p.inspCasa)}` : ""}</p>
				</div>

				<section class="box" aria-label="Lo mío">
					<div class="box-head"><span class="label" style="color:var(--fg)">Lo mío</span>
						<button class="fav-btn${m.favorito ? " on" : ""}" data-fav="${p.id}" aria-pressed="${m.favorito}">${ICON.heart}${m.favorito ? "Favorito" : "Favorito"}</button></div>
					<div class="chips" role="group" aria-label="Estado">${Object.entries(ESTADOS).map(([k, v]) => `<button class="chip" data-estado="${k}" aria-pressed="${m.estado === k}">${v}</button>`).join("")}</div>
					<div class="tiers" role="group" aria-label="Tier">
						${TIERS.map((t) => `<button class="tier" data-tier="${t}" aria-pressed="${m.tier === t}" aria-label="Tier ${t}">${t}</button>`).join("")}
						<div class="score"><label for="puntaje" class="hint">Puntaje</label>
							<input type="range" id="puntaje" min="0" max="10" step="0.5" value="${m.puntaje ?? 5}" data-unset="${m.puntaje == null}">
							<output id="puntaje-out">${m.puntaje == null ? '<span style="color:var(--muted)">–</span>' : fmt(m.puntaje)}<small> /10</small></output></div>
					</div>
					<textarea class="op" id="opinion" placeholder="Escribí tu opinión: cómo te quedó, proyección, duración, si lo comprarías…" aria-label="Mi opinión">${esc(m.opinion)}</textarea>
					<span class="hint" id="saved">${MINE[p.id]?.editado ? "Guardado en este navegador" : "Se guarda solo, en este navegador"}</span>
				</section>

				<section class="sec"><span class="label">Acordes principales <span class="src">${p.acordesAprox ? "aproximados, según las notas" : "según Fragrantica"}</span></span>
					<div class="bars">${p.acordes.map((a, j) => `<div class="bar"><span>${esc(a.n)}</span><div><i style="width:${a.v}%;background:${a.c};animation-delay:${j * 50}ms"></i></div></div>`).join("")}</div>
				</section>

				<section class="sec"><span class="label">Pirámide olfativa <span class="src">${p.fuente === "Documento" ? "notas clave de tu doc" : "según " + p.fuente}</span></span>
					${p.piramide ? `<div class="pyr">
						${[["salida", "Salida", "Lo primero, los primeros minutos"], ["corazon", "Corazón", "Lo que queda las primeras horas"], ["fondo", "Fondo", "El final, lo que dura en la piel"]]
							.filter(([k]) => p.piramide[k].length)
							.map(([k, l, d]) => `<div class="pyr-row"><div class="pyr-lbl"><b>${l}</b><span>${d}</span></div><div class="chips">${p.piramide[k].map((n) => `<a class="chip" href="#/" data-note="${esc(n)}">${esc(n)}</a>`).join("")}</div></div>`).join("")}
					</div>` : `<div class="chips">${allNotes(p).map((n) => `<a class="chip" href="#/" data-note="${esc(n)}">${esc(n)}</a>`).join("")}</div>
					<p class="hint">${p.fuente === "Documento" ? "No encontré la pirámide publicada de este perfume." : p.fuente + " no lo separa en salida, corazón y fondo."}</p>`}
					${p.notasTxt.includes(".") && p.notasTxt.split(".").filter(Boolean).length > 1 ? `<p class="hint">${esc(p.notasTxt)}</p>` : ""}
				</section>

				<section class="sec"><span class="label">Sensación</span><p class="sens">${esc(p.sensacion)}</p></section>

				<div class="facts">
					<div class="fact"><span class="label">Temporada</span><span>${sdot(p.temporada)} ${esc(p.temporadaTxt)}</span></div>
					<div class="fact"><span class="label">Momento</span><span>${esc(p.momento)}</span></div>
					<div class="fact"><span class="label">Ocasiones</span><span>${esc(p.ocasiones.join(", "))}</span></div>
				</div>

				<div class="links">
					${p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">Ver en ${ref} ${ICON.ext}</a>` : ""}
					<a class="btn ghost" href="${TIENDAS}" target="_blank" rel="noopener">Tiendas y precios ${ICON.ext}</a>
				</div>
			</div>
		</div>`;
}

// ---------- Dibujar ----------
function route() { const m = location.hash.match(/^#\/p\/([\w-]+)/); return m && BY.has(m[1]) ? BY.get(m[1]) : null; }
function setTint(p) {
	document.body.classList.toggle("tinted", !!p);
	if (p) document.body.style.setProperty("--page-tint", c1(p));
}
function render(animate) {
	const p = route(), v = $("#view");
	const draw = () => {
		v.innerHTML = p ? pdpView(p) : listView();
		document.title = p ? `${p.nombre} · Perfumería` : "Perfumería · Lucas Gaetani";
		setTint(p);
		if (animate && !document.startViewTransition) { v.classList.remove("enter"); void v.offsetWidth; v.classList.add("enter"); }
	};
	if (animate && document.startViewTransition && !reduceMotion()) document.startViewTransition(draw); else draw();
	return p;
}
function refreshList() {
	const list = sorted(P.filter(matches));
	const keep = document.activeElement?.id;
	$("#view").innerHTML = listView();
	if (keep) $("#" + keep)?.focus();
	return list;
}
let lastRoute = null;
window.addEventListener("hashchange", () => {
	const was = lastRoute, p = render(true);
	lastRoute = p;
	if (p) window.scrollTo({ top: 0 });
	else if (was) window.scrollTo({ top: listScroll });
});

// ---------- Eventos ----------
document.addEventListener("click", (e) => {
	const t = e.target.closest("button, a, input");
	if (!t) { if (openPop && !e.target.closest("#pop")) { openPop = null; refreshList(); } return; }
	const d = t.dataset;
	if (t.closest("a.tile, a.card-txt, a.trow") && !d.fav) listScroll = window.scrollY;
	if (d.fav) {
		e.preventDefault(); e.stopPropagation();
		const p = BY.get(d.fav), on = !mine(p).favorito;
		setMine(p.id, { favorito: on }); toast(on ? "Agregado a favoritos" : "Quitado de favoritos");
		return route() ? render() : refreshList();
	}
	if (d.pop) { openPop = openPop === d.pop ? null : d.pop; refreshList(); placePop($(`[data-pop="${d.pop}"]`)); $("#pop input")?.focus({ preventScroll: true }); return; }
	if (d.clear) { F[d.clear].clear(); openPop = null; return refreshList(); }
	if (d.clearall !== undefined) { for (const k of ["perfil", "temporada", "estado", "tier", "casa"]) F[k].clear(); F.fav = false; Q = ""; $("#q").value = ""; openPop = null; return refreshList(); }
	if (d.favf !== undefined) { F.fav = !F.fav; return refreshList(); }
	if (d.untag) { F[d.untag].delete(d.v); return refreshList(); }
	if (d.unq !== undefined) { Q = ""; $("#q").value = ""; return refreshList(); }
	if (d.note) { e.preventDefault(); Q = d.note; $("#q").value = Q; location.hash = "#/"; return; }
	if (d.estado) { setMine(route().id, { estado: d.estado }); return render(); }
	if (d.tier) { const p = route(); setMine(p.id, { tier: mine(p).tier === d.tier ? "" : d.tier }); return render(); }
	if (d.vista) { UI.vista = d.vista; save("mp.ui", UI); syncHeader(); if (!route()) refreshList(); else location.hash = "#/"; return; }
});
document.addEventListener("change", (e) => {
	const t = e.target;
	if (t.dataset.f) { t.checked ? F[t.dataset.f].add(t.value) : F[t.dataset.f].delete(t.value); refreshList(); placePop($(`[data-pop="${t.dataset.f}"]`)); $(`#pop input[value="${CSS.escape(t.value)}"]`)?.focus(); }
	if (t.id === "orden") { UI.orden = t.value; save("mp.ui", UI); refreshList(); }
});
let opTimer;
document.addEventListener("input", (e) => {
	const t = e.target;
	if (t.id === "q") { Q = t.value.trim(); if (route()) { location.hash = "#/"; } else { const pos = t.selectionStart; refreshList(); t.focus(); t.setSelectionRange(pos, pos); } }
	if (t.id === "puntaje") { const v = Number(t.value); $("#puntaje-out").innerHTML = `${fmt(v)}<small> /10</small>`; setMine(route().id, { puntaje: v }); }
	if (t.id === "opinion") { clearTimeout(opTimer); opTimer = setTimeout(() => { setMine(route().id, { opinion: t.value }); $("#saved").textContent = "Guardado en este navegador"; }, 350); }
});
function placePop(btn) {
	const pop = $("#pop"); if (!pop || !btn) return;
	const box = $("#filters").getBoundingClientRect(), b = btn.getBoundingClientRect();
	pop.style.left = Math.max(0, Math.min(b.left - box.left, box.width - pop.offsetWidth)) + "px";
	pop.style.top = (b.bottom - box.top + 8) + "px";
}
document.addEventListener("keydown", (e) => {
	const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
	if (e.key === "Escape") {
		if (!$("#settings").hidden) return closeSettings();
		if (openPop) { openPop = null; return refreshList(); }
		if (route() && !typing) return (location.hash = "#/");
	}
	if (typing) return;
	if (e.key === "/") { e.preventDefault(); $("#q").focus(); }
	const p = route();
	if (p && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
		const i = P.indexOf(p); location.hash = "#/p/" + P[(i + (e.key === "ArrowLeft" ? -1 : 1) + P.length) % P.length].id;
	}
});

function toast(msg) {
	const t = $("#toast"); t.textContent = msg; t.classList.add("show");
	clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}

// ---------- Apariencia ----------
const ACENTOS = [["Grafito", ""], ["Salvia", "#56735f"], ["Niebla", "#52698a"], ["Arcilla", "#9a5f45"], ["Lila", "#74649a"], ["Oliva", "#686d3c"]];
let AP = Object.assign({ tema: "light", frascos: "fotos", fuente: "moderna", bordes: "suave", tamano: "m", acento: "", tinte: 30 }, load("mp.apariencia", {}));
const darkMQ = matchMedia("(prefers-color-scheme: dark)");
function applyAp() {
	const h = document.documentElement;
	const dark = AP.tema === "dark" || (AP.tema === "auto" && darkMQ.matches);
	h.dataset.theme = dark ? "dark" : "light";
	h.dataset.font = AP.fuente; h.dataset.radius = AP.bordes; h.dataset.size = AP.tamano;
	if (AP.acento) { h.style.setProperty("--accent", AP.acento); h.style.setProperty("--accent-fg", "#ffffff"); }
	else { h.style.removeProperty("--accent"); h.style.removeProperty("--accent-fg"); }
	h.style.setProperty("--tint-amount", AP.tinte + "%");
	$('meta[name="theme-color"]').content = dark ? "#0e0e0e" : "#f6f6f4";
	$("#theme-btn").setAttribute("aria-label", dark ? "Pasar a modo claro" : "Pasar a modo oscuro");
	save("mp.apariencia", AP);
}
darkMQ.addEventListener?.("change", () => AP.tema === "auto" && applyAp());
function segOpt(key, label, opts) {
	return `<div class="opt"><span class="label">${label}</span><div class="seg" role="group" aria-label="${label}">
		${opts.map(([v, n]) => `<button data-ap="${key}" data-val="${v}" aria-pressed="${AP[key] === v}">${n}</button>`).join("")}</div></div>`;
}
function settingsBody() {
	return segOpt("tema", "Tema", [["light", "Claro"], ["dark", "Oscuro"], ["auto", "Según el sistema"]]) +
		`<div class="opt"><span class="label">Color de acento</span><div class="swatches">
			${ACENTOS.map(([n, c]) => `<button class="swatch" style="--sw:${c || "var(--fg)"}" data-ap="acento" data-val="${c}" aria-pressed="${AP.acento === c}" aria-label="${n}" title="${n}"></button>`).join("")}</div></div>` +
		segOpt("frascos", "Frascos", [["fotos", "Fotos"], ["dibujos", "Dibujos"]]) +
		`<p class="hint" style="margin-top:-8px;padding-bottom:12px">Con “Fotos”, los que no tienen foto se muestran dibujados igual.</p>` +
		segOpt("fuente", "Tipografía", [["moderna", "Moderna"], ["editorial", "Editorial"], ["tecnica", "Técnica"]]) +
		segOpt("bordes", "Bordes", [["recto", "Rectos"], ["suave", "Suaves"], ["redondo", "Redondos"]]) +
		segOpt("tamano", "Tamaño de tarjetas", [["s", "Chicas"], ["m", "Medianas"], ["l", "Grandes"]]) +
		`<div class="opt"><span class="label">Tinte al abrir un perfume · <span id="tinte-v">${AP.tinte}%</span></span>
			<input type="range" min="0" max="60" step="2" value="${AP.tinte}" id="tinte" aria-label="Intensidad del tinte"></div>
		<div class="opt"><span class="label">Tus datos</span>
			<p class="hint">Tus estados, tiers, puntajes, favoritos y opiniones se guardan en este navegador. Bajá una copia de vez en cuando; más adelante los pasamos a una base de datos para verlos en todos lados.</p>
			<div class="row"><button class="btn ghost" id="export">Descargar copia</button><label class="btn ghost" for="import" style="cursor:pointer">Cargar copia</label><input type="file" id="import" accept="application/json" hidden></div></div>
		<div class="opt" style="border:0"><button class="link" id="reset-ap">Volver a la apariencia original</button></div>`;
}
let lastFocus;
function openSettings() { lastFocus = document.activeElement; $("#settings-body").innerHTML = settingsBody(); $("#settings").hidden = false; $("#settings .panel-head button").focus(); }
function closeSettings() { $("#settings").hidden = true; lastFocus?.focus(); }
$("#settings-btn").addEventListener("click", openSettings);
$("#settings").addEventListener("click", (e) => {
	if (e.target.closest("[data-close]")) return closeSettings();
	const b = e.target.closest("[data-ap]");
	if (b) { AP[b.dataset.ap] = b.dataset.val; applyAp(); if (b.dataset.ap === "frascos") render(); $("#settings-body").innerHTML = settingsBody(); $(`[data-ap="${b.dataset.ap}"][data-val="${CSS.escape(b.dataset.val)}"]`)?.focus(); }
	if (e.target.id === "reset-ap") { AP = { tema: "light", frascos: "fotos", fuente: "moderna", bordes: "suave", tamano: "m", acento: "", tinte: 30 }; applyAp(); render(); $("#settings-body").innerHTML = settingsBody(); }
	if (e.target.id === "export") {
		const blob = new Blob([JSON.stringify({ version: 1, exportado: new Date().toISOString(), mio: MINE }, null, 2)], { type: "application/json" });
		const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `perfumeria-mis-datos-${new Date().toISOString().slice(0, 10)}.json`; a.click();
		setTimeout(() => URL.revokeObjectURL(a.href), 1000);
	}
});
$("#settings").addEventListener("input", (e) => {
	if (e.target.id === "tinte") { AP.tinte = Number(e.target.value); $("#tinte-v").textContent = AP.tinte + "%"; applyAp(); }
});
$("#settings").addEventListener("change", async (e) => {
	if (e.target.id !== "import" || !e.target.files[0]) return;
	try {
		const data = JSON.parse(await e.target.files[0].text());
		const mio = data.mio || data;
		if (typeof mio !== "object") throw 0;
		const n = Object.keys(mio).filter((id) => BY.has(id)).length;
		MINE = { ...MINE, ...mio }; save("mp.mine", MINE); render(); toast(`Copia cargada: ${n} perfumes`);
	} catch (err) { toast("Ese archivo no parece una copia válida"); }
});
$("#theme-btn").addEventListener("click", () => { AP.tema = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; applyAp(); });

function syncHeader() { $$("[data-vista]").forEach((b) => b.setAttribute("aria-pressed", UI.vista === b.dataset.vista)); }

// ---------- Arranque ----------
applyAp(); syncHeader();
lastRoute = render(false);
