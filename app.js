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
// Probado (sí / no) y Lo tengo (no / decant / frasco) son independientes
const ESTADOS = { probado: "Probado", "sin-probar": "Sin probar", frasco: "Tengo frasco", decant: "Tengo decant", "no-tengo": "No lo tengo" };
const TENGO = { "": "No lo tengo", decant: "Decant", frasco: "Frasco" };
const estTags = (m) => [m.probado ? "probado" : "sin-probar", m.tengo || "no-tengo"];
const estadoTxt = (m) => (m.probado ? "Probado" : "Sin probar") + (m.tengo ? ` · ${ESTADOS[m.tengo]}` : "");
// Estado viejo (un solo campo) → los dos nuevos
const fromEstado = (e, base) => e === "por-probar" ? { probado: false, tengo: base.tengo } : e === "probado" ? { probado: true, tengo: base.tengo }
	: e === "decant" || e === "frasco" ? { probado: base.probado, tengo: e } : {};
const TIERS = ["S", "A", "B", "C", "D"];
const ORDEN = { perfil: "Grupo", nombre: "Nombre", casa: "Casa", puntaje: "Mi puntaje", amigos: "Promedio de amigos", tier: "Tier" };
const LISTAS = { todos: "Todos", "por-probar": "Por probar", probados: "Probados", tengo: "Los que tengo", deseados: "Deseados" };
const YN = { usaria: "¿Lo usaría?", recomienda: "¿Lo recomendaría?", compraria: "¿Lo compraría?" };
if (!PF.some((f) => f.id === "NV")) PF.push({ id: "NV", name: "Agregados", desc: "Perfumes que sumaste desde la página.", tipo: "grupo" });
const PERFIL = Object.fromEntries(PF.map((f) => [f.id, f]));
const BASE_IDS = new Set(P.map((p) => p.id));

// ---------- Base de datos (Supabase): todos leen, solo el admin escribe ----------
const SB_URL = "https://nuqgalljucvxjgywgezu.supabase.co";
const SB_KEY = "sb_publishable_J4mdnXvQEoMASZb709oPlw_Sxi-Gl6b";
const ADMIN_DOMAIN = "perfumes.app";
const sb = window.supabase?.createClient ? window.supabase.createClient(SB_URL, SB_KEY) : null;
const DB = { ok: false, admin: false, email: "", rows: {} }; // rows[perfume][reseñador] = fila
const dbRow = (id, n) => (DB.rows[id] || {})[n];
const canEdit = () => DB.admin;

// Lo que había quedado guardado solo en este navegador (antes de la base). Se puede subir desde Apariencia.
let MINE = load("mp.mine", {});
let AMIGOS = load("mp.amigos", {});
const pendingLocal = () => Object.keys(MINE).length + Object.keys(AMIGOS).length;

// Si tenés decant o frasco, cuenta como probado aunque todavía no tenga opinión
const conTengo = (m) => (m.tengo ? { ...m, probado: true } : m);
function mine(p) { return conTengo(mineRaw(p)); }
function mineRaw(p) {
	const base = { probado: !!p.probado, tengo: p.tengo || "", tier: p.tier, puntaje: p.puntaje, favorito: p.favorito, opinion: p.opinion,
		usaria: p.usaria ?? null, recomienda: p.recomienda ?? null, compraria: p.compraria ?? null };
	const r = dbRow(p.id, "Lucas");
	if (r) return { ...base, ...fromEstado(r.estado, base), ...(r.probado != null ? { probado: r.probado } : {}), ...(r.tengo != null ? { tengo: r.tengo } : {}),
		tier: r.tier ?? base.tier, puntaje: r.nota != null ? Number(r.nota) : null,
		favorito: !!r.favorito, deseado: !!r.deseado, opinion: r.comentario ?? "", usaria: r.usaria, recomienda: r.recomienda, compraria: r.compraria };
	if (!DB.ok) { const l = MINE[p.id] || {}; return { ...base, ...l, ...fromEstado(l.estado, base) }; }
	return base;
}

// ---------- Opiniones de amigos ----------
const REV_DEFAULT = ["Lucas", "Diego", "Marce", "Romi", "Franco", "Belu"];
let REV = REV_DEFAULT.slice();
const friends = () => REV.filter((n) => n !== "Lucas");
function friendOp(p, n) {
	const base = (p.resenas || {})[n] || {}, r = dbRow(p.id, n);
	if (r) return { nota: r.nota != null ? Number(r.nota) : null, usaria: r.usaria, recomienda: r.recomienda, compraria: r.compraria, favorito: !!r.favorito, deseado: !!r.deseado, destacado: !!r.destacado, comentario: r.comentario || "" };
	return DB.ok ? base : { ...base, ...((AMIGOS[p.id] || {})[n] || {}) };
}
const hasOp = (o) => o && (o.nota != null || o.comentario || o.usaria != null || o.recomienda != null || o.favorito);
function friendOps(p) { const o = {}; for (const n of friends()) { const v = friendOp(p, n); if (hasOp(v)) o[n] = v; } return o; }
function avgFriends(p) {
	const v = Object.values(friendOps(p)).map((x) => x.nota).filter((x) => x != null);
	return v.length ? Math.round((v.reduce((s, x) => s + x, 0) / v.length) * 10) / 10 : null;
}
let OPTAB = "mia", EDITING = null, FRDRAFT = {};

// ---------- A nombre de quién se opina (solo admin) ----------
let ACTOR = load("mp.actor", "Lucas");
const actor = () => (canEdit() && REV.includes(ACTOR) ? ACTOR : "Lucas");
function opOf(p, n) {
	if (n === "Lucas") return mine(p);
	const o = friendOp(p, n);
	return { probado: mine(p).probado, tengo: mine(p).tengo, tier: "", puntaje: o.nota ?? null, favorito: !!o.favorito, deseado: !!o.deseado, opinion: o.comentario || "",
		usaria: o.usaria ?? null, recomienda: o.recomienda ?? null, compraria: o.compraria ?? null, destacado: !!o.destacado };
}
function setOp(p, n, patch, wait = 0) {
	if (n === "Lucas") return setMine(p.id, patch, wait);
	if (!canEdit()) { toast("Ingresá como admin para editar"); return false; }
	const o = { ...opOf(p, n), ...patch };
	const fields = { nota: o.puntaje ?? null, usaria: o.usaria ?? null, recomienda: o.recomienda ?? null, compraria: o.compraria ?? null,
		favorito: !!o.favorito, deseado: !!o.deseado, destacado: !!o.destacado, comentario: o.opinion || null };
	(DB.rows[p.id] ||= {})[n] = { ...(dbRow(p.id, n) || {}), perfume_id: p.id, resenador: n, ...fields };
	const k = p.id + "|" + n;
	clearTimeout(saveTimers[k]);
	saveTimers[k] = setTimeout(async () => { const ok = await dbSave(p.id, n, fields); const s = $("#saved"); if (s && ok) s.textContent = "Guardado"; }, wait);
	return true;
}

