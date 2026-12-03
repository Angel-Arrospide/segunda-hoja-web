/* Segunda Hoja · versión básica (simulación)
 * SPA sin dependencias: rutas por hash, estado en localStorage.
 * Pantallas: Inicio, Explorar, Ficha del libro, Publicar, Mi árbol, Perfil.
 */
(() => {
  "use strict";
  const D = window.SGH_DATA;
  const STORE_KEY = "sgh-state-v1";
  const view = document.getElementById("view");
  const app = document.querySelector(".app");

  // ---------- Estado ----------
  const defaultState = () => ({ leaves: D.initialLeaves, leavesThisWeek: 1, published: [], purchases: [], lastLeafAt: null });
  let state = load();
  function load() {
    try { return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") }; }
    catch { return defaultState(); }
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* modo privado */ } }
  function addLeaf() { state.leaves += 1; state.leavesThisWeek += 1; state.lastLeafAt = Date.now(); save(); }

  const allBooks = () => [...state.published, ...D.books].filter(b => !state.purchases.some(p => p.id === b.id));
  const findBook = id => [...state.published, ...D.books].find(b => b.id === id);

  // ---------- Utilidades ----------
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const eur = n => n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  const round2 = n => Math.round(n * 100) / 100;
  const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const palette = ["#7a2e3a", "#24375c", "#b5752b", "#2e5a5e", "#4f6b3a", "#5b4a8a", "#8c3a30", "#33465c"];

  function levelInfo(n) {
    let cur = D.levels[0], next = null;
    for (let i = 0; i < D.levels.length; i++) {
      if (n >= D.levels[i].from) { cur = D.levels[i]; next = D.levels[i + 1] || null; }
    }
    return { cur, next };
  }

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  // ---------- Iconos ----------
  const I = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    filter: '<svg viewBox="0 0 24 24"><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" fill="#e2a83a"/><path d="M5 19 13 11" stroke="#fff" stroke-width="1.4" fill="none"/></svg>',
    leafGreen: '<svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" fill="#8cc26f"/><path d="M5 19 13 11" stroke="#fff" stroke-width="1.4" fill="none"/></svg>',
    tree: '<svg viewBox="0 0 24 24"><path d="M12 21v-7m0 0-3-3m3 3 3-3M7 14a4 4 0 0 1-.6-7.95A5 5 0 0 1 16 5a4.5 4.5 0 0 1 1.5 8.75"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:#6f6a5f;stroke-width:2;margin-left:auto"><path d="m9 6 6 6-6 6"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.5"><path d="m5 12 4 4 10-10"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    truck: '<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;vertical-align:-4px;margin-right:6px"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    logo: '<svg viewBox="0 0 40 40"><path d="M4 26c6-3 11-3 16 0 5-3 10-3 16 0v6c-6-3-11-3-16 0-5-3-10-3-16 0z" fill="#2e7d4f"/><path d="M8 28c4-1.5 8-1.5 12 .5M20 28.5c4-2 8-2 12-.5" stroke="#f4efe4" stroke-width="1.2" fill="none"/><path d="M20 26V13" stroke="#2e7d4f" stroke-width="2.2" stroke-linecap="round"/><path d="M20 16c-4 0-7-3-7-7 4 0 7 3 7 7zm0-2c0-4 3-7 7-7 0 4-3 7-7 7z" fill="#5aa86b"/></svg>'
  };

  // ---------- Árbol (SVG) ----------
  // Posiciones fijas de hojas: [x, y, ángulo]. Se pintan las n primeras.
  const SLOTS = [
    [118, 128, -40], [182, 128, 40], [100, 150, -60], [200, 150, 60], [130, 104, -20], [170, 104, 20],
    [92, 120, -50], [208, 120, 50], [150, 74, 0], [112, 84, -30], [188, 84, 30], [78, 140, -70],
    [222, 140, 70], [140, 56, -10], [160, 56, 10], [96, 98, -40], [204, 98, 40], [124, 66, -25],
    [176, 66, 25], [70, 118, -60], [230, 118, 60], [150, 40, 0], [84, 78, -40], [216, 78, 40], [150, 96, 0]
  ];
  function treeSVG(n, { animateLast = false } = {}) {
    const shown = Math.min(n, SLOTS.length);
    const greens = ["#2e7d4f", "#5aa86b", "#8cc26f", "#3f8f5a"];
    let leaves = "";
    for (let i = 0; i < shown; i++) {
      const [x, y, a] = SLOTS[i];
      const last = i === shown - 1;
      const fill = last ? "#e2a83a" : greens[i % greens.length];
      leaves += `<g transform="translate(${x} ${y}) rotate(${a})"><g class="${last && animateLast ? "leaf-new" : ""}"><ellipse rx="9" ry="17" fill="${fill}"/><path d="M0 -15V15" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/></g></g>`;
    }
    const badge = shown ? `<g transform="translate(${SLOTS[shown - 1][0] + 22} ${SLOTS[shown - 1][1] - 12})"><rect x="-15" y="-11" width="30" height="22" rx="11" fill="#e2a83a"/><text x="0" y="5" text-anchor="middle" font-size="12" font-weight="700" fill="#1f2a24" font-family="Figtree, sans-serif">+1</text></g>` : "";
    return `<svg class="tree-svg" viewBox="0 0 300 250" role="img" aria-label="Árbol con ${n} hojas">
      <ellipse cx="150" cy="232" rx="125" ry="10" fill="#e6eee0"/>
      <path d="M150 220V60" stroke="#5a4636" stroke-width="7" stroke-linecap="round"/>
      <path d="M150 170 102 140M150 170l50-30M150 135l-40-30M150 135l40-30M150 105l-24-26M150 105l24-26M150 150l-62-14M150 150l62-14" stroke="#5a4636" stroke-width="4" stroke-linecap="round" fill="none"/>
      ${leaves}${badge}
      <path d="M84 216h60l6 8 6-8h60v-12h-60l-6 6-6-6H84z" fill="#fff" stroke="#1f2a24" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M80 220c25 0 50 2 70 12 20-10 45-12 70-12" stroke="#2e7d4f" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`;
  }

  function treeCard({ link = true } = {}) {
    const n = state.leaves, { cur, next } = levelInfo(n);
    const goal = next ? next.from : n;
    const pct = next ? Math.round((n / goal) * 100) : 100;
    const fresh = state.lastLeafAt && Date.now() - state.lastLeafAt < 8000;
    return `<section class="card tree-card" aria-labelledby="tree-h">
      <div class="tree-top">
        <div class="tree-head"><h2 id="tree-h">Tu árbol</h2><span class="pill green">Nivel ${cur.level} · ${cur.name}</span></div>
        ${treeSVG(n, { animateLast: fresh })}
      </div>
      <div class="tree-body">
        <div class="tree-count"><div><span class="num">${n}</span><span class="lbl">libros con<br>segunda vida</span></div>
          <span class="pill amber">${I.leaf.replace("<svg", '<svg style="width:16px;height:16px;vertical-align:-3px"')} +${state.leavesThisWeek} esta semana</span></div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${n}"><span style="width:${pct}%"></span></div>
        <div class="progress-meta"><span>${next ? `${goal - n} ${goal - n === 1 ? "libro más" : "libros más"} para el nivel ${next.level}` : "Nivel máximo alcanzado"}</span><b>${n} / ${goal}</b></div>
        ${link ? `<a class="community" href="#/arbol">${I.tree} Árbol común de la UC3M · ${num(D.communityLeaves + state.leaves - D.initialLeaves)} hojas ${I.chevron}</a>` : ""}
      </div>
    </section>`;
  }

  // ---------- Componentes ----------
  const cover = (b, cls = "") => `<div class="cover ${cls}" style="--c:${b.color}"><span class="t">${esc(b.title)}</span><span class="a">${esc(b.author)}</span></div>`;
  const railItem = b => `<a href="#/libro/${b.id}">${cover(b)}<div class="mini-title">${esc(b.title)}</div><div class="price-row"><span class="price">${eur(b.price)}</span><span class="cond">${esc(b.condition)}</span></div></a>`;
  const gridItem = b => `<a class="book-card" href="#/libro/${b.id}"><div class="frame">${cover(b)}</div><div class="body"><h3>${esc(b.title)}</h3><div class="author">${esc(b.author)}</div><div class="price-row"><span class="price">${eur(b.price)}</span><span class="cond">${esc(b.condition)}</span></div></div></a>`;

  // ---------- Pantallas ----------
  function Home() {
    const recent = allBooks().slice().sort((a, b) => a.daysAgo - b.daysAgo).slice(0, 6);
    return `
      <header class="brand"><span class="brand-name">${I.logo} Segunda Hoja</span>
        <button class="icon-btn" aria-label="Notificaciones" data-action="notify">${I.bell}<span class="dot"></span></button></header>
      <h1 class="h-title" style="margin-bottom:16px">Hola, ${esc(D.user.name)}</h1>
      ${treeCard()}
      <form class="search" role="search" data-form="home-search">${I.search}
        <input name="q" type="search" placeholder="Busca por título, autor o ISBN" aria-label="Buscar libros"></form>
      <div class="section-head"><h2 class="h-section">Recién publicados en la UC3M</h2><a class="link" href="#/explorar">Ver todo</a></div>
      <div class="rail">${recent.map(railItem).join("")}</div>`;
  }

  const filters = { q: "", genre: null, max: null, condition: null, sort: "recent", open: false };
  function filteredBooks() {
    const q = norm(filters.q.trim());
    let list = allBooks().filter(b =>
      (!q || norm(`${b.title} ${b.author} ${b.isbn || ""}`).includes(q)) &&
      (!filters.genre || b.genre === filters.genre) &&
      (!filters.max || b.price <= filters.max) &&
      (!filters.condition || b.condition === filters.condition));
    const sorters = { recent: (a, b) => a.daysAgo - b.daysAgo, cheap: (a, b) => a.price - b.price, expensive: (a, b) => b.price - a.price };
    return list.sort(sorters[filters.sort]);
  }
  function Explore(params) {
    if (params.has("q")) Object.assign(filters, { q: params.get("q"), genre: null, max: null, condition: null });
    const chip = (key, val, label) => `<button class="chip" type="button" aria-pressed="${filters[key] === val}" data-filter="${key}" data-value="${esc(val)}">${esc(label)}</button>`;
    return `
      <div class="search-row">
        <a class="icon-btn" href="#/" aria-label="Volver">${I.back}</a>
        <form class="search ${filters.q ? "active" : ""}" role="search" data-form="explore-search">${I.search}
          <input name="q" type="search" value="${esc(filters.q)}" placeholder="Título, autor o ISBN" aria-label="Buscar libros" autocomplete="off">
          ${filters.q ? `<button class="clear" type="button" data-action="clear-search" aria-label="Borrar búsqueda">${I.close.replace("<svg", '<svg style="stroke:#6f6a5f"')}</button>` : ""}</form>
      </div>
      <div class="chips">
        <button class="chip" type="button" data-action="toggle-filters" aria-expanded="${filters.open}">${I.filter} Filtros</button>
        ${chip("genre", "Novela", "Novela")}${chip("max", 10, "Hasta 10 €")}${chip("condition", "Muy bueno", "Muy bueno")}
      </div>
      <div class="filters ${filters.open ? "open" : ""}">
        <label>Género</label><div class="chips">${D.genres.map(g => chip("genre", g, g)).join("")}</div>
        <label>Precio máximo</label><div class="chips">${[5, 10, 15].map(p => chip("max", p, `Hasta ${p} €`)).join("")}</div>
        <label>Estado</label><div class="chips">${D.conditions.map(c => chip("condition", c, c)).join("")}</div>
      </div>
      <div id="results"></div>`;
  }
  function renderResults() {
    const list = filteredBooks();
    const el = document.getElementById("results");
    if (!el) return;
    el.innerHTML = `
      <div class="results-head"><b>${list.length} ${list.length === 1 ? "libro" : "libros"}</b>
        <select class="sort" data-action="sort" aria-label="Ordenar">
          <option value="recent" ${filters.sort === "recent" ? "selected" : ""}>Más recientes</option>
          <option value="cheap" ${filters.sort === "cheap" ? "selected" : ""}>Más baratos</option>
          <option value="expensive" ${filters.sort === "expensive" ? "selected" : ""}>Más caros</option>
        </select></div>
      ${list.length ? `<div class="grid">${list.map(gridItem).join("")}</div>` : `<div class="empty">No hay libros con esos filtros.<br><button class="btn sm ghost" style="margin-top:14px" data-action="reset-filters">Quitar filtros</button></div>`}`;
  }

  function Book(id) {
    const b = findBook(id);
    if (!b) return NotFound();
    const sold = state.purchases.some(p => p.id === b.id);
    const mine = state.published.some(p => p.id === b.id);
    const total = round2(b.price + D.buyerFee);
    app.classList.add("hide-tabbar");
    return `
      <div class="topbar"><a class="icon-btn" href="#/explorar" data-action="back" aria-label="Volver">${I.back}</a><h1>Libro</h1>
        <button class="icon-btn" data-action="share" aria-label="Compartir">${I.share}</button></div>
      <div class="hero">${cover(b, "lg")}</div>
      <h2 class="detail-title">${esc(b.title)}</h2>
      <div class="muted" style="font-size:18px">${esc(b.author)} · ${esc(b.genre)}</div>
      <div class="state-row"><b>Estado</b><span class="pill green">${esc(b.condition)}</span>${b.note ? `<span class="note">${esc(b.note)}</span>` : ""}</div>
      <div class="card seller"><span class="avatar">${esc(b.seller[0])}</span><div><b style="font-size:18px">${esc(b.seller)}</b><div class="muted">Estudiante · ${esc(b.campus)}</div></div>
        <div class="sales"><b>${b.sellerSales}</b>vendidos</div></div>
      <div class="card cost">
        <div class="cost-row"><span>Precio del libro</span><span class="big">${eur(b.price)}</span></div>
        <div class="cost-row"><span>Gastos de gestión (IVA incl.)</span><b style="color:var(--ink)">${eur(D.buyerFee)}</b></div>
        <div class="cost-row"><span>${I.truck}Envío</span><span>Se calcula al pagar</span></div>
      </div>
      <div class="banner">${I.leaf} Con esta compra, +1 hoja para tu árbol</div>
      <div class="action-bar">
        ${sold ? `<button class="btn" disabled>Ya es tuyo</button>` : mine ? `<button class="btn" disabled>Es tu publicación</button>` :
          `<button class="btn" data-action="buy" data-id="${b.id}">Comprar · ${eur(total)} + envío</button>`}
        <div class="fine">${I.lock} Pago con Stripe: Segunda Hoja no guarda tu tarjeta</div>
      </div>`;
  }

  function Bought(id) {
    const b = findBook(id);
    app.classList.add("hide-tabbar");
    return `<div class="success">
      ${treeSVG(state.leaves, { animateLast: true })}
      <h1 class="h-title">¡Tu árbol ha crecido!</h1>
      <p>${b ? `«${esc(b.title)}» empieza su segunda vida contigo.` : ""} Ya tienes ${state.leaves} hojas. ${b ? `${esc(b.seller)} recibirá el aviso para enviarlo.` : ""}</p>
      <div class="stack"><a class="btn" href="#/arbol">Ver mi árbol</a><a class="btn ghost" href="#/explorar">Seguir explorando</a></div>
      <p class="small" style="margin-top:18px">Simulación: no se ha hecho ningún cobro.</p></div>`;
  }

  // Publicar
  const draft = { isbn: "", found: null, manual: false, title: "", author: "", genre: "Novela", condition: "Muy bueno", price: 6, photos: [] };
  function Publish() {
    app.classList.add("hide-tabbar");
    const book = draft.found || (draft.manual ? { title: draft.title, author: draft.author, genre: draft.genre } : null);
    return `
      <div class="topbar"><a class="icon-btn" href="#/" aria-label="Cerrar">${I.close}</a><h1>Publicar un libro</h1>
        <span class="badge-time">${I.clock} &lt; 2 min</span></div>
      <section class="scanner" aria-label="Lector de ISBN">
        <div class="frame"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
          <div class="barcode"><div class="bars"></div><div class="digits">978 84 · · · · · · · ·</div></div><div class="scanline"></div></div>
        <p>Apunta al código de barras (ISBN)</p>
        <form class="isbn-row" data-form="isbn"><input name="isbn" inputmode="numeric" placeholder="Escribe el ISBN" value="${esc(draft.isbn)}" aria-label="ISBN"><button>Buscar</button></form>
      </section>
      <div class="alt-row"><span>¿No tiene código?</span><button type="button" data-action="manual">Búscalo por título</button></div>
      <div id="found">${foundBlock(book)}</div>
      <div class="field"><div class="label">¿En qué estado está?</div>
        <div class="chips">${D.conditions.map(c => `<button class="chip" type="button" data-cond="${c}" aria-pressed="${draft.condition === c}">${c}</button>`).join("")}</div></div>
      <div class="field"><div class="label"><span>Fotos del libro</span><span class="muted" style="font-weight:400">${draft.photos.length} de 3</span></div>
        <div class="photos">${draft.photos.map(src => `<div class="photo"><img src="${src}" alt="Foto del libro"></div>`).join("")}
          ${draft.photos.length < 3 ? `<label class="photo add" aria-label="Añadir foto">${I.plus}<input type="file" accept="image/*" data-action="photo"></label>` : ""}</div></div>
      <div class="field"><label for="price">Precio</label>
        <div class="price-input"><input id="price" type="number" min="1" max="200" step="0.5" value="${draft.price}" data-action="price" aria-describedby="payout"><span class="eur">€</span><span class="hint">Tú pones el precio</span></div>
        <div class="payout" id="payout">${payoutBlock()}</div></div>
      <div class="action-bar">
        <button class="btn" data-action="publish" ${book && book.title ? "" : "disabled"}>Publicar</button>
        <div class="fine">${I.leaf.replace("<svg", '<svg style="width:16px;height:16px"')} Cuando se venda, +1 hoja para tu árbol</div>
      </div>`;
  }
  function foundBlock(book) {
    if (draft.manual && !draft.found) {
      return `<div class="card manual">
        <input class="text-input" data-draft="title" placeholder="Título" value="${esc(draft.title)}" aria-label="Título">
        <input class="text-input" data-draft="author" placeholder="Autor" value="${esc(draft.author)}" aria-label="Autor">
        <select class="text-input" data-draft="genre" aria-label="Género">${D.genres.map(g => `<option ${draft.genre === g ? "selected" : ""}>${g}</option>`).join("")}</select></div>`;
    }
    if (!book) return "";
    return `<div class="card found"><div class="cover" style="--c:#b5752b"></div><div>
      <div class="ok">${I.check} Encontrado por ISBN</div><h3>${esc(book.title)}</h3><div class="muted">${esc(book.author)} · ${esc(book.genre)}</div></div></div>`;
  }
  function payoutBlock() {
    const fee = round2(draft.price * D.sellerCommission * (1 + D.vat));
    return `<div><span>Comisión de Segunda Hoja (10 % + IVA)</span><span>−${eur(fee)}</span></div>
      <div><span>Recibes</span><span class="net">${eur(Math.max(0, round2(draft.price - fee)))}</span></div>`;
  }
  function Published(id) {
    const b = findBook(id);
    app.classList.add("hide-tabbar");
    return `<div class="success">
      <div style="width:150px;margin:0 auto">${b ? cover(b) : ""}</div>
      <h1 class="h-title">Libro publicado</h1>
      <p>«${esc(b?.title)}» ya aparece en el catálogo de la UC3M. Cuando se venda, tu árbol ganará una hoja.</p>
      <div class="stack"><a class="btn" href="#/libro/${esc(id)}">Ver mi anuncio</a><a class="btn ghost" href="#/publicar">Publicar otro</a></div></div>`;
  }

  function Tree() {
    const bought = state.purchases.map(p => findBook(p.id)).filter(Boolean);
    return `<h1 class="h-title" style="margin:8px 0 16px">Mi árbol</h1>
      ${treeCard({ link: false })}
      <div class="card" style="margin-top:16px"><div class="community" style="border:0;margin:0;padding:0">${I.tree} Árbol común de la UC3M · ${num(D.communityLeaves + state.leaves - D.initialLeaves)} hojas</div>
        <p class="muted small" style="margin:8px 0 0">Cada libro que se compra o se vende en el campus suma una hoja al árbol común.</p></div>
      <h2 class="h-section" style="margin:24px 0 8px">Tus hojas recientes</h2>
      <div class="card">${bought.length ? `<ul class="list">${bought.map(b => `<li>${cover(b)}<div class="meta"><b>${esc(b.title)}</b><span class="muted small">Comprado · +1 hoja</span></div></li>`).join("")}</ul>`
        : `<p class="muted" style="margin:0">Aún no has comprado nada en esta sesión. <a class="link" href="#/explorar">Explora el catálogo</a> y verás crecer tu árbol.</p>`}</div>`;
  }

  function Profile() {
    return `<h1 class="h-title" style="margin:8px 0 16px">Perfil</h1>
      <div class="card seller"><span class="avatar">${esc(D.user.name[0])}</span><div><b style="font-size:18px">${esc(D.user.name)}</b><div class="muted">Estudiante · ${esc(D.user.campus)}</div></div></div>
      <h2 class="h-section" style="margin:24px 0 8px">Mis anuncios</h2>
      <div class="card">${state.published.length ? `<ul class="list">${state.published.map(b => `<li>${cover(b)}<div class="meta"><b>${esc(b.title)}</b><span class="muted small">${eur(b.price)} · ${esc(b.condition)}</span></div><a class="link" href="#/libro/${b.id}">Ver</a></li>`).join("")}</ul>`
        : `<p class="muted" style="margin:0">No tienes libros publicados. <a class="link" href="#/publicar">Publica el primero</a>.</p>`}</div>
      <div style="margin-top:24px"><button class="btn ghost" data-action="reset">Reiniciar la demo</button></div>
      <p class="muted small" style="text-align:center;margin-top:12px">Versión básica · simulación del Reto 2 (DPII · UC3M)</p>`;
  }

  function NotFound() {
    return `<div class="success"><h1 class="h-title">No encontramos esa página</h1><p>Puede que el libro ya se haya vendido.</p><div class="stack"><a class="btn" href="#/">Volver al inicio</a></div></div>`;
  }

  // ---------- Router ----------
  const routes = [
    [/^\/$/, () => ["inicio", Home()]],
    [/^\/explorar$/, (m, p) => ["explorar", Explore(p)]],
    [/^\/libro\/([\w-]+)$/, m => ["explorar", Book(m[1])]],
    [/^\/comprado\/([\w-]+)$/, m => ["arbol", Bought(m[1])]],
    [/^\/publicar$/, () => ["publicar", Publish()]],
    [/^\/publicado\/([\w-]+)$/, m => ["publicar", Published(m[1])]],
    [/^\/arbol$/, () => ["arbol", Tree()]],
    [/^\/perfil$/, () => ["perfil", Profile()]]
  ];
  function render() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = raw.split("?");
    const params = new URLSearchParams(qs || "");
    app.classList.remove("hide-tabbar");
    let tab = "", html = NotFound();
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) { [tab, html] = fn(m, params); break; }
    }
    view.innerHTML = html;
    view.classList.toggle("no-tabbar", app.classList.contains("hide-tabbar"));
    document.querySelectorAll(".tabbar a").forEach(a => a.classList.toggle("active", a.dataset.tab === tab));
    if (path === "/explorar") renderResults();
    window.scrollTo(0, 0);
  }

  // ---------- Eventos ----------
  document.addEventListener("submit", e => {
    const f = e.target.dataset.form;
    if (!f) return;
    e.preventDefault();
    if (f === "home-search") {
      const q = e.target.q.value.trim();
      location.hash = q ? `#/explorar?q=${encodeURIComponent(q)}` : "#/explorar";
    } else if (f === "explore-search") {
      e.target.q.blur();
    } else if (f === "isbn") {
      const isbn = e.target.isbn.value.replace(/[^0-9Xx]/g, "");
      draft.isbn = isbn;
      const hit = D.isbnCatalog[isbn] || (() => { const b = D.books.find(x => x.isbn === isbn); return b && { title: b.title, author: b.author, genre: b.genre }; })();
      if (hit) { draft.found = hit; draft.manual = false; toast("Libro encontrado"); }
      else { draft.found = null; draft.manual = true; toast("No lo encontramos: rellena título y autor"); }
      render();
    }
  });

  document.addEventListener("input", e => {
    const t = e.target;
    if (t.closest("[data-form='explore-search']")) {
      filters.q = t.value;
      t.closest(".search").classList.toggle("active", !!t.value);
      renderResults();
    } else if (t.dataset.action === "price") {
      draft.price = Math.max(0, parseFloat(t.value) || 0);
      document.getElementById("payout").innerHTML = payoutBlock();
    } else if (t.dataset.draft) {
      draft[t.dataset.draft] = t.value;
      const btn = document.querySelector("[data-action='publish']");
      if (btn) btn.disabled = !(draft.title.trim());
    }
  });

  document.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.action === "sort") { filters.sort = t.value; renderResults(); }
    if (t.dataset.draft === "genre") draft.genre = t.value;
    if (t.dataset.action === "photo" && t.files[0]) {
      const r = new FileReader();
      r.onload = () => { draft.photos.push(r.result); render(); };
      r.readAsDataURL(t.files[0]);
    }
  });

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-action], [data-filter], [data-cond]");
    if (!el) return;
    if (el.dataset.filter) {
      const key = el.dataset.filter;
      const val = key === "max" ? Number(el.dataset.value) : el.dataset.value;
      filters[key] = filters[key] === val ? null : val;
      document.querySelectorAll(`[data-filter='${key}']`).forEach(c => c.setAttribute("aria-pressed", String(filters[key] === (key === "max" ? Number(c.dataset.value) : c.dataset.value))));
      renderResults();
      return;
    }
    if (el.dataset.cond) {
      draft.condition = el.dataset.cond;
      document.querySelectorAll("[data-cond]").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.cond === draft.condition)));
      return;
    }
    switch (el.dataset.action) {
      case "back":
        if (history.length > 1) { e.preventDefault(); history.back(); }
        break;
      case "notify": toast("Sin notificaciones nuevas"); break;
      case "toggle-filters": filters.open = !filters.open; document.querySelector(".filters").classList.toggle("open", filters.open); el.setAttribute("aria-expanded", filters.open); break;
      case "clear-search": filters.q = ""; render(); break;
      case "reset-filters": Object.assign(filters, { q: "", genre: null, max: null, condition: null }); render(); break;
      case "share":
        if (navigator.share) navigator.share({ title: document.title, url: location.href }).catch(() => {});
        else navigator.clipboard?.writeText(location.href).then(() => toast("Enlace copiado"), () => toast("No se pudo copiar"));
        break;
      case "buy":
        state.purchases.push({ id: el.dataset.id, at: Date.now() });
        addLeaf();
        location.hash = `#/comprado/${el.dataset.id}`;
        break;
      case "manual": draft.manual = true; draft.found = null; render(); break;
      case "publish": {
        const src = draft.found || { title: draft.title.trim(), author: draft.author.trim() || "Autor desconocido", genre: draft.genre };
        if (!src.title || draft.price <= 0) { toast("Falta el título o el precio"); return; }
        const id = `${slug(src.title)}-${Date.now().toString(36)}`;
        state.published.unshift({ id, ...src, isbn: draft.isbn, price: round2(draft.price), condition: draft.condition, note: "", color: palette[state.published.length % palette.length], seller: D.user.name, sellerSales: 0, campus: D.user.campus, daysAgo: 0 });
        save();
        Object.assign(draft, { isbn: "", found: null, manual: false, title: "", author: "", condition: "Muy bueno", price: 6, photos: [] });
        location.hash = `#/publicado/${id}`;
        break;
      }
      case "reset":
        state = defaultState(); save(); toast("Demo reiniciada"); render(); break;
    }
  });

  window.addEventListener("hashchange", render);
  render();
})();