// ---------- Perfumes agregados u ocultos desde la página ----------
const splitList = (s) => String(s || "").split(/[,\n]/).map((x) => x.trim()).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1));
function buildPerfume(id, d, n) {
	const pyr = d.salida || d.corazon || d.fondo ? { salida: splitList(d.salida), corazon: splitList(d.corazon), fondo: splitList(d.fondo) } : null;
	return { id, n, nombre: d.nombre, casa: d.casa || "Casa por confirmar", perfil: PERFIL[d.grupo] ? d.grupo : "NV", insp: d.insp || "Por confirmar", inspCasa: "",
		notas: [], notasTxt: "", acordes: [], acordesAprox: false, color: d.color || "#cfcac1", ...(d.color ? { colorFrasco: d.color } : {}),
		sensacion: d.sensacion || "", temporada: null, temporadaTxt: "", momento: "", ocasiones: [], link: d.link || "",
		piramide: pyr, notasPlano: null, fuente: "Agregado por vos", ...(d.foto ? { foto: d.foto } : {}),
		probado: !!d.probado, tengo: d.tengo || "", tier: "", puntaje: null, favorito: false, opinion: "", resenas: {}, custom: true, datos: d };
}
let EXTRA = {};
function applyExtra(rows) {
	EXTRA = Object.fromEntries(rows.map((r) => [r.id, r]));
	for (let i = P.length - 1; i >= 0; i--) if (P[i].custom || EXTRA[P[i].id]?.oculto) { BY.delete(P[i].id); P.splice(i, 1); }
	rows.forEach((r, i) => { if (!r.oculto && r.datos?.nombre && !BASE_IDS.has(r.id)) { const p = buildPerfume(r.id, r.datos, 1000 + i); P.push(p); BY.set(p.id, p); } });
}
const slugify = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const grupoLabel = (f) => (f.id === "NV" ? f.name : f.tipo === "grupo" ? `Probados · ${f.name}` : `${f.id} · ${f.name}`);
const GRUPO_OPTS = () => PF.map((f) => [f.id, grupoLabel(f)]);
function addBody(p) {
	const d = p?.datos || { grupo: "NV" };
	const sel = (id, opts, v) => `<select class="txt" id="${id}">${opts.map(([k, l]) => `<option value="${esc(k)}" ${k === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
	const f = (id, l, v, ph = "", req = false) => `<label class="lf"><span class="label">${l}</span><input class="txt" id="${id}" value="${esc(v || "")}" placeholder="${esc(ph)}" ${req ? "required" : ""}></label>`;
	return `<form class="opt" id="add-form" data-edit="${p ? esc(p.id) : ""}">
		${f("ad-nombre", "Nombre *", d.nombre, "Ej.: Khamrah Qahwa", true)}
		${f("ad-casa", "Casa *", d.casa, "Ej.: Lattafa", true)}
		${f("ad-insp", "Inspiración", d.insp, "Ej.: Angels' Share, Kilian")}
		<label class="lf"><span class="label">Grupo</span>${sel("ad-grupo", GRUPO_OPTS(), d.grupo || "NV")}</label>
		<div class="row">
			<label class="lf" style="flex:1"><span class="label">¿Lo probé?</span>${sel("ad-probado", [["no", "No"], ["si", "Sí"]], d.probado ? "si" : "no")}</label>
			<label class="lf" style="flex:1"><span class="label">¿Lo tengo?</span>${sel("ad-tengo", Object.entries(TENGO), d.tengo || "")}</label>
		</div>
		${f("ad-salida", "Notas de salida", d.salida, "Separadas por coma")}
		${f("ad-corazon", "Notas de corazón", d.corazon, "Separadas por coma")}
		${f("ad-fondo", "Notas de fondo", d.fondo, "Separadas por coma")}
		${f("ad-link", "Link (Fragrantica o tienda)", d.link, "https://…")}
		${f("ad-foto", "Link de la foto", d.foto, "https://… (opcional)")}
		<label class="lf"><span class="label">Color del frasco</span><input type="color" id="ad-color" value="${esc(d.color || "#9a948b")}"></label>
		<p class="hint">La pirámide, los acordes y la foto de Fragrantica no se pueden traer solos desde la página: si querés, pedímelos y los completo.</p>
		<p class="hint" id="ad-msg" role="alert"></p>
		<div class="row"><button class="btn">${p ? "Guardar cambios" : "Agregar perfume"}</button></div>
	</form>`;
}
function openAdd(p) { lastFocus = document.activeElement; $("#settings-title").textContent = p ? "Editar perfume" : "Agregar perfume"; $("#settings-body").innerHTML = addBody(p); $("#settings").hidden = false; $("#ad-nombre").focus(); }
async function saveAdd(form) {
	const v = (id) => $("#" + id).value.trim();
	const d = { nombre: v("ad-nombre"), casa: v("ad-casa"), insp: v("ad-insp"), grupo: v("ad-grupo"), probado: v("ad-probado") === "si" || !!v("ad-tengo"), tengo: v("ad-tengo"),
		salida: v("ad-salida"), corazon: v("ad-corazon"), fondo: v("ad-fondo"), link: v("ad-link"), foto: v("ad-foto"), color: $("#ad-color").value };
	for (const k of ["link", "foto"]) if (d[k] && !/^https:\/\//i.test(d[k])) { $("#ad-msg").textContent = "Los links tienen que empezar con https://"; return; }
	if (!d.nombre || !d.casa) return;
	const id = form.dataset.edit || `x-${slugify(d.nombre + "-" + d.casa)}`;
	if (!form.dataset.edit && BY.has(id)) { $("#ad-msg").textContent = "Ese perfume ya está en la lista."; return; }
	$("#ad-msg").textContent = "Guardando…";
	const { error } = await sb.from("perfumes_extra").upsert({ id, datos: d, oculto: false });
	if (error) { $("#ad-msg").textContent = "No se pudo guardar: " + error.message; return; }
	await dbLoad(); closeSettings(); toast(form.dataset.edit ? "Perfume actualizado" : `${d.nombre} agregado`);
	const target = "#/p/" + id; if (location.hash === target) render(); else location.hash = target;
}
let CONFIRM_DEL = null;
async function removePerfume(p) {
	const { error } = p.custom ? await sb.from("perfumes_extra").delete().eq("id", p.id) : await sb.from("perfumes_extra").upsert({ id: p.id, oculto: true });
	if (error) return toast("No se pudo quitar: " + error.message);
	await dbLoad(); toast(`${p.nombre} quitado de la lista`); location.hash = "#/";
}

async function dbLoad() {
	if (!sb) return;
	try {
		const [rv, op, ex] = await Promise.all([
			sb.from("resenadores").select("nombre,orden").order("orden").order("creado"),
			sb.from("opiniones").select("*").range(0, 9999),
			sb.from("perfumes_extra").select("*").order("creado"),
		]);
		if (rv.error || op.error) throw rv.error || op.error;
		if (!ex.error) applyExtra(ex.data);
		if (rv.data.length) REV = rv.data.map((x) => x.nombre);
		DB.rows = {};
		for (const r of op.data) (DB.rows[r.perfume_id] ||= {})[r.resenador] = r;
		DB.ok = true;
	} catch (err) { console.warn("No pude leer la base", err); }
}
async function dbSession() {
	if (!sb) return;
	const { data } = await sb.auth.getSession();
	const u = data.session?.user;
	DB.email = u?.email || "";
	DB.admin = false;
	if (u) { const { data: a } = await sb.from("admins").select("user_id").eq("user_id", u.id).maybeSingle(); DB.admin = !!a; }
	document.documentElement.dataset.admin = DB.admin ? "si" : "no";
	syncAuthBtn();
}
async function dbSave(perfume, n, fields) {
	if (!canEdit()) { toast("Ingresá como admin para editar"); return false; }
	const prev = dbRow(perfume, n);
	const rec = { perfume_id: perfume, resenador: n, ...fields };
	(DB.rows[perfume] ||= {})[n] = { ...(prev || {}), ...rec };
	const { error } = await sb.from("opiniones").upsert(rec, { onConflict: "perfume_id,resenador" });
	if (error) { if (prev) DB.rows[perfume][n] = prev; else delete DB.rows[perfume][n]; toast("No se pudo guardar: " + error.message); return false; }
	return true;
}
const mineRow = (m) => ({ estado: null, probado: !!m.probado, tengo: m.tengo || "", tier: m.tier || "", nota: m.puntaje, favorito: !!m.favorito, deseado: !!m.deseado, comentario: m.opinion || null,
	usaria: m.usaria ?? null, recomienda: m.recomienda ?? null, compraria: m.compraria ?? null });
const saveTimers = {};
function setMine(id, patch, wait = 0) {
	if (!canEdit()) { toast("Ingresá como admin para editar"); return false; }
	const m = { ...mine(BY.get(id)), ...patch };
	(DB.rows[id] ||= {}).Lucas = { ...(dbRow(id, "Lucas") || {}), perfume_id: id, resenador: "Lucas", ...mineRow(m) };
	clearTimeout(saveTimers[id]);
	saveTimers[id] = setTimeout(async () => {
		const ok = await dbSave(id, "Lucas", mineRow(mine(BY.get(id))));
		const s = $("#saved"); if (s && ok) s.textContent = "Guardado";
	}, wait);
	return true;
}

// ---------- Estado de la pantalla ----------
const UI = Object.assign({ vista: "grilla", orden: "perfil", lista: "todos" }, load("mp.ui", {}));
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
	wish: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/></svg>`,
	list: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg>`,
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
function visual(p, big = false) {
	// En la ficha va la foto entera (fundida con el fondo); en tarjetas y lista, el recorte
	if (big && showPhoto(p)) return `<img src="${esc(p.fotoOrig || p.foto)}" class="orig" alt="Frasco de ${esc(p.nombre)}" decoding="async">`;
	if (showPhoto(p)) return `<img src="${esc(p.foto)}" ${p.fotoOrig ? `data-orig="${esc(p.fotoOrig)}"` : 'class="orig"'} alt="Frasco de ${esc(p.nombre)}" loading="lazy" decoding="async">`;
	return `<div class="bottle" aria-hidden="true"><span class="cap"></span><span class="neck"></span><span class="body"></span></div>`;
}
// Si una foto no carga (la fuente la movió o la bloqueó), queda el dibujo con el color del frasco
const DRAWN = `<div class="bottle" aria-hidden="true"><span class="cap"></span><span class="neck"></span><span class="body"></span></div>`;
document.addEventListener("error", (e) => {
	const img = e.target;
	if (img.tagName !== "IMG" || !img.closest(".tile, .pdp-visual, .sw")) return;
	// Si el recorte no carga, se prueba la foto original; si tampoco, el dibujo
	if (img.dataset.orig) { img.src = img.dataset.orig; img.removeAttribute("data-orig"); img.classList.add("orig"); return; }
	if (img.closest(".sw")) { img.remove(); return; }
	const box = img.closest(".tile, .pdp-visual"); box.classList.remove("photo"); img.outerHTML = DRAWN;
}, true);
const favBtn = (p, m, cls) => `<button class="${cls}${m.favorito ? " on" : ""}" data-fav="${p.id}" aria-pressed="${m.favorito}" aria-label="${m.favorito ? "Quitar de favoritos" : "Agregar a favoritos"}" title="Favorito">${ICON.heart}</button>`;
const wishBtn = (p, m, cls) => `<button class="${cls} wish${m.deseado ? " on" : ""}" data-wish="${p.id}" aria-pressed="${m.deseado}" aria-label="${m.deseado ? "Quitar de deseados" : "Agregar a deseados"}" title="Lista de deseados">${ICON.wish}</button>`;

// ---------- Filtrar y ordenar ----------
function matches(p) {
	const m = mine(p);
	if (UI.lista === "por-probar" && m.probado) return false;
	if (UI.lista === "probados" && !m.probado) return false;
	if (UI.lista === "tengo" && !m.tengo) return false;
	if (UI.lista === "deseados" && !opOf(p, actor()).deseado) return false;
	if (F.perfil.size && !F.perfil.has(p.perfil)) return false;
	if (F.temporada.size && !F.temporada.has(p.temporada)) return false;
	if (F.estado.size) {
		const tg = estTags(m), a1 = ["probado", "sin-probar"].filter((k) => F.estado.has(k)), a2 = ["frasco", "decant", "no-tengo"].filter((k) => F.estado.has(k));
		if (a1.length && !a1.includes(tg[0])) return false;
		if (a2.length && !a2.includes(tg[1])) return false;
	}
	if (F.tier.size && !F.tier.has(m.tier || "sin")) return false;
	if (F.casa.size && !F.casa.has(p.casa)) return false;
	if (F.fav && !opOf(p, actor()).favorito) return false;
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
		amigos: (a, b) => (avgFriends(b) ?? -1) - (avgFriends(a) ?? -1) || a.n - b.n,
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
		perfil: { label: "Grupo", opts: PF.map((f) => [f.id, f.tipo === "grupo" ? `Probados · ${f.name}` : `${f.id} · ${f.name}`]), n: count((p) => p.perfil) },
		temporada: { label: "Temporada", opts: Object.entries(SEASONS).map(([k, v]) => [k, v.name, sdot(k)]), n: count((p) => p.temporada) },
		estado: { label: "Estado", opts: Object.entries(ESTADOS), n: (k) => P.filter((p) => estTags(mine(p)).includes(k)).length },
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
function cardMeta(p, m) {
	const bits = [];
	if (m.puntaje != null) bits.push(`<b class="mine-score">${fmt(m.puntaje)}</b>`);
	if (p.temporada) bits.push(`${sdot(p.temporada)}${SEASONS[p.temporada].short}`);
	if (m.probado) bits.push("Probado");
	if (m.tengo) bits.push(ESTADOS[m.tengo]);
	const av = avgFriends(p); if (av != null) bits.push(`amigos ${fmt(av)}`);
	return bits.join(" · ");
}
function thumb(p) {
	return showPhoto(p) ? `<span class="sw ph" aria-hidden="true"><img src="${esc(p.foto)}" ${p.fotoOrig ? `data-orig="${esc(p.fotoOrig)}"` : 'class="orig"'} alt="" loading="lazy" decoding="async"></span>` : `<span class="sw" aria-hidden="true"></span>`;
}
function card(p) {
	const m = mine(p);
	return `<article class="card" style="${vars(p)}">
		<a class="tile${showPhoto(p) ? " photo" : ""}" href="#/p/${p.id}" aria-label="${esc(p.nombre)}, ${esc(p.casa)}">${visual(p)}</a>
		${m.tier ? `<span class="badge" aria-label="Tier ${m.tier}">${m.tier}</span>` : ""}
		${wishBtn(p, opOf(p, actor()), "card-fav")}${favBtn(p, opOf(p, actor()), "card-fav")}
		<a class="card-txt" href="#/p/${p.id}" tabindex="-1">
			<span class="card-casa">${esc(p.casa)}</span>
			<span class="card-name">${esc(p.nombre)}</span>
			<span class="meta">${cardMeta(p, m)}</span>
		</a>
		${stripe(p)}
	</article>`;
}
function row(p) {
	const m = mine(p);
	return `<a class="trow" href="#/p/${p.id}" style="${vars(p)}">
		<span class="tnum">${String(p.n).padStart(2, "0")}</span>
		${thumb(p)}
		<span class="tname"><b>${esc(p.nombre)}</b><span>${esc(p.casa)}</span></span>
		${stripe(p)}
		<span class="meta">${p.temporada ? sdot(p.temporada) + SEASONS[p.temporada].short : ""}</span>
		<span class="meta">${estadoTxt(m)}</span>
		<span class="tmono">${m.tier || "—"}</span>
		<span class="tmono">${fmt(m.puntaje)}</span>
		<span class="tacts">${wishBtn(p, opOf(p, actor()), "tfav")}${favBtn(p, opOf(p, actor()), "tfav")}</span>
	</a>`;
}
function groups(list) {
	if (UI.orden !== "perfil") return [[null, list]];
	return PF.map((f) => [f, list.filter((p) => p.perfil === f.id)]).filter(([, l]) => l.length);
}
// ---------- Perfil de cada participante ----------
function revStats(n) {
	const ops = P.map((p) => ({ p, o: opOf(p, n) }));
	const rated = ops.filter((x) => x.o.puntaje != null);
	const favs = ops.filter((x) => x.o.favorito || x.o.destacado).map((x) => x.p);
	const wish = ops.filter((x) => x.o.deseado).map((x) => x.p);
	const avg = rated.length ? rated.reduce((s, x) => s + x.o.puntaje, 0) / rated.length : null;
	// Cuánto "suma" cada perfume a su gusto: lo que pasa del 5, más un plus si es favorito
	const like = (x) => Math.max(0, (x.o.puntaje ?? (x.o.favorito ? 8 : 5)) - 5) + (x.o.favorito || x.o.destacado ? 2 : 0) + (x.o.deseado ? 1 : 0);
	const dislike = (x) => (x.o.puntaje != null ? Math.max(0, 6 - x.o.puntaje) : 0);
	const tally = (w, keyFn) => {
		const acc = new Map(), color = {};
		let tot = 0;
		for (const x of ops) { const k = w(x); if (!k) continue; tot += k; for (const [name, v, c] of keyFn(x.p)) { acc.set(name, (acc.get(name) || 0) + k * v); if (c) color[name] = c; } }
		return [...acc.entries()].sort((a, b) => b[1] - a[1]).map(([name, v]) => ({ n: name, v: tot ? v / tot : 0, c: color[name] }));
	};
	const accKey = (p) => p.acordes.map((a) => [a.n, a.v / 100, a.c]);
	const noteKey = (p) => (p.piramide ? [...p.piramide.salida, ...p.piramide.corazon, ...p.piramide.fondo] : p.notas || []).map((x) => [typeof x === "string" ? x : x.n || x, 1]);
	const groupKey = (p) => (PERFIL[p.perfil] && PERFIL[p.perfil].tipo !== "grupo" ? [[p.perfil, 1]] : []);
	return { ops, rated, favs, wish, avg, acordes: tally(like, accKey), notas: tally(like, noteKey), grupos: tally(like, groupKey), menos: lowAcc(tally(dislike, accKey), tally(like, accKey)) };
}
// Acordes que pesan más en lo que le gustó poco que en lo que le gustó (para no repetir los de siempre)
function lowAcc(low, high) {
	const h = Object.fromEntries(high.map((x) => [x.n, x.v]));
	return low.map((x) => ({ ...x, v: x.v - (h[x.n] || 0) })).filter((x) => x.v > 0.04).sort((a, b) => b.v - a.v);
}
function revView(n) {
	const s = revStats(n);
	const top = [...s.rated].sort((a, b) => b.o.puntaje - a.o.puntaje);
	const max = s.acordes[0]?.v || 1, maxLow = s.menos[0]?.v || 1;
	const bars = (list, m) => list.map((a, j) => `<div class="bar"><span>${esc(a.n)}</span><div><i style="width:${Math.round((a.v / m) * 100)}%;background:${a.c || "var(--fg)"};animation-delay:${j * 50}ms"></i></div></div>`).join("");
	const mini = (p, extra = "") => `<a class="pmini" href="#/p/${p.id}" style="${vars(p)}">${thumb(p)}<span><b>${esc(p.nombre)}</b><small>${esc(p.casa)}</small></span>${extra}</a>`;
	const score = (x) => `<span class="pm-score">${fmt(x.o.puntaje)}</span>`;
	const dom = s.acordes.slice(0, 3).map((a) => a.n.toLowerCase());
	const g = s.grupos[0] && PERFIL[s.grupos[0].n];
	const empty = !s.rated.length && !s.favs.length && !s.wish.length;
	return `<div class="prof">
		<a class="back link" href="#/">← Todos los perfumes</a>
		<div class="prof-head">
			<div class="avatar" aria-hidden="true">${esc(n.charAt(0))}</div>
			<div><h1>${esc(n)}</h1>
			<p>${s.rated.length} perfumes puntuados${s.avg != null ? ` · promedio ${fmt(Math.round(s.avg * 10) / 10)}` : ""} · ${s.favs.length} favoritos · ${s.wish.length} deseados</p></div>
		</div>
		<nav class="chips prof-nav" aria-label="Participantes">${REV.map((x) => `<a class="tag${x === n ? " on" : ""}" href="${revHref(x)}" ${x === n ? 'aria-current="page"' : ""}>${esc(x)}</a>`).join("")}</nav>
		${empty ? `<p class="empty">${esc(n)} todavía no tiene opiniones cargadas.${canEdit() ? " Elegilo en «Opinando como» o usá el modo cata para cargarlas." : ""}</p>` : `
		<section class="prof-sum">
			<p class="prof-line">${dom.length ? `Le tiran los perfumes <b>${esc(dom.join(", ").replace(/, ([^,]*)$/, " y $1"))}</b>.` : ""}${g ? ` Su grupo favorito de la lista por probar: <b>${esc(g.name)}</b>.` : ""}</p>
		</section>
		<div class="prof-grid">
			<section><h2 class="label">Acordes que más le gustan</h2><div class="bars">${bars(s.acordes.slice(0, 8), max)}</div></section>
			<section><h2 class="label">Notas preferidas</h2><div class="chips">${s.notas.slice(0, 16).map((x, i) => `<span class="tag${i < 5 ? " strong" : ""}">${esc(x.n)}</span>`).join("") || '<span class="hint">Sin datos</span>'}</div>
				${s.menos.length ? `<h2 class="label" style="margin-top:24px">Lo que menos le gusta</h2><div class="bars low">${bars(s.menos.slice(0, 5), maxLow)}</div>` : ""}</section>
		</div>
		<div class="prof-grid three">
			<section><h2 class="label">Favoritos · ${s.favs.length}</h2>${s.favs.map((p) => mini(p)).join("") || '<p class="hint">Ninguno todavía.</p>'}</section>
			<section><h2 class="label">Deseados · ${s.wish.length}</h2>${s.wish.map((p) => mini(p)).join("") || '<p class="hint">Ninguno todavía.</p>'}</section>
			<section><h2 class="label">Mejores puntajes</h2>${top.slice(0, 8).map((x) => mini(x.p, score(x))).join("") || '<p class="hint">Sin puntajes.</p>'}
				${top.length > 8 ? `<h2 class="label" style="margin-top:24px">Los que menos</h2>${top.slice(-4).reverse().map((x) => mini(x.p, score(x))).join("")}` : ""}</section>
		</div>`}
	</div>`;
}

// ---------- Modo cata: perfumes por fila, reseñadores por columna ----------
let EDITCELL = null, CATAADD = false;
function cellView(p, n) {
	const o = opOf(p, n), star = o.favorito || o.destacado;
	if (!hasOp({ nota: o.puntaje, usaria: o.usaria, recomienda: o.recomienda, favorito: star })) return `<span class="c-empty">–</span>`;
	const yn = (v, l) => v == null ? "" : `<i class="${v ? "y" : "n"}" title="${l}: ${v ? "sí" : "no"}">${l[0]}</i>`;
	return `<b>${o.puntaje == null ? "–" : fmt(o.puntaje)}</b><span class="c-yn">${yn(o.usaria, "Usaría")}${yn(o.recomienda, "Recomienda")}${star ? `<i class="st" title="Destacado">★</i>` : ""}</span>`;
}
function cellEdit(p, n) {
	const o = opOf(p, n), star = o.favorito || o.destacado;
	const tg = (k, v, l) => `<button data-cyn="${k}" aria-pressed="${v === true}" class="${v === false ? "is-no" : ""}" title="${l}: ${v === true ? "sí" : v === false ? "no" : "sin responder"} (tocá para cambiar)">${v === false ? "✕ " : ""}${l}</button>`;
	return `<div class="c-edit">
		<input type="number" min="0" max="10" step="0.5" inputmode="decimal" value="${o.puntaje ?? ""}" data-cnota="${esc(p.id)}|${esc(n)}" aria-label="Nota de ${esc(n)}" placeholder="–">
		<div class="seg">${tg("usaria", o.usaria, "Usaría")}${tg("recomienda", o.recomienda, "Recom.")}<button data-cyn="star" aria-pressed="${star}" title="Destacado">★</button></div>
		<button class="link" data-cdone>Listo</button>
	</div>`;
}
function cataTable(list) {
	const off = new Set(UI.cataOff || []), cols = REV.filter((n) => !off.has(n)), hidden = REV.filter((n) => off.has(n));
	const head = `<tr><th class="c-pf" scope="col">Perfume</th>${cols.map((n) => `<th scope="col" class="c-col"><a class="who" href="${revHref(n)}">${esc(n)}</a><button class="c-x" data-cataoff="${esc(n)}" aria-label="Sacar a ${esc(n)} de esta tabla" title="Sacar de la tabla">×</button></th>`).join("")}<th scope="col" class="c-plus"><button class="c-addbtn" data-cataadd aria-expanded="${CATAADD}" aria-label="Sumar participante a la tabla" title="Sumar participante">+</button>${CATAADD ? `<div class="c-addmenu" role="menu">${hidden.map((n) => `<button role="menuitem" data-cataon="${esc(n)}">${esc(n)}</button>`).join("") || `<p class="hint">Ya están todos.</p>`}${canEdit() ? `<button role="menuitem" class="link" data-openacct>Nuevo participante…</button>` : ""}</div>` : ""}</th><th scope="col">Prom.</th></tr>`;
	const rowsFor = (l) => l.map((p) => {
		const vals = cols.map((n) => opOf(p, n).puntaje).filter((x) => x != null);
		const av = vals.length ? Math.round((vals.reduce((s, x) => s + x, 0) / vals.length) * 10) / 10 : null;
		return `<tr style="${vars(p)}"><th class="c-pf" scope="row"><a href="#/p/${p.id}">${thumb(p)}<span><b>${esc(p.nombre)}</b><small>${esc(p.casa)}</small></span></a></th>
			${cols.map((n) => {
				const k = p.id + "|" + n, ed = EDITCELL === k;
				return `<td class="${ed ? "editing" : ""}">${ed ? cellEdit(p, n) : canEdit() ? `<button class="c-btn" data-cell="${esc(k)}" aria-label="Editar ${esc(n)} en ${esc(p.nombre)}">${cellView(p, n)}</button>` : cellView(p, n)}</td>`;
			}).join("")}
			<td class="c-plus"></td><td class="c-avg">${av == null ? "–" : fmt(av)}</td></tr>`;
	}).join("");
	return `<p class="hint c-legend">Nota · <i class="y">U</i> lo usaría · <i class="y">R</i> lo recomienda · ★ destacado${canEdit() ? " · Tocá una casilla para editarla." : ""}</p>
		<div class="cata-wrap"><table class="cata">
		<thead>${head}</thead>
		${groups(list).map(([f, l]) => `<tbody>${f ? `<tr class="c-group"><th colspan="${cols.length + 3}">${esc(grupoLabel(f))}</th></tr>` : ""}${rowsFor(l)}</tbody>`).join("")}
	</table></div>`;
}
function listBody(list) {
	if (!list.length) return `<div class="empty"><p>Nada coincide con esos filtros.</p><button class="btn" data-clearall>Limpiar filtros</button></div>`;
	if (UI.vista === "cata") return cataTable(list);
	if (UI.vista === "lista") {
		return `<div class="table" role="table">
			<div class="trow thead" role="row"><span>#</span><span></span><span>Perfume</span><span>Acordes</span><span>Temporada</span><span>Estado</span><span>Tier</span><span>Mía</span><span></span></div>
			${groups(list).map(([f, l]) => (f ? `<div class="list-group">${f.tipo === "grupo" ? "Probados · " : f.id + " · "}${esc(f.name)}</div>` : "") + l.map(row).join("")).join("")}
		</div>`;
	}
	return groups(list).map(([f, l]) => `<section class="group">
		${f ? `<div class="group-head"><span class="num">${f.tipo === "grupo" ? "Probados" : f.id}</span><h2>${esc(f.name)}</h2><p>${esc(f.desc)}</p></div>` : ""}
		<div class="grid">${l.map(card).join("")}</div>
	</section>`).join("");
}
function listView() {
	const list = sorted(P.filter(matches));
	const cnt = (fn) => P.filter((p) => fn(mine(p))).length;
	const probados = cnt((m) => m.probado), porProbar = P.length - probados, tengo = cnt((m) => !!m.tengo), favs = P.filter((p) => opOf(p, actor()).favorito).length, deseos = P.filter((p) => opOf(p, actor()).deseado).length;
	return `<div class="head">
			<div><h1>${UI.lista === "todos" ? "Perfumes" : LISTAS[UI.lista]}</h1>
			<p>${list.length} ${list.length === 1 ? "perfume" : "perfumes"} · ${porProbar} por probar · ${probados} probados · ${tengo} en mi colección · ${favs} favoritos${deseos ? ` · ${deseos} deseados` : ""}</p></div>
			<div class="head-tools">${canEdit() ? `<button class="btn ghost" data-add>+ Agregar perfume</button>` : ""}<button class="btn ghost" data-genlist>${ICON.list}Generar lista</button>
			<div class="seg lista-seg" role="group" aria-label="Lista">${Object.entries(LISTAS).map(([k, v]) => `<button data-lista="${k}" aria-pressed="${UI.lista === k}">${v}</button>`).join("")}</div></div>
		</div>
		${pills()}
		${activeTags()}
		<div id="list-body">${listBody(list)}</div>`;
}

// ---------- Ficha: opiniones ----------
const ynBtns = (key, val, attr) => `<div class="yn"><span>${YN[key]}</span><div class="seg">${[["si", "Sí", true], ["no", "No", false]].map(([v, l, b]) => `<button ${attr}="${key}" data-v="${v}" aria-pressed="${val === b}">${l}</button>`).join("")}</div></div>`;
function myBox(p, m, who = "Lucas") {
	if (!canEdit()) {
		const yn = Object.keys(YN).filter((k) => m[k] != null).map((k) => `<span class="tag">${{ usaria: m[k] ? "Lo usaría" : "No lo usaría", recomienda: m[k] ? "Lo recomiendo" : "No lo recomiendo", compraria: m[k] ? "Lo compraría" : "No lo compraría" }[k]}</span>`).join("");
		return `<div class="ro-head"><span class="tag">${estadoTxt(m)}</span>${m.tier ? `<span class="tag">Tier ${m.tier}</span>` : ""}
				<span class="fr-score">${m.puntaje == null ? "–" : fmt(m.puntaje)}<small>/10</small></span></div>
			${yn ? `<div class="fr-tags">${yn}</div>` : ""}
			${m.opinion ? `<p class="fr-com">${esc(m.opinion)}</p>` : `<p class="hint">Todavía sin opinión.</p>`}
			<p class="hint">Solo lectura. <button class="link" data-login>Ingresar para editar</button></p>`;
	}
	const lucas = who === "Lucas";
	return `${lucas ? `<div class="yns">
			<div class="yn"><span>¿Lo probé?</span><div class="seg">${[["si", "Sí", true], ["no", "No", false]].map(([v, l, b]) => `<button data-probado="${v}" aria-pressed="${m.probado === b}"${!b && m.tengo ? ' disabled title="Si lo tenés, cuenta como probado"' : ""}>${l}</button>`).join("")}</div></div>
			<div class="yn"><span>¿Lo tengo?</span><div class="seg">${Object.entries(TENGO).map(([v, l]) => `<button data-tengo="${v}" aria-pressed="${(m.tengo || "") === v}">${l}</button>`).join("")}</div></div>
		</div>` : `<p class="hint">Estás cargando la opinión de <b>${esc(who)}</b>. Cambialo arriba, en “Opinando como”.</p>`}
		<div class="tiers" role="group" aria-label="${lucas ? "Tier" : "Puntaje"}">
			${lucas ? TIERS.map((t) => `<button class="tier" data-tier="${t}" aria-pressed="${m.tier === t}" aria-label="Tier ${t}">${t}</button>`).join("") : ""}
			<div class="score"><label for="puntaje" class="hint">Puntaje</label>
				<input type="range" id="puntaje" min="0" max="10" step="0.5" value="${m.puntaje ?? 5}">
				<output id="puntaje-out">${m.puntaje == null ? '<span style="color:var(--muted)">–</span>' : fmt(m.puntaje)}<small> /10</small></output></div>
		</div>
		<div class="yns">${Object.keys(YN).map((k) => ynBtns(k, m[k], "data-myn")).join("")}</div>
		<textarea class="op" id="opinion" placeholder="${lucas ? "Escribí tu opinión: cómo te quedó, proyección, duración, si lo comprarías…" : "Qué le pareció a " + esc(who) + "…"}" aria-label="Opinión">${esc(m.opinion)}</textarea>
		<span class="hint" id="saved">Se guarda solo, en la base de datos</span>`;
}
function friendsBox(p) {
	const av = avgFriends(p);
	const rows = friends().map((n) => {
		const o = friendOp(p, n);
		if (EDITING === n) return `<div class="fr editing">
			<div class="fr-head"><b>${esc(n)}</b></div>
			<div class="score"><label for="fr-nota" class="hint">Puntaje</label><input type="range" id="fr-nota" min="0" max="10" step="0.5" value="${o.nota ?? 5}"><output id="fr-out">${o.nota == null ? "–" : fmt(o.nota)}<small> /10</small></output></div>
			<div class="yns">${["usaria", "recomienda"].map((k) => ynBtns(k, o[k] ?? null, "data-fyn")).join("")}</div>
			<textarea class="op" id="fr-com" placeholder="Qué le pareció a ${esc(n)}…">${esc(o.comentario || "")}</textarea>
			<div class="row"><button class="btn" data-frsave="${esc(n)}">Guardar</button><button class="btn ghost" data-frcancel>Cancelar</button></div>
		</div>`;
		if (!hasOp(o)) return `<div class="fr empty-fr"><b>${esc(n)}</b><span class="hint">Sin opinión</span>${canEdit() ? `<button class="link" data-fredit="${esc(n)}">Agregar</button>` : ""}</div>`;
		return `<div class="fr">
			<div class="fr-head"><a class="who" href="${revHref(n)}">${esc(n)}</a>${o.destacado ? `<span class="star" title="Destacado">★</span>` : ""}${o.favorito ? `<span class="star" title="Favorito">♥</span>` : ""}<span class="fr-score">${o.nota == null ? "–" : fmt(o.nota)}<small>/10</small></span></div>
			<div class="fr-tags">${o.usaria != null ? `<span class="tag">${o.usaria ? "Lo usaría" : "No lo usaría"}</span>` : ""}${o.recomienda != null ? `<span class="tag">${o.recomienda ? "Lo recomienda" : "No lo recomienda"}</span>` : ""}</div>
			${o.comentario ? `<p class="fr-com">${esc(o.comentario)}</p>` : ""}
			${canEdit() ? `<button class="link" data-fredit="${esc(n)}">Editar</button>` : ""}
		</div>`;
	}).join("");
	return `${av != null ? `<p class="fr-avg">Promedio de amigos <b>${fmt(av)}</b><small>/10</small></p>` : ""}
		<div class="frs">${rows}</div>
		<p class="hint">${canEdit() ? "Estás como admin: podés cargar o corregir la opinión de cualquiera. Los reseñadores se editan en Apariencia." : `Para cargar opiniones, <button class="link" data-login>ingresá como admin</button>.`}</p>`;
}

// ---------- Ficha ----------
function pdpView(p) {
	const m = mine(p), f = PERFIL[p.perfil], who = actor(), mo = opOf(p, who);
	const i = P.indexOf(p), prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
	const insp = /^por confirmar/i.test(p.insp) ? "Inspiración por confirmar" : /^(original|sin |comparado|perfil|estilo|entre|versiones|perfil)/i.test(p.insp) ? p.insp : `Inspirado en ${p.insp}`;
	const ref = p.link ? (p.link.includes("parfumo") ? "Parfumo" : p.link.includes("fragrantica") ? "Fragrantica" : "la tienda") : "";
	return `<nav class="pdp-nav" aria-label="Navegación de la ficha">
			<a href="#/" data-back>← Volver a la lista</a>
			<div class="pdp-step"><a href="#/p/${prev.id}" aria-label="Anterior: ${esc(prev.nombre)}">${ICON.left}</a><span>${i + 1} / ${P.length}</span><a href="#/p/${next.id}" aria-label="Siguiente: ${esc(next.nombre)}">${ICON.right}</a></div>
		</nav>
		<div class="pdp" style="${vars(p)}">
			<div class="pdp-visual${showPhoto(p) ? " photo" : ""}">${visual(p, true)}</div>
			<div class="pdp-info">
				<div class="pdp-title">
					<span class="label">${f.tipo === "grupo" ? "Probados · " + esc(f.name) : f.id + " · " + esc(f.name)}</span>
					<span class="label" style="color:var(--fg)">${esc(p.casa)}</span>
					<h1>${esc(p.nombre)}</h1>
					<p class="pdp-insp">${esc(insp)}${p.inspCasa ? ` · ${esc(p.inspCasa)}` : ""}</p>
				</div>

				<section class="box" aria-label="Opiniones">
					<div class="box-head">
						<div class="seg op-tabs" role="tablist" aria-label="Opiniones">
							<button role="tab" data-optab="mia" aria-pressed="${OPTAB === "mia"}" aria-selected="${OPTAB === "mia"}">${who === "Lucas" ? "Mi opinión" : "Opinión de " + esc(who)}</button>
							<button role="tab" data-optab="amigos" aria-pressed="${OPTAB === "amigos"}" aria-selected="${OPTAB === "amigos"}">Amigos${Object.keys(friendOps(p)).length ? ` · ${Object.keys(friendOps(p)).length}` : ""}</button>
						</div>
						<div class="fav-acts">
							<button class="fav-btn${mo.deseado ? " on" : ""}" data-wish="${p.id}" aria-pressed="${mo.deseado}"${canEdit() ? "" : " disabled"}>${ICON.wish}Deseado</button>
							<button class="fav-btn${mo.favorito ? " on" : ""}" data-fav="${p.id}" aria-pressed="${mo.favorito}"${canEdit() ? "" : " disabled"}>${ICON.heart}${who === "Lucas" ? "Favorito" : "Favorito de " + esc(who)}</button>
						</div>
					</div>
					${OPTAB === "mia" ? myBox(p, mo, who) : friendsBox(p)}
				</section>

				${p.acordes.length ? `<section class="sec"><span class="label">Acordes principales <span class="src">${p.acordesAprox ? "aproximados, según las notas" : "según Fragrantica"}</span></span>
					<div class="bars">${p.acordes.map((a, j) => `<div class="bar"><span>${esc(a.n)}</span><div><i style="width:${a.v}%;background:${a.c};animation-delay:${j * 50}ms"></i></div></div>`).join("")}</div>
				</section>` : ""}

				${allNotes(p).length ? `<section class="sec"><span class="label">Pirámide olfativa <span class="src">${p.fuente === "Documento" ? "notas clave de tu doc" : "según " + p.fuente}</span></span>
					${p.piramide ? `<div class="pyr">
						${[["salida", "Salida", "Lo primero, los primeros minutos"], ["corazon", "Corazón", "Lo que queda las primeras horas"], ["fondo", "Fondo", "El final, lo que dura en la piel"]]
							.filter(([k]) => p.piramide[k].length)
							.map(([k, l, d]) => `<div class="pyr-row"><div class="pyr-lbl"><b>${l}</b><span>${d}</span></div><div class="chips">${p.piramide[k].map((n) => `<a class="chip" href="#/" data-note="${esc(n)}">${esc(n)}</a>`).join("")}</div></div>`).join("")}
					</div>` : `<div class="chips">${allNotes(p).map((n) => `<a class="chip" href="#/" data-note="${esc(n)}">${esc(n)}</a>`).join("")}</div>
					<p class="hint">${p.fuente === "Documento" ? "No encontré la pirámide publicada de este perfume." : p.fuente + " no lo separa en salida, corazón y fondo."}</p>`}
					${p.notasTxt && p.notasTxt.split(".").filter((s) => s.trim()).length > 1 ? `<p class="hint">${esc(p.notasTxt)}</p>` : ""}
				</section>` : ""}

				${p.sensacion ? `<section class="sec"><span class="label">Sensación</span><p class="sens">${esc(p.sensacion)}</p></section>` : ""}

				${p.temporada ? `<div class="facts">
					<div class="fact"><span class="label">Temporada</span><span>${sdot(p.temporada)} ${esc(p.temporadaTxt)}</span></div>
					<div class="fact"><span class="label">Momento</span><span>${esc(p.momento)}</span></div>
					<div class="fact"><span class="label">Ocasiones</span><span>${esc(p.ocasiones.join(", "))}</span></div>
				</div>` : ""}

				<div class="links">
					${p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">Ver en ${ref} ${ICON.ext}</a>` : ""}
					<a class="btn ghost" href="${TIENDAS}" target="_blank" rel="noopener">Tiendas y precios ${ICON.ext}</a>
				</div>
				${canEdit() ? `<div class="admin-row">
					${p.custom ? `<button class="link" data-editp="${esc(p.id)}">Editar datos del perfume</button>` : ""}
					<button class="link danger" data-delp="${esc(p.id)}">${CONFIRM_DEL === p.id ? "¿Seguro? Tocá de nuevo para quitarlo" : "Quitar de la lista"}</button>
				</div>` : ""}
			</div>
		</div>`;
}

// ---------- Dibujar ----------
const revHref = (n) => "#/r/" + encodeURIComponent(n);
function routeRev() { const m = location.hash.match(/^#\/r\/(.+)$/); if (!m) return null; const n = decodeURIComponent(m[1]); return REV.includes(n) ? n : null; }
function route() { const m = location.hash.match(/^#\/p\/([\w-]+)/); return m && BY.has(m[1]) ? BY.get(m[1]) : null; }
function setTint(p) {
	document.body.classList.toggle("tinted", !!p);
	if (p) document.body.style.setProperty("--page-tint", c1(p));
}
function render(animate) {
	const p = route(), v = $("#view");
	const draw = () => {
		v.classList.toggle("still", !animate);
		const rv = p ? null : routeRev();
		v.innerHTML = p ? pdpView(p) : rv ? revView(rv) : listView();
		document.title = p ? `${p.nombre} · Perfumería` : rv ? `Perfil de ${rv} · Perfumería` : "Perfumería · Lucas Gaetani";
		setTint(p);
		if (animate && !document.startViewTransition) { v.classList.remove("enter"); void v.offsetWidth; v.classList.add("enter"); }
	};
	if (animate && document.startViewTransition && !reduceMotion()) document.startViewTransition(draw); else draw();
	return p;
}
function refreshList() {
	if (routeRev()) { render(); return []; }
	const list = sorted(P.filter(matches));
	const keep = document.activeElement?.id;
	$("#view").classList.add("still");
	$("#view").innerHTML = listView();
	if (keep) $("#" + keep)?.focus();
	return list;
}
let lastRoute = null;
window.addEventListener("hashchange", () => {
	OPTAB = "mia"; EDITING = null; CONFIRM_DEL = null;
	const was = lastRoute, p = render(true);
	lastRoute = p;
	if (p || routeRev()) window.scrollTo({ top: 0 });
	else if (was) window.scrollTo({ top: listScroll });
});

// ---------- Eventos ----------
document.addEventListener("click", (e) => {
	if (CATAADD && !e.target.closest(".c-plus")) { CATAADD = false; const y = window.scrollY; refreshList(); window.scrollTo(0, y); }
	const t = e.target.closest("button, a, input");
	if (!t) { if (openPop && !e.target.closest("#pop")) { openPop = null; refreshList(); } return; }
	const d = t.dataset;
	if (t.closest("a.tile, a.card-txt, a.trow") && !d.fav && !d.wish) listScroll = window.scrollY;
	if (d.wish) {
		e.preventDefault(); e.stopPropagation();
		const p = BY.get(d.wish), who = actor(), on = !opOf(p, who).deseado;
		if (setOp(p, who, { deseado: on })) toast(`${on ? "Agregado a" : "Quitado de"} deseados${who === "Lucas" ? "" : " de " + who}`);
		return route() ? render() : refreshList();
	}
	if (d.fav) {
		e.preventDefault(); e.stopPropagation();
		const p = BY.get(d.fav), who = actor(), on = !opOf(p, who).favorito;
		if (setOp(p, who, { favorito: on })) toast(`${on ? "Agregado a" : "Quitado de"} favoritos${who === "Lucas" ? "" : " de " + who}`);
		return route() ? render() : refreshList();
	}
	if (d.pop) { openPop = openPop === d.pop ? null : d.pop; refreshList(); placePop($(`[data-pop="${d.pop}"]`)); $("#pop input")?.focus({ preventScroll: true }); return; }
	if (d.clear) { F[d.clear].clear(); openPop = null; return refreshList(); }
	if (d.clearall !== undefined) { for (const k of ["perfil", "temporada", "estado", "tier", "casa"]) F[k].clear(); F.fav = false; Q = ""; $("#q").value = ""; openPop = null; return refreshList(); }
	if (d.favf !== undefined) { F.fav = !F.fav; return refreshList(); }
	if (d.untag) { F[d.untag].delete(d.v); return refreshList(); }
	if (d.unq !== undefined) { Q = ""; $("#q").value = ""; return refreshList(); }
	if (d.note) { e.preventDefault(); Q = d.note; $("#q").value = Q; location.hash = "#/"; return; }
	if (d.add !== undefined) return openAdd();
	if (d.editp) return openAdd(BY.get(d.editp));
	if (d.delp) { const p = BY.get(d.delp); if (CONFIRM_DEL !== p.id) { CONFIRM_DEL = p.id; return render(); } CONFIRM_DEL = null; removePerfume(p); return; }
	if (d.cataoff) { UI.cataOff = [...new Set([...(UI.cataOff || []), d.cataoff])]; save("mp.ui", UI); CATAADD = false; const y = window.scrollY; refreshList(); window.scrollTo(0, y); return; }
	if (d.cataon) { UI.cataOff = (UI.cataOff || []).filter((n) => n !== d.cataon); save("mp.ui", UI); CATAADD = false; const y = window.scrollY; refreshList(); window.scrollTo(0, y); return; }
	if (d.cataadd !== undefined) { CATAADD = !CATAADD; const y = window.scrollY; refreshList(); window.scrollTo(0, y); return; }
	if (d.openacct !== undefined) { CATAADD = false; refreshList(); return openLogin(); }
	if (d.cell) { EDITCELL = d.cell; const y = window.scrollY; refreshList(); window.scrollTo(0, y); $(".c-edit input")?.focus(); return; }
	if (d.cdone !== undefined) { EDITCELL = null; const y = window.scrollY; refreshList(); window.scrollTo(0, y); return; }
	if (d.cyn && EDITCELL) {
		const [id, n] = EDITCELL.split("|"), p = BY.get(id), o = opOf(p, n);
		// Sí → No → sin respuesta → Sí
		const next = (v) => (v === true ? false : v === false ? null : true);
		const patch = d.cyn === "star" ? { favorito: !(o.favorito || o.destacado), destacado: false } : { [d.cyn]: next(o[d.cyn]) };
		setOp(p, n, patch); const y = window.scrollY; refreshList(); window.scrollTo(0, y); return;
	}
	if (d.genlist !== undefined) { if (openPop) { openPop = null; refreshList(); } return openGen(); }
	if (d.lista) { UI.lista = d.lista; save("mp.ui", UI); return refreshList(); }
	if (d.optab) { OPTAB = d.optab; EDITING = null; return render(); }
	if (d.myn) { const p = route(), w = actor(), b = d.v === "si"; setOp(p, w, { [d.myn]: opOf(p, w)[d.myn] === b ? null : b }); return render(); }
	if (d.fyn) { const b = d.v === "si"; FRDRAFT[d.fyn] = FRDRAFT[d.fyn] === b ? null : b; $$(`[data-fyn="${d.fyn}"]`).forEach((x) => x.setAttribute("aria-pressed", FRDRAFT[d.fyn] === (x.dataset.v === "si"))); return; }
	if (d.login !== undefined) return openLogin();
	if (d.fredit) { EDITING = d.fredit; FRDRAFT = { ...friendOp(route(), d.fredit) }; render(); return $("#fr-nota")?.focus(); }
	if (d.frcancel !== undefined) { EDITING = null; return render(); }
	if (d.frsave) {
		const p = route();
		const n = d.frsave, o = { ...FRDRAFT, comentario: $("#fr-com").value.trim() };
		dbSave(p.id, n, { nota: o.nota ?? null, usaria: o.usaria ?? null, recomienda: o.recomienda ?? null, destacado: !!o.destacado, comentario: o.comentario || null })
			.then((ok) => { if (ok) { EDITING = null; toast(`Opinión de ${n} guardada`); } render(); });
		return;
	}
	if (d.probado) { setMine(route().id, { probado: d.probado === "si" }); return render(); }
	if (d.tengo !== undefined && t.closest(".box")) { setMine(route().id, d.tengo ? { tengo: d.tengo, probado: true } : { tengo: d.tengo }); return render(); }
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
	if (t.id === "puntaje") { const v = Number(t.value); $("#puntaje-out").innerHTML = `${fmt(v)}<small> /10</small>`; setOp(route(), actor(), { puntaje: v }, 700); }
	if (t.dataset.cnota) {
		const [id, n] = t.dataset.cnota.split("|"), raw = t.value.replace(",", ".");
		const v = raw === "" ? null : Math.max(0, Math.min(10, Math.round(Number(raw) * 2) / 2));
		if (raw === "" || !Number.isNaN(v)) setOp(BY.get(id), n, { puntaje: v }, 700);
	}
	if (t.id === "fr-nota") { FRDRAFT.nota = Number(t.value); $("#fr-out").innerHTML = `${fmt(FRDRAFT.nota)}<small> /10</small>`; }
	if (t.id === "opinion") { clearTimeout(opTimer); $("#saved").textContent = "Guardando…"; setOp(route(), actor(), { opinion: t.value }, 800); }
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

// ---------- Generar lista en texto ----------
const GEN_FIELDS = { casa: "Casa", insp: "Inspiración", nota: "Mi nota", estado: "Estado", amigos: "Promedio de amigos", opinion: "Mi opinión" };
let GEN = Object.assign({ casa: true, insp: true, nota: false, estado: false, amigos: false, opinion: false }, load("mp.gen", {}));
function inspText(p) {
	const s = (p.insp || "").trim();
	if (!s || /^por confirmar/i.test(s)) return "";
	if (/^original/i.test(s)) return "original";
	if (p.inspCasa) {
		const c = p.inspCasa.split(";")[0].trim(), m = s.match(/^(comparado con(?: el perfil)?|perfil)\s+(.*)$/i);
		return (m ? `${m[1].toLowerCase()} ${c} ${m[2]}` : `${c} ${s}`).replace(/\s+/g, " ");
	}
	const m = s.match(/^([^,;]+),\s*([^,;]+)$/);
	return m ? `${m[2]} ${m[1]}` : s.charAt(0).toLowerCase() + s.slice(1);
}
function genText() {
	const list = sorted(P.filter(matches));
	return list.map((p, i) => {
		const m = mine(p);
		let line = `${i + 1}. ${p.nombre}`;
		if (GEN.casa) line += ` — ${p.casa}`;
		const ins = GEN.insp ? inspText(p) : "";
		if (ins) line += ` (${ins})`;
		const extra = [];
		if (GEN.nota && m.puntaje != null) extra.push(`mi nota ${fmt(m.puntaje)}/10`);
		if (GEN.estado) extra.push(estadoTxt(m).toLowerCase());
		if (GEN.amigos) { const av = avgFriends(p); if (av != null) extra.push(`amigos ${fmt(av)}/10`); }
		line += extra.length ? ` · ${extra.join(" · ")}.` : ".";
		if (GEN.opinion && m.opinion) line += `\n   ${m.opinion}`;
		return line;
	}).join("\n");
}
function genBody() {
	const n = sorted(P.filter(matches)).length;
	return `<div class="opt"><span class="label">Qué incluir</span>
			<p class="hint">Se arma con los ${n} perfumes que estás viendo, en el mismo orden. Cambiá los filtros o la pestaña para otra lista.</p>
			<div class="checks"><label class="fcheck"><input type="checkbox" checked disabled> Nombre</label>
			${Object.entries(GEN_FIELDS).map(([k, l]) => `<label class="fcheck"><input type="checkbox" data-gen="${k}" ${GEN[k] ? "checked" : ""}> ${l}</label>`).join("")}</div></div>
		<div class="opt"><span class="label">Vista previa</span>
			<textarea class="op gen-out" id="gen-out" readonly aria-label="Lista generada">${esc(genText())}</textarea>
			<div class="row"><button class="btn" id="gen-copy">Copiar</button><button class="btn ghost" id="gen-dl">Descargar .txt</button></div></div>`;
}
function openGen() { lastFocus = document.activeElement; $("#settings-title").textContent = "Generar lista"; $("#settings-body").innerHTML = genBody(); $("#settings").hidden = false; $("#settings .panel-head button").focus(); }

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
		<div class="opt"><span class="label">Participantes</span><p class="hint">Los perfiles y los participantes se gestionan desde <button class="link" data-openacct>el ícono de cuenta</button>.</p></div>
		${canEdit() && pendingLocal() ? `<div class="opt"><span class="label">Datos de este navegador</span>
			<p class="hint">Hay cambios que hiciste antes de que existiera la base (en ${pendingLocal()} perfumes). Subilos para que queden para siempre y se vean en todos lados.</p>
			<div class="row"><button class="btn" id="up-local">Subir a la base</button></div></div>` : ""}
		<div class="opt"><span class="label">Tus datos</span>
			<p class="hint">Todo se guarda en la base de datos. Si querés, bajá una copia de vez en cuando.</p>
			<div class="row"><button class="btn ghost" id="export">Descargar copia</button><label class="btn ghost" for="import" style="cursor:pointer">Cargar copia</label><input type="file" id="import" accept="application/json" hidden></div></div>
		<div class="opt" style="border:0"><button class="link" id="reset-ap">Volver a la apariencia original</button></div>`;
}
let lastFocus, CONFIRM_REV = null;

// ---------- Ingresar (cuenta de admin) ----------
let PANEL = "settings";
function participantsBlock() {
	const count = (n) => P.filter((p) => { const o = opOf(p, n); return o.puntaje != null || o.favorito || o.deseado; }).length;
	return `<div class="opt"><span class="label">Participantes</span>
		<ul class="plist">${REV.map((n) => `<li><a href="${revHref(n)}" data-close><span class="avatar sm" aria-hidden="true">${esc(n.charAt(0))}</span><b>${esc(n)}</b><small>${count(n)} perfumes</small></a>${n === "Lucas" || !canEdit() ? "" : `<button class="link danger" data-unrev="${esc(n)}" aria-label="Quitar a ${esc(n)}">${CONFIRM_REV === n ? "¿Borrar sus opiniones? Tocá de nuevo" : "Quitar"}</button>`}</li>`).join("")}</ul>
		${canEdit() ? `<form class="row" id="rev-form"><input id="rev-new" class="txt" placeholder="Nombre del nuevo participante" aria-label="Nombre del participante" maxlength="24"><button class="btn ghost">Agregar</button></form>` : ""}
	</div>`;
}
const accountBody = () => (sb ? loginBody() : `<p class="hint">No se pudo conectar con la base de datos. Revisá la conexión y recargá.</p>`) + participantsBlock();
const redrawPanel = () => { $("#settings-body").innerHTML = PANEL === "account" ? accountBody() : settingsBody(); };
function loginBody() {
	if (DB.admin) return `<div class="opt"><span class="label">Sesión</span><p>Estás como <b>admin</b>${DB.email ? ` (${esc(DB.email.replace("@" + ADMIN_DOMAIN, ""))})` : ""}. Podés editar todo.</p>
		<div class="row"><button class="btn ghost" id="logout">Salir</button></div></div>`;
	if (DB.email) return `<div class="opt"><p>Entraste como ${esc(DB.email)}, pero esa cuenta no tiene permiso de admin.</p><div class="row"><button class="btn ghost" id="logout">Salir</button></div></div>`;
	return `<form class="opt" id="login-form">
		<p class="hint">Cualquiera puede mirar. Para cargar o cambiar opiniones hace falta la cuenta de admin.</p>
		<label class="lf"><span class="label">Usuario</span><input class="txt" id="lg-user" autocomplete="username" autocapitalize="off" required></label>
		<label class="lf"><span class="label">Contraseña</span><input class="txt" id="lg-pass" type="password" autocomplete="current-password" required></label>
		<p class="hint" id="lg-msg" role="alert"></p>
		<div class="row"><button class="btn">Ingresar</button></div></form>`;
}
function openLogin() {
	lastFocus = document.activeElement; PANEL = "account"; $("#settings-title").textContent = "Cuenta y participantes";
	$("#settings-body").innerHTML = accountBody();
	$("#settings").hidden = false; ($("#lg-user") || $("#settings .panel-head button")).focus();
}
async function doLogin() {
	const u = $("#lg-user").value.trim().toLowerCase(), pw = $("#lg-pass").value;
	const email = u.includes("@") ? u : `${u}@${ADMIN_DOMAIN}`;
	$("#lg-msg").textContent = "Entrando…";
	const { error } = await sb.auth.signInWithPassword({ email, password: pw });
	if (error) { $("#lg-msg").textContent = "Usuario o contraseña incorrectos."; return; }
	await dbSession(); await dbLoad(); syncAuthBtn();
	redrawPanel(); render();
	toast(DB.admin ? "Listo, estás como admin" : "Esa cuenta no es admin");
}
async function uploadLocal() {
	const btn = $("#up-local"); btn.disabled = true; btn.textContent = "Subiendo…";
	const recs = [];
	for (const [id, ch] of Object.entries(MINE)) { const p = BY.get(id); if (p) { const b = mine(p); recs.push({ perfume_id: id, resenador: "Lucas", ...mineRow({ ...b, ...ch, ...fromEstado(ch.estado, b) }) }); } }
	for (const [id, byN] of Object.entries(AMIGOS)) for (const [n, o] of Object.entries(byN)) {
		const p = BY.get(id); if (!p || !REV.includes(n)) continue;
		const f = { ...friendOp(p, n), ...o };
		recs.push({ perfume_id: id, resenador: n, nota: f.nota ?? null, usaria: f.usaria ?? null, recomienda: f.recomienda ?? null, destacado: !!f.destacado, comentario: f.comentario || null });
	}
	const { error } = recs.length ? await sb.from("opiniones").upsert(recs, { onConflict: "perfume_id,resenador" }) : {};
	if (error) { btn.disabled = false; btn.textContent = "Subir a la base"; return toast("No se pudo subir: " + error.message); }
	MINE = {}; AMIGOS = {}; save("mp.mine", MINE); save("mp.amigos", AMIGOS);
	await dbLoad(); toast(`Subidos ${recs.length} cambios`); $("#settings-body").innerHTML = settingsBody(); render();
}
function syncAuthBtn() {
	const w = $("#actor-wrap");
	if (w) {
		w.hidden = !DB.admin;
		$("#actor").innerHTML = REV.map((n) => `<option value="${esc(n)}" ${n === actor() ? "selected" : ""}>${esc(n)}</option>`).join("");
	}
	const b = $("#auth-btn"); if (!b) return;
	b.classList.toggle("on", DB.admin);
	b.setAttribute("aria-label", DB.admin ? "Cuenta de admin (sesión iniciada)" : "Ingresar como admin");
	b.title = DB.admin ? "Admin" : "Ingresar";
}
function openSettings() { lastFocus = document.activeElement; PANEL = "settings"; $("#settings-title").textContent = "Apariencia"; $("#settings-body").innerHTML = settingsBody(); $("#settings").hidden = false; $("#settings .panel-head button").focus(); }
function closeSettings() { $("#settings").hidden = true; lastFocus?.focus(); }
$("#settings-btn").addEventListener("click", openSettings);
$("#auth-btn").addEventListener("click", openLogin);
$("#actor").addEventListener("change", (e) => { ACTOR = e.target.value; save("mp.actor", ACTOR); EDITING = null; render(); toast(`Ahora opinás como ${ACTOR}`); });
$("#settings").addEventListener("click", (e) => {
	if (e.target.closest("[data-close]")) return closeSettings();
	if (e.target.closest("[data-openacct]")) return openLogin();
	const b = e.target.closest("[data-ap]");
	if (b) { AP[b.dataset.ap] = b.dataset.val; applyAp(); if (b.dataset.ap === "frascos") render(); $("#settings-body").innerHTML = settingsBody(); $(`[data-ap="${b.dataset.ap}"][data-val="${CSS.escape(b.dataset.val)}"]`)?.focus(); }
	const ur = e.target.closest("[data-unrev]");
	if (ur) {
		const n = ur.dataset.unrev;
		if (CONFIRM_REV !== n) { CONFIRM_REV = n; redrawPanel(); return; }
		CONFIRM_REV = null;
		sb.from("resenadores").delete().eq("nombre", n).then(({ error }) => {
			if (error) return toast("No se pudo quitar: " + error.message);
			REV = REV.filter((x) => x !== n); for (const id in DB.rows) delete DB.rows[id][n];
			toast(`${n} ya no es participante`); redrawPanel(); syncAuthBtn(); render();
		});
		return;
	}
	if (e.target.id === "up-local") { uploadLocal(); return; }
	if (e.target.id === "reset-ap") { AP = { tema: "light", frascos: "fotos", fuente: "moderna", bordes: "suave", tamano: "m", acento: "", tinte: 30 }; applyAp(); render(); $("#settings-body").innerHTML = settingsBody(); }
	if (e.target.id === "logout") { sb.auth.signOut().then(async () => { await dbSession(); redrawPanel(); syncAuthBtn(); render(); toast("Sesión cerrada"); }); return; }
	if (e.target.id === "gen-copy") {
		const txt = $("#gen-out").value;
		const done = () => toast("Lista copiada");
		navigator.clipboard?.writeText(txt).then(done, () => { $("#gen-out").select(); document.execCommand("copy"); done(); }) ?? ($("#gen-out").select(), document.execCommand("copy"), done());
	}
	if (e.target.id === "gen-dl") {
		const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([$("#gen-out").value + "\n"], { type: "text/plain;charset=utf-8" }));
		a.download = `perfumes-${(UI.lista === "todos" ? "lista" : UI.lista)}-${new Date().toISOString().slice(0, 10)}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
	}
	if (e.target.id === "export") {
		const blob = new Blob([JSON.stringify({ version: 3, exportado: new Date().toISOString(), resenadores: REV, opiniones: Object.values(DB.rows).flatMap((o) => Object.values(o)) }, null, 2)], { type: "application/json" });
		const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `perfumeria-mis-datos-${new Date().toISOString().slice(0, 10)}.json`; a.click();
		setTimeout(() => URL.revokeObjectURL(a.href), 1000);
	}
});
$("#settings").addEventListener("submit", (e) => {
	e.preventDefault();
	if (e.target.id === "login-form") return doLogin();
	if (e.target.id === "add-form") return saveAdd(e.target);
	const n = $("#rev-new").value.trim().replace(/\s+/g, " ");
	if (!n || REV.some((x) => x.toLowerCase() === n.toLowerCase())) return;
	sb.from("resenadores").insert({ nombre: n, orden: REV.length }).then(({ error }) => {
		if (error) return toast("No se pudo agregar: " + error.message);
		REV.push(n); toast(`${n} agregado`); redrawPanel(); syncAuthBtn(); $("#rev-new")?.focus(); render();
	});
});
$("#settings").addEventListener("input", (e) => {
	if (e.target.id === "tinte") { AP.tinte = Number(e.target.value); $("#tinte-v").textContent = AP.tinte + "%"; applyAp(); }
});
$("#settings").addEventListener("change", async (e) => {
	if (e.target.dataset.gen) { GEN[e.target.dataset.gen] = e.target.checked; save("mp.gen", GEN); $("#gen-out").value = genText(); return; }
	if (e.target.id !== "import" || !e.target.files[0]) return;
	try {
		const data = JSON.parse(await e.target.files[0].text());
		const mio = data.mio || (data.version ? {} : data);
		if (typeof mio !== "object") throw 0;
		const n = Object.keys(mio).filter((id) => BY.has(id)).length;
		MINE = { ...MINE, ...mio }; save("mp.mine", MINE);
		if (data.amigos) { AMIGOS = { ...AMIGOS, ...data.amigos }; save("mp.amigos", AMIGOS); }

		render(); toast(`Copia cargada: ${n} perfumes`);
	} catch (err) { toast("Ese archivo no parece una copia válida"); }
});
$("#theme-btn").addEventListener("click", () => { AP.tema = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; applyAp(); });

function syncHeader() { $$("[data-vista]").forEach((b) => b.setAttribute("aria-pressed", UI.vista === b.dataset.vista)); }

// ---------- Arranque ----------
applyAp(); syncHeader();
document.documentElement.dataset.admin = "no";
lastRoute = render(false);
(async () => { await dbSession(); await dbLoad(); syncAuthBtn(); render(); })();
