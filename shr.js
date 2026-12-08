/* Shadowhunters Rebirth - skin e script (shrgdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Motore derivato da quello di Spyiconic, Incantatio, Excelsior e Oltre la Foschia, con identita' e funzioni
   nuove per un GDR nel Mondo delle Ombre: New York, 2027. Sistema: Forgiati nel Fuoco Celeste (casalingo,
   da Blades in the Dark). */
try {
  var tcL = localStorage;
  Object.keys(tcL).forEach(function (k) {
    if (k.indexOf("wg-sheets4") === 0 || k.indexOf("inc:wg-sheets4") === 0) {
      var x = JSON.parse(tcL.getItem(k) || "null");
      if (x && x.m && !Object.keys(x.m).length && Date.now() - x.t > 10000) tcL.removeItem(k);
    }
  });
} catch (e) {}
function olfEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
/* ForumFree qui lascia i codici BBCode come testo: li trasformiamo noi, solo i piu' comuni e
   in modo sicuro (indirizzi solo http/https, colori e misure controllati). Gira prima del motore. */
function incBB(root) {
  var cells = (root || document).querySelectorAll("li.post table.color td, .post table.color td, .olf-iris-in, .tag_box .text");
  function safe(u) {
    u = String(u || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u.replace(/&/g, "&amp;").replace(/"/g, "&quot;") : "";
  }
  var SZ = [0, 0.75, 0.85, 1, 1.2, 1.45, 1.8, 2.2];
  Array.prototype.forEach.call(cells, function (c) {
    if (c.getAttribute("data-bb")) return;
    c.setAttribute("data-bb", "1");
    var h = c.innerHTML;
    if (h.indexOf("[") < 0 || !/\[\/?(b|i|u|s|center|color|size|url|img|right|justify|font|quote)\b/i.test(h)) return;
    var prev, n = 0;
    do {
      prev = h;
      h = h
        .replace(/\[(b|i|u|s)\]([\s\S]*?)\[\/\1\]/gi, function (m, t, x) {
          t = t.toLowerCase();
          return "<" + t + ">" + x + "</" + t + ">";
        })
        .replace(/\[(center|right|justify)\]([\s\S]*?)\[\/\1\]/gi, function (m, a, x) {
          return '<div style="text-align:' + a.toLowerCase() + '">' + x + "</div>";
        })
        .replace(/\[color=["']?([#a-z0-9]{3,20})["']?\]([\s\S]*?)\[\/color\]/gi, '<span style="color:$1">$2</span>')
        .replace(/\[size=["']?([1-7])["']?\]([\s\S]*?)\[\/size\]/gi, function (m, z, x) {
          return '<span style="font-size:' + SZ[+z] + 'em">' + x + "</span>";
        })
        .replace(/\[url=["']?([^\]"']+)["']?\]([\s\S]*?)\[\/url\]/gi, function (m, u, x) {
          u = safe(u);
          return u ? '<a href="' + u + '" target="_blank" rel="noopener">' + x + "</a>" : x;
        })
        .replace(/\[url\]([\s\S]*?)\[\/url\]/gi, function (m, u) {
          var v = safe(u);
          return v ? '<a href="' + v + '" target="_blank" rel="noopener">' + v + "</a>" : m;
        })
        .replace(/\[img\]([\s\S]*?)\[\/img\]/gi, function (m, u) {
          u = safe(u);
          return u ? '<img src="' + u + '" alt="" loading="lazy" style="max-width:100%">' : m;
        });
    } while (h !== prev && ++n < 5);
    if (h !== c.innerHTML) c.innerHTML = h;
  });
}
window.incBB = incBB;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { incBB(); });
else incBB();
/* il rango: dal campo "Rango" (1-5 oppure il nome del rango) */
var INC_ORD = ["", "Novizio", "Iniziato", "Veterano", "Maestro", "Leggenda"];
function incLevelTier(l) {
  l = parseInt(l, 10);
  if (!l) return "";
  return INC_ORD[Math.max(1, Math.min(5, l))];
}
function incYear(c) {
  c = c || {};
  var a = String(c.anno || "").trim();
  if (!a) return "";
  var n = parseInt(a, 10);
  if (n >= 1 && n <= 5 && /^\s*[0-9]+\s*$/.test(a)) return INC_ORD[n];
  return a.charAt(0).toUpperCase() + a.slice(1);
}
window.incYear = incYear;
window.incLevelTier = incLevelTier;
/* la razza: Nephilim, Stregone, Vampiro, Licantropo, Fata, Mondano con la Vista */
var SHR_RAZZE = [
  ["nephilim", "Nephilim", /nephil|shadowhunt|cacciator|angel/, "Bruciatura", "Rune"],
  ["stregone", "Stregone", /stregon|strega|warlock/, "Esaurimento", "Incantesimi"],
  ["vampiro", "Vampiro", /vampir|figli[oa] della notte|non mort/, "Sete", "Doni"],
  ["licantropo", "Licantropo", /licantrop|lupo mannar|mannar|figli[oa] della luna|werewolf/, "Luna", "Doni"],
  ["fata", "Fata", /fata|fate|fatat|seelie|unseelie|fae|folletto|ninf|driad|kelpie|pooka/, "Vincolo", "Doni"],
  ["mondano", "Mondano", /mondan|umano|veggent|vista|mundane/, "Velo", "Doni"],
];
function shrRace(c) {
  c = c || {};
  var s = String(c.razza || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  for (var i = 0; i < SHR_RAZZE.length; i++) if (SHR_RAZZE[i][2].test(s)) return { k: SHR_RAZZE[i][0], n: SHR_RAZZE[i][1], track: SHR_RAZZE[i][3], gift: SHR_RAZZE[i][4], raw: c.razza };
  /* senza razza: la si ricava dalla vocazione */
  var v = String(c.villaggio || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  if (/lama|runist|segugi/.test(v)) return { k: "nephilim", n: "Nephilim", track: "Bruciatura", gift: "Rune" };
  for (var j = 1; j < SHR_RAZZE.length; j++) if (SHR_RAZZE[j][2].test(v)) return { k: SHR_RAZZE[j][0], n: SHR_RAZZE[j][1], track: SHR_RAZZE[j][3], gift: SHR_RAZZE[j][4] };
  return s ? { k: "altro", n: c.razza.charAt(0).toUpperCase() + c.razza.slice(1), track: "Retaggio", gift: "Doni" } : null;
}
window.shrRace = shrRace;
/* sottotitolo: "“Soprannome” · Vocazione · Famiglia" */
function olfSub(c, v) {
  c = c || {};
  v = v || {};
  var out = [];
  if (c.alias) out.push("“" + c.alias + "”");
  var g = v.n ? v.name : c.villaggio || "";
  if (g) out.push(g);
  if (c.casata) out.push(c.casata);
  return out.slice(0, 3).join(" · ");
}
window.olfSub = olfSub;
/* da che parte sta: Nephilim, Nascosto o Mondano (il cartellino colorato) */
function excSide(c) {
  var r = shrRace(c);
  if (!r) return null;
  if (r.k === "nephilim") return { k: "neph", n: r.raw ? String(r.raw).charAt(0).toUpperCase() + String(r.raw).slice(1) : "Nephilim" };
  if (r.k === "mondano") return { k: "mund", n: r.raw ? String(r.raw).charAt(0).toUpperCase() + String(r.raw).slice(1) : "Mondano con la Vista" };
  return { k: "down " + "is-" + r.k, n: r.raw ? String(r.raw).charAt(0).toUpperCase() + String(r.raw).slice(1) : r.n };
}
window.excSide = excSide;
window.incRole = excSide;
/* cartellini sotto il nome: razza, rango e parabatai */
function olfChips(c) {
  c = c || {};
  var s = excSide(c),
    a = [incYear(c), c.stilem ? "parabatai di " + c.stilem : ""].filter(Boolean);
  if (!s && !a.length) return "";
  return (
    '<div class="olf-chips">' +
    (s ? '<span class="ex-al is-' + s.k + '">' + olfEsc(s.n) + "</span>" : "") +
    a
      .map(function (x) {
        return "<span>" + olfEsc(x) + "</span>";
      })
      .join("") +
    "</div>"
  );
}
function glyphOf(v) {
  return window.OLF_GLYPH ? window.OLF_GLYPH(v) : (v && v.kanji) || "";
}
function tcGroup(u, fb) {
  var g = (u && u.group) || {};
  if (/admin|founder/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Amministrazione";
  if (/moderat/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Moderazione";
  return (+g.id && g.name) || fb || "";
}
/* foto da Unsplash (licenza Unsplash): il colore lo regola la skin */
function olfPhoto(id, w) {
  return id ? "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=62&auto=format&fit=crop" : "";
}
var tcPhoto = olfPhoto;
var WG_CONFIG = {
  fullBar: true,
  bark: false,
  partners: [],
  title: "Shadowhunters Rebirth",
  absenceTopic: "",
  minChars: 0,
  tagline: "New York · 2027 · Il Mondo delle Ombre",
  banner: "",
  banners: [],
  nav: [
    { label: "Il Codice", href: "/?f=65123446", icon: "book" },
    { label: "Il Registro", href: "/?f=65123447", icon: "scroll" },
  ],
  railLogo: "",
  rail: [
    { group: "Shadowhunters Rebirth" },
    { label: "Home", href: "/", icon: "home" },
    { label: "Bacheca", href: "/?f=65118155", icon: "bell" },
    { label: "Il Codice", href: "/?f=65123446", icon: "book" },
    { label: "Il Registro", href: "/?f=65123447", icon: "scroll" },
    { group: "Il gioco" },
    { label: "Personaggi", href: "/?act=Members", icon: "users" },
    { label: "Prestavolti", href: "/?f=65123450", icon: "mask" },
    { label: "Richieste e legami", href: "/?f=65123451", icon: "tag" },
    { group: "Archivi" },
    { label: "L'Archivio", href: "/?f=65123465", icon: "archive" },
    { label: "Chiacchiere", href: "/?f=65123463", icon: "star" },
  ],
  icons: {
    quill: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    banner: "M6 3v18M6 4h12l-3 4 3 4H6",
    mask: "M2 9c3-2 6-2 10 0 4-2 7-2 10 0-.5 4-2.5 7-5 7-2 0-3-2-5-2s-3 2-5 2c-2.5 0-4.5-3-5-7zM7.5 11h.01M16.5 11h.01",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    flame: "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
    horn: "M3 10v4h3l7 5V5L6 10zM16 8.5a5 5 0 0 1 0 7M19 6a8 8 0 0 1 0 12",
    poll: "M5 20V11M12 20V4M19 20v-6",
    move: "M5 12h14M13 6l6 6-6 6",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    mark: "M6 3h12v18l-6-5-6 5z",
    close: "M6 6l12 12M18 6L6 18",
    down: "M6 9l6 6 6-6",
    blade: "M12 2l2 3v11h-4V5zM7 16h10M12 16v6",
    stele: "M15 3l6 6L10 20l-6 1 1-6zM13 5l6 6",
    rune: "M20 34V14M20 14c-6-4-12-2-14 4M20 14c6-4 12-2 14 4M12 26c4-2 12-2 16 0M16 8c2-3 6-3 8 0",
    portal: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7c3 0 5 2 5 5s-2 5-5 5-4-2-4-4 1.5-3 3-3 2 1 2 2",
    witch: "M12 3l3 5-3 13-3-13zM9 8h6",
  },
  hiddenSections: [],
  stripCategories: [],
  housesPage: "",
  gameCategories: ["New York", "Il Mondo delle Ombre"],
  realmCategories: [],
  guideCategory: "",
  avatars: true,
  kingdoms: {},
  groups: {
    Amministratore: { acc: "#D4253F", motto: "Il Conclave", icon: "crown" },
    Moderatore: { acc: "#D4253F", motto: "Il Conclave", icon: "help" },
    Staff: { acc: "#D4253F", motto: "Il Conclave", icon: "crown" },
    Players: { acc: "#C9A46A", motto: "In servizio", icon: "users" },
    Readers: { acc: "#8D8178", motto: "Osservatori", icon: "eye" },
  },
  registryTopic: "",
  forumId: "1090160",
  doneSection: "65123465",
  sheetSections: ["65123448", "65123449"],
  /* quanti personaggi puo' avere un account (schede approvate e in revisione) */
  pgLimit: 6,
  turnSections: [
    "65123452", "65123453", "65123454", "65123455", "65123456", "65123457",
    "65123458", "65123459", "65123460", "65123461", "65123462",
  ],
  hiddenUsers: [],
  credits: [
    ["Skin e codice", "Skylark"],
    ["Ambientazione", "Shadowhunters Rebirth: New York nel 2027, un&rsquo;ambientazione originale nel Mondo delle Ombre di Cassandra Clare, con personaggi originali"],
    ["Sistema di gioco", "Forgiati nel Fuoco Celeste, regolamento casalingo basato su Blades in the Dark (One Seven Design, John Harper), usato secondo la licenza Creative Commons Attribuzione 3.0"],
    ["Fotografie", "Unsplash"],
    ["Caratteri", "Cinzel, Cormorant Garamond, Spectral e Jost (Google Fonts)"],
    ["Piattaforma", "ForumFree"],
  ],
  /* gruppi di sezioni: sottotitolo e numero */
  catInfo: {
    "il santuario": ["Dove anche i Nascosti sono al sicuro", "I"],
    "gli archivi": ["Schede, volti e legami", "II"],
    "new york": ["La città che non dorme, e non vede", "III"],
    "il mondo delle ombre": ["Oltre il Velo, oltre l’oceano", "IV"],
    "fuori dal glamour": ["Fuori gioco: senza rune e senza maschere", "V"],
  },
  /* sezioni: foto (Unsplash) e una battuta */
  sections: {
    f65118155: { img: olfPhoto("1660985759158-76fc3fbc296f"), quote: "Annunci, eventi e assenze. Il Conclave legge tutto, anche quello che cancelli." },
    f65118156: { img: olfPhoto("1536060311845-1278df8e1010"), quote: "Accendi una candela e dicci chi sei. Il sangue, per ora, resta tuo." },
    f65118157: { img: olfPhoto("1529908537380-8f8999f17a39"), quote: "Accordi tra forum amici: firmati con l’inchiostro, non con il sangue." },
    f65123446: { img: olfPhoto("1603135732005-33be5acd8f92"), quote: "Prima della prima ronda, si legge il Codice. Tutto." },
    f65123447: { img: olfPhoto("1759968642392-8a6921fb7018"), quote: "Ogni nome nel Registro è stato scritto con una stele." },
    f65123448: { img: olfPhoto("1784232816038-2b5e3457fa81"), quote: "Sigillo concesso: il Conclave sa che esisti." },
    f65123449: { img: olfPhoto("1780536891022-2f37d7069856"), quote: "In attesa del sigillo. L’inchiostro è ancora fresco." },
    f65123450: { img: olfPhoto("1528569937393-ee892b976859"), quote: "Un volto per ogni nome. Alcuni ne hanno due, sotto il glamour." },
    f65123451: { img: olfPhoto("1447069387593-a5de0862481e"), quote: "Parabatai, rivali, amori proibiti: certi legami sono rune." },
    f65123452: { img: olfPhoto("1699830506478-af7b3f5e6cc9"), quote: "Per i Mondani è una chiesa in rovina. Per te è casa." },
    f65123453: { img: olfPhoto("1583602851782-3a2793fd980c"), quote: "Otto milioni di persone, e nessuna guarda in alto." },
    f65123454: { img: olfPhoto("1675814302807-8bf779de7757"), quote: "Dall’altra parte del ponte, la magia paga l’affitto." },
    f65123455: { img: olfPhoto("1775996960128-f54dee07196a"), quote: "Quando passa il treno, nessuno sente gli ululati." },
    f65123456: { img: olfPhoto("1741123197082-05451cf67156"), quote: "Tutto ha un prezzo. Qui, anche i ricordi." },
    f65123457: { img: olfPhoto("1599654277530-dc9af3c1df63"), quote: "Sotto l’asfalto corrono i treni, e qualcos’altro." },
    f65123458: { img: olfPhoto("1745180390336-4a6ed24abd0d"), quote: "Le torri antidemoni brillano ancora. Quasi tutte." },
    f65123459: { img: olfPhoto("1728538515520-374c52cf0ea9"), quote: "Non mangiare niente. Non promettere niente. Non dire il tuo nome." },
    f65123460: { img: olfPhoto("1535976082000-c88417f678f4"), quote: "Ogni Istituto ha una ronda, e ogni ronda una storia." },
    f65123461: { img: olfPhoto("1487174244970-cd18784bb4a4"), quote: "Si entra con lo staff. Si esce, se si esce, diversi." },
    f65123462: { img: olfPhoto("1453828423292-392a660a502f"), quote: "Ricordi, sogni e notti che qualcuno vorrebbe dimenticare." },
    f65123463: { img: olfPhoto("1636400397470-104101d3f4f4"), quote: "Fuori dal glamour: libri, serie, teorie e un tè caldo." },
    f65123464: { img: olfPhoto("1766805893482-b9ed25a43cfa"), quote: "Giochi, sondaggi e contest. Si vince anche senza rune." },
    f65123465: { img: olfPhoto("1722182877533-7378b60bf1e8"), quote: "Storie concluse, sugli scaffali della biblioteca dell’Istituto." },
  },
};
(function (c) {
  var b = c.banners || [];
  if (!c.banner && b.length) c.banner = b[Math.floor(Math.random() * b.length)];
  if (/[?&]pag=/.test(document.URL)) document.documentElement.classList.add("wg-custom-page");
})(window.WG_CONFIG);
(function () {
  "use strict";
  var AMP = "&";
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  /* le Vocazioni di Forgiati nel Fuoco Celeste (campo "Vocazione"): chi sei nel Mondo delle Ombre.
     Tre per i Nephilim, una per ogni popolo dei Nascosti e una per i Mondani con la Vista.
     sp = razza, kanji = iniziale, svg = simbolo originale disegnato in codice, c = colore */
  var LC = "";
  function god(k, n, rn, name, land, c, re, svg, sp) {
    return { k: k, n: n, re: re, name: name, land: land, kanji: rn, c: c, f: LC, svg: svg, sp: sp };
  }
  var VILL = [
    god("lama", 1, "L", "Lama Angelica", "La spada: in prima linea contro i demoni, lame serafiche e protezione", "#D4253F", /lama|guerrier|spada|serafic/, '<path d="M12 2.5l2 3v10h-4v-10z"/><path d="M7 15.5h10M12 15.5v6M10 21.5h4"/>', "nephilim"),
    god("runista", 2, "R", "Runista", "La stele: rune, studio e il Libro Grigio", "#D6A44E", /runist|stele|studios|libro grigio|erudit/, '<path d="M15.5 3l5.5 5.5-10 10-5.5 1.5 1.5-5.5z"/><path d="M13.5 5l5.5 5.5"/><path d="M3 21c2-.5 3.5-1.5 4-3"/>', "nephilim"),
    god("segugio", 3, "S", "Segugio", "La traccia: caccia, tetti, archi e la Vista allenata", "#A9B6C4", /segugi|cacciat|traccia|esplorat|arcier/, '<path d="M4 20 20 4"/><path d="M14 4h6v6"/><path d="M4 15l5 5M6.5 12.5l5 5"/>', "nephilim"),
    god("stregone", 4, "S", "Stregone", "La magia: portali, incantesimi e secoli di memoria", "#9A6BFF", /stregon|strega|warlock|magia/, '<path d="M12 2.5c1.2 4 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.6-4.4 2.7-5.4 0 2.2 1 3.3 2.3 3.3 0-3.2-1-5.8.5-8.4z"/><path d="M19 3v3M17.5 4.5h3"/>', "stregone"),
    god("vampiro", 5, "V", "Figlio della Notte", "Il sangue: velocità, fascino e l’eternità del clan", "#C43F6E", /vampir|figli[oa] della notte|non mort|clan/, '<path d="M2.5 7.5c2 .8 3.2 2.6 3.4 4.8 1-.9 2.6-1 3.8 0 .2-2 1-3.2 2.3-3.2s2.1 1.2 2.3 3.2c1.2-1 2.8-.9 3.8 0 .2-2.2 1.4-4 3.4-4.8-.8 5.2-4.4 8.6-9.5 10.5C6.9 16.1 3.3 12.7 2.5 7.5z"/><path d="M10.5 15.5l.5 2M13.5 15.5l-.5 2"/>', "vampiro"),
    god("licantropo", 6, "L", "Figlio della Luna", "Il branco: istinto, forza e la luna piena", "#D58C3E", /licantrop|lupo|mannar|figli[oa] della luna|branco/, '<path d="M6.5 3.5c1.4 6 .6 11.5-2.5 16.5M12 2.5c1.2 7 .4 12.5-2 18.5M17.5 3.5c1.2 6 1 11.5-1.5 16"/>', "licantropo"),
    god("fata", 7, "F", "Popolo Fatato", "Le Corti: glamour, promesse e verità che pungono", "#62B482", /fata|fate|fatat|seelie|unseelie|fae|folletto/, '<path d="M12 21V10"/><path d="M12 10C9.5 4 3 4.5 3 9.5c0 4 5 5 9 2.5M12 10c2.5-6 9-5.5 9-.5 0 4-5 5-9 2.5"/><path d="M12 13c-2 2-5 3-6 6M12 13c2 2 5 3 6 6"/>', "fata"),
    god("veggente", 8, "V", "Veggente", "La Vista: un Mondano che ha visto troppo, e non dimentica", "#86B6DC", /veggent|mondan|vista|testimon|umano/, '<path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/><path d="M12 2v2M5 4l1.2 1.6M19 4l-1.2 1.6"/>', "mondano"),
  ];
  var NUKE = { k: "altro", name: "Fuori dal Codice", land: "Contatti, Nascosti e Mondani senza vocazione", kanji: "✦", c: "#B9A99A", sp: "altro", svg: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>' };
  var NONE = { k: "none", name: "", land: "", kanji: "✦", c: "#D4253F", sp: "", svg: '<path d="M12 21V9.5"/><path d="M12 9.5C9 7 5 8 4 11.5M12 9.5c3-2.5 7-1.5 8 2"/><path d="M8 16c2.5-1.2 5.5-1.2 8 0M10 5c1-1.6 3-1.6 4 0"/>' };
  /* le razze: il colore e il nome per il censimento in homepage */
  window.SHR_POPOLI = [
    ["nephilim", "Nephilim", "Il sangue dell’Angelo", "#D4253F"],
    ["stregone", "Stregoni", "I figli di Lilith", "#9A6BFF"],
    ["vampiro", "Vampiri", "I Figli della Notte", "#C43F6E"],
    ["licantropo", "Licantropi", "I Figli della Luna", "#D58C3E"],
    ["fata", "Fate", "Il Popolo Fatato", "#62B482"],
    ["mondano", "Mondani", "Con la Vista", "#86B6DC"],
  ];
  /* i talenti: sei per vocazione. Nella scheda basta scrivere il nome,
     la skin aggiunge effetto, frequenza e colore. u = quando si usa */
  window.SPY_TALENTI = window.SHR_TALENTI = {
    lama: [
      ["Lama serafica", "sempre", "Contro i demoni le tue lame angeliche colpiscono con un livello di effetto in più."],
      ["Sangue freddo", "resistere", "Un dado in più quando resisti a paura, dolore, veleno demoniaco e possessione."],
      ["Prima linea", "scena", "Prendi un colpo al posto di un alleato: resisti con un dado in più e lui resta in piedi."],
      ["Danza delle armi", "scena", "Cambi arma a metà azione senza perdere tempo: affronti un nemico in più nello stesso tiro."],
      ["Furia del Conclave", "ronda", "Una volta per ronda ti spingi oltre senza pagare Sforzo."],
      ["Cicatrici d’onore", "sempre", "Hai una casella di Sforzo in più: arrivi a 10 invece che a 9."],
    ],
    runista: [
      ["Mano ferma", "sempre", "Quando tracci una runa prendi sempre una sola Bruciatura, anche per le rune maggiori."],
      ["Rune nuove", "ronda", "Una volta per ronda tracci una runa che nessuno ha mai visto: tu dici cosa fa, lo staff fissa il prezzo."],
      ["Biblioteca vivente", "scena", "Fai una domanda allo staff sul Mondo delle Ombre: la risposta è vera, anche se incompleta."],
      ["Stele condivisa", "scena", "Tracci una runa su un alleato: il suo prossimo tiro ha un dado in più, e la Bruciatura la prendi tu."],
      ["Runa di guardia", "ronda", "Proteggi un luogo con una runa: chiunque lo attraversi viene notato, Nascosti e demoni compresi."],
      ["Inchiostro e adamas", "tra le ronde", "Forgi o ripari un oggetto runico (una stele, una lama, una lente) per te o per un alleato."],
    ],
    segugio: [
      ["Sulle tracce", "sempre", "Con una runa di ricerca e un oggetto personale trovi chiunque, ovunque sia in città."],
      ["Occhi nel buio", "sempre", "Nessuna penalità al buio, nella nebbia o davanti a un glamour leggero."],
      ["Tiro impossibile", "scena", "Un dado in più quando colpisci a distanza un bersaglio che non ti ha ancora visto."],
      ["Imboscata", "ronda", "Una volta per ronda scegli tu il terreno dello scontro: il gruppo parte in posizione controllata."],
      ["Tetti di New York", "sempre", "Tra tetti, scale antincendio e gallerie sei più veloce di chiunque ti insegua."],
      ["Fiuto per l’Ombra", "scena", "Senti un demone prima che si mostri: lo staff ti dice dove si nasconde."],
    ],
    stregone: [
      ["Il marchio", "sempre", "Il tuo marchio demoniaco (occhi, corna, ali, pelle) si mostra quando vuoi: Comandare ha un dado in più."],
      ["Portale", "ronda", "Apri un portale verso un luogo che conosci: tu e fino a tre alleati arrivate subito. Prendi 2 Esaurimento."],
      ["Barriera", "scena", "Alzi uno scudo di magia: un alleato riduce un colpo come se portasse un’armatura."],
      ["Antico come la città", "sempre", "Hai conosciuto qualcuno in ogni secolo: chiedi allo staff un contatto del passato."],
      ["Il prezzo giusto", "tra le ronde", "Vendi un incantesimo: guadagni un favore da riscuotere con un Nephilim o con un Nascosto."],
      ["Fuoco stregato", "scena", "Una fiamma che non tocca gli innocenti: colpisci più nemici insieme, con un livello di effetto in più."],
    ],
    vampiro: [
      ["Velocità della notte", "sempre", "Al buio ti muovi più veloce di quanto un occhio umano possa seguire."],
      ["Fascino del sangue", "scena", "Guardando negli occhi un Mondano gli fai dimenticare l’ultima ora."],
      ["Non morto", "resistere", "Un dado in più quando resisti alle ferite. Il sole, però, non perdona."],
      ["Il clan", "ronda", "Chiami il tuo clan: due vampiri arrivano entro la scena, e vorranno qualcosa in cambio."],
      ["Memoria di secoli", "scena", "Hai visto la città cambiare: un dado in più quando Studi la storia di un luogo o di una famiglia."],
      ["Sete domata", "sempre", "Quando la Sete arriva a 4 resisti un’intera scena prima di cedere."],
    ],
    licantropo: [
      ["La bestia", "scena", "Ti trasformi a metà: artigli e zanne, un livello di effetto in più quando combatti."],
      ["Olfatto", "sempre", "Riconosci chiunque dall’odore e sai se ha mentito, avuto paura o sanguinato."],
      ["Il branco", "ronda", "Ululi e il branco risponde: due lupi arrivano entro la scena."],
      ["Guarigione rapida", "tra le ronde", "Ti riprendi dalle ferite in metà del tempo."],
      ["Fedeltà", "sempre", "Un dado in più quando proteggi qualcuno che consideri del tuo branco."],
      ["Luna piena", "resistere", "Quando la Luna arriva a 4 resti tu a scegliere contro chi si scatena la bestia."],
    ],
    fata: [
      ["Nessuna menzogna", "sempre", "Non puoi mentire, ma quando inganni dicendo la verità hai un dado in più."],
      ["Glamour fatato", "scena", "Cambi l’aspetto di te o di un luogo: chi non ha la Vista vede quello che vuoi tu."],
      ["Il vero nome", "ronda", "Scopri il vero nome di qualcuno: da quel momento non può mentirti."],
      ["Sentieri nascosti", "ronda", "Trovi una porta per il Regno Fatato in un parco, in uno specchio d’acqua o in un cerchio di funghi."],
      ["Ferro freddo", "resistere", "Conosci le tue debolezze: un dado in più per resistere a ferro, sale e frassino."],
      ["Debito", "tra le ronde", "Qualcuno ti deve un favore: riscuotilo per un aiuto, un’informazione o un oggetto."],
    ],
    veggente: [
      ["La Vista", "sempre", "Vedi attraverso ogni glamour comune: ti accorgi di quello che gli altri non vedono."],
      ["Nessuno ti nota", "scena", "Nephilim e Nascosti ti sottovalutano: un dado in più per passare inosservato."],
      ["Vita normale", "sempre", "Hai un lavoro, documenti e amici mondani: nel mondo di tutti i giorni ottieni ciò che serve."],
      ["Coraggio mondano", "resistere", "Un dado in più quando resisti alla paura: ormai hai visto di peggio."],
      ["Tecnologia", "scena", "Telefoni, telecamere, archivi: un dado in più quando Studi o Scruti con strumenti mondani."],
      ["Testimone della Notte", "ronda", "C’eri, la Notte delle Rune Spente: una volta per ronda ricordi un dettaglio che cambia la scena."],
    ],
  };
  window.SPY_TALENTO = window.SHR_TALENTO = function (name) {
    var n = String(name || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[’']/g, "'")
      .trim();
    var T = window.SHR_TALENTI,
      out = null;
    Object.keys(T).some(function (k) {
      return T[k].some(function (t) {
        var m = t[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'");
        if (m === n) {
          out = { n: t[0], u: t[1], e: t[2], a: k };
          return true;
        }
        return false;
      });
    });
    return out;
  };
  /* le rune: disegni originali (non quelli dei libri), su una griglia di 40x40.
     Nella scheda, il campo "Rune" elenca le rune che il personaggio usa di piu'. */
  var RUNE = {
    visione: ["Visione", "Vedere oltre il glamour e nel buio", "M8 25c5-10 19-13 24-3M14 30c2-5 8-7 12-3M20 6v9M15.5 10.5h9"],
    forza: ["Forza", "Colpire e sollevare oltre i limiti umani", "M10 33 20 6l10 27M13 22c4-2 10-2 14 0M20 22v12"],
    velocita: ["Velocità", "Muoversi più in fretta di quanto l'occhio segua", "M6 29c8-2 12-8 14-19M14 31c8-2 12-8 14-19M22 33c6-2 10-6 12-14"],
    silenzio: ["Silenzio", "Passi che non fanno rumore", "M8 11h24M12 11c0 9 4 13 8 13s8-4 8-13M20 24v10M16 34h8"],
    guarigione: ["Guarigione", "Chiudere le ferite, spegnere il dolore", "M20 4v32M9 12c7 3 15 3 22 0M9 28c7-3 15-3 22 0M14 20h12"],
    precisione: ["Precisione", "Non sbagliare il bersaglio", "M20 4v11M20 25v11M5 20h11M24 20h11M14 14l12 12"],
    coraggio: ["Coraggio", "Tenere la paura sotto la pelle", "M8 31C12 19 16 11 27 6M14 33c4-8 10-12 19-14M8 31h10"],
    equilibrio: ["Equilibrio", "Camminare sui cornicioni, cadere in piedi", "M6 14c6-6 22-6 28 0M6 26c6 6 22 6 28 0M20 5v30"],
    memoria: ["Memoria", "Ricordare ogni dettaglio, a lungo", "M12 5c11 2 15 9 8 15s-2 12 9 15M9 34c4-2 6-6 6-10"],
    ricerca: ["Ricerca", "Trovare qualcuno da un suo oggetto", "M20 5a8 8 0 1 1 0 16M20 21v13M14 30h12M13 9 8 4"],
    protezione: ["Protezione", "Proteggere un luogo o una persona", "M20 4l13 6v9c0 9-6 15-13 17-7-2-13-8-13-17v-9zM13 20c5 3 9 3 14 0"],
    glamour: ["Glamour", "Rendersi invisibili agli occhi dei Mondani", "M5 19c4-8 10-8 15 0s11 8 15 0M5 28c4-8 10-8 15 0s11 8 15 0M20 5v7"],
    legame: ["Legame", "Il giuramento dei parabatai", "M6 20c0-7 10-9 14 0s14 7 14 0-10-9-14 0-14 7-14 0zM20 6v6M20 28v6"],
    lutto: ["Lutto", "Ricordare chi non c'è più", "M20 5v30M12 13c5 4 11 4 16 0M15 24h10"],
    rinascita: ["Rinascita", "La runa apparsa dopo la Notte delle Rune Spente", "M20 35V14M20 14c-6-4-12-2-14 4M20 14c6-4 12-2 14 4M12 26c4-2 12-2 16 0M16 8c2-3 6-3 8 0"],
  };
  window.SHR_RUNE = RUNE;
  function runeKey(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/^runa (di |della |del |dell')?/, "")
      .replace(/[^a-z]/g, "");
  }
  window.SHR_RUNA = function (name, cls) {
    var k = runeKey(name),
      r = RUNE[k];
    if (!r)
      Object.keys(RUNE).some(function (x) {
        if (k && (x.indexOf(k) === 0 || k.indexOf(x) === 0)) {
          r = RUNE[x];
          return true;
        }
        return false;
      });
    var p = r ? r[2] : "M10 30 20 8l10 22M14 22h12M20 30v6";
    return '<svg class="shr-rune' + (cls ? " " + cls : "") + '" viewBox="0 0 40 40" aria-hidden="true"><path pathLength="1" d="' + p + '"/></svg>';
  };
  window.SHR_RUNA_INFO = function (name) {
    var k = runeKey(name);
    return RUNE[k] || null;
  };
  function glyph(v) {
    v = v || NONE;
    return v.svg
      ? '<svg class="olf-sym" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + v.svg + "</svg>"
      : v.kanji;
  }
  window.OLF_GODS = VILL;
  window.OLF_GLYPH = glyph;
  /* il sistema di gioco arriverà piu' avanti: per ora niente statistiche */
  var STATS = [];
  var CONDS = [];
  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function num(v) {
    var m = String(v || "")
      .replace(",", ".")
      .match(/[0-9]+([.][0-9]+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }
  function prof(mid) {
    return "/?act=Profile" + AMP + "MID=" + mid;
  }
  function villageOf(c) {
    c = c || {};
    var t = fold(c.villaggio),
      r = fold(c.regno);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(t)) return VILL[i];
    if (t) return NUKE;
    return null;
  }
  function crest(v, cls) {
    return '<span class="al-crest' + (cls ? " " + cls : "") + '" style="--vc:' + v.c + '"><i>' + glyph(v) + "</i></span>";
  }
  function ago(t) {
    if (!t) return "";
    var s = (Date.now() - t) / 1000;
    if (s < 3600) return s < 60 ? "adesso" : Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    if (s < 172800) return "ieri";
    if (s < 2592000) return Math.floor(s / 86400) + " giorni fa";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function dateIt(iso) {
    var t = Date.parse(iso);
    if (isNaN(t)) return "";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function maxOf(v) {
    var s = String(v || ""),
      m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
    if (m) return +m[2];
    var n = num(s);
    return isNaN(n) ? 0 : n;
  }
  var BMOVES = {};
  function snum(v) {
    var m = String(v == null ? "" : v)
      .replace(/−/g, "-")
      .match(/[-+]?\s*[0-9]+/);
    return m ? parseInt(m[0].replace(/\s+/g, ""), 10) : NaN;
  }
  function sgn(n) {
    return isNaN(n) ? "-" : n > 0 ? "+" + n : String(n);
  }
  function statRaw(c) {
    c = c || {};
    return STATS.map(function (s) {
      return snum(c[s[0]]);
    });
  }
  function statVals(c) {
    return statRaw(c).map(function (n) {
      return isNaN(n) ? 0 : Math.max(0, Math.min(5, n + 2));
    });
  }
  function radar() {
    return "";
  }
  /* FORGIATI NEL FUOCO CELESTE (regolamento casalingo basato su Blades in the Dark): tre attributi,
     dodici azioni da 0 a 4 ("Combattere: 2" nella scheda), Sforzo da 0 a 9, il Retaggio della
     propria razza da 0 a 4 (Bruciatura, Esaurimento, Sete, Luna, Vincolo, Velo) e fino a
     quattro cicatrici. Sempre in vista sotto il ritratto. */
  var ATTR = [
    ["lama", "Lama", "corpo · acciaio e velocità", [
      ["combattere", "COM", "Combattere", "lame, pugni, difendere chi ti sta accanto"],
      ["mirare", "MIR", "Mirare", "archi, coltelli da lancio, colpi da lontano"],
      ["muoversi", "MUO", "Muoversi", "tetti, inseguimenti, passi che nessuno sente"],
      ["abbattere", "ABB", "Abbattere", "sfondare, spezzare, forza bruta"],
    ]],
    ["runa", "Runa", "mente · inchiostro e Vista", [
      ["incidere", "INC", "Incidere", "tracciare rune, forgiare, riparare, scassinare"],
      ["studiare", "STU", "Studiare", "libri, indizi, il Codice, i segreti di una famiglia"],
      ["scrutare", "SCR", "Scrutare", "osservare, seguire tracce, prevedere"],
      ["percepire", "PER", "Percepire", "il demoniaco, la magia, ciò che sta oltre il glamour"],
    ]],
    ["sangue", "Sangue", "cuore · volontà e legami", [
      ["comandare", "CMD", "Comandare", "guidare, intimidire, imporsi"],
      ["persuadere", "PRS", "Persuadere", "convincere, sedurre, consolare"],
      ["legare", "LEG", "Legare", "Nascosti, contatti, il Mercato delle Ombre"],
      ["ingannare", "ING", "Ingannare", "mentire, travestirsi, recitare una parte"],
    ]],
  ];
  window.SPY_ATTR = window.SHR_ATTR = ATTR;
  function spDots(n, max) {
    var s = "";
    for (var i = 1; i <= max; i++) s += '<i class="' + (i <= n ? "on" : "") + '"></i>';
    return s;
  }
  function spN(v, max) {
    var n = snum(v);
    return isNaN(n) ? NaN : Math.max(0, Math.min(max, n));
  }
  function statTiles(c, small) {
    c = c || {};
    var any = 0,
      cols = "";
    ATTR.forEach(function (A) {
      var rows = "",
        rating = 0;
      A[3].forEach(function (k) {
        var n = spN(c[k[0]], 4);
        if (isNaN(n)) n = 0;
        else any++;
        if (n > 0) rating++;
        rows += small
          ? '<span title="' + k[2] + " " + n + '"><em>' + k[1] + "</em><u>" + spDots(n, 4) + "</u></span>"
          : '<div class="fc-act' + (n ? "" : " is-zero") + '"><span><b>' + k[2] + "</b><small>" + k[3] + "</small></span><u>" + spDots(n, 4) + "</u><strong>" + n + "</strong></div>";
      });
      cols += small
        ? '<div class="fc-at" data-a="' + A[0] + '"><b>' + A[1] + "<i>" + rating + "</i></b>" + rows + "</div>"
        : '<section class="fc-attr" data-a="' + A[0] + '"><header><b>' + A[1] + "</b><small>" + A[2] + '</small><span class="fc-rating" title="Valore dell&rsquo;attributo: le azioni con almeno un punto. Si usa per resistere.">' + rating + "</span></header>" + rows + "</section>";
    });
    var race = window.shrRace ? window.shrRace(c) : null,
      tl = String(c.talenti || "").toLowerCase(),
      smax = /cicatrici d.onore/.test(tl) ? 10 : 9,
      pr = spN(c.pressione, smax),
      ex = spN(c.esposizione, 4),
      sc = String(c.cicatrici || "")
        .split(/\s*[,;·]\s*/)
        .filter(function (x) {
          return x && !/^(nessuna|-|—)$/i.test(x);
        });
    if (!any && isNaN(pr) && isNaN(ex) && !sc.length) return "";
    var TRACK = {
      Bruciatura: "Le rune bruciano: a 4 non attecchiscono più fino al riposo",
      Esaurimento: "La magia chiede il conto: a 4 niente incantesimi fino al riposo",
      Sete: "A 4 il sangue chiama, e risponde lui al posto tuo",
      Luna: "A 4 la bestia prende il sopravvento",
      Vincolo: "A 4 una promessa ti lega alla tua Corte",
      Velo: "A 4 la Vista ti travolge: vedi troppo, tutto insieme",
      Retaggio: "Il prezzo del tuo dono",
    };
    var tname = (race && race.track) || "Retaggio";
    function meter(lbl, n, max, cls, note) {
      if (isNaN(n)) n = 0;
      return (
        '<div class="fc-meter ' + cls + (n >= max ? " is-full" : "") + '" title="' + lbl + ": " + n + "/" + max + '"><span>' + lbl + "</span><u>" + spDots(n, max) + "</u><b>" + n + "<small>/" + max + "</small></b>" +
        (note && !small ? "<em>" + note + "</em>" : "") +
        "</div>"
      );
    }
    var meters =
      meter("Sforzo", pr, smax, "is-pr", pr >= smax ? "Al limite: arriva una cicatrice" : "Si spende per spingersi oltre e per resistere") +
      meter(tname, ex, 4, "is-ex is-" + ((race && race.k) || "altro"), ex >= 4 ? "Al limite. " + (TRACK[tname] || "") : TRACK[tname] || "");
    if (small) return '<div class="ex-stats is-mini fc-st">' + (any ? '<div class="fc-mini">' + cols + "</div>" : "") + '<div class="fc-meters">' + meters + "</div></div>";
    var scars = "";
    for (var i = 0; i < 4; i++) scars += '<span class="' + (sc[i] ? "on" : "") + '">' + (sc[i] ? olfEsc(sc[i]) : "&mdash;") + "</span>";
    return (
      '<div class="ex-stats is-big fc-big">' +
      (any ? '<div class="fc-attrs">' + cols + "</div>" : "") +
      '<div class="fc-meters is-big">' + meters +
      '<div class="fc-scars" title="Alla quarta cicatrice il personaggio lascia il Mondo delle Ombre"><span class="fc-scars-k">Cicatrici</span>' + scars + "</div></div></div>"
    );
  }
  window.INC_CORR = function () {
    return "";
  };
  window.INC_PROF = function () {
    return NaN;
  };
  function fatigue() {
    return "";
  }
  function conds() {
    return "";
  }
  function principles() {
    return null;
  }
  function balVal() {
    return NaN;
  }
  function balance() {
    return "";
  }
  function growth() {
    return "";
  }
  /* righe speciali in fondo ai post di gioco: per ora solo "Luogo:" */
  function postState(tbl) {
    if (!tbl) return null;
    var cell = tbl.querySelectorAll("td");
    cell = cell[cell.length - 1];
    if (!cell) return null;
    var st = {},
      lines = [],
      cur = [];
    Array.prototype.slice.call(cell.childNodes).forEach(function (n) {
      cur.push(n);
      if (n.nodeName === "BR") {
        lines.push(cur);
        cur = [];
      }
    });
    if (cur.length) lines.push(cur);
    lines.forEach(function (ns) {
      var t = ns
          .map(function (n) {
            return n.textContent || "";
          })
          .join("")
          .replace(/\s+/g, " ")
          .trim(),
        m = t.match(/^(luogo)\s*:\s*(.*)$/i);
      if (!m) return;
      st[fold(m[1])] = m[2].trim();
      ns.forEach(function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    });
    if (!Object.keys(st).length) return null;
    var last = cell.lastChild;
    while (last && (last.nodeName === "BR" || (last.nodeType === 3 && !last.textContent.trim()))) {
      var p = last.previousSibling;
      cell.removeChild(last);
      last = p;
    }
    return st;
  }
  function stateHtml() {
    return "";
  }
  function villageByText(s) {
    s = fold(s);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(s)) return VILL[i];
    return null;
  }
  window.NR = {
    VILL: VILL,
    NUKE: NUKE,
    NONE: NONE,
    STATS: STATS,
    fold: fold,
    num: num,
    prof: prof,
    villageOf: villageOf,
    villageByText: villageByText,
    crest: crest,
    glyph: glyph,
    ago: ago,
    dateIt: dateIt,
    maxOf: maxOf,
    statVals: statVals,
    radar: radar,
    snum: snum,
    sgn: sgn,
    statRaw: statRaw,
    fatigue: fatigue,
    conds: conds,
    balance: balance,
    principles: principles,
    balVal: balVal,
    statTiles: statTiles,
    growth: growth,
    postState: postState,
    stateHtml: stateHtml,
    BMOVES: BMOVES,
  };
})();
/* ===== OLTRE LA FOSCHIA - REGISTRO DEI PERSONAGGI: un solo caricamento per tutti i personaggi ===== */
(function () {
  function run(W) {
    if (W.alRegDone) return;
    W.alRegDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AL = window.NR || {},
      AMP = W.AMP || "&";
    var TID = String(C.registryTopic || "");
    if (!TID || !window.fetch || !window.DOMParser) return;
    var KEY = "al-reg1",
      AKEY = "al-acct1",
      TTL = 18e5,
      MARK = "NRREG1:",
      SECS = (C.sheetSections || []).map(String);
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function parseDoc(doc) {
      var p = one(".topic li.post table.color", doc) || one("li.post .color", doc);
      if (!p) return null;
      var s = p.textContent || "",
        i = s.indexOf(MARK);
      if (i < 0) return null;
      var a = s.indexOf("{", i),
        b = s.lastIndexOf("}");
      if (a < 0 || b < a) return null;
      try {
        var o = JSON.parse(s.slice(a, b + 1));
        return o && o.list ? o : null;
      } catch (e) {
        return null;
      }
    }
    var BID = d.body.id,
      here = BID === "topic" && param(location.search, "t") === TID;
    /* ----- lettura del registro (una pagina, tenuta per 30 minuti) ----- */
    var pending = null;
    function load(force) {
      if (here) {
        var r0 = parseDoc(d);
        W.store(KEY, { t: Date.now(), r: r0 });
        return P(r0);
      }
      var hit = W.store(KEY);
      if (!force && hit && hit.t > Date.now() - TTL) return P(hit.r || null);
      if (pending) return pending;
      pending = fetch("/?t=" + TID, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          W.store(KEY, { t: Date.now(), r: r });
          return r;
        })
        .catch(function () {
          return null;
        })
        .then(function (r) {
          pending = null;
          return r;
        });
      return pending;
    }
    function usable(r) {
      return r && r.t && r.list;
    }
    /* Aprendo Schedario o Approvate il registro si rilegge subito (al massimo ogni 2 minuti). */
    (function () {
      var f = param(location.search, "f");
      if (!f)
        all(".nav a").forEach(function (a) {
          var x = param(a.getAttribute("href"), "f");
          if (x) f = x;
        });
      if (!here && f && SECS.indexOf(f) > -1) {
        var hit = W.store(KEY);
        if (hit && hit.t < Date.now() - 12e4) W.store(KEY, { t: 0, r: null });
      }
    })();
    /* ----- dati dell'account (nome, avatar, gruppo) dall'API, a gruppi ----- */
    var AQ = {},
      timer = null;
    function acct(mid) {
      mid = String(mid);
      var c = W.store(AKEY) || {},
        u = c[mid];
      if (u && u.t > Date.now() - TTL) return P(u);
      if (AQ[mid]) return AQ[mid].p;
      var res,
        p = new Promise(function (r) {
          res = r;
        });
      AQ[mid] = { p: p, r: res };
      if (!timer) timer = setTimeout(flush, 0);
      return p;
    }
    function flush() {
      timer = null;
      var q = AQ,
        ids = Object.keys(q);
      AQ = {};
      P(W.apiUsers(ids))
        .then(function (us) {
          var c = W.store(AKEY) || {},
            by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = by[id] || {},
              o = { t: Date.now(), n: u.nickname || "", a: u.avatar || "", g: tcGroup(u, ""), m: u.messages || "" };
            c[id] = o;
            q[id].r(o);
          });
          var ks = Object.keys(c);
          if (ks.length > 300)
            ks.sort(function (a, b) {
              return c[a].t - c[b].t;
            })
              .slice(0, ks.length - 300)
              .forEach(function (k) {
                delete c[k];
              });
          W.store(AKEY, c);
        })
        .catch(function () {
          ids.forEach(function (id) {
            q[id].r({ n: "", a: "", g: "" });
          });
        });
    }
    /* ----- da qui in poi tutto il sito legge i personaggi dal registro ----- */
    var oldChar = W.getChar,
      oldIdx = W.sheetIndex;
    W.registry = load;
    W.sheetIndex = function () {
      return load().then(function (r) {
        if (!usable(r)) return oldIdx();
        var m = {};
        r.list.forEach(function (x) {
          if (x.s) m[String(x.m)] = x.s;
        });
        return m;
      });
    };
    W.getChar = function (mid) {
      mid = String(mid);
      return load().then(function (r) {
        if (!usable(r)) return oldChar(mid);
        var e = null;
        r.list.forEach(function (x) {
          if (String(x.m) === mid) e = x;
        });
        return acct(mid).then(function (u) {
          var c = {};
          if (e && e.s && e.s.ok && e.c)
            Object.keys(e.c).forEach(function (k) {
              c[k] = e.c[k];
            });
          c.mid = mid;
          c.nick = u.n || c.player || "";
          c.ava = u.a || "";
          c.gruppo = u.g || "";
          c.msg = u.m || "";
          if (e && e.s) c.sheet = e.s;
          return c;
        });
      });
    };
    /* ----- pagina del registro ----- */
    function isStaff() {
      var b = d.body.className;
      return /(^| )admin( |$)/.test(b) || /(^| )g1( |$)/.test(b);
    }
    function villageOf(c) {
      return AL.villageOf ? AL.villageOf(c) : null;
    }
    function page() {
      if (!here) return;
      var tp = one(".topic"),
        first = one("li.post", tp);
      if (!tp || !first) return;
      var r = parseDoc(d) || { v: 1, t: 0, list: [] };
      first.classList.add("al-reg-raw");
      var box = el("section", "al-reg");
      var list = one("ol.List", tp);
      (list && list.parentNode ? list.parentNode : tp).insertBefore(box, list || tp.firstChild);
      render(box, r);
      if (isStaff()) staffBox(box, r);
    }
    function render(box, r) {
      var ok = (r.list || []).filter(function (x) {
          return x.s && x.s.ok && x.c && x.c.nome;
        }),
        vills = {},
        none = 0;
      ok.forEach(function (x) {
        var v = villageOf(x.c);
        if (v) vills[v.k] = (vills[v.k] || 0) + 1;
        else none++;
      });
      var chips = (AL.VILL || [])
        .filter(function (v) {
          return vills[v.k];
        })
        .map(function (v) {
          return (
            '<button type="button" class="al-reg-chip" data-v="' + esc(v.k) + '" style="--vc:' + v.c + '"><b>' + vills[v.k] + "</b>" + esc(v.name) + "</button>"
          );
        })
        .join("");
      if (none) chips += '<button type="button" class="al-reg-chip" data-v="-"><b>' + none + "</b>Senza vocazione</button>";
      box.innerHTML =
        '<header class="al-reg-head"><span class="al-kick">Lo Schedario</span><h2>Registro dei personaggi</h2><p>' +
        (ok.length
          ? "<b>" + ok.length + "</b> " + (ok.length === 1 ? "personaggio approvato" : "personaggi approvati")
          : "Ancora nessun personaggio nel registro.") +
        (r.t ? " · aggiornato " + esc(AL.ago ? AL.ago(r.t) : "") : "") +
        "</p></header>" +
        (ok.length
          ? '<div class="al-reg-tools"><input type="search" class="al-reg-q" placeholder="Cerca per nome, vocazione o giocatore" aria-label="Cerca nel registro"><div class="al-reg-chips"><button type="button" class="al-reg-chip is-on" data-v="">Tutti</button>' +
            chips +
            "</div></div>"
          : "") +
        '<div class="al-reg-grid"></div><div class="al-reg-staff"></div>';
      var grid = one(".al-reg-grid", box);
      ok.sort(function (a, b) {
        return (b.s.fame ? 1 : 0) - (a.s.fame ? 1 : 0) || String(a.c.nome).localeCompare(String(b.c.nome));
      });
      ok.forEach(function (x) {
        var c = x.c,
          v = villageOf(c),
          card = el("a", "al-reg-card" + (x.s.fame ? " is-fame" : ""));
        card.href = x.s.href;
        card.setAttribute("data-v", v ? v.k : "-");
        card.setAttribute("data-q", String([c.nome, c.casata, c.ruolo, c.villaggio, c.player].join(" ")).toLowerCase());
        if (v) card.style.setProperty("--vc", v.c);
        card.innerHTML =
          '<span class="al-reg-pic">' +
          (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(String(c.nome).charAt(0)) + "</i>") +
          (x.s.fame ? '<em title="Importante">★</em>' : "") +
          '</span><span class="al-reg-id"><b>' +
          esc(c.nome) +
          "</b><small>" +
          esc([c.ruolo, v ? v.name : c.villaggio].filter(Boolean).join(" · ")) +
          "</small>" +
          (c.casata ? "<span>Casata " + esc(c.casata) + "</span>" : "") +
          '<span class="al-reg-pl" data-mid="' +
          esc(x.m) +
          '">Interpretato da …</span></span>';
        grid.appendChild(card);
        acct(x.m).then(function (u) {
          var s = one(".al-reg-pl", card);
          if (s) s.textContent = "Interpretato da " + (u.n || c.player || "?");
        });
      });
      var q = one(".al-reg-q", box),
        cur = "";
      function filt() {
        var t = q ? q.value.trim().toLowerCase() : "";
        all(".al-reg-card", grid).forEach(function (cd) {
          var okV = !cur || cd.getAttribute("data-v") === cur,
            okQ = !t || cd.getAttribute("data-q").indexOf(t) > -1;
          cd.hidden = !(okV && okQ);
        });
      }
      if (q) q.addEventListener("input", filt);
      all(".al-reg-chip", box).forEach(function (b) {
        b.addEventListener("click", function () {
          cur = b.getAttribute("data-v");
          all(".al-reg-chip", box).forEach(function (x) {
            x.classList.toggle("is-on", x === b);
          });
          filt();
        });
      });
    }
    /* ----- strumenti dello staff: controllo e aggiornamento ----- */
    function grab(fid, ok) {
      var out = [];
      function pg(st) {
        return fetch("/?f=" + fid + (st ? AMP + "st=" + st : ""), { credentials: "same-origin" })
          .then(W.decodePage)
          .then(function (html) {
            var doc = new DOMParser().parseFromString(html, "text/html"),
              next = 0;
            all(".forum .big_list > li", doc).forEach(function (li) {
              var m = (li.className.match(/\bm(\d+)\b/) || [])[1],
                t = (li.className.match(/\bt(\d+)\b/) || [])[1],
                a = one(".web a", li);
              if (!m || !a || t === TID || li.classList.contains("annuncio")) return;
              if (/modello|regolamento|leggere|istruzioni|registro/i.test(tx(a))) return;
              out.push({ mid: m, href: a.getAttribute("href"), title: tx(a), ok: ok, fame: li.classList.contains("importante"), n: out.length });
            });
            all('a[href*="st="]', doc).forEach(function (a) {
              var h = a.getAttribute("href") || "";
              if (param(h, "f") !== fid) return;
              var s = +param(h, "st");
              if (s > st && (!next || s < next)) next = s;
            });
            return next ? pg(next) : out;
          });
      }
      return pg(0);
    }
    function lists() {
      return Promise.all(
        SECS.map(function (f, i) {
          return grab(f, i === 0);
        }),
      ).then(function (ls) {
        var map = {},
          order = [];
        ls.forEach(function (l) {
          l.forEach(function (x) {
            if (!map[x.mid]) {
              map[x.mid] = x;
              order.push(x.mid);
            }
          });
        });
        return order.map(function (m) {
          return map[m];
        });
      });
    }
    function staffBox(box, r) {
      var sb = one(".al-reg-staff", box);
      sb.innerHTML =
        '<div class="al-reg-adm"><div><b>Strumenti dello staff</b><p class="al-reg-msg">Controllo le schede…</p></div><button type="button" class="al-reg-go">Aggiorna registro</button></div>';
      var msg = one(".al-reg-msg", sb),
        go = one(".al-reg-go", sb);
      lists()
        .then(function (L) {
          var have = {},
            now = {};
          (r.list || []).forEach(function (x) {
            have[x.m] = x.s && x.s.ok ? "ok" : "wait";
          });
          L.forEach(function (x) {
            now[x.mid] = x.ok ? "ok" : "wait";
          });
          var add = 0,
            gone = 0,
            moved = 0;
          Object.keys(now).forEach(function (m) {
            if (!have[m]) add++;
            else if (have[m] !== now[m]) moved++;
          });
          Object.keys(have).forEach(function (m) {
            if (!now[m]) gone++;
          });
          var diff = add + gone + moved;
          msg.textContent = !r.t
            ? "Il registro è vuoto: premi il tasto per crearlo."
            : diff
              ? "Da aggiornare: " +
                [add ? add + " nuove" : "", moved ? moved + " approvate o spostate" : "", gone ? gone + " tolte" : ""].filter(Boolean).join(", ") +
                ". Le modifiche dentro le schede non si vedono da qui: aggiorna anche dopo averle cambiate."
              : "Nessuna scheda nuova o tolta. Se hai modificato una scheda, aggiorna comunque.";
          if (diff || !r.t) go.classList.add("is-hot");
        })
        .catch(function () {
          msg.textContent = "Non riesco a controllare le schede adesso.";
        });
      go.addEventListener("click", function () {
        if (go.disabled) return;
        go.disabled = true;
        msg.textContent = "Raccolgo le schede…";
        update(function (i, n) {
          msg.textContent = "Leggo le schede: " + i + " di " + n + "…";
        })
          .then(function (n) {
            msg.textContent = "Registro aggiornato: " + n + " personaggi. Ricarico…";
            W.store(KEY, { t: 0, r: null });
            setTimeout(function () {
              location.reload();
            }, 900);
          })
          .catch(function (e) {
            go.disabled = false;
            msg.textContent = "Aggiornamento non riuscito: " + (e && e.message ? e.message : "errore") + ".";
          });
      });
    }
    function update(progress) {
      return lists()
        .then(function (L) {
          var i = 0,
            out = [];
          function step() {
            if (i >= L.length) return P(out);
            var x = L[i++];
            progress(i, L.length);
            var e = { m: x.mid, s: { mid: x.mid, href: x.href, title: x.title, ok: x.ok, fame: x.fame, n: x.n } };
            if (!x.ok) {
              out.push(e);
              return step();
            }
            return fetch(x.href, { credentials: "same-origin" })
              .then(W.decodePage)
              .then(function (html) {
                var c = W.readSheetDoc ? W.readSheetDoc(new DOMParser().parseFromString(html, "text/html")) : null;
                if (c) {
                  delete c.galleria;
                  e.c = c;
                }
                out.push(e);
              })
              .catch(function () {
                out.push(e);
              })
              .then(function () {
                return new Promise(function (res) {
                  setTimeout(res, 250);
                });
              })
              .then(step);
          }
          return step();
        })
        .then(function (list) {
          return write({ v: 1, t: Date.now(), list: list }).then(function () {
            return list.filter(function (x) {
              return x.s.ok;
            }).length;
          });
        });
    }
    function ascii(s) {
      return s.replace(/[\u007f-￿\[\]<>&\/]/g, function (ch) {
        return "\\u" + ("000" + ch.charCodeAt(0).toString(16)).slice(-4);
      });
    }
    function write(data) {
      var ed = null;
      all("li.post", one(".topic"))
        .slice(0, 1)
        .forEach(function (li) {
          all("a", li).forEach(function (a) {
            if (/CODE=08/.test(a.getAttribute("href") || "")) ed = a.getAttribute("href");
          });
        });
      if (!ed) return Promise.reject(new Error("manca il tasto Modifica"));
      var json = JSON.stringify(data).replace(/"(?:[^"\\]|\\.)*"/g, function (x) {
        return ascii(x);
      });
      var body =
        "Elenco dei personaggi approvati, aggiornato dallo staff con il tasto Aggiorna registro. Non modificare questo messaggio a mano.\n[code]" +
        MARK +
        json +
        "[/code]";
      return fetch(ed, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html"),
            ta = one("textarea[name=Post]", doc),
            f = ta && ta.form;
          if (!f) throw new Error("modulo di modifica non trovato");
          var ps = new FormData();
          [].forEach.call(f.elements, function (e) {
            if (!e.name || e.disabled) return;
            var t = (e.type || "").toLowerCase();
            if (t === "file" || t === "button" || t === "reset" || t === "image") return;
            if (t === "submit") {
              if (/submit/i.test(e.name)) ps.append(e.name, e.value);
              return;
            }
            if ((t === "checkbox" || t === "radio") && !e.checked) return;
            ps.append(e.name, e.name === "Post" ? body : e.value);
          });
          var act = new URL(f.getAttribute("action") || location.pathname, location.href);
          if (act.origin !== location.origin) throw new Error("indirizzo del modulo inatteso");
          return fetch(act.href, { method: "POST", credentials: "same-origin", body: ps });
        })
        .then(function (res) {
          if (!res.ok) throw new Error("il forum ha risposto " + res.status);
          return fetch("/?t=" + TID, { credentials: "same-origin" });
        })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          if (!r || r.t !== data.t) throw new Error("il messaggio non risulta aggiornato");
          return r;
        });
    }
    function boot() {
      setTimeout(function () {
        W.safe(page);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function brand() {
    var bar = document.querySelector(".wg-topbar");
    if (!bar || bar.querySelector(".al-brand")) return;
    var a = document.createElement("a");
    a.className = "al-brand";
    a.href = "/";
    a.innerHTML =
      '<span class="al-brand-plate al-mark" aria-hidden="true"></span><span class="shr-emblem" aria-hidden="true"><svg viewBox="0 0 40 40"><path class="e-d" d="M20 1.5 38.5 20 20 38.5 1.5 20z"/><path class="e-d2" d="M20 5.5 34.5 20 20 34.5 5.5 20z"/><path class="e-r" pathLength="1" d="M20 31V15M20 15c-4-3-8-1.5-9.5 2.5M20 15c4-3 8-1.5 9.5 2.5M14.5 24c3-1.4 8-1.4 11 0M17 10.5c1.4-2 4.6-2 6 0"/></svg></span><span class="al-brand-name"><span class="shr-word">Shadowhunters<em>Rebirth</em></span><small>New York \u00b7 2027</small></span>';
    bar.insertBefore(a, bar.firstChild);
    var t = document.querySelector(".wg-theme-btn"),
      right = bar.querySelector("ul.right");
    if (t && right && !right.querySelector(".al-theme")) {
      var li = document.createElement("li");
      li.className = "al-theme";
      var b = document.createElement("button");
      b.type = "button";
      b.title = "Tema chiaro / scuro";
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      b.addEventListener("click", function () {
        t.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
      li.appendChild(b);
      right.appendChild(li);
    }
  }
  function go() {
    brand();
    setTimeout(brand, 400);
    setTimeout(brand, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
(function () {
  function run(W) {
    if (W.al3Done) return;
    W.al3Done = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(tag, cls, html) {
      var e = d.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      crest = AL.crest,
      ago = AL.ago,
      dateIt = AL.dateIt,
      maxOf = AL.maxOf,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function sec(fid) {
      return "/?f=" + fid;
    }
    var IC = {
      clan: '<path d="M12 21v-6"/><path d="M5 9a7 7 0 0 1 14 0c0 3-3 6-7 6s-7-3-7-6z"/><path d="M12 15V5"/>',
      rank: '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 12h8"/><path d="M3 12H1M23 12h-2"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      gate: '<path d="M3 6h18M5 10h14M7 6v15M17 6v15"/>',
      pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
      chakra: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
      stamina: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      scroll: '<path d="M7 4h10a3 3 0 0 1 0 6H7"/><path d="M7 4a3 3 0 0 0 0 6v8a2 2 0 0 0 2 2h9"/><path d="M11 14h5"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
      grid: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
      spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/>',
      dna: '<path d="M7 3c0 7 10 7 10 14M17 3c0 7-10 7-10 14M8 7h8M8 13h8M7 21h0M17 21h0"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      posts: '<path d="M4 5h16v11H9l-5 4z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      prev: '<path d="M15 18l-6-6 6-6"/>',
      next: '<path d="M9 6l6 6-6 6"/>',
      similar: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
      print: '<path d="M6 9V3h12v6"/><path d="M6 18H4v-7h16v7h-2"/><path d="M8 14h8v7H8z"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      quote: '<path d="M6 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6"/>',
      text: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      dot: '<circle cx="12" cy="12" r="2"/>',
      shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
      water: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
      bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      earth: '<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
      yin: '<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    };
    function ico(n, cls) {
      return '<svg class="al3-i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.dot) + "</svg>";
    }
    var ELEM = [
      [/fuoco|katon/, "fire", "#E8743B"],
      [/vento|futon|fuuton/, "wind", "#8FCB9B"],
      [/acqua|suiton/, "water", "#6FA8D9"],
      [/fulmine|raiton/, "bolt", "#C9B8FF"],
      [/terra|doton/, "earth", "#C29A6B"],
      [/yin|yang|in-yo|onmyo/, "yin", "#E8D48A"],
    ];
    function parts(v) {
      return String(v || "")
        .split(/[,;\/]+/)
        .map(function (x) {
          return x.trim();
        })
        .filter(Boolean);
    }
    function none(v) {
      return !v || /^(nessun[oa]?|-+|no|n\/a)(?![\s\S])/i.test(String(v).trim());
    }
    function chips(v, kind) {
      if (none(v)) return '<span class="al3-tag al3-tag-none">Nessuno</span>';
      return parts(v)
        .map(function (x) {
          var f = fold(x);
          for (var i = 0; i < ELEM.length; i++)
            if (ELEM[i][0].test(f)) return '<span class="al3-el" style="--ec:' + ELEM[i][2] + '">' + ico(ELEM[i][1]) + esc(x) + "</span>";
          return '<span class="al3-tag">' + ico(kind) + esc(x) + "</span>";
        })
        .join("");
    }
    function tabs(box) {
      var btns = all(".al3-tab", box),
        panes = all(".al3-pane", box);
      btns.forEach(function (b, i) {
        b.addEventListener("click", function () {
          btns.forEach(function (x, j) {
            x.setAttribute("aria-selected", String(i === j));
          });
          panes.forEach(function (p, j) {
            p.hidden = i !== j;
          });
        });
      });
    }
    function paras(lines) {
      var out = [],
        cur = [];
      (lines || []).forEach(function (l) {
        if (l) cur.push(esc(l));
        else if (cur.length) {
          out.push(cur.join(" "));
          cur = [];
        }
      });
      if (cur.length) out.push(cur.join(" "));
      return out
        .map(function (p) {
          return "<p>" + p + "</p>";
        })
        .join("");
    }
    var LAST = {};
    function pools(c, st) {
      var h = AL.stateHtml(c, st, true);
      return h ? '<div class="al3-pools av-pools">' + h + "</div>" : "";
    }
    function cardHtml(c, mid, game, st) {
      c = c || {};
      var sh = c.sheet,
        staff = /amministrat|moderat|staff/i.test(c.gruppo || "");
      var who =
        '<a class="al-pc-acc" href="' +
        esc(prof(mid)) +
        '">' +
        (c.ava ? '<img src="' + esc(c.ava) + '" alt="">' : "") +
        "<span>Interpretato da <b>" +
        esc(c.nick || "") +
        "</b></span>" +
        (staff ? "<em>" + esc(c.gruppo) + "</em>" : "") +
        "</a>";
      if (!c.nome || !sh)
        return (
          '<div class="al-pc-pic al-pc-nopic">' +
          crest(NONE, "al-crest-big") +
          '</div><div class="al-pc-name"><span>Senza scheda</span><small>Personaggio non ancora creato</small></div>' +
          who
        );
      var v = villageOf(c) || NONE;
      return (
        '<div class="al-pc-pic">' +
        (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : '<span class="al-me-ph">' + esc(c.nome.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>" +
        '<div class="al-pc-name"><a href="' +
        esc(sh.href) +
        '">' +
        esc(c.nome) +
        "</a><small>" +
        esc(olfSub(c, v)) +
        "</small></div>" +
        olfChips(c) +
        AL.statTiles(c, true) +
        (game ? '<div class="al-pc-bars">' + AL.stateHtml(c, st, true) + "</div>" : "") +
        who
      );
    }
    function card(li, mid, game) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al-pc", td)) return;
      td.classList.add("al-has-pc");
      var shell = el("div", "al-pc is-loading");
      td.insertBefore(shell, td.firstChild);
      var st = li._avst || null;
      P(window.OLF_PG ? window.OLF_PG.charFor(li, mid, game) : W.getChar(mid))
        .then(function (c) {
          var v = villageOf(c) || NONE;
          shell.innerHTML = cardHtml(c, mid, game, st);
          if (game && c && c.nome) ribMood(li, c);
          shell.classList.remove("is-loading");
          shell.style.setProperty("--vc", v.c);
          li.style.setProperty("--vc", v.c);
        })
        .catch(function () {
          shell.classList.remove("is-loading");
        });
    }
    function narr(tbl) {
      var cells = tbl.querySelectorAll("td"),
        cell = cells[cells.length - 1];
      if (!cell || cell.classList.contains("av-narr")) return;
      cell.classList.add("av-narr");
      var tw = d.createTreeWalker(cell, 4, null),
        nodes = [],
        n;
      while ((n = tw.nextNode())) nodes.push(n);
      nodes.forEach(function (t) {
        var p = t.parentNode;
        if (!p || (p.closest && p.closest("a,code,pre,.quote_top,.quote,.code,blockquote,.av-say"))) return;
        var s = t.nodeValue,
          re = /(«[^»]{1,800}»|“[^”]{1,800}”|"[^"\n]{1,800}")/g;
        if (!re.test(s)) return;
        re.lastIndex = 0;
        var fr = d.createDocumentFragment(),
          last = 0,
          m;
        while ((m = re.exec(s))) {
          if (m.index > last) fr.appendChild(d.createTextNode(s.slice(last, m.index)));
          var sp = d.createElement("span");
          sp.className = "av-say";
          sp.textContent = m[0];
          fr.appendChild(sp);
          last = re.lastIndex;
        }
        if (last < s.length) fr.appendChild(d.createTextNode(s.slice(last)));
        p.replaceChild(fr, t);
      });
      var f = cell.firstChild;
      while (f && f.nodeType === 3 && !f.nodeValue.trim()) {
        var nx = f.nextSibling;
        cell.removeChild(f);
        f = nx;
      }
    }
    function editMark(li) {
      var bar = one(".al3-pbar-r", li);
      if (!bar || one(".al3-edited", bar)) return;
      var sp = one("tr.center > td.right span.edit", li),
        info = "";
      if (sp) {
        info = tx(sp).replace(/^modificato da\s*/i, "");
        var p = sp.previousSibling;
        while (p && (p.nodeName === "BR" || (p.nodeType === 3 && !p.nodeValue.trim()))) {
          var pr = p.previousSibling;
          p.parentNode.removeChild(p);
          p = pr;
        }
        sp.parentNode.removeChild(sp);
      }
      var m = info.match(/^(.*?)\s+-\s+(.+)$/),
        who = m ? m[1] : info,
        when = m ? m[2] : "";
      var b = el("span", "al3-edited" + (sp ? " is-on" : ""));
      b.setAttribute("tabindex", "0");
      b.setAttribute("data-av-tip", sp ? "Modificato|" + [who ? "da " + who : "", when].filter(Boolean).join(" · ") : "Mai modificato");
      b.setAttribute("aria-label", sp ? "Modificato da " + info : "Mai modificato");
      b.innerHTML = ico("edited");
      var pc = one(".al3-pcount", bar);
      bar.insertBefore(b, pc ? pc.nextSibling : bar.firstChild);
    }
    function ribBottom(li, n, place) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-b", td)) return;
      var r = el("div", "av-rib av-rib-b");
      r.innerHTML =
        '<span class="av-rib-n"><small>N°</small>' + n + "</span><i></i>" + (place ? '<span class="av-rib-p">' + ico("pin") + esc(place) + "</span>" : "");
      tbl.parentNode.insertBefore(r, tbl.nextSibling);
    }
    function ribMood(li, c) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-m", td)) return;
      var us = String((c && c.galleria) || "").match(/https?:\/\/[^\s,;]+/g) || [];
      if (!us.length) return;
      var r = el("div", "av-rib av-rib-m");
      r.innerHTML = us
        .slice(0, 5)
        .map(function (u) {
          return '<span><img src="' + esc(u) + '" alt="" loading="lazy"></span>';
        })
        .join("");
      tbl.parentNode.insertBefore(r, tbl);
    }
    var ACQ = [];
    function acct(li, mid) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al3-ac", td)) return;
      var nk = one(".nick a", li),
        nick = nk ? tx(nk) : "",
        g = tx(one(".u_group dd", td)),
        ps = tx(one(".u_posts dd", td));
      if (!g || /^(utente|member)/i.test(g)) g = "Nuovo arrivato";
      td.classList.add("al-has-pc", "al3-has-ac");
      var b = el("div", "al3-ac");
      b.innerHTML =
        '<a class="al3-ac-pic" href="' +
        esc(prof(mid)) +
        '"><span>' +
        esc(nick.charAt(0)) +
        '</span></a><div class="al3-ac-id"><a class="al3-ac-nick" href="' +
        esc(prof(mid)) +
        '">' +
        esc(nick) +
        '</a><span class="al3-ac-grp' +
        (/staff|amministr|moderat/i.test(g) ? " is-staff" : "") +
        '">' +
        esc(g) +
        '</span></div><div class="al3-ac-facts"><div><b>' +
        esc(ps || "0") +
        "</b><span>Messaggi</span></div></div>";
      td.insertBefore(b, td.firstChild);
      ACQ.push([mid, b]);
    }
    function acctMeta() {
      var ids = [];
      ACQ.forEach(function (x) {
        if (ids.indexOf(x[0]) < 0) ids.push(x[0]);
      });
      if (!ids.length) return;
      P(W.apiUsers(ids))
        .then(function (us) {
          var by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ACQ.forEach(function (x) {
            var u = by[String(x[0])],
              p = one(".al3-ac-pic", x[1]);
            if (u && u.avatar && p) p.innerHTML = '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">';
          });
        })
        .catch(function () {});
    }
    function metaBar(li) {
      var pm = one(".wg-pmeta", li);
      if (!pm || one(".al3-pbar", li)) return;
      var bar = el("div", "al3-pbar"),
        right = el("div", "al3-pbar-r");
      var lt = one(".lt", pm),
        rt = one(".mini_buttons.rt", pm),
        pts = one(".mini_buttons.points", pm);
      if (lt) {
        lt.classList.add("al3-pbar-l");
        bar.appendChild(lt);
      }
      if (pts) right.appendChild(pts);
      if (rt)
        all("a", rt).forEach(function (a) {
          var label = tx(a),
            t = fold(label),
            k = /caratter/.test(t)
              ? "text"
              : /modific|edit/.test(t)
                ? "edit"
                : /cita|quot/.test(t)
                  ? "quote"
                  : /elimin|cancell|delet/.test(t)
                    ? "trash"
                    : "dot";
          if (k === "text") {
            a.classList.add("al3-pcount");
            right.appendChild(a);
            return;
          }
          a.classList.add("al3-pbtn");
          a.setAttribute("title", label);
          a.setAttribute("aria-label", label);
          a.insertAdjacentHTML("afterbegin", ico(k));
          right.appendChild(a);
        });
      bar.appendChild(right);
      var tb = one(":scope > table", li);
      li.insertBefore(bar, tb || li.firstChild);
      pm.parentNode.removeChild(pm);
    }
    function tools(tp) {
      all(".navsub a.wg-btn").forEach(function (a) {
        var s = one("span", a);
        if (s) {
          a.setAttribute("title", tx(s));
          a.setAttribute("aria-label", tx(s));
        }
        a.classList.add("al3-icob");
      });
      var bar = one(".title.top", tp),
        ns = one(".navsub.top", tp);
      if (!bar || !ns || one(".al3-tools", ns)) return;
      var L = all(".left a.wg-tlink", bar),
        R = all(".right a.wg-tlink", bar),
        lb = el("div", "al3-tools al3-tools-l"),
        cb = el("div", "al3-tools al3-tools-c");
      function btn(a, k, t) {
        a.className = "al3-tbtn";
        a.setAttribute("title", t);
        a.setAttribute("aria-label", t);
        a.innerHTML = ico(k);
        return a;
      }
      if (L[0]) lb.appendChild(btn(L[0], "prev", "Discussione precedente"));
      if (L[1]) lb.appendChild(btn(L[1], "next", "Discussione successiva"));
      R.forEach(function (a) {
        if (!a.classList.contains("track")) return;
        var t = tx(a) || "Segui la discussione";
        btn(a, "bell", t).classList.add("al3-follow");
        a.insertAdjacentHTML("beforeend", "<span>" + esc(t) + "</span>");
        cb.appendChild(a);
      });
      ns.insertBefore(cb, ns.firstChild);
      ns.insertBefore(lb, ns.firstChild);
      var mb = one(".skin_tbl > table.mback", tp);
      if (mb && ns.parentNode) {
        mb.classList.add("av-thead");
        ns.parentNode.insertBefore(mb, ns);
      }
      bar.classList.add("al3-hide");
      ns.classList.add("al3-ns");
    }
    function quick(game) {
      var f = d.getElementById("newReply");
      if (!f || f.classList.contains("al3-qr")) return;
      f.classList.add("al3-qr");
      var me = W.myId && W.myId(),
        t = one(".mtitle", f);
      if (!me || !t) return;
      if (!game) {
        var ua = one("a.user" + me),
          ui = ua && one(".avatar img", ua),
          un = ua ? tx(one(".nick", ua)) : "";
        if (un)
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (ui ? '<img src="' + esc(ui.getAttribute("src")) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(un) +
              "</b></span></span>",
          );
        return;
      }
      P(W.getChar(me))
        .then(function (c) {
          if (!c || !c.nome) return;
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(c.nome) +
              "</b></span></span>",
          );
        })
        .catch(function () {});
    }
    function summary(tp, posts) {
      var mids = [],
        count = {},
        SAMPLE = {};
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/);
        if (!m) return;
        if (window.OLF_PG) window.OLF_PG.scrub(li);
        var k = m[1] + ":" + (li.getAttribute("data-pg") || "");
        if (!count[k]) {
          count[k] = 0;
          mids.push(k);
          SAMPLE[k] = li;
        }
        count[k]++;
      });
      if (!mids.length) return;
      var place = all(".nav a").pop(),
        first = one(".al3-pbar-l", posts[0]),
        views = one(".title.bottom .views", tp);
      var box = el("section", "al3-sum");
      box.innerHTML =
        '<header class="al3-sum-h"><span class="al-kick">Riepilogo</span><h3>La giocata</h3></header>' +
        '<div class="al3-sum-facts">' +
        (place ? "<div>" + ico("pin") + "<span>Luogo</span><b>" + esc(tx(place)) + "</b></div>" : "") +
        (first ? "<div>" + ico("cal") + "<span>Iniziata</span><b>" + esc(tx(first).replace(/^inviato il\s*/i, "")) + "</b></div>" : "") +
        "<div>" +
        ico("posts") +
        "<span>Messaggi</span><b>" +
        posts.length +
        "</b></div>" +
        (views ? "<div>" + ico("eye") + "<span>Visite</span><b>" + esc(tx(views).replace(/[^0-9]/g, "")) + "</b></div>" : "") +
        '</div><div class="al3-sum-who"></div>';
      var who = one(".al3-sum-who", box);
      mids.forEach(function (key) {
        var mid = key.split(":")[0];
        var row = el("div", "al3-sum-p");
        who.appendChild(row);
        P(window.OLF_PG ? window.OLF_PG.charFor(SAMPLE[key], mid) : W.getChar(mid))
          .then(function (c) {
            if (!c) return;
            var v = villageOf(c) || NONE,
              has = !!c.nome,
              href = has && c.sheet ? c.sheet.href : prof(mid);
            row.style.setProperty("--vc", v.c);
            row.innerHTML =
              '<a class="al3-sum-pic" href="' +
              esc(href) +
              '">' +
              ((has ? c.ritratto : c.ava) ? '<img src="' + esc(has ? c.ritratto : c.ava) + '" alt="">' : "") +
              "</a>" +
              '<div class="al3-sum-id"><a href="' +
              esc(href) +
              '">' +
              esc(has ? c.nome : c.nick) +
              "</a><small>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
              "</small>" +
              '<span class="al3-sum-n">' +
              count[key] +
              (count[key] === 1 ? " messaggio" : " messaggi") +
              "</span></div>" +
              (has ? pools(c, LAST[mid]) : "");
          })
          .catch(function () {});
      });
      var after = one(".title.bottom", tp) || tp.lastChild;
      (after && after.parentNode ? after.parentNode : tp).insertBefore(box, after ? after.nextSibling : null);
    }
    function sheetParse(cell) {
      cell = cell.cloneNode(true);
      all("a", cell).forEach(function (a) {
        var u = a.getAttribute("href") || "";
        if (/^https?:/i.test(u) && /^https?:/i.test(tx(a))) a.parentNode.replaceChild(d.createTextNode(u), a);
      });
      var h = cell.innerHTML
        .replace(/<b>\s*([^<]{2,40}?)\s*<\/b>/gi, "\n[b]$1[/b]\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|li)>/gi, "\n");
      var tmp = d.createElement("div");
      tmp.innerHTML = h;
      var F = {},
        S = [],
        cur = null;
      String(tmp.textContent || "")
        .split("\n")
        .forEach(function (raw) {
          var l = raw.replace(/\s+/g, " ").trim();
          if (!l) {
            if (cur) cur.body.push("");
            return;
          }
          if (/^modificato da /i.test(l)) return;
          var m = l.match(/^\[b\](.+?)\[\/b\]\s*(.*)/i);
          if (m) {
            cur = { title: m[1].trim(), body: [] };
            S.push(cur);
            if (m[2]) cur.body.push(m[2]);
            return;
          }
          if (cur) {
            cur.body.push(l);
            return;
          }
          var kv = l.match(/^([^:]{2,32}):\s*(.*)/);
          if (kv && !/^https?(?![\s\S])/i.test(kv[1])) F[fold(kv[1])] = kv[2].trim();
          else if (!F._quote) F._quote = l;
        });
      return { f: F, s: S };
    }
    function pick(F) {
      for (var i = 1; i < arguments.length; i++) if (F[arguments[i]]) return F[arguments[i]];
      return "";
    }
    function secOf(S, re) {
      for (var i = 0; i < S.length; i++) if (re.test(fold(S[i].title))) return S[i];
      return null;
    }
    function urls(s) {
      return String(s || "").match(/https?:\/\/[^\s,;]+/g) || [];
    }
    IC.edited = '<path d="M4 20h4l9-9-4-4-9 9z"/><circle cx="17.5" cy="17.5" r="4"/><path d="M17.5 15.8v1.9l1.2 1.1"/>';
    IC.home = '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>';
    IC.grow = '<path d="M12 21V10"/><path d="M12 14c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z"/>';
    IC.link = '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>';
    IC.fist =
      '<path d="M7 11V7a2 2 0 0 1 4 0v3"/><path d="M11 10V6a2 2 0 0 1 4 0v4"/><path d="M15 10V8a2 2 0 0 1 4 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 4 0"/>';
    function techCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<article class="av-tech av-tech-plain"><p>' + esc(l) + "</p></article>";
      var lv = fold(p[2] || ""),
        k = /padron|master/.test(lv) ? 3 : /pratic|practic/.test(lv) ? 2 : 1,
        nm = ["", "Appresa", "Praticata", "Padroneggiata"][k],
        ap = fold(p[1] || ""),
        st = /attac|avanz|advance/.test(ap) ? "PAS" : /difend|manovr|defend/.test(ap) ? "CON" : /elud|osserv|evade/.test(ap) ? "CRE" : "",
        bx = "";
      for (var i = 1; i <= 3; i++) bx += "<i" + (i <= k ? ' class="on"' : "") + "></i>";
      return (
        '<article class="av-tech av-tech-' +
        k +
        '"><header><h4>' +
        esc(p[0]) +
        '</h4><span class="av-lpm" title="' +
        nm +
        '"><em>' +
        bx +
        "</em>" +
        nm +
        "</span></header>" +
        (p[1] ? '<span class="av-tech-ap">' + esc(p[1]) + (st ? "<b>" + st + "</b>" : "") + "</span>" : "") +
        (p.length > 3 ? "<p>" + esc(p.slice(3).join(" | ")) + "</p>" : "") +
        "</article>"
      );
    }
    function moveCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      return (
        '<article class="al3-ab">' +
        ico("spark") +
        "<div><h4>" +
        esc(p[0]) +
        "</h4>" +
        (p[1] ? "<p>" + esc(p.slice(1).join(" | ")) + "</p>" : "") +
        "</div></article>"
      );
    }
    function connCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<div class="av-conn"><p>' + esc(l) + "</p></div>";
      return '<div class="av-conn">' + ico("link") + "<div><b>" + esc(p[0]) + "</b><p>" + esc(p.slice(1).join(" | ")) + "</p></div></div>";
    }
    function sheetLines(sx) {
      return sx
        ? sx.body
            .map(function (l) {
              return l.replace(/^[-*•]\s*/, "");
            })
            .filter(Boolean)
        : [];
    }
    function story(body) {
      var h = "",
        qa = null,
        par = [];
      function fp() {
        if (par.length) {
          h += "<p>" + par.join(" ") + "</p>";
          par = [];
        }
      }
      function fq() {
        if (qa) {
          h += '<div class="av-qa"><h5>' + qa[0] + "</h5>" + (qa[1].length ? "<p>" + qa[1].join(" ") + "</p>" : "") + "</div>";
          qa = null;
        }
      }
      (body || []).forEach(function (l) {
        l = String(l)
          .replace(/^[-*•]\s*/, "")
          .trim();
        if (!l) {
          fq();
          fp();
          return;
        }
        var m = l.match(/^([^?]{4,220}\?)\s*(.*)$/);
        if (m) {
          fp();
          fq();
          qa = [esc(m[1]), m[2] ? [esc(m[2])] : []];
          return;
        }
        if (qa) {
          qa[1].push(esc(l));
          return;
        }
        par.push(esc(l));
      });
      fq();
      fp();
      return h;
    }
    function richBody(body, head) {
      var h = "",
        ul = [],
        first = true;
      function fl() {
        if (ul.length) {
          h += '<ul class="av-ul">' + ul.join("") + "</ul>";
          ul = [];
        }
      }
      (body || []).forEach(function (l) {
        l = String(l).trim();
        if (!l) {
          fl();
          return;
        }
        var b = l.match(/^[-*•]\s*(.+)/);
        if (b) {
          ul.push("<li>" + esc(b[1]) + "</li>");
          first = false;
          return;
        }
        fl();
        var m = head && first && l.match(/^([^:]{2,48}):\s*(.*)$/);
        if (m) h += '<h4 class="av-ft-n">' + esc(m[1]) + "</h4>" + (m[2] ? "<p>" + esc(m[2]) + "</p>" : "");
        else h += "<p>" + esc(l) + "</p>";
        first = false;
      });
      fl();
      return h;
    }
    function sheetHtml(x, mid) {
      var F = x.f,
        S = x.s;
      /* la scheda di Shadowhunters Rebirth: una pagina del Registro del Conclave.
         Il ritratto sotto un arco gotico, i dati in colonna, le rune, Forgiati nel Fuoco
         Celeste, i talenti, le visioni (moodboard) e il racconto */
      var c = {
        villaggio: pick(F, "vocazione", "playbook", "classe"),
        razza: pick(F, "razza", "specie", "popolo"),
        regno: pick(F, "ruolo", "occupazione"),
        natale: pick(F, "dimora", "residenza", "istituto", "base"),
        casata: pick(F, "famiglia", "casata", "clan", "branco", "corte"),
        anno: pick(F, "rango", "grado"),
        alias: pick(F, "soprannome", "alias"),
        stilem: pick(F, "parabatai"),
        scuolam: pick(F, "sfogo", "vizio"),
        eta: pick(F, "eta"),
        pressione: pick(F, "sforzo", "stress"),
        esposizione: pick(F, "retaggio", "bruciatura", "esaurimento", "sete", "luna", "vincolo", "velo"),
        cicatrici: pick(F, "cicatrici", "trauma"),
        gadget: pick(F, "armi", "arma", "equipaggiamento"),
        talenti: pick(F, "talenti", "talento"),
        specialita: pick(F, "rune", "incantesimi", "doni"),
        handler: pick(F, "mentore"),
      };
      (window.SHR_ATTR || []).forEach(function (A) {
        A[3].forEach(function (k) {
          c[k[0]] = pick(F, k[0]);
        });
      });
      var v = villageOf(c) || NONE,
        race = window.shrRace ? window.shrRace(c) : null,
        name = pick(F, "nome") || "Senza nome",
        pic = urls(pick(F, "ritratto"))[0] || "",
        quote = pick(F, "citazione") || F._quote || "",
        volto = pick(F, "volto", "prestavolto"),
        side = window.excSide ? window.excSide(c) : null,
        tid = (location.search.match(/[?&]t=([0-9]+)/) || [])[1] || "",
        num = tid ? String(+tid % 10000).padStart(4, "0") : "0000",
        grade = window.incYear ? window.incYear(c) : "";
      var mood = urls(pick(F, "moodboard", "immagini", "galleria", "visioni"));
      var ms = secOf(S, /^moodboard|^immagini|^galleria|^visioni/);
      if (ms) mood = mood.concat(urls(ms.body.join(" ")));
      var age = c.eta ? (/^[0-9]+$/.test(c.eta.trim()) ? c.eta.trim() + " anni" : c.eta) : "";
      var R = window.SHR_RUNA || function () {
        return "";
      };
      var h = '<div class="al3-sheet av-sheet ex-ds shr-ds" style="--vc:' + v.c + '">';
      /* la copertina: il ritratto sotto l'arco, i dati a destra */
      h +=
        '<header class="ex-ds-cover shr-cover"><figure class="ex-ds-pic shr-port' + (pic ? "" : " is-none") + '">' +
        '<span class="shr-port-arch">' + (pic ? '<img src="' + esc(pic) + '" alt="Ritratto di ' + esc(name) + '">' : "<i>" + esc(name.charAt(0)) + "</i>") + '<span class="shr-port-glow" aria-hidden="true"></span></span>' +
        '<span class="shr-port-rune" aria-hidden="true">' + R(race && race.k === "nephilim" ? "rinascita" : "protezione") + "</span>" +
        '<figcaption class="shr-port-n"><b>' + esc(c.alias || name.split(" ")[0]) + "</b><small>" + esc(v.name || (race && race.n) || "Mondo delle Ombre") + "</small></figcaption>" +
        crest(v) +
        "</figure>";
      h +=
        '<div class="ex-ds-id"><p class="ex-ds-k"><b>Registro del Conclave</b><span>Voce n&deg; ' + num + "</span><span>New York &middot; 2027</span>" + (side ? '<span class="ex-al is-' + side.k + '">' + esc(side.n) + "</span>" : "") + "</p>" +
        "<h2>" + esc(name) + "</h2>" +
        '<p class="ex-ds-alias">' + esc([c.alias ? "“" + c.alias + "”" : "", v.name || c.villaggio, c.casata].filter(Boolean).join(" · ")) + "</p>" +
        (quote ? "<blockquote>" + esc(quote) + "</blockquote>" : "");
      h += '<dl class="ex-ds-data">';
      [
        ["Razza", c.razza || (race && race.n)],
        ["Vocazione", v.name ? v.name + " · " + v.land.split(":")[0] : c.villaggio],
        ["Famiglia", c.casata],
        ["Ruolo", c.regno],
        ["Rango", grade],
        ["Età", age],
        ["Dimora", c.natale],
        ["Parabatai", c.stilem],
        ["Mentore", c.handler],
        ["Sfogo", c.scuolam],
        ["Volto", volto],
      ].forEach(function (t) {
        if (!t[1]) return;
        h += "<div><dt>" + t[0] + "</dt><dd>" + esc(t[1]) + "</dd></div>";
      });
      h += "</dl></div></header>";
      /* le rune (o gli incantesimi, o i doni) */
      var gifts = String(c.specialita || "")
        .split(/\s*[,;]\s*/)
        .filter(Boolean);
      if (gifts.length) {
        var isNeph = race && race.k === "nephilim",
          gl = (race && race.gift) || "Doni";
        h +=
          '<section class="al3-sh-sec ex-ds-sec shr-gifts"><h3 class="al-box-h"><span>' + esc(gl) + "</span>" + (isNeph ? "Quelle che la stele traccia pi&ugrave; spesso" : ({ stregone: "Quello che la magia sa fare", fata: "Quello che le Corti concedono", vampiro: "Quello che il sangue concede", licantropo: "Quello che la luna concede", mondano: "Quello che la Vista mostra" }[race && race.k] || "Il dono del sangue")) + "</h3>" +
          '<div class="shr-glyphs' + (isNeph ? "" : " is-gift") + '">' +
          gifts
            .map(function (g, i) {
              var info = window.SHR_RUNA_INFO ? window.SHR_RUNA_INFO(g) : null;
              return (
                '<figure class="shr-glyph" style="--i:' + i + '">' + (isNeph ? R(g) : '<span class="shr-gift-k">' + (window.OLF_GLYPH ? window.OLF_GLYPH(v) : "") + "</span>") +
                "<figcaption><b>" + esc(isNeph && info ? info[0] : g) + "</b>" + (isNeph && info ? "<small>" + esc(info[1]) + "</small>" : "") + "</figcaption></figure>"
              );
            })
            .join("") +
          "</div></section>";
      }
      /* Forgiati nel Fuoco Celeste */
      var prot = AL.statTiles(c, false);
      if (prot)
        h +=
          '<section class="al3-sh-sec olf-sh-doti ex-ds-sec fc-sec"><h3 class="al-box-h"><span>Forgiati nel Fuoco Celeste</span>Azioni e stato</h3>' +
          (v.name ? '<p class="fc-voc" style="--vc:' + v.c + '">' + crest(v) + "<span><b>" + esc(v.name) + "</b><small>" + esc(v.land) + "</small></span></p>" : "") +
          prot +
          "</section>";
      /* i talenti: il nome basta, effetto e frequenza arrivano dal manuale */
      var TU = { sempre: "Sempre attivo", ronda: "Una volta per ronda", scena: "Una volta per scena", resistere: "Per resistere", "tra le ronde": "Tra una ronda e l’altra" };
      var GODS = window.OLF_GODS || [],
        GLY = window.OLF_GLYPH || function () {
          return "";
        };
      var tl = String(c.talenti || "")
        .split(/\s*[,;]\s*/)
        .filter(Boolean);
      if (tl.length) {
        h +=
          '<section class="al3-sh-sec ex-ds-sec fc-tal-sec"><h3 class="al-box-h"><span>Talenti</span>Quello che sa fare meglio di chiunque</h3><div class="fc-tals">' +
          tl
            .map(function (n, i) {
              var T = window.SHR_TALENTO ? window.SHR_TALENTO(n) : null,
                g =
                  (T &&
                    GODS.filter(function (x) {
                      return x.k === T.a;
                    })[0]) ||
                  v;
              return (
                '<article class="fc-tal" style="--tc:' + esc(g.c || v.c) + ";--i:" + i + '"><span class="fc-tal-g">' + GLY(g) + "</span><div>" +
                '<p class="fc-tal-k">' + esc(T ? (g.name || "") + " · " + (TU[T.u] || T.u) : "Talento personale") + "</p>" +
                "<h4>" + esc(T ? T.n : n) + "</h4>" +
                "<p>" + esc(T ? T.e : "Concordato con lo staff: l’effetto è scritto nella storia del personaggio.") + "</p></div></article>"
              );
            })
            .join("") +
          "</div></section>";
      }
      /* visioni (moodboard) e armi */
      function tags(s) {
        return String(s || "")
          .split(/\s*[,;·]\s*/)
          .filter(Boolean)
          .map(function (t) {
            return "<i>" + esc(t) + "</i>";
          })
          .join("");
      }
      var hasTr = c.gadget;
      if (mood.length || hasTr)
        h +=
          '<section class="ex-ds-band' + (mood.length ? "" : " no-mood") + (hasTr ? "" : " no-side") + '">' +
          (mood.length
            ? '<div class="ex-ds-mood"><h3 class="al-box-h"><span>Visioni</span>Quello che la Vista ricorda</h3><div class="al3-mood ex-mood shr-mood n' + Math.min(9, mood.length) + '">' +
              mood
                .slice(0, 9)
                .map(function (u) {
                  return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" loading="lazy"></a>';
                })
                .join("") +
              "</div></div>"
            : "") +
          (hasTr ? '<div class="ex-ds-side"><h3 class="al-box-h"><span>Armeria</span>Sempre con s&eacute;</h3><div class="ex-ds-traits"><div><span>Armi</span><p class="in-tags shr-tags">' + tags(c.gadget) + "</p></div></div></div>" : "") +
          "</section>";
      /* racconto */
      var T = [
        ["aspetto", "Aspetto", "eye"],
        ["carattere", "Carattere", "heart"],
        ["storia", "Storia", "scroll"],
        ["segreti", "Segreti", "user"],
      ]
        .map(function (t) {
          return [secOf(S, new RegExp("^" + t[0])), t[1], t[2]];
        })
        .filter(function (t) {
          return t[0];
        });
      if (T.length) {
        h += '<div class="al3-sh-tabs ex-ds-tabs"><div class="al3-tabbar" role="tablist">';
        T.forEach(function (t, i) {
          h += '<button type="button" class="al3-tab" role="tab" aria-selected="' + (i === 0) + '">' + t[1] + "</button>";
        });
        h += "</div>";
        T.forEach(function (t, i) {
          h += '<div class="al3-pane' + (t[1] === "Storia" ? " av-story" : "") + '"' + (i ? " hidden" : "") + ">" + (t[1] === "Storia" ? story(t[0].body) : paras(t[0].body)) + "</div>";
        });
        h += "</div>";
      }
      var cn = secOf(S, /^legami|^connession|^relazioni|^contatti/);
      h +=
        '<section class="al3-sh-sec ex-ds-sec"><h3 class="al-box-h"><span>Legami</span>Sangue, giuramenti e debiti</h3>' +
        (cn && sheetLines(cn).length ? '<div class="av-conns">' + sheetLines(cn).map(connCard).join("") + "</div>" : '<p class="al3-note">Legami non ancora indicati.</p>') +
        "</section>";
      h +=
        '<footer class="al3-sh-foot">' +
        ico("user") +
        '<span>Interpretato da <a href="' +
        esc(prof(mid)) +
        '"><b>' +
        esc(pick(F, "interpretato da") || "") +
        "</b></a></span>" +
        (volto ? "<span>Volto: <b>" + esc(volto) + "</b></span>" : "") +
        "<span>Sigillo: <b>Istituto di New York</b></span>" +
        "</footer>";
      return h + "</div>";
    }
    function sheet(li, mid) {
      var tbl = one("tr.center > td.right table.color", li);
      if (!tbl || one(".al3-sheet", li)) return;
      li.classList.add("al-is-sheet", "al3-is-sheet");
      var box = el("div", "al3-sheet-wrap", sheetHtml(sheetParse(tbl), mid));
      tbl.parentNode.insertBefore(box, tbl);
      tbl.classList.add("al3-hide");
      tabs(box);
    }
    function topic() {
      if (BID !== "topic") return;
      var tp = one(".topic");
      if (!tp) return;
      var ids = all(".nav a").map(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&;]f=([0-9]+)/);
        return m ? +m[1] : 0;
      });
      var game = ids.some(function (x) {
        return (C.turnSections || []).indexOf(String(x)) > -1;
      });
      var sheetSec = ids.some(function (x) {
        return (C.sheetSections || []).indexOf(String(x)) > -1;
      });
      tp.classList.add("al3-topic");
      if (game) tp.classList.add("al3-game");
      tools(tp);
      var posts = all("li.post", tp),
        PNO = +((location.search.match(/[?&;]st=([0-9]+)/) || [])[1] || 0),
        PLACE = (function () {
          var a = all(".nav a");
          return a.length > 1 ? tx(a[a.length - 1]) : "";
        })();
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/),
          mid = m ? m[1] : "";
        li.classList.add("al-post", "al3-post");
        metaBar(li);
        var tbl = one("tr.center > td.right table.color", li);
        editMark(li);
        if (game && tbl && mid) {
          var st0 = AL.postState(tbl);
          if (st0) {
            li._avst = st0;
            LAST[mid] = st0;
          }
          narr(tbl);
          PNO++;
          ribBottom(li, PNO, (st0 && st0.luogo) || PLACE);
        }
        if (sheetSec && tbl && /Nome\s*:/i.test(tbl.textContent) && /Ritratto\s*:/i.test(tbl.textContent)) return sheet(li, mid);
        if (mid) {
          if (game) card(li, mid, game);
          else acct(li, mid);
        }
      });
      acctMeta();
      quick(game);
      if (game && posts.length) summary(tp, posts);
    }
    function members() {
      if (BID !== "members") return;
      var box = one(".members"),
        rows = all(".members ol.big_list > li");
      if (!box || one(".al3-mem")) return;
      var ids = rows
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/);
          return m ? m[1] : "";
        })
        .filter(Boolean);
      var tbl = one(".skin_tbl", box),
        form = one(".title.bottom form", box);
      var wrap = el("section", "al3-mem");
      wrap.innerHTML =
        '<header class="al3-mem-h"><span class="al-kick">Il registro</span><h2>Lista utenti</h2><p>' +
        ids.length +
        (ids.length === 1 ? " utente" : " utenti") +
        ' in questa pagina</p></header><div class="al3-mem-grid"></div>';
      var grid = one(".al3-mem-grid", wrap);
      box.insertBefore(wrap, tbl);
      if (form) {
        var fb = el("div", "al3-mem-foot");
        fb.appendChild(form);
        wrap.appendChild(fb);
      }
      if (tbl) tbl.classList.add("al3-hide");
      Promise.all([
        P(W.apiUsers(ids)),
        P(W.sheetIndex()).catch(function () {
          return {};
        }),
      ])
        .then(function (r) {
          var users = r[0] || [],
            idx = r[1] || {},
            byId = {};
          (Array.isArray(users)
            ? users
            : Object.keys(users).map(function (k) {
                return users[k];
              })
          ).forEach(function (u) {
            byId[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = byId[id] || {},
              s = idx[id],
              g = tcGroup(u, "Nuovo arrivato");
            var seen = Date.parse(u.lastActivity || u.lastVisit || "");
            var cardE = el("article", "al3-uc");
            cardE.innerHTML =
              '<a class="al3-uc-ava" href="' +
              prof(id) +
              '">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : ico("user")) +
              "</a>" +
              '<div class="al3-uc-id"><a class="al3-uc-nick" href="' +
              prof(id) +
              '">' +
              esc(u.nickname || id) +
              "</a>" +
              (g ? '<span class="al3-grp">' + esc(g) + "</span>" : "") +
              "</div>" +
              '<dl class="al3-uc-st"><div><dt>' +
              ico("posts") +
              "Messaggi</dt><dd>" +
              esc(String(u.messages != null ? u.messages : "-")) +
              "</dd></div>" +
              "<div><dt>" +
              ico("cal") +
              "Iscritto</dt><dd>" +
              esc(dateIt(u.registration) || "-") +
              "</dd></div>" +
              "<div><dt>" +
              ico("clock") +
              "Visto</dt><dd>" +
              esc(isNaN(seen) ? "nascosto" : ago(seen)) +
              "</dd></div></dl>" +
              '<div class="al3-uc-ch">' +
              (s && s.ok
                ? '<span class="al3-wait">' + esc(s.title) + "</span>"
                : '<span class="al3-uc-none">' + (s ? "Scheda in revisione" : "Nessun personaggio") + "</span>") +
              "</div>";
            grid.appendChild(cardE);
            if (s && s.ok)
              P(W.getChar(id))
                .then(function (c) {
                  var v = villageOf(c) || NONE,
                    slot = one(".al3-uc-ch", cardE);
                  slot.style.setProperty("--vc", v.c);
                  slot.innerHTML =
                    '<a class="al3-uc-chr" href="' +
                    esc(s.href) +
                    '">' +
                    (c && c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
                    "<span><small>Personaggio</small><b>" +
                    esc((c && c.nome) || s.title) +
                    "</b><em>" +
                    esc([c && c.ruolo, v.name].filter(Boolean).join(" · ")) +
                    "</em></span>" +
                    (v.name ? crest(v) : "") +
                    "</a>";
                })
                .catch(function () {});
          });
        })
        .catch(function () {
          grid.innerHTML = '<p class="al3-note">Impossibile caricare la lista.</p>';
        });
    }
    function profile() {
      if (BID !== "profile") return;
      var pr = one(".profile");
      if (!pr || one(".al3-pf")) return;
      var mid = (location.search.match(/MID=([0-9]+)/) || [])[1] || "";
      var nick = tx(one(".nick", pr)),
        st = tx(one(".u_status dd", pr)).replace(/[*]/g, "").trim();
      var on = /online/i.test(st) && !/offline/i.test(st),
        grp = tx(one(".profile-group dd", pr));
      if (/^(utente|member)/i.test(grp)) grp = "Nuovo arrivato";
      var av = one(".left .avatar img", pr),
        mpA = one(".profile-mp dd a", pr),
        postsA = one("a.member_posts", pr);
      var editA = W.myId && String(W.myId()) === mid ? one('a[href*="CODE=01"]') : null;
      var SKIP = /profile-(title|www|location|interests|credits)/;
      var FI = {
        group: "shield",
        gender: "user",
        lang: "text",
        posts: "posts",
        joined: "cal",
        lastaction: "clock",
        favs: "heart",
        lastforum: "eye",
        search: "scroll",
        mp: "mail",
        email: "mail",
        contacts: "posts",
      };
      function btn(a, ic, t) {
        return a ? '<a class="al3-pf-btn" href="' + esc(a.getAttribute("href")) + '" title="' + t + '">' + ico(ic) + "<span>" + t + "</span></a>" : "";
      }
      function facts(list) {
        var box = el("div", "al3-pf-facts");
        list.forEach(function (dl) {
          if (!dl || !dl.className || SKIP.test(dl.className)) return;
          var dt = one("dt", dl),
            dd = one("dd", dl),
            k = (dl.className.match(/profile-([a-z]+)/) || [])[1];
          if (!dd) return;
          var f = el("div", "al3-pf-fact", ico(FI[k] || "dot") + "<span>" + esc(tx(dt) || "Discussioni") + "</span><b></b>"),
            b = one("b", f);
          while (dd.firstChild) b.appendChild(dd.firstChild);
          if (k === "group" && /^(utente|member)$/i.test(tx(b))) b.textContent = "Nuovo arrivato";
          if (k === "posts") b.textContent = tx(b).replace(/\s*[(][\s\S]*/, "");
          if (!tx(b) && !one("img", b)) b.textContent = "-";
          box.appendChild(f);
        });
        return box;
      }
      function dls(id) {
        var li = one("#" + id, pr);
        return li ? all(":scope > dl", li) : [];
      }
      var t1 = dls("tab1"),
        t2 = dls("tab2"),
        t3 = dls("tab3");
      var main = t1.concat(
        t2.filter(function (d) {
          return /profile-(posts|joined|lastaction)/.test(d.className);
        }),
      );
      var rest = t2.filter(function (d) {
        return main.indexOf(d) < 0;
      });
      var joined = tx(one(".profile-joined dd", pr)).split(",")[0];
      var root = el(
        "section",
        "al3-pf",
        '<header class="al3-pf-hero"><span class="al3-pf-wm" aria-hidden="true">' +
          NONE.kanji +
          '</span><div class="al3-pf-who"><span class="al3-pf-chip">Profilo</span><h1 class="al3-pf-name">' +
          esc(nick) +
          '</h1><p class="al3-pf-sub"><span' +
          (on ? ' class="is-on"' : "") +
          "><i></i>" +
          esc(on ? "Online" : st || "Offline") +
          "</span>" +
          (grp ? "<span><b>" + esc(grp) + "</b></span>" : "") +
          (joined ? "<span>Iscritto dal " + esc(joined) + "</span>" : "") +
          '</p></div><nav class="al3-pf-acts">' +
          btn(mpA, "mail", "Messaggio") +
          btn(postsA, "posts", "Messaggi") +
          btn(editA, "edit", "Modifica") +
          '</nav></header><div class="al3-pf-body"><aside class="al3-pf-side"><figure class="al3-pf-pic">' +
          (av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "") +
          '</figure><div class="al3-pf-plate"><i>' +
          NONE.kanji +
          "</i><b>" +
          esc(grp || "Viandante") +
          '</b><small>Gruppo</small></div></aside><div class="al3-pf-main"><div class="al3-pf-char is-none"><span><small>Personaggio</small><b>Nessuna scheda approvata</b></span></div><nav class="al3-pf-tabs">' +
          ["Generale", "Statistiche", "Contatti", "Firma", "Tracker"]
            .map(function (t, i) {
              return '<button type="button"' + (i ? "" : ' class="is-on"') + ">" + t + "</button>";
            })
            .join("") +
          "</nav></div></div>",
      );
      var mainEl = one(".al3-pf-main", root),
        panes = [];
      function pane(kid) {
        var p = el("div", "al3-pf-pane" + (panes.length ? "" : " is-on"));
        if (kid) p.appendChild(kid);
        mainEl.appendChild(p);
        panes.push(p);
        return p;
      }
      pane(facts(main));
      pane(facts(rest));
      pane(facts(t3));
      var sig = one("#tab4", pr),
        q = el("div", "al3-pf-sig");
      if (sig) while (sig.firstChild) q.appendChild(sig.firstChild);
      pane(tx(q) || one("img", q) ? q : el("p", "al3-pf-empty", "Nessuna firma."));
      var tw = pane(null),
        tb = one(".al3-pf-tabs button:last-child", root);
      function mvTr() {
        var tr = one("#tab102", pr);
        if (!tr) return false;
        tr.className = "";
        tr.style.display = "block";
        tw.appendChild(tr);
        tb.style.display = "";
        return true;
      }
      if (!mvTr()) {
        tb.style.display = "none";
        try {
          var mo = new MutationObserver(function () {
            if (mvTr()) mo.disconnect();
          });
          mo.observe(pr, { childList: true, subtree: true });
        } catch (e) {}
      }
      all(".al3-pf-tabs button", root).forEach(function (b, i) {
        b.addEventListener("click", function () {
          all(".al3-pf-tabs button", root).forEach(function (x, j) {
            x.classList.toggle("is-on", i === j);
          });
          panes.forEach(function (p, j) {
            p.classList.toggle("is-on", i === j);
          });
        });
      });
      pr.parentNode.insertBefore(root, pr);
      pr.style.display = "none";
      P(W.getChar(mid))
        .then(function (c) {
          var card = one(".al3-pf-char", root);
          if (!c || !c.nome || !c.sheet) {
            if (editA) card.insertAdjacentHTML("beforeend", '<a class="al3-pf-btn" href="/?f=65123447">' + ico("scroll") + "<span>Schedario</span></a>");
            return;
          }
          var v = villageOf(c) || NONE;
          root.style.setProperty("--vc", v.c);
          one(".al3-pf-wm", root).textContent = v.kanji;
          one(".al3-pf-plate", root).innerHTML =
            "<i>" + glyphOf(v) + "</i><b>" + esc(v.name || "Non riconosciuto") + "</b><small>" + esc(v.land || grp) + "</small>";
          var a = el(
            "a",
            "al3-pf-char",
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span><small>Personaggio</small><b>" +
              esc(c.nome) +
              "</b><em>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" \u00b7 ")) +
              "</em></span>" +
              ico("next"),
          );
          a.href = c.sheet.href;
          card.parentNode.replaceChild(a, card);
        })
        .catch(function () {});
    }
    function drawerMax() {
      var side = one(".al-side");
      if (!side) return;
      function fix() {
        var b = all(".al-bar", side);
        if (!b.length) return;
        var host = b[0].parentNode,
          h = "";
        b.forEach(function (bar) {
          var k = bar.classList.contains("al-bar-stamina") ? "stamina" : "chakra",
            v = maxOf(tx(one("b", bar)));
          if (v)
            h += '<div class="al3-maxv al3-maxv-' + k + '">' + ico(k) + "<b>" + v + "</b><span>" + (k === "chakra" ? "Chakra" : "Stamina") + "</span></div>";
          bar.parentNode.removeChild(bar);
        });
        if (h) host.insertAdjacentHTML("afterbegin", '<div class="al3-maxbox"><div class="al3-maxrow">' + h + "</div></div>");
      }
      fix();
      try {
        new MutationObserver(fix).observe(side, { childList: true, subtree: true });
      } catch (e) {}
    }
    function secView() {
      if (BID === "forum") {
        all(".navsub .buttons a.wg-btn").forEach(function (a) {
          a.classList.add("al3-icob");
          if (!a.title) a.title = tx(a);
        });
        var k = one("#keywords"),
          l = k && k.closest(".left");
        if (l) l.style.display = "none";
        all(".navsub.bottom .right select").forEach(function (s) {
          var r = s.closest(".right");
          if (r) r.style.display = "none";
        });
      }
      if (BID === "user" || BID === "msg")
        all("ul.list input").forEach(function (i) {
          if (/^(text|password|email|url|number)(?![\s\S])/.test(i.type)) i.classList.add("al3-in");
        });
      var sq = one("form.wg-fn-trigger input[name=q]");
      if (sq) {
        sq.removeAttribute("onblur");
        sq.removeAttribute("onfocus");
        if (sq.value === "Search") sq.value = "";
        sq.placeholder = "Ricerca";
      }
    }
    function boot() {
      setTimeout(function () {
        [topic, members, profile, drawerMax, secView].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var decodePage = W.decodePage,
      memberIds = W.memberIds,
      apiUsers = W.apiUsers,
      isHiddenUser = W.isHiddenUser,
      parseWhen = W.parseWhen;
    var PLUGIN_CSS =
      ".wg-fn{position: fixed;z-index: 9;top: 0;right: 0;bottom: 0;left: 0;display: none}.wg-fn.on{display: block}html.wg-fn-open{overflow: hidden}.wg-fn-back{position: absolute;top: 0;right: 0;bottom: 0;left: 0;background: rgba(7, 7, 7,.7);backdrop-filter: blur(4px);animation: wgFade .2s ease-out}@keyframes wgFade{from{opacity: 0}}@keyframes wgPop{from{opacity: 0;transform: translateY(-10px) scale(.98)}}@keyframes wgPulse{50%{opacity: .25}}.wg-fn-box{position: relative;display: flex;text-align: left;flex-direction: column;width: min(760px,calc(100vw - 32px));max-height: calc(86vh - 40px);margin: 11vh auto 0;overflow: hidden;background: var(--panel);border: 1px solid var(--line2);border-radius: 18px;box-shadow: 0 0 0 1px rgba(0,0,0,.5),0 40px 90px rgba(0,0,0,.75);animation: wgPop .22s cubic-bezier(.22,.8,.24,1)}.wg-fn-box::before{content: '';position: absolute;top: 0;left: 0;right: 0;height: 2px;background: linear-gradient(90deg,rgba(var(--acc-rgb),0),var(--gold),rgba(var(--acc-rgb),0))}.wg-fn-head{display: flex;align-items: center;gap: 14px;padding: 18px 22px;color: var(--gold-text);border-bottom: 1px solid var(--line2)}.wg-fn.is-loading .wg-fn-head svg{animation: wgPulse 1s ease-in-out infinite}.wg-fn-head .wg-fn-input{flex: 1 1 auto;min-width: 0;width: auto;height: auto;margin: 0;padding: 0;border: 0;border-radius: 0;outline: none;background: transparent;box-shadow: none;font: 400 19px/1.3 var(--f-text);color: var(--text-strong)}.wg-fn-head .wg-fn-input::placeholder{color: var(--faint)}.wg-fn kbd,.wg-fn-kbd{display: inline-flex;align-items: center;padding: 3px 7px;border-radius: 6px;background: var(--tile);border: 1px solid var(--line3);border-bottom-width: 2px;font: 700 10px/1.2 var(--f-heavy);letter-spacing: .06em;color: var(--muted)}.wg-fn-scopes{display: flex;flex-wrap: wrap;gap: 6px;padding: 12px 22px;border-bottom: 1px solid var(--line)}.wg-fn-scopes button{padding: 7px 12px;border: 1px solid var(--line2);border-radius: 20px;background: transparent;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);cursor: pointer;transition: background .15s,color .15s,border-color .15s}.wg-fn-scopes button:hover{color: var(--text-strong);border-color: var(--line3)}.wg-fn-scopes button.on{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-list{display: block;width: auto;flex: 1 1 auto;min-height: 120px;padding: 6px 12px 14px;overflow-y: auto;scrollbar-width: thin}.wg-fn-group h6{margin: 14px 10px 6px;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .2em;text-transform: uppercase;color: var(--gold-text)}.wg-fn-row{width: auto;display: flex;align-items: center;gap: 10px;padding: 8px 10px;border-radius: 12px;cursor: pointer;transition: background .12s}.wg-fn-main{flex: 1 1 auto;display: flex;align-items: center;gap: 14px;min-width: 0;color: inherit;text-decoration: none}.wg-fn-row.sel{background: var(--tile);box-shadow: inset 3px 0 0 var(--acc,var(--gold))}.wg-fn-ico,.wg-fn-ava{flex: 0 0 38px;display: flex;align-items: center;justify-content: center;width: 38px;height: 38px;overflow: hidden;border-radius: 10px;background: var(--panel2);border: 1px solid var(--line2);font: 700 16px var(--f-title);color: var(--acc,var(--muted));transition: background .12s,color .12s,border-color .12s}.wg-fn-row.sel .wg-fn-ico{color: var(--on-acc);background: var(--acc,var(--gold));border-color: var(--acc,var(--gold))}.wg-fn-ava img{display: block;width: 100%;height: 100%;object-fit: cover}.wg-fn-txt{flex: 1 1 auto;display: flex;flex-direction: column;gap: 3px;min-width: 0}.wg-fn-txt b{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 700 14px/1.25 var(--f-text);color: var(--text-strong)}.wg-fn-txt small{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 600 11px/1.3 var(--f-text);color: var(--dim)}.wg-fn-here .wg-fn-txt small{display: -webkit-box;white-space: normal;-webkit-line-clamp: 2;-webkit-box-orient: vertical;font: 14px/1.4 var(--f-quote);color: var(--muted)}.wg-fn mark{padding: 0 1px;border-radius: 3px;background: rgba(var(--acc-rgb),.3);color: inherit}.wg-fn-new{flex: 0 0 auto;display: inline-flex;align-items: center;gap: 5px;padding: 6px 10px;border-radius: 8px;border: 1px solid var(--line2);font: 900 9px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);opacity: 0;transition: opacity .15s,background .15s,color .15s}.wg-fn-row.sel .wg-fn-new,.wg-fn-row:hover .wg-fn-new{opacity: 1}.wg-fn-new:hover{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-empty{margin: 34px 0;text-align: center;font: italic 16px var(--f-quote);color: var(--muted)}.wg-fn-foot{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 8px 16px;padding: 11px 22px;background: var(--head);border-top: 1px solid var(--line2);font: 700 10.5px var(--f-text);color: var(--dim)}.wg-fn-foot>span{display: inline-flex;align-items: center;gap: 4px}.wg-fn-foot kbd{margin: 0 2px}.wg-fn-state{margin-right: 8px;font-style: normal}.wg-fn-refresh{padding: 5px 10px;border: 1px solid var(--line2);border-radius: 7px;background: var(--tile);font: 900 9px var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--soft);cursor: pointer}.wg-fn-refresh:hover{color: var(--on-acc);background: var(--gold)}.menuwrap .wg-fn-trigger{position: relative}.menuwrap .wg-fn-trigger input{width: 170px;padding-right: 58px;cursor: pointer}.menuwrap .wg-fn-kbd{position: absolute;top: 50%;right: 20px;transform: translateY(-50%);pointer-events: none}.wg-flash{animation: wgFlash 2.4s ease-out}@keyframes wgFlash{0%,35%{box-shadow: 0 0 0 3px var(--gold),0 0 40px rgba(var(--acc-rgb),.35)}100%{box-shadow: 0 0 0 0 rgba(var(--acc-rgb),0)}}@media screen and (max-width: 768px){.wg-fn-box{max-height: calc(100vh - 90px);margin-top: 12px}.wg-fn-foot>span:first-child{display: none}}.wg-bar-compact .menuwrap .right .wg-nav-label{display: none}.wg-bar-boxed .menuwrap .wg-fn-trigger input{box-sizing: border-box;width: 120px;padding-right: 12px}.wg-bar-boxed .menuwrap .wg-nav a{gap: 5px}.wg-bar-boxed .menuwrap .wg-nav-label{letter-spacing: .02em}.wg-bar-boxed .menuwrap .wg-nav a{padding: 0 5px}.wg-bar-boxed .menuwrap .icon>a{padding: 0 6px}.menuwrap .wg-nav .wg-nav-label{display: none}";
    if (!d.getElementById("wg-plugin-css")) {
      var stl = d.createElement("style");
      stl.id = "wg-plugin-css";
      stl.textContent = PLUGIN_CSS;
      d.head.appendChild(stl);
    }
    var FN = { el: null, idx: null, loading: null, sel: 0, items: [], scope: "all" };
    var FN_SCOPES = [
      ["all", "Tutto"],
      ["section", "Sezioni"],
      ["topic", "Discussioni"],
      ["user", "Personaggi"],
      ["page", "Pagine"],
      ["here", "In questa pagina"],
    ];
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function slug(str) {
      return fold(str)
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .join("-");
    }
    function fetchDoc(url) {
      return fetch(url, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function pool(list, n, fn) {
      var i = 0,
        workers = [];
      function next() {
        if (i >= list.length) return Promise.resolve();
        var item = list[i++];
        return Promise.resolve()
          .then(function () {
            return fn(item);
          })
          .catch(function () {})
          .then(next);
      }
      for (var k = 0; k < n; k++) workers.push(next());
      return Promise.all(workers);
    }
    function topicRows(doc, sec) {
      return qa(".big_list > li", doc)
        .map(function (li) {
          var a = qa(".bb a", li).filter(function (x) {
            var h = x.getAttribute("href") || "";
            return /[?&]t=\d+/.test(h) && !/[?&](st|view)=/.test(h);
          })[0];
          if (!a) return null;
          var who = q(".xx a", li);
          return {
            type: "topic",
            title: txt(a),
            href: a.getAttribute("href"),
            sub: sec.title + (who ? " \u00b7 " + txt(who) : ""),
            when: txt(q(".zz .when", li)),
          };
        })
        .filter(Boolean);
    }
    function secRow(li, cat) {
      var a = q(".web a", li);
      if (!a || (C.hiddenSections || []).indexOf(li.id) > -1) return null;
      return {
        type: "section",
        id: li.id,
        title: txt(a),
        href: a.getAttribute("href"),
        sub: cat,
        desc: txt(q(".desc", li)),
        topics: parseInt(txt(q(".yy em", li)).replace(/\D/g, ""), 10) || 0,
        subs: qa(".subs a", li).length,
      };
    }
    function buildIndex() {
      var hit = store("wg-fn3");
      if (hit && hit.sections && hit.t > Date.now() - 36e5) return Promise.resolve(hit);
      var idx = { t: Date.now(), sections: [], topics: [], pages: [] };
      (C.rail || []).forEach(function (r) {
        if (!r.group && r.href && r.href !== "#" && r.href !== "/?act=Search")
          idx.pages.push({ type: "page", title: r.label, href: r.href, sub: "Pagina", icon: r.icon });
      });
      var book = Promise.all(
        [
          ["regolamento", "Regolamento", "book"],
          ["ambientazione", "Ambientazione", "scroll"],
        ].map(function (pg) {
          return fetchDoc("/?pag=" + pg[0])
            .then(function (doc) {
              qa(".wg-ch", doc).forEach(function (ch) {
                idx.pages.push({
                  type: "page",
                  title: txt(q("h2", ch)),
                  href: "/?pag=" + pg[0] + "#" + ch.id,
                  sub: pg[1] + " \u00b7 " + txt(q(".wg-ch-title span", ch)),
                  icon: pg[2],
                  kw: qa("h3, h4, .wg-rules b, .wg-kcard b", ch).map(txt).join(" "),
                });
              });
            })
            .catch(function () {});
        }),
      );
      var secs = fetchDoc("/").then(function (doc) {
        qa(".board .big_list > li[id]", doc).forEach(function (li) {
          var cat = li.closest(".skin_tbl"),
            row = secRow(li, cat ? txt(q(".mtitle", cat)) : "");
          if (row) idx.sections.push(row);
        });
        var main = idx.sections.filter(function (x) {
          return x.topics > 0 || x.subs;
        });
        return pool(main, 4, function (sec) {
          return fetchDoc(sec.href).then(function (doc) {
            var subs = qa(".big_list > li[id]", doc)
              .filter(function (li) {
                return /^f\d+/.test(li.id);
              })
              .map(function (li) {
                return secRow(li, sec.title);
              })
              .filter(Boolean);
            idx.sections = idx.sections.concat(subs);
            idx.topics = idx.topics.concat(topicRows(doc, sec));
            return pool(
              subs.filter(function (x) {
                return x.topics > 0;
              }),
              3,
              function (sub) {
                return fetchDoc(sub.href).then(function (d2) {
                  idx.topics = idx.topics.concat(topicRows(d2, sub));
                });
              },
            );
          });
        });
      });
      return Promise.all([book, secs]).then(function () {
        var seen = {};
        idx.topics = idx.topics.filter(function (x) {
          var k = (x.href.match(/[?&]t=(\d+)/) || [])[1];
          if (!k || seen[k]) return false;
          seen[k] = 1;
          return true;
        });
        store("wg-fn3", idx);
        return idx;
      });
    }
    function roster() {
      var hit = store("wg-roster");
      if (hit && hit.list && hit.t > Date.now() - 18e5) return Promise.resolve(hit.list);
      return memberIds()
        .then(apiUsers)
        .then(function (users) {
          var list = users
            .filter(function (u) {
              return !+u.banned && !isHiddenUser(u.nickname);
            })
            .map(function (u) {
              return {
                type: "user",
                title: u.nickname,
                href: "/?act=Profile" + AMP + "MID=" + u.id,
                sub: tcGroup(u, "Nuovo arrivato"),
                ava: u.avatar || "",
                cls: (u.group && u.group["class"]) || "",
              };
            });
          store("wg-roster", { t: Date.now(), list: list });
          return list;
        });
    }
    function inPage(qq) {
      if (d.body.id !== "topic" || qq.length < 3) return [];
      var out = [];
      qa(".topic li.post").forEach(function (post) {
        var c = q(".color", post);
        if (!c) return;
        var text = (c.innerText || c.textContent).replace(/\s+/g, " ").trim(),
          i = fold(text).indexOf(qq);
        if (i < 0) return;
        out.push({
          type: "here",
          title: txt(q(".al-pc-pic:not(.al-pc-nopic)~.al-pc-name span", post)) || txt(q(".nick", post)) || "Messaggio",
          href: "#",
          snip: (i > 60 ? "\u2026" : "") + text.slice(Math.max(0, i - 60), i + qq.length + 80) + "\u2026",
          post: post,
        });
      });
      return out;
    }
    function score(it, toks) {
      var t = fold(it.title),
        hay = fold((it.sub || "") + " " + (it.desc || "") + " " + (it.kw || "")),
        sc = 0;
      for (var i = 0; i < toks.length; i++) {
        var k = toks[i],
          p = t.indexOf(k);
        if (p === 0) sc += 6;
        else if (p > 0) sc += t.charAt(p - 1) === " " ? 4 : 2;
        else if (hay.indexOf(k) > -1) sc += 1;
        else return 0;
      }
      return sc;
    }
    function mark(text, toks) {
      var f = fold(text),
        out = "",
        i = 0,
        hits = [];
      toks.forEach(function (k) {
        var p = f.indexOf(k);
        if (p > -1) hits.push([p, p + k.length]);
      });
      hits
        .sort(function (a, b) {
          return a[0] - b[0];
        })
        .forEach(function (h) {
          if (h[0] < i) return;
          out += esc(text.slice(i, h[0])) + "<mark>" + esc(text.slice(h[0], h[1])) + "</mark>";
          i = h[1];
        });
      return out + esc(text.slice(i));
    }
    function fnRow(it, i, toks) {
      var sub = it.sub || "",
        extra = "",
        ico,
        acc = "";
      if (it.type === "user")
        ico = '<span class="wg-fn-ava">' + (isUrl(it.ava) ? '<img src="' + esc(it.ava) + '" alt="">' : esc(it.title.charAt(0))) + "</span>";
      else
        ico =
          '<span class="wg-fn-ico">' +
          svg(it.type === "section" ? "shield" : it.type === "topic" ? "scroll" : it.type === "here" ? "chat" : it.icon || "book", 16) +
          "</span>";
      if (it.type === "section") {
        var fid = (it.href.match(/[?&]f=(\d+)/) || [])[1],
          cfg = C.sections && C.sections["f" + fid];
        if (cfg && cfg.acc) acc = ' style="--acc: ' + esc(cfg.acc) + '"';
        if (it.topics) sub += (sub ? " \u00b7 " : "") + it.topics + (it.topics === 1 ? " discussione" : " discussioni");
        if (fid)
          extra =
            '<a class="wg-fn-new" href="/?act=Post' +
            AMP +
            "CODE=00" +
            AMP +
            "f=" +
            fid +
            '" title="Apri una nuova discussione qui">' +
            svg("plus", 12) +
            "<span>Nuova</span></a>";
      }
      if (it.type === "topic" && it.when) sub += " \u00b7 " + it.when;
      return (
        '<div class="wg-fn-row wg-fn-' +
        it.type +
        '" data-i="' +
        i +
        '" role="option"' +
        acc +
        '><a class="wg-fn-main" href="' +
        esc(it.href || "#") +
        '">' +
        ico +
        '<span class="wg-fn-txt"><b class="' +
        esc(it.cls || "") +
        '">' +
        (it.type === "here" ? esc(it.title) : mark(it.title, toks)) +
        "</b>" +
        "<small>" +
        (it.type === "here" ? mark(it.snip, toks) : esc(sub)) +
        "</small></span></a>" +
        extra +
        "</div>"
      );
    }
    function fnRender() {
      if (!FN.el) return;
      var raw = q(".wg-fn-input", FN.el).value.trim(),
        qq = fold(raw),
        toks = qq.split(/\s+/).filter(Boolean);
      var idx = FN.idx || { sections: [], topics: [], pages: [], users: [] },
        groups = [],
        all = FN.scope === "all";
      function add(type, label, items, limit) {
        if (!all && FN.scope !== type) return;
        if (items.length) groups.push([label, items.slice(0, all ? limit : 60)]);
      }
      function find(arr) {
        return arr
          .map(function (it) {
            return [score(it, toks), it];
          })
          .filter(function (x) {
            return x[0];
          })
          .sort(function (a, b) {
            return b[0] - a[0];
          })
          .map(function (x) {
            return x[1];
          });
      }
      if (!toks.length) {
        add(
          "page",
          "Vai a",
          idx.pages
            .filter(function (p) {
              return p.sub === "Pagina";
            })
            .concat(
              all
                ? []
                : idx.pages.filter(function (p) {
                    return p.sub !== "Pagina";
                  }),
            ),
          12,
        );
        if (all || FN.scope === "section") {
          var cats = {},
            order = [];
          idx.sections.forEach(function (x) {
            var c = x.sub || "Sezioni";
            if (!cats[c]) {
              cats[c] = [];
              order.push(c);
            }
            cats[c].push(x);
          });
          order.forEach(function (c) {
            groups.push([c, cats[c]]);
          });
        }
        add(
          "topic",
          "Discussioni recenti",
          idx.topics.slice().sort(function (a, b) {
            return parseWhen(b.when) - parseWhen(a.when);
          }),
          6,
        );
        add("user", "Personaggi", idx.users || [], 0);
      } else {
        add("section", "Sezioni", find(idx.sections), 6);
        add("topic", "Discussioni", find(idx.topics), 8);
        add("user", "Personaggi", find(idx.users || []), 6);
        add("page", "Pagine e regolamento", find(idx.pages), 5);
        if (d.body.id === "topic") add("here", "In questa pagina", inPage(qq), 6);
      }
      FN.items = [];
      var html = groups
        .filter(function (g) {
          return g[1].length;
        })
        .map(function (g) {
          return (
            '<div class="wg-fn-group"><h6>' +
            esc(g[0]) +
            "</h6>" +
            g[1]
              .map(function (it) {
                return fnRow(it, FN.items.push(it) - 1, toks);
              })
              .join("") +
            "</div>"
          );
        })
        .join("");
      if (!html)
        html =
          '<p class="wg-fn-empty">' +
          (FN.loading
            ? "Sto interrogando le stelle\u2026"
            : FN.scope === "here" && qq.length < 3
              ? "Scrivi almeno 3 lettere per cercare nei messaggi di questa pagina."
              : toks.length
                ? "Nessun risultato per \u201c" + esc(raw) + "\u201d."
                : "Niente da mostrare, per ora.") +
          "</p>";
      q(".wg-fn-list", FN.el).innerHTML = html;
      if (FN.sel >= FN.items.length) FN.sel = 0;
      fnHi(false);
    }
    function fnHi(scroll) {
      qa(".wg-fn-row", FN.el).forEach(function (r) {
        var on = +r.getAttribute("data-i") === FN.sel;
        r.classList.toggle("sel", on);
        if (on && scroll) r.scrollIntoView({ block: "nearest" });
      });
    }
    function fnHere(it) {
      fnClose();
      it.post.scrollIntoView({ behavior: "smooth", block: "center" });
      it.post.classList.add("wg-flash");
      setTimeout(function () {
        it.post.classList.remove("wg-flash");
      }, 2400);
    }
    function fnEnter(newTab) {
      var it = FN.items[FN.sel];
      if (!it) return;
      if (it.type === "here") {
        fnHere(it);
        return;
      }
      var a = q('.wg-fn-row[data-i="' + FN.sel + '"] .wg-fn-main', FN.el);
      if (a) a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true, ctrlKey: !!newTab, metaKey: !!newTab }));
    }
    function fnLoad(force) {
      if (force) {
        store("wg-fn3", {});
        store("wg-roster", {});
        FN.idx = null;
      }
      if (FN.idx || FN.loading) return;
      var st = q(".wg-fn-state", FN.el);
      st.textContent = "Sto interrogando le stelle\u2026";
      FN.el.classList.add("is-loading");
      FN.loading = Promise.all([
        buildIndex(),
        roster().catch(function () {
          return [];
        }),
      ])
        .then(function (r) {
          FN.idx = r[0];
          FN.idx.users = r[1];
          st.textContent = "Indice delle " + new Date(FN.idx.t).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
        })
        .catch(function () {
          st.textContent = "Indice non disponibile";
        })
        .then(function () {
          FN.loading = null;
          FN.el.classList.remove("is-loading");
          fnRender();
        });
    }
    function fnBuild() {
      var el = d.createElement("div"),
        scopes = FN_SCOPES.filter(function (x) {
          return x[0] !== "here" || d.body.id === "topic";
        });
      el.className = "wg-fn";
      el.style.zIndex = "99000";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", "Cerca su Shadowhunters Rebirth");
      el.innerHTML =
        '<div class="wg-fn-back"></div><div class="wg-fn-box">' +
        '<div class="wg-fn-head">' +
        svg("search", 18) +
        '<input class="wg-fn-input" type="text" placeholder="Cerca sezioni, discussioni, personaggi\u2026" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>' +
        '<div class="wg-fn-scopes">' +
        scopes
          .map(function (x, i) {
            return '<button type="button" data-scope="' + x[0] + '"' + (i ? "" : ' class="on"') + ">" + x[1] + "</button>";
          })
          .join("") +
        "</div>" +
        '<div class="wg-fn-list" role="listbox"></div>' +
        '<div class="wg-fn-foot"><span><kbd>\u2191</kbd><kbd>\u2193</kbd> scegli <kbd>Invio</kbd> apri <kbd>Tab</kbd> filtro</span>' +
        '<span><i class="wg-fn-state"></i><button type="button" class="wg-fn-refresh">Aggiorna</button></span></div></div>';
      d.body.appendChild(el);
      FN.el = el;
      var inp = q(".wg-fn-input", el),
        list = q(".wg-fn-list", el);
      function setScope(b) {
        FN.scope = b.getAttribute("data-scope");
        qa("[data-scope]", el).forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        FN.sel = 0;
        fnRender();
      }
      inp.addEventListener("input", function () {
        FN.sel = 0;
        fnRender();
      });
      inp.addEventListener("keydown", function (e) {
        var n = FN.items.length;
        if ((e.key === "ArrowDown" || e.key === "ArrowUp") && n) {
          e.preventDefault();
          FN.sel = (FN.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
          fnHi(true);
        } else if (e.key === "Enter") {
          e.preventDefault();
          fnEnter(e.ctrlKey || e.metaKey);
        } else if (e.key === "Tab") {
          e.preventDefault();
          var bs = qa("[data-scope]", el),
            cur = bs
              .map(function (b) {
                return b.getAttribute("data-scope");
              })
              .indexOf(FN.scope);
          setScope(bs[(cur + (e.shiftKey ? -1 : 1) + bs.length) % bs.length]);
        }
      });
      q(".wg-fn-back", el).addEventListener("click", fnClose);
      q(".wg-fn-refresh", el).addEventListener("click", function () {
        fnLoad(true);
        inp.focus();
      });
      q(".wg-fn-scopes", el).addEventListener("click", function (e) {
        var b = e.target.closest("[data-scope]");
        if (b) {
          setScope(b);
          inp.focus();
        }
      });
      list.addEventListener("click", function (e) {
        var row = e.target.closest("[data-i]"),
          it = row && FN.items[+row.getAttribute("data-i")];
        if (!it) return;
        if (it.type === "here") {
          e.preventDefault();
          fnHere(it);
        } else if (!e.target.closest("a")) {
          FN.sel = +row.getAttribute("data-i");
          fnEnter(e.ctrlKey || e.metaKey);
        }
      });
      list.addEventListener("mousemove", function (e) {
        var row = e.target.closest("[data-i]");
        if (row && +row.getAttribute("data-i") !== FN.sel) {
          FN.sel = +row.getAttribute("data-i");
          fnHi(false);
        }
      });
    }
    function goTo(url) {
      var a = d.createElement("a");
      a.setAttribute("href", url);
      d.body.appendChild(a);
      a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true }));
    }
    function fnOpen(text) {
      if (W.BASE) {
        goTo(W.BASE + "/#cerca");
        return;
      }
      if (!FN.el) fnBuild();
      var inp = q(".wg-fn-input", FN.el);
      FN.el.classList.add("on");
      d.documentElement.classList.add("wg-fn-open");
      inp.value = text || "";
      FN.sel = 0;
      fnLoad(false);
      fnRender();
      setTimeout(function () {
        inp.focus();
        inp.select();
      }, 40);
    }
    function fnClose() {
      if (!FN.el) return;
      FN.el.classList.remove("on");
      d.documentElement.classList.remove("wg-fn-open");
    }
    function buildFastNav() {
      d.addEventListener("keydown", function (e) {
        var tag = (e.target && e.target.tagName) || "",
          typing = /input|textarea|select/i.test(tag) || (e.target && e.target.isContentEditable);
        var open = FN.el && FN.el.classList.contains("on");
        if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
          e.preventDefault();
          if (open) fnClose();
          else fnOpen();
        } else if (e.key === "/" && !typing && !open) {
          e.preventDefault();
          fnOpen();
        } else if (e.key === "Escape" && open) fnClose();
      });
      qa(".menuwrap form").forEach(function (f) {
        if (f.id === "loginForm" || q("input[type=password]", f)) return;
        var inp = q("input[type=search], input[name=keyword], input[name=q], input[type=text], input:not([type])", f);
        if (!inp || f.getAttribute("data-wg")) return;
        f.setAttribute("data-wg", "1");
        f.classList.add("wg-fn-trigger");
        inp.setAttribute("readonly", "readonly");
        inp.setAttribute("placeholder", "Cerca\u2026");
        inp.insertAdjacentHTML("afterend", '<kbd class="wg-fn-kbd">Ctrl K</kbd>');
        f.addEventListener("submit", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("mousedown", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("focus", function () {
          inp.blur();
          fnOpen();
        });
      });
      qa('a[href*="act=Search"]')
        .filter(function (a) {
          return (a.getAttribute("href") || "").indexOf("CODE") < 0;
        })
        .forEach(function (a) {
          a.addEventListener("click", function (e) {
            e.preventDefault();
            fnOpen();
          });
        });
      if (location.hash === "#cerca") {
        if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
        fnOpen();
      }
    }
    function buildGuestBar() {
      var f = d.getElementById("loginForm");
      if (!f || f.getAttribute("data-wg")) return;
      f.setAttribute("data-wg", "1");
      f.classList.add("wg-login");
      f.setAttribute("autocomplete", "on");
      var el = f.elements,
        u = el.UserName,
        p = el.PassWord,
        us = el.UserSafe;
      if (u) {
        if (/nick|mail/i.test(u.value)) u.value = "";
        ["onfocus", "onblur"].forEach(function (k) {
          u.removeAttribute(k);
        });
        u.setAttribute("placeholder", "Nome o email");
        u.setAttribute("autocomplete", "username");
        u.setAttribute("aria-label", "Nome o email");
        u.classList.add("wg-li-in");
      }
      if (p) {
        p.removeAttribute("onblur");
        p.style.display = "";
        p.setAttribute("placeholder", "Password");
        p.setAttribute("autocomplete", "current-password");
        p.setAttribute("aria-label", "Password");
        p.classList.add("wg-li-in");
      }
      if (el.PassSafe) el.PassSafe.remove();
      d.addEventListener(
        "submit",
        function (e) {
          if (e.target === f && us && u) us.value = u.value ? 1 : 0;
        },
        true,
      );
      var sub = q("input[type=submit]", f);
      if (sub) {
        sub.value = "Entra";
        sub.classList.add("wg-li-go");
      }
      var reg = q("a em", f);
      if (reg) {
        reg.parentNode.classList.add("wg-login-reg");
        reg.textContent = "Registrati";
      }
      qa(".login_with .btn-social:not(.login-dropdown) > span", f.parentNode).forEach(function (sp) {
        var img = q("img", sp),
          b = sp.parentNode;
        b.setAttribute("title", "Accedi con " + (b.getAttribute("data-service") || ""));
        if (img) sp.innerHTML = img.outerHTML;
      });
      var tg = q(".login_with .login-dropdown", f.parentNode);
      if (tg) {
        tg.setAttribute("title", "Altri modi per accedere");
        tg.innerHTML = svg("down", 12);
      }
      f.insertAdjacentHTML("beforebegin", '<span class="wg-guest-hi"><small>Benvenuto,</small><b>viandante</b></span>');
    }
    if (d.body.classList.contains("guest")) W.safe(buildGuestBar);
    W.safe(buildFastNav);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.alDone) return;
    W.alDone = true;
    var C = W.C || {},
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      villageByText = AL.villageByText,
      crest = AL.crest,
      ago = AL.ago,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function store(k, v) {
      try {
        if (arguments.length > 1) localStorage.setItem(k, v);
        else return localStorage.getItem(k);
      } catch (e) {}
      return null;
    }
    function getDoc(url, ttl) {
      var key = "al-doc:" + url,
        now = Date.now(),
        hit = null;
      try {
        hit = JSON.parse(sessionStorage.getItem(key) || "null");
      } catch (e) {}
      if (hit && hit.t > now - (ttl || 9e4)) return Promise.resolve(new DOMParser().parseFromString(hit.h, "text/html"));
      return fetch(url, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          try {
            sessionStorage.setItem(key, JSON.stringify({ t: now, h: html }));
          } catch (e) {}
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function rowInfo(li, place) {
      var web = q(".web a", li),
        zz = q(".zz", li);
      if (!web || !zz) return null;
      var whenEl = q(".when", zz),
        when = whenEl ? txt(whenEl) : "";
      if (!when) return null;
      var whoA = q(".who a", zz),
        whereA = q(".where a", zz),
        whenA = q(".when a", zz);
      var isTopic = /(^| )t[0-9]+/.test(li.className);
      var r = {
        title: isTopic ? txt(web) : whereA ? txt(whereA) : "",
        href: isTopic ? (whenA ? whenA.getAttribute("href") : web.getAttribute("href")) : whereA ? whereA.getAttribute("href") : "",
        place: isTopic ? place || "" : txt(web),
        who: whoA ? txt(whoA) : "",
        whoHref: whoA ? whoA.getAttribute("href") : "",
        when: when,
        t: W.parseWhen(when) || 0,
      };
      return r.href ? r : null;
    }
    function feedItem(r) {
      return (
        '<a class="al-fi" href="' +
        esc(r.href) +
        '">' +
        W.avatarBox({ who: r.who || "?", whoHref: r.whoHref || "" }) +
        '<span class="al-fi-txt"><b>' +
        esc(r.title || "Discussione") +
        "</b><small>" +
        (r.place ? esc(r.place) : "") +
        (r.place && r.who ? " · " : "") +
        (r.who ? "di " + esc(r.who) : "") +
        "</small></span><time>" +
        esc(ago(r.t)) +
        "</time></a>"
      );
    }
    function pool(v) {
      var s = String(v || ""),
        m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
      if (m) return { cur: +m[1], max: +m[2] };
      var n = num(s);
      return isNaN(n) ? null : { cur: n, max: 100 };
    }
    function fact(f) {
      return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }
    function natura(c) {
      return c.natura
        ? '<p class="al-nat">' +
            c.natura
              .split(/[,;\/]+/)
              .map(function (x) {
                x = x.trim();
                return x ? "<i>" + esc(x) + "</i>" : "";
              })
              .join("") +
            "</p>"
        : "";
    }
    function charName(c) {
      return c.nome || "";
    }
    function drawer() {
      if (d.body.classList.contains("guest") || q("#al-side")) return;
      var me = W.myId();
      if (!me) return;
      var side = d.createElement("aside");
      side.id = "al-side";
      side.className = "al-side";
      side.setAttribute("aria-label", "Portfolio");
      side.innerHTML =
        '<div class="al-side-head"><span>Portfolio</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-side-body"><p class="al-muted">Caricamento…</p></div>';
      var tab = d.createElement("button");
      tab.type = "button";
      tab.id = "al-side-tab";
      tab.className = "al-side-tab";
      tab.setAttribute("aria-controls", "al-side");
      tab.innerHTML = '<span class="al-tab-k">\u2726</span><span class="al-tab-l">Portfolio</span>';
      d.body.appendChild(side);
      d.body.appendChild(tab);
      function set(open) {
        d.body.classList.toggle("al-side-open", open);
        tab.setAttribute("aria-expanded", String(open));
        store("al-side", open ? "1" : "0");
      }
      set(store("al-side") === "1");
      tab.addEventListener("click", function () {
        set(!d.body.classList.contains("al-side-open"));
      });
      q(".al-side-x", side).addEventListener("click", function () {
        set(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-side-open")) set(false);
      });
      var done = function (c) {
        W.safe(function () {
          fillSide(side, tab, c || {});
        });
      };
      if (window.OLF_PG)
        W.safe(function () {
          window.OLF_PG.portfolio(side, tab);
        });
      else if (W.getChar)
        W.getChar(me).then(done, function () {
          done(null);
        });
      else done(null);
    }
    function fillSide(side, tab, c) {
      var body = q(".al-side-body", side),
        sheet = c.sheet;
      if (!sheet) {
        body.innerHTML =
          '<div class="al-me-pic al-me-empty-pic">' +
          crest(NONE, "al-crest-big") +
          "</div>" +
          '<div class="al-me-empty"><b>Nessun personaggio, ancora</b><p>Il tuo personaggio prende vita con la scheda: ritratto, razza, vocazione e Fuoco Celeste compariranno qui.</p>' +
          '<a class="al-btn al-btn-main" href="/?f=65123449">Crea la scheda</a></div>';
        return;
      }
      var v = villageOf(c) || NONE;
      side.style.setProperty("--vc", v.c);
      tab.style.setProperty("--vc", v.c);
      q(".al-tab-k", tab).textContent = v.kanji;
      var name = charName(c) || sheet.title || "Senza nome";
      var h =
        '<div class="al-me-pic">' +
        (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : '<span class="al-me-ph">' + esc(name.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>";
      h += '<div class="al-me-name"><b>' + esc(name) + "</b><small>" + esc([c.alias, c.ruolo].filter(Boolean).join(" · ")) + "</small></div>";
      if (!sheet.ok) h += '<p class="al-me-wait">Scheda in attesa di approvazione</p>';
      var age = c.eta ? (/^[0-9]+$/.test(String(c.eta).trim()) ? String(c.eta).trim() + " anni" : c.eta) : "";
      var facts = [
        ["Razza", c.razza || (window.shrRace && window.shrRace(c) ? window.shrRace(c).n : "")],
        ["Vocazione", v.name || c.villaggio],
        ["Famiglia", c.casata],
        ["Rango", window.incYear ? window.incYear(c) : ""],
        ["Parabatai", c.stilem],
        ["Dimora", c.natale],
        ["Età", age],
      ].filter(function (f) {
        return f[1];
      });
      if (facts.length) h += '<dl class="al-facts">' + facts.map(fact).join("") + "</dl>";
      var st = AL.statTiles(c, true);
      if (st) h += '<div class="al-me-sh">Fuoco Celeste</div>' + st;
      if (c.gadget) h += '<div class="al-me-sh">Armi</div><p class="al-me-txt">' + esc(c.gadget) + "</p>";
      if (c.scuolam) h += '<div class="al-me-sh">Sfogo</div><p class="al-me-txt">' + esc(c.scuolam) + "</p>";
      if (c.citazione) h += '<blockquote class="al-me-q">' + esc(c.citazione) + "</blockquote>";
      h += '<div class="al-me-btns"><a class="al-btn" href="' + esc(sheet.href) + '">Apri la scheda</a></div>';
      body.innerHTML = h;
    }
    function home() {
      if (BID !== "board") return;
      var board = q("ul.board");
      if (!board) return;
      var summit = q("#al-summit");
      if (summit) {
        var cat = qa(".board > li.skin_tbl").filter(function (c) {
          return /quattro nazioni/.test(fold(txt(q(".mtitle", c))));
        })[0];
        if (cat) {
          cat.classList.add("al-realm");
          var hold = q(".mainbg", cat) || cat;
          hold.appendChild(summit);
        }
      }
      summitFeed();
      fitStage();
      registry();
    }
    var NAT = {};
    function nationRows(fid) {
      if (NAT[fid]) return NAT[fid];
      var v = null;
      VILL.forEach(function (x) {
        if (x.f === fid) v = x;
      });
      return (NAT[fid] = getDoc("/?f=" + fid, 18e4).then(function (doc) {
        var rows = [],
          seen = {};
        qa(".big_list > li", doc).forEach(function (li) {
          var r = rowInfo(li, v ? v.land : "");
          if (r) rows.push(r);
        });
        rows.sort(function (a, b) {
          return b.t - a.t;
        });
        return rows
          .filter(function (r) {
            if (seen[r.title + r.href]) return false;
            seen[r.title + r.href] = 1;
            return true;
          })
          .slice(0, 3);
      }));
    }
    function summitFeed() {
      qa("#al-summit .al-plate").forEach(function (p) {
        ["mouseenter", "focus"].forEach(function (ev) {
          p.addEventListener(ev, function () {
            setTimeout(function () {
              nationFeed(p.getAttribute("data-f"));
            }, 0);
          });
        });
      });
    }
    function nationFeed(fid) {
      var core = q("#al-summit .al-core");
      if (!core || !fid) return;
      var box = q(".al-core-feed", core);
      if (!box) {
        box = d.createElement("div");
        box.className = "al-core-feed";
        core.insertBefore(box, q(".al-core-foot", core));
      }
      box.setAttribute("data-f", fid);
      box.innerHTML = '<div class="al-cf-h">Ultime giocate</div><p class="al-muted">Caricamento…</p>';
      nationRows(fid)
        .then(function (rows) {
          if (box.getAttribute("data-f") !== fid || !box.isConnected) return;
          box.innerHTML =
            '<div class="al-cf-h">Ultime giocate</div>' +
            (rows.length ? rows.map(feedItem).join("") : '<p class="al-muted">Nessuna giocata ancora: la prima pagina di questa storia è tua.</p>');
          W.loadAvatars(box);
        })
        .catch(function () {});
    }
    function fitStage() {
      var st = q("#al-summit .al-stage");
      if (!st) return;
      function fit() {
        if (window.innerWidth <= 860) {
          st.style.zoom = "";
          return;
        }
        var w = st.parentNode.clientWidth;
        st.style.zoom = w && w < 1000 ? (w / 1000).toFixed(3) : "";
      }
      fit();
      window.addEventListener("resize", fit);
    }
    function avaLink(id, nick) {
      var href = prof(id);
      return '<a class="al-on" href="' + href + '" title="' + esc(nick) + '">' + W.avatarBox({ who: nick || "?", whoHref: href }) + "</a>";
    }
    function registry() {
      var st = q("ul.stats");
      if (!st || q("#al-registry")) return;
      var lis = qa(":scope > li", st),
        info = lis[1] || lis[0];
      var sec = d.createElement("section");
      sec.className = "al-registry";
      sec.id = "al-registry";
      sec.innerHTML =
        '<header class="al-sec-head"><span class="al-kick">Registro di New York</span><h2 class="al-h2">Lo stato del Mondo delle Ombre</h2></header>' +
        '<div class="al-reg-grid">' +
        '<div class="al-reg-col"></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Personaggi per vocazione</h3><div class="al-pop"><p class="al-muted">Censimento in corso…</p></div></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Gruppi</h3><div class="al-groups"><p class="al-muted">Caricamento…</p></div></div></div>';
      var old = q("section.wg-stats");
      if (old && old.parentNode) old.parentNode.insertBefore(sec, old);
      else st.parentNode.insertBefore(sec, st);
      W.loadAvatars(sec);
      var go = function () {
        W.safe(function () {
          census(q(".al-pop", sec));
          groups(q(".al-groups", sec));
        });
      };
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (es) {
            if (es[0].isIntersecting) {
              io.disconnect();
              go();
            }
          },
          { rootMargin: "300px" },
        );
        io.observe(sec);
      } else go();
    }
    function census(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var mids = Object.keys(m || {})
            .filter(function (k) {
              return m[k] && m[k].ok;
            })
            .slice(0, 80);
          return Promise.all(
            mids.map(function (mid) {
              return W.getChar(mid).catch(function () {
                return null;
              });
            }),
          );
        })
        .then(function (chars) {
          var counts = {},
            total = 0;
          chars.forEach(function (c) {
            var v = c && villageOf(c);
            if (!v) return;
            counts[v.k] = (counts[v.k] || 0) + 1;
            total++;
          });
          var list = VILL.slice(0, 5).concat(
            VILL.slice(5)
              .concat([NUKE])
              .filter(function (v) {
                return counts[v.k];
              }),
          );
          var max = Math.max.apply(
            null,
            list
              .map(function (v) {
                return counts[v.k] || 0;
              })
              .concat([1]),
          );
          box.innerHTML =
            list
              .map(function (v) {
                var n = counts[v.k] || 0;
                return (
                  '<div class="al-pop-row" style="--vc:' +
                  v.c +
                  '"><span class="al-pop-k">' +
                  glyphOf(v) +
                  '</span><span class="al-pop-name">' +
                  esc(v.name) +
                  '</span><span class="al-pop-bar"><i style="width:' +
                  ((n / max) * 100).toFixed(0) +
                  '%"></i></span><b>' +
                  n +
                  "</b></div>"
                );
              })
              .join("") +
            '<small class="al-muted al3-stat">' +
            (total ? "<b>" + total + "</b> personaggi con scheda approvata" : "Nessuna scheda approvata, per ora.") +
            "</small>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Censimento non disponibile.</p>';
        });
    }
    function groups(box) {
      if (!W.memberIds || !W.apiUsers) {
        box.innerHTML = "";
        return;
      }
      W.memberIds()
        .then(function (ids) {
          return W.apiUsers(ids);
        })
        .then(function (users) {
          var map = {},
            order = [];
          (users || []).forEach(function (u) {
            if (+u.banned || (W.isHiddenUser && W.isHiddenUser(u.nickname))) return;
            var g = tcGroup(u, "Nuovi arrivati");
            if (!map[g]) {
              map[g] = { name: g, cls: (u.group && u.group["class"]) || "", users: [] };
              order.push(g);
            }
            map[g].users.push(u);
          });
          if (!order.length) {
            box.innerHTML = '<p class="al-muted">Nessun gruppo da mostrare.</p>';
            return;
          }
          box.innerHTML = order
            .map(function (g) {
              var x = map[g];
              return (
                '<div class="al-group"><div class="al-group-h"><b class="' +
                esc(x.cls) +
                '">' +
                esc(x.name) +
                "</b><span>" +
                x.users.length +
                "</span></div>" +
                '<div class="al-on-list">' +
                x.users
                  .slice(0, 12)
                  .map(function (u) {
                    return avaLink(u.id, u.nickname);
                  })
                  .join("") +
                "</div></div>"
              );
            })
            .join("");
          W.loadAvatars(box);
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Gruppi non disponibili.</p>';
        });
    }
    function partners() {
      if (q("#al-partners") || d.body.classList.contains("guest")) return;
      var list = (C.partners || []).filter(function (p) {
        return p && p.link;
      });
      var cells = list
        .map(function (p) {
          return (
            '<a class="al-pt" href="' +
            esc(p.link) +
            '" target="_blank" rel="noopener" title="' +
            esc(p.nome || "") +
            '">' +
            (p.banner
              ? '<img src="' + esc(p.banner) + '" alt="' + esc(p.nome || "Forum partner") + '" loading="lazy">'
              : "<span>" + esc(p.nome || p.link) + "</span>") +
            "</a>"
          );
        })
        .join("");
      for (var i = list.length; i < 6; i++) cells += '<a class="al-pt al-pt-empty" href="/?f=65118157"><span>Il tuo banner qui</span></a>';
      var sec = d.createElement("section");
      sec.id = "al-partners";
      sec.className = "al-partners";
      sec.innerHTML =
        '<div class="al-pt-head"><span class="al-kick">Alleanze</span><h3>Forum partner</h3><a href="/?f=65118157">Richiedi l’affiliazione</a></div><div class="al-pt-grid">' +
        cells +
        "</div>";
      var cont = q(".container");
      if (cont) cont.appendChild(sec);
      else d.body.appendChild(sec);
    }
    function tint() {
      if (BID !== "topic" && BID !== "forum") return;
      var v = villageByText(txt(q("ul.nav")) + " | " + d.title);
      if (v) {
        d.body.classList.add("al-tinted");
        d.documentElement.style.setProperty("--al-acc", v.c);
      }
      if (BID === "topic") {
        var mt = q(".topic table.mback .mtitle"),
          secs = qa("ul.nav a"),
          sec = secs.length > 1 ? txt(secs[secs.length - 1]) : "";
        if (mt) mt.setAttribute("data-k", v ? v.kanji : "\u2726");
        if (mt && !q(".al-topic-kick", mt))
          mt.insertAdjacentHTML(
            "afterbegin",
            '<div class="al-topic-kick">' + (v ? crest(v, "al-crest-topic") : "") + (sec ? "<span>" + esc(sec) + "</span>" : "") + "</div>",
          );
      } else if (v) {
        var head = q(".wg-sec-head");
        if (head && !q(".al-crest", head)) head.insertAdjacentHTML("afterbegin", crest(v, "al-crest-head"));
      }
    }
    var JUMPS = [
      ["f65118155", "Il Santuario", "I"],
      ["f65123447", "Gli Archivi", "II"],
      ["f65123452", "New York", "III"],
      ["f65123458", "Il Mondo delle Ombre", "IV"],
      ["f65123463", "Fuori dal glamour", "V"],
      ["al-registry", "Registro di New York", "\u2726"],
    ];
    function rail() {
      if (d.body.classList.contains("guest") || q("#al-rail")) return;
      var nav = d.createElement("nav");
      nav.id = "al-rail";
      nav.className = "al-rail";
      nav.setAttribute("aria-label", "Navigazione rapida");
      var h =
          '<a class="al-rail-btn al-rail-home" href="/" data-tip="Home" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10 12 4l8 6v10H4zM9 20v-6h6v6"/></svg></a>',
        targets = [];
      if (BID === "board") {
        JUMPS.forEach(function (j) {
          var el = d.getElementById(j[0]);
          if (el && j[0].charAt(0) === "f") el = el.closest("li.skin_tbl");
          if (!el) return;
          targets.push(el);
          h +=
            '<button type="button" class="al-rail-btn al-rail-jump" data-i="' +
            (targets.length - 1) +
            '" data-tip="' +
            esc(j[1]) +
            '"><span>' +
            j[2] +
            "</span></button>";
        });
      }
      h +=
        '<button type="button" class="al-rail-btn al-rail-up" data-tip="Torna su"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>';
      nav.innerHTML = h;
      d.body.appendChild(nav);
      nav.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".al-rail-btn") : null;
        if (!b) return;
        if (b.classList.contains("al-rail-up")) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (b.classList.contains("al-rail-home")) return;
        var t = targets[+b.getAttribute("data-i")];
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
      });
      if (targets.length && "IntersectionObserver" in window) {
        var btns = qa(".al-rail-jump", nav);
        var io = new IntersectionObserver(
          function (es) {
            es.forEach(function (en) {
              var i = targets.indexOf(en.target);
              if (i > -1 && en.isIntersecting) {
                btns.forEach(function (x) {
                  x.classList.remove("is-on");
                });
                btns[i].classList.add("is-on");
              }
            });
          },
          { rootMargin: "-45% 0px -50% 0px" },
        );
        targets.forEach(function (t) {
          io.observe(t);
        });
      }
    }
    var CAST = 0;
    function cast() {
      if (q("#al-cast")) return;
      var a = d.createElement("aside");
      a.id = "al-cast";
      a.className = "al-cast";
      a.setAttribute("aria-label", "I personaggi di New York");
      a.innerHTML =
        '<div class="al-side-head"><span>I personaggi di New York</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-cast-body"><p class="al-muted">Caricamento…</p></div>';
      d.body.appendChild(a);
      q(".al-side-x", a).addEventListener("click", function () {
        castToggle(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-cast-open")) castToggle(false);
      });
      if (store("al-cast") === "1") castToggle(true);
    }
    function castToggle(open) {
      if (typeof open !== "boolean") open = !d.body.classList.contains("al-cast-open");
      d.body.classList.toggle("al-cast-open", open);
      store("al-cast", open ? "1" : "0");
      var b = q("#al-rail .al-rail-cast");
      if (b) b.classList.toggle("is-on", open);
      if (open && !CAST) {
        CAST = 1;
        fillCast(q("#al-cast .al-cast-body"));
      }
    }
    function fillCast(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var list = Object.keys(m || {})
            .map(function (k) {
              return m[k];
            })
            .filter(function (x) {
              return x && x.ok;
            });
          return Promise.all(
            list.map(function (x) {
              return W.getChar(x.mid).then(
                function (c) {
                  return { x: x, c: c || {} };
                },
                function () {
                  return { x: x, c: {} };
                },
              );
            }),
          );
        })
        .then(function (rows) {
          if (!rows.length) {
            box.innerHTML = '<p class="al-muted al-cast-empty">Nessuna scheda approvata, per ora.</p>';
            return;
          }
          var nm = function (r) {
            return charName(r.c) || r.x.title || "";
          };
          rows.sort(function (a, b) {
            return nm(a).localeCompare(nm(b));
          });
          var fame = rows.filter(function (r) {
              return r.x.fame;
            }),
            rest = rows.filter(function (r) {
              return !r.x.fame;
            });
          var item = function (r, big) {
            var c = r.c,
              v = villageOf(c) || NONE,
              name = nm(r);
            return (
              '<a class="al-ci' +
              (big ? " al-ci-fame" : "") +
              '" href="' +
              esc(r.x.href) +
              '" style="--vc:' +
              v.c +
              '"><span class="al-ci-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(name.charAt(0)) + "</i>") +
              "</span>" +
              '<span class="al-ci-txt"><b>' +
              esc(name) +
              "</b><small>" +
              [v.name, c.ruolo].filter(Boolean).map(esc).join(" · ") +
              "</small>" +
              (c.nick ? "<em>Interpretato da " + esc(c.nick) + "</em>" : "") +
              "</span>" +
              (v.name ? crest(v, "al-crest-sm") : "") +
              "</a>"
            );
          };
          box.innerHTML =
            (fame.length
              ? '<h3 class="al-box-h">Muro della fama</h3><div class="al-cast-fame">' +
                fame
                  .map(function (r) {
                    return item(r, true);
                  })
                  .join("") +
                "</div>"
              : "") +
            '<h3 class="al-box-h">Personaggi attivi <span class="al-cast-n">' +
            rest.length +
            '</span></h3><div class="al-cast-list">' +
            (rest.length
              ? rest
                  .map(function (r) {
                    return item(r);
                  })
                  .join("")
              : '<p class="al-muted">Tutti i personaggi attivi sono nel Muro della fama.</p>') +
            "</div>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Elenco non disponibile.</p>';
        });
    }
    function userIco() {
      var a = q(".wg-topbar ul.left > li:first-child > a");
      if (!a || q(".al-user-ico", a)) return;
      a.insertAdjacentHTML(
        "afterbegin",
        '<span class="wg-ico al-user-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>',
      );
      a.setAttribute("title", "Il mio account");
    }
    function boot() {
      [userIco, drawer, home, tint, partners, rail].forEach(function (fn) {
        W.safe(fn);
      });
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function catName(id) {
      var h = id ? q("#" + id + " .mtitle") : null;
      return h ? h.getAttribute("data-ghost") || txt(h) : "";
    }
    function isGame(r) {
      var n = fold(catName(r.cat));
      return (
        !!n &&
        (C.gameCategories || []).some(function (g) {
          return fold(g) === n;
        })
      );
    }
    function tagRows(ol) {
      var me = W.myId ? W.myId() : "",
        fresh = false;
      qa(":scope > li", ol).forEach(function (li) {
        if (li.getAttribute("data-wg")) return;
        li.setAttribute("data-wg", "1");
        fresh = true;
        Array.from(li.childNodes).forEach(function (n) {
          if (n.nodeType === 3 && !n.nodeValue.trim()) n.remove();
        });
        var nick = q(".nickname", li),
          mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] || "" : "";
        li.classList.add("wg-tm");
        if (mid && mid === me) li.classList.add("wg-tm-me");
        li.insertAdjacentHTML(
          "afterbegin",
          '<span class="wg-ava"' +
            (nick ? ' data-user="' + esc(nick.getAttribute("href") || "") + '"' : "") +
            ">" +
            esc((txt(nick) || "?").charAt(0)) +
            "</span>",
        );
      });
      if (fresh && C.avatars && W.loadAvatars) W.loadAvatars(ol);
    }
    function buildHub() {
      var hub = q(".wg-hub");
      if (!hub || hub.getAttribute("data-wg")) return;
      hub.setAttribute("data-wg", "1");
      var tabs = [
          ["tag", "tag", "Tagboard"],
          ["forum", "chat", "Forum"],
          ["gdr", "sword", "GDR"],
        ],
        cur = store("wg-hub");
      if (
        !tabs.some(function (t) {
          return t[0] === cur;
        })
      )
        cur = "tag";
      hub.innerHTML =
        '<div class="wg-hub-tabs" role="tablist">' +
        tabs
          .map(function (t) {
            return '<button type="button" role="tab" data-hub="' + t[0] + '">' + svg(t[1], 13) + "<span>" + t[2] + "</span></button>";
          })
          .join("") +
        "</div>" +
        tabs
          .map(function (t) {
            return (
              '<div class="wg-hub-pane" data-pane="' +
              t[0] +
              '">' +
              (t[0] === "tag" ? '<p class="wg-recent-empty">La tagboard non &egrave; attiva.</p>' : '<div class="wg-recent-list"></div>') +
              "</div>"
            );
          })
          .join("");
      function show(k) {
        cur = k;
        store("wg-hub", k);
        qa("[data-hub]", hub).forEach(function (b) {
          var on = b.getAttribute("data-hub") === k;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", String(on));
        });
        qa(".wg-hub-pane", hub).forEach(function (p) {
          p.classList.toggle("on", p.getAttribute("data-pane") === k);
        });
      }
      hub.addEventListener("click", function (e) {
        var b = e.target.closest("[data-hub]");
        if (b) show(b.getAttribute("data-hub"));
      });
      var tb = q(".container > div.tag") || q("div.tag");
      show(!tb && cur === "tag" ? "forum" : cur);
      if (tb) {
        var pane = q('[data-pane="tag"]', hub);
        pane.innerHTML = "";
        pane.classList.add("is-tag");
        pane.appendChild(tb);
        var ta = q("textarea", tb);
        if (ta) ta.setAttribute("placeholder", "Scrivi un messaggio\u2026");
        var ol = q("#tagObject", tb);
        if (ol) {
          tagRows(ol);
          new MutationObserver(function () {
            tagRows(ol);
          }).observe(ol, { childList: true });
        }
      }
      (W.after = W.after || []).push(function () {
        W.renderRecent(
          q('[data-pane="forum"] .wg-recent-list', hub),
          function (r) {
            return !isGame(r);
          },
          6,
        );
        W.renderRecent(q('[data-pane="gdr"] .wg-recent-list', hub), isGame, 6);
      });
    }
    function markGameCats() {
      qa(".board > li.skin_tbl").forEach(function (c) {
        var n = fold(txt(q(".mtitle", c)));
        if (
          n &&
          (C.gameCategories || []).some(function (g) {
            return fold(g) === n;
          })
        )
          c.classList.add("wg-cat-game");
      });
    }
    if (d.body.id === "board") {
      W.safe(markGameCats);
      W.safe(buildHub);
    }
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.al3HomeDone || document.body.id !== "board") return;
    W.al3HomeDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      fold = AL.fold,
      villageOf = AL.villageOf,
      ago = AL.ago,
      prof = AL.prof;
    function chars() {
      return P(W.sheetIndex()).then(function (idx) {
        var ents = Object.keys(idx || {})
          .map(function (k) {
            return idx[k];
          })
          .filter(function (e) {
            return e && e.ok;
          });
        return Promise.all(
          ents.map(function (e) {
            return P(W.getChar(e.mid))
              .then(function (c) {
                return { e: e, c: c };
              })
              .catch(function () {
                return { e: e, c: null };
              });
          }),
        );
      });
    }
    function summit() {
      var sm = one(".al-summit");
      if (!sm || sm.classList.contains("al3-sm")) return;
      sm.classList.add("al3-sm");
      var core = one(".al-core", sm),
        stage = one(".al-stage", sm),
        S = C.sections || {},
        st = {};
      all(".al-plate", sm).forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/f=([0-9]+)/),
          fid = m ? m[1] : "",
          img = (S["f" + fid] || {}).img || "";
        var row = d.getElementById("f" + fid),
          when = row ? tx(one(".zz .when", row)) : "";
        st[fid] = { n: 0, g: row ? parseInt(tx(one(".topics em", row)), 10) || 0 : 0, t: when ? W.parseWhen(when) || 0 : 0, a: a };
        if (img) a.insertAdjacentHTML("afterbegin", '<span class="al3-pl-img" style="--pimg:url(' + esc(img) + ')"></span>');
        a.insertAdjacentHTML("beforeend", '<span class="al3-pl-st"><i data-k="n">0</i> personaggi · <i>' + st[fid].g + "</i> discussioni</span>");
        a.addEventListener("mouseenter", function () {
          if (core && img) {
            core.style.setProperty("--cimg", "url(" + img + ")");
            core.classList.add("al3-core-img");
          }
        });
      });
      if (stage && core)
        stage.addEventListener("mouseleave", function () {
          core.classList.remove("al3-core-img");
        });
      var tot = d.createElement("div");
      tot.className = "al3-sm-tot";
      sm.appendChild(tot);
      chars()
        .then(function (list) {
          list.forEach(function (x) {
            var v = villageOf(x.c);
            if (v && st[v.f]) st[v.f].n++;
          });
          var n = 0,
            g = 0,
            last = 0;
          Object.keys(st).forEach(function (k) {
            var s = st[k],
              i = one("[data-k=n]", s.a);
            if (i) i.textContent = s.n;
            n += s.n;
            g += s.g;
            last = Math.max(last, s.t);
          });
          tot.innerHTML =
            "<div><b>" +
            n +
            "</b><span>Personaggi delle Quattro Nazioni</span></div><div><b>" +
            g +
            "</b><span>Discussioni aperte</span></div><div><b>" +
            (last ? ago(last) : "-") +
            "</b><span>Ultima attività</span></div>";
        })
        .catch(function () {});
    }
    function alRecent() {
      return new Promise(function (res) {
        var n = 0;
        (function k() {
          if (Array.isArray(W.recent)) return res(W.recent);
          if (++n > 25) return res([]);
          setTimeout(k, 200);
        })();
      });
    }
    function registry() {
      var col = one(".al-registry .al-reg-col");
      if (!col || col.classList.contains("al3-rc")) return;
      col.classList.add("al3-rc");
      col.innerHTML =
        '<div class="al-day al3-hide"></div><h3 class="al-box-h">Visti di recente</h3><div class="al3-seen"><p class="al-muted">Caricamento…</p></div><p class="al3-seen-c"></p><div class="al3-newest"></div>';
      var box = one(".al3-seen", col),
        cnt = one(".al3-seen-c", col),
        nw = one(".al3-newest", col);
      Promise.all([
        P(W.memberIds()).then(function (ids) {
          return P(W.apiUsers(ids));
        }),
        P(W.active24()).catch(function () {
          return {};
        }),
        alRecent(),
      ])
        .then(function (r) {
          var users = Array.isArray(r[0]) ? r[0] : [],
            act = r[1] || {},
            on = {},
            seen = {},
            now = Date.now(),
            list = [],
            me = String(W.myId() || "");
          (act.list || []).forEach(function (u) {
            on[String(u.id)] = 1;
          });
          (r[2] || []).forEach(function (x) {
            var m = String(x.whoHref || "").match(/MID=([0-9]+)/);
            if (m && x.t > (seen[m[1]] || 0)) seen[m[1]] = x.t;
          });
          users.forEach(function (u) {
            var id = String(u.id),
              t = Date.parse(u.lastActivity || u.lastVisit || "");
            if (isNaN(t)) t = on[id] ? now : 0;
            if (id === me) t = now;
            if (seen[id] > t) t = seen[id];
            if (t && now - t <= 2592e6 && !(W.isHiddenUser && W.isHiddenUser(u.nickname))) list.push({ u: u, t: t });
          });
          list.sort(function (a, b) {
            return b.t - a.t;
          });
          box.innerHTML = list.length
            ? list
                .map(function (x) {
                  var u = x.u;
                  return (
                    '<a class="al3-seen-u" href="' +
                    prof(u.id) +
                    '" title="' +
                    esc(u.nickname) +
                    '"><span class="al3-seen-av">' +
                    (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : "") +
                    "</span><b>" +
                    esc(u.nickname) +
                    "</b><small>" +
                    (now - x.t < 864e5 ? "oggi" : ago(x.t)) +
                    "</small></a>"
                  );
                })
                .join("")
            : '<p class="al-muted">Nessuno negli ultimi 30 giorni.</p>';
          cnt.innerHTML = "<b>" + list.length + "</b>" + (list.length === 1 ? " persona" : " persone") + " negli ultimi 30 giorni";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Non disponibile.</p>';
        });
      chars()
        .then(function (list) {
          var best = null;
          list.forEach(function (x) {
            var n = x.e && x.e.n != null ? x.e.n : 1e9;
            if (!best || n < best.n) best = { n: n, x: x };
          });
          return best ? best.x : null;
        })
        .then(function (x) {
          if (!x || !x.c) return;
          var c = x.c,
            v = villageOf(c) || { c: "var(--gold)", name: "", kanji: "\u2726" };
          nw.style.setProperty("--vc", v.c);
          nw.innerHTML =
            '<span class="al3-nw-k"><svg class="al3-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3.1-5.4 3.1 1.2-6L3.3 9.3l6.1-.7z"/></svg>Ultimo personaggio</span>' +
            '<a class="al3-nw" href="' +
            esc(x.e.href) +
            '"><span class="al3-nw-pic">' +
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
            '<span class="al-crest" style="--vc:' +
            v.c +
            '"><i>' +
            glyphOf(v) +
            "</i></span></span>" +
            '<span class="al3-nw-id"><b>' +
            esc(c.nome || x.e.title) +
            "</b><em>" +
            esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
            "</em><small>Interpretato da " +
            esc(c.nick || "") +
            "</small></span></a>";
        })
        .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        [summit, registry].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - TOCCA A TE: turni nelle giocate ===== */
(function () {
  function run(W) {
    if (W.alTurnsDone) return;
    W.alTurnsDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      BID = d.body.id,
      AL = window.NR || {};
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function ago(t) {
      return t && AL.ago ? AL.ago(t) : "";
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var TURNS = (C.turnSections || []).map(String),
      WIN = 12,
      KEEP = 30,
      MAXT = 60,
      TTL = 6e5,
      KEY = "al-turns1:" + ME,
      SKIP = (C.turnSkip || []).map(String);
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/></svg>';
    function isGame(f) {
      return TURNS.indexOf(String(f)) > -1;
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.x ? o : { t: 0, x: {} };
    }
    function save(o) {
      try {
        Object.keys(o.x)
          .sort(function (a, b) {
            return (o.x[b].lt || 0) - (o.x[a].lt || 0);
          })
          .slice(MAXT)
          .forEach(function (k) {
            delete o.x[k];
          });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    /* Il turno: tra chi ha scritto negli ultimi messaggi, tocca a chi aspetta da più tempo. */
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", lw: w.length ? w[w.length - 1][0] : "", solo: order.length < 2 };
    }
    function state(x) {
      var seq = (x.p || []).slice(),
        lp = seq[seq.length - 1],
        t;
      if (!seq.length) {
        t = { order: x.lw ? [x.lw] : [], next: x.lw && x.lw !== ME ? ME : "", lw: x.lw, solo: false, exact: false };
      } else {
        var extra = x.n != null && x.pc != null ? x.n - x.pc : (x.lt || 0) > lp[1] ? 2 : 0;
        if (extra > 0 && x.lw) seq.push([x.lw, x.lt, ""]);
        t = turnOf(seq);
        t.exact = extra < 2;
      }
      t.lt = Math.max(x.lt || 0, lp ? lp[1] : 0);
      t.mine = !!t.next && t.next === ME;
      return t;
    }
    function shown(x) {
      return x.me && isGame(x.f) && (!x.hide || (x.lt || 0) > x.hide);
    }
    function nameOf(mid) {
      var h = W.store("olf-char1:" + mid),
        c = h && h.c;
      return c ? c.nome || c.nick || "" : "";
    }
    /* ----- dentro la discussione ----- */
    function topicPage() {
      var tp = one(".topic"),
        tid = param(location.search, "t");
      if (!tp || !tid) return;
      var navs = all(".nav a"),
        fid = "";
      navs.forEach(function (a) {
        var f = param(a.getAttribute("href"), "f");
        if (f) fid = f;
      });
      if (!isGame(fid)) return;
      var posts = all("li.post", tp)
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/),
            pid = (li.id || "").replace(/\D/g, ""),
            w = one(".when", li) || one(".al3-pbar-l", li);
          return m && pid ? [m[1], when(tx(w)), pid] : null;
        })
        .filter(Boolean);
      if (!posts.length) return;
      var cur = +(param(location.search, "st") || 0),
        max = cur;
      all('a[href*="st="]').forEach(function (a) {
        var h = a.getAttribute("href") || "";
        if (param(h, "t") !== tid) return;
        var s = +param(h, "st");
        if (s > max) max = s;
      });
      var isLast = max <= cur;
      var o = load(),
        x = o.x[tid] || {},
        seq = merge(x.p, posts);
      if (
        x.me ||
        seq.some(function (q) {
          return q[0] === ME;
        })
      ) {
        var sn = tx(navs[navs.length - 1]),
          ti = d.title;
        if (sn && ti.slice(-(sn.length + 3)) === " - " + sn) ti = ti.slice(0, -(sn.length + 3));
        x.me = 1;
        x.ti = ti;
        x.f = fid;
        x.sn = sn;
        x.p = seq.slice(-KEEP);
        if (isLast) {
          var lp = seq[seq.length - 1];
          x.lw = lp[0];
          x.lt = lp[1];
          x.n = cur + posts.length - 1;
          x.pc = x.n;
        }
        o.x[tid] = x;
        save(o);
      }
      if (!isLast) return;
      var t = turnOf(seq);
      if (t.solo) return;
      bar(tp, t);
      qr(t);
    }
    function who(mid) {
      return P(W.getChar(mid))
        .then(function (c) {
          c = c || {};
          return { name: c.nome || c.nick || "", pic: c.nome ? c.ritratto : c.ava };
        })
        .catch(function () {
          return { name: "", pic: "" };
        });
    }
    function bar(tp, t) {
      if (one(".al-tt-bar", tp)) return;
      var mine = t.next === ME,
        box = el("section", "al-tt-bar" + (mine ? " is-me" : ""));
      box.innerHTML =
        '<span class="al-tt-k">' +
        ICO +
        'Turno</span><p class="al-tt-now">' +
        (mine ? '<b>Tocca a te!</b><a class="al-tt-go" href="#newReply">Rispondi</a>' : 'Tocca a <b data-mid="' + esc(t.next) + '">…</b>') +
        '</p><ol class="al-tt-ord" aria-label="Ordine dei turni"></ol>';
      var ol = one(".al-tt-ord", box);
      t.order.forEach(function (mid, i) {
        var li = el("li", i === 0 ? "is-next" : "", "<i>" + (i + 1) + "</i><span>…</span>");
        ol.appendChild(li);
        who(mid).then(function (w) {
          one("span", li).textContent = w.name || "?";
          if (w.pic) one("i", li).innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
        });
      });
      if (!mine)
        who(t.next).then(function (w) {
          var b = one("b[data-mid]", box);
          if (b) b.textContent = w.name || "?";
        });
      var list = one("ol.List", tp);
      if (list && list.parentNode) list.parentNode.insertBefore(box, list);
      else tp.insertBefore(box, tp.firstChild);
      var go = one(".al-tt-go", box);
      if (go)
        go.addEventListener("click", function (e) {
          var f = d.getElementById("newReply");
          if (!f) return;
          e.preventDefault();
          f.scrollIntoView({ behavior: "smooth", block: "start" });
          var ta = one("textarea", f);
          if (ta)
            setTimeout(function () {
              ta.focus();
            }, 400);
        });
    }
    function qr(t) {
      var f = d.getElementById("newReply"),
        h = f && one(".mtitle", f);
      if (!h || one(".al-tt-qr", h)) return;
      var mine = t.next === ME,
        s = el("span", "al-tt-qr" + (mine ? " is-me" : ""), mine ? "È il tuo turno" : "Tocca a <b>…</b>");
      h.appendChild(s);
      if (!mine)
        who(t.next).then(function (w) {
          one("b", s).textContent = w.name || "?";
        });
    }
    /* ----- elenchi delle sezioni (anche quelli scaricati) ----- */
    function rows(doc, o, fid, sn) {
      var ch = false;
      all(".big_list > li", doc).forEach(function (li) {
        var t = (li.className.match(/\bt(\d+)\b/) || [])[1];
        if (!t) return;
        var st = (li.className.match(/\bm(\d+)\b/) || [])[1],
          x = o.x[t],
          wa = one(".zz .who a", li) || one('.zz a[class*="user"]', li),
          lw = wa ? (wa.className.match(/user(\d+)/) || [])[1] || param(wa.getAttribute("href"), "MID") : "",
          lt = when(tx(one(".zz .when", li))),
          n = +(tx(one(".replies", li)).replace(/\D/g, "") || 0);
        if (!x) {
          if (st !== ME && lw !== ME) return;
          x = o.x[t] = { me: 1, p: [] };
          ch = true;
        }
        x.ti = tx(one(".web a", li)) || x.ti;
        x.f = fid;
        if (sn) x.sn = sn;
        if (x.n == null || n > x.n || lt > (x.lt || 0)) {
          if (n !== x.n || lw !== x.lw) ch = true;
          x.n = n;
          if (lw) x.lw = lw;
          if (lt) x.lt = lt;
        }
      });
      return ch;
    }
    function forumPage() {
      var fid = param(location.search, "f");
      if (!isGame(fid)) return;
      var o = load();
      if (rows(d, o, fid, d.title.split(" - ")[0])) save(o);
    }
    function homePage() {
      var o = load(),
        ch = false;
      (W.recent || []).forEach(function (r) {
        var t = param(r.href, "t"),
          f = param(r.secHref, "f"),
          lw = param(r.whoHref, "MID"),
          lt = when(r.when),
          x = o.x[t];
        if (!t || !isGame(f)) return;
        if (!x) {
          if (lw !== ME) return;
          x = o.x[t] = { me: 1, p: [], ti: r.topic, f: f, sn: r.sec };
          ch = true;
        }
        if (lt > (x.lt || 0)) {
          x.lt = lt;
          x.lw = lw;
          ch = true;
        }
      });
      if (ch) save(o);
    }
    var busy = false;
    function refresh(force) {
      var o = load();
      if (busy || (!force && o.t > Date.now() - TTL) || (force && o.t > Date.now() - 6e4)) return P(false);
      busy = true;
      var fids = [];
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && (!x.lt || x.lt > Date.now() - 2592e6) && fids.indexOf(x.f) < 0) fids.push(x.f);
      });
      return Promise.all(
        fids.slice(0, 4).map(function (f) {
          return fetch("/?f=" + f, { credentials: "same-origin" })
            .then(W.decodePage)
            .then(function (html) {
              var doc = new DOMParser().parseFromString(html, "text/html");
              rows(doc, o, f, doc.title.split(" - ")[0]);
            })
            .catch(function () {});
        }),
      ).then(function () {
        o.t = Date.now();
        save(o);
        busy = false;
        return true;
      });
    }
    /* ----- pulsante e pannello nella barra in alto ----- */
    var btn = null,
      pop = null;
    function counts() {
      var o = load(),
        n = 0;
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && state(x).mine) n++;
      });
      return n;
    }
    function badge() {
      if (!btn) return;
      var n = counts(),
        em = one("em", btn);
      if (!n) {
        if (em) em.parentNode.removeChild(em);
        btn.classList.remove("is-on");
        return;
      }
      if (!em) {
        em = d.createElement("em");
        btn.appendChild(em);
      }
      em.textContent = n;
      btn.classList.add("is-on");
    }
    function topbar() {
      var labels = all(".wg-topbar a.wg-navlink"),
        ref = null;
      labels.forEach(function (a) {
        if (/notifich/i.test(tx(one(".wg-nav-label", a))) && !ref) ref = a.closest("li") || a;
      });
      if (!ref || one(".al-tt-btn")) return;
      var li = d.createElement(ref.tagName === "LI" ? "li" : "span");
      li.className = (ref.tagName === "LI" ? "menu " : "") + "al-tt-li";
      li.innerHTML =
        '<a class="wg-navlink al-tt-btn" href="#" title="Tocca a te" aria-label="Tocca a te" aria-haspopup="true" aria-expanded="false"><span class="wg-ico">' +
        ICO +
        '</span><span class="wg-nav-label">Tocca a te</span></a>';
      ref.parentNode.insertBefore(li, ref);
      btn = one("a", li);
      badge();
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
      d.addEventListener("click", function (e) {
        if (pop && !pop.hidden && !pop.contains(e.target) && !btn.contains(e.target)) close();
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && pop && !pop.hidden) close();
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      pop.style.top = Math.round(r.bottom + 8) + "px";
      pop.style.right = Math.max(8, Math.round(window.innerWidth - r.right - 60)) + "px";
    }
    function close() {
      if (!pop) return;
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
    function toggle() {
      if (pop && !pop.hidden) return close();
      if (!pop) {
        pop = el("div", "al-tt-pop");
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-label", "Tocca a te");
        d.body.appendChild(pop);
        pop.addEventListener("click", onPop);
      }
      pop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      place();
      render(false);
      refresh(false).then(function (ch) {
        if (ch && !pop.hidden) render(false);
        badge();
      });
    }
    function onPop(e) {
      var x = e.target.closest("[data-hide]"),
        r = e.target.closest(".al-tt-rf");
      if (x) {
        e.preventDefault();
        var o = load(),
          k = x.getAttribute("data-hide");
        if (o.x[k]) {
          o.x[k].hide = o.x[k].lt || Date.now();
          save(o);
        }
        render(false);
        badge();
      }
      if (r) {
        e.preventDefault();
        render(true);
        refresh(true).then(function () {
          render(false);
          badge();
        });
      }
    }
    function render(loading) {
      var o = load(),
        items = Object.keys(o.x)
          .filter(function (k) {
            return shown(o.x[k]);
          })
          .map(function (k) {
            return { k: k, x: o.x[k], s: state(o.x[k]) };
          })
          .sort(function (a, b) {
            return b.s.mine - a.s.mine || (b.s.lt || 0) - (a.s.lt || 0);
          }),
        need = [];
      function item(it) {
        var x = it.x,
          s = it.s,
          label;
        if (s.mine) label = s.exact ? "Tocca a te" : "Forse tocca a te";
        else if (s.next) {
          label = 'Tocca a <span data-mid="' + esc(s.next) + '">' + esc(nameOf(s.next) || "…") + "</span>";
          if (!nameOf(s.next)) need.push(s.next);
        } else label = "In attesa";
        return (
          '<div class="al-tt-row"><a class="al-tt-it' +
          (s.mine ? " is-me" : "") +
          '" href="/?t=' +
          esc(it.k) +
          '#newpost"><span class="al-tt-txt"><b>' +
          esc(x.ti || "Giocata") +
          "</b><small>" +
          esc([x.sn, s.lt ? ago(s.lt) : ""].filter(Boolean).join(" · ")) +
          '</small></span><em class="al-tt-st">' +
          label +
          '</em></a><button type="button" class="al-tt-x" data-hide="' +
          esc(it.k) +
          '" title="Togli dalla lista finché qualcuno non risponde" aria-label="Togli dalla lista">×</button></div>'
        );
      }
      var mine = items.filter(function (i) {
          return i.s.mine;
        }),
        wait = items.filter(function (i) {
          return !i.s.mine;
        });
      var h =
        '<header class="al-tt-head"><h3>Tocca a te</h3><small>' +
        (loading ? "Aggiorno…" : o.t ? "Aggiornato " + ago(o.t) : "") +
        '</small><button type="button" class="al-tt-rf">Aggiorna</button></header>';
      if (!items.length) h += '<p class="al-tt-empty">Nessuna giocata per ora. Le discussioni di gioco in cui scrivi compaiono qui da sole.</p>';
      else {
        if (mine.length) h += '<p class="al-tt-grp">Tocca a te</p>' + mine.map(item).join("");
        if (wait.length) h += '<p class="al-tt-grp">In attesa</p>' + wait.map(item).join("");
      }
      h += '<p class="al-tt-note">Il turno segue l\'ordine di chi scrive: tocca a chi aspetta da più tempo.</p>';
      pop.innerHTML = h;
      if (need.length)
        P(
          W.apiUsers(
            need.filter(function (v, i, a) {
              return a.indexOf(v) === i;
            }),
          ),
        )
          .then(function (us) {
            (us || []).forEach(function (u) {
              all('[data-mid="' + u.id + '"]', pop).forEach(function (s) {
                s.textContent = u.nickname;
              });
            });
          })
          .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        if (BID === "topic") W.safe(topicPage);
        if (BID === "forum") W.safe(forumPage);
        if (BID === "board") W.safe(homePage);
        W.safe(topbar);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function (C) {
  "use strict";
  if (!C) return;
  var d = document;
  var ICONS = {
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
    map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
    users: "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8",
    scroll: "M8 3h11v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h11v1a3 3 0 0 0 3 3M8 3a3 3 0 0 0-3 3v10M11 8h5M11 12h5",
    chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    crown: "M3 18h18M4 16 3 7l5 4 4-6 4 6 5-4-1 9z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z",
    rss: "M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01",
    help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
    lock: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
    pin: "M9 4h6l-1 6 3 3H7l3-3zM12 13v8",
    flame: "M12 21c-4 0-7-3-7-7 0-4 4-6 4-10 2 2 3 4 3 6 1-1 2-2 2-4 3 3 5 5 5 8 0 4-3 7-7 7z",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0",
    plus: "M12 5v14M5 12h14",
    reply: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v5",
    print: "M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z",
    layers: "M12 3 2 8l10 5 10-5zM2 13l10 5 10-5",
    left: "M15 18l-6-6 6-6",
    right: "M9 18l6-6-6-6",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    pen: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
    up: "M18 15l-6-6-6 6",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    user: "M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
    image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
    folder: "M3 6h6l2 2h10v11H3z",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    note: "M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h6",
  };
  function svg(name, size) {
    var s = size || 14;
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      (ICONS[name] || (C.icons || {})[name] || ICONS.home) +
      '"/></svg>'
    );
  }
  var AMP = String.fromCharCode(38),
    LT = String.fromCharCode(60);
  function esc(s) {
    return String(s == null ? "" : s)
      .split(AMP)
      .join(AMP + "amp;")
      .split(LT)
      .join(AMP + "lt;")
      .split(">")
      .join(AMP + "gt;")
      .split('"')
      .join(AMP + "quot;")
      .split("'")
      .join(AMP + "#39;");
  }
  function q(sel, root) {
    return (root || d).querySelector(sel);
  }
  function qa(sel, root) {
    return Array.from((root || d).querySelectorAll(sel));
  }
  function txt(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function attr(el, name) {
    return el ? el.getAttribute(name) || "" : "";
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      return null;
    }
  }
  var HERO_ART =
    "";
  function forumName() {
    if (C.title) return C.title;
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) {
      store("wg-name", rss);
      return rss;
    }
    return store("wg-name") || txt(q(".nav a")) || rss || d.title;
  }
  function buildHero() {
    var h = q(".header"),
      box = q(".container");
    if (!h && box) {
      box.insertAdjacentHTML("afterbegin", '<h1 class="header wg-hero"><a href="/"><span>' + esc(forumName()) + "</span></a></h1>");
      h = q(".header");
    }
    if (!h) return;
    if (C.banner) {
      h.style.setProperty("--banner", 'url("' + C.banner.split('"').join("") + '")');
      h.classList.add("has-img");
    } else if (!q(".wg-hero-art", h)) h.insertAdjacentHTML("afterbegin", HERO_ART);
    var a = q("a", h);
    if (a && C.tagline && !q(".wg-tagline", h)) a.insertAdjacentHTML("beforeend", '<span class="wg-tagline">' + esc(C.tagline) + "</span>");
  }
  function buildNav() {
    var right = q(".menuwrap .right");
    if (!right || q(".wg-nav", right) || !C.nav) return;
    right.insertAdjacentHTML(
      "afterbegin",
      C.nav
        .map(function (n) {
          return (
            '<li class="wg-nav"><a href="' +
            esc(abs(n.href)) +
            '" title="' +
            esc(n.label) +
            '"><span class="wg-ico">' +
            svg(n.icon) +
            '</span><span class="wg-nav-label">' +
            esc(n.label) +
            "</span></a></li>"
          );
        })
        .join(""),
    );
    qa("li.icon", right).forEach(function (li, i) {
      var sp = q(":scope > a > span", li);
      if (!sp || sp.classList.contains("wg-ico")) return;
      var name = li.classList.contains("rss") ? "rss" : li.classList.contains("help") ? "help" : i === 0 ? "star" : "users";
      sp.removeAttribute("style");
      sp.className = "wg-ico";
      sp.innerHTML = svg(name);
    });
  }
  function section(li) {
    var link = q(".web a", li),
      where = q(".zz .where a", li),
      who = q(".zz .who a", li);
    var nums = qa(".yy em", li).map(txt);
    var desc = q(".desc", li);
    return {
      id: li.id,
      name: txt(link),
      href: attr(link, "href") || "#",
      desc: desc ? desc.innerHTML.trim() : "",
      subs: qa(".subs a", li).map(function (a) {
        return { href: attr(a, "href"), label: txt(a) };
      }),
      topics: nums[0] || "0",
      replies: nums[1] || "0",
      when: where ? txt(q(".zz .when", li)) : "",
      topic: txt(where),
      topicHref: attr(where, "href"),
      who: txt(who),
      whoHref: attr(who, "href"),
      on: li.classList.contains("on"),
      cat: (li.closest(".skin_tbl") || {}).id || "",
      cfg: (C.sections && (C.sections[li.id] || C.sections[txt(link)])) || {},
    };
  }
  function avatarBox(s) {
    return '<span class="wg-ava" data-user="' + esc(s.whoHref) + '">' + esc(s.who.charAt(0)) + "</span>";
  }
  var RECENT = [],
    RAWCATS = [];
  function lastPost(s) {
    if (!s.topic) return '<div class="wg-last wg-last-empty">Nessun messaggio, per ora.</div>';
    RECENT.push({ topic: s.topic, href: s.topicHref, when: s.when, who: s.who, whoHref: s.whoHref, sec: s.name, secHref: s.href, cat: s.cat });
    return (
      avatarBox(s) +
      '<div class="wg-last"><a class="wg-last-title" href="' +
      esc(s.topicHref) +
      '">' +
      esc(s.topic) +
      "</a>" +
      '<div class="wg-last-when">' +
      esc(s.when) +
      "</div>" +
      '<div class="wg-last-who">Scritto da <a href="' +
      esc(s.whoHref) +
      '">' +
      esc(s.who) +
      "</a></div></div>"
    );
  }
  function count(s) {
    return '<span class="wg-count">' + esc(s.topics) + " discussioni &middot; " + esc(s.replies) + " risposte</span>";
  }
  function paint(el, cfg) {
    if (cfg.acc) el.style.setProperty("--acc", cfg.acc);
    if (cfg.img) {
      el.style.setProperty("--img", 'url("' + cfg.img.replace(/"/g, "") + '")');
      el.classList.add("has-img");
    } else {
      el.style.removeProperty("--img");
      el.classList.remove("has-img");
    }
  }
  function buildCard(li) {
    if (li.classList.contains("wg-card")) return;
    var s = section(li);
    if (!s.name) return;
    var chips = s.subs.length
      ? '<div class="wg-card-rule"></div><div class="wg-chips">' +
        s.subs
          .map(function (x) {
            return '<a href="' + esc(x.href) + '">' + esc(x.label) + "</a>";
          })
          .join("") +
        "</div>"
      : "";
    li.classList.add("wg-card");
    paint(li, s.cfg);
    li.innerHTML =
      '<div class="wg-card-top"><h3 class="wg-card-title"><a href="' +
      esc(s.href) +
      '">' +
      esc(s.name) +
      "</a></h3>" +
      (s.desc ? '<div class="wg-card-desc">' + s.desc + "</div>" : "") +
      chips +
      "</div>" +
      '<div class="wg-card-bar">' +
      lastPost(s) +
      count(s) +
      "</div>";
  }
  function loadAvatars(root) {
    if (!window.fetch) return;
    var need = {},
      me = myId(),
      mine = q(".menuwrap .left .avatar img");
    if (me && mine && mine.getAttribute("src")) store("wg-ava2:" + me, { t: Date.now(), src: mine.getAttribute("src") });
    qa(".wg-ava[data-user]", root).forEach(function (box) {
      if (box.getAttribute("data-done")) return;
      box.setAttribute("data-done", "1");
      var id = (box.getAttribute("data-user").match(/MID=(\d+)/i) || [])[1];
      if (!id) return;
      box.setAttribute("data-mid", id);
      var hit = store("wg-ava2:" + id);
      if (hit && hit.src) setAva(box, hit.src);
      if (!hit || hit.t < Date.now() - 6e5) need[id] = 1;
    });
    var ids = Object.keys(need);
    if (!ids.length) return;
    apiUsers(ids)
      .then(function (users) {
        users.forEach(function (u) {
          var src = u.avatar || "";
          store("wg-ava2:" + u.id, { t: Date.now(), src: src });
          if (src)
            qa('.wg-ava[data-mid="' + u.id + '"]').forEach(function (b) {
              setAva(b, src);
            });
        });
      })
      .catch(function () {});
  }
  function setAva(box, src) {
    box.innerHTML = '<img src="' + esc(src) + '" alt="">';
  }
  function ghosts() {
    qa(".board .mtitle").forEach(function (h) {
      h.setAttribute("data-ghost", txt(h));
    });
  }
  function findCat(key) {
    if (!key) return null;
    var k = String(key).trim().toLowerCase();
    return (
      qa(".board > li.skin_tbl").filter(function (c) {
        return c.id.toLowerCase() === k || txt(q(".mtitle", c)).toLowerCase() === k;
      })[0] || null
    );
  }
  function buildStats() {
    var st = q("ul.stats");
    if (st) st.style.display = "none";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(),
      now = new Date(),
      day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/),
      dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function renderRecent(el, only, n) {
    var seen = {};
    var list = RECENT.filter(function (r) {
      if (!r.href || seen[r.href] || (only && !only(r))) return false;
      seen[r.href] = 1;
      r.t = parseWhen(r.when);
      return true;
    })
      .sort(function (a, b) {
        return b.t - a.t;
      })
      .slice(0, n || 6);
    if (!list.length) {
      el.innerHTML = '<p class="wg-recent-empty">Nessuna attivit&agrave; da mostrare.</p>';
      return;
    }
    el.innerHTML = list
      .map(function (r) {
        return (
          '<div class="wg-recent-item">' +
          avatarBox({ who: r.who || "?", whoHref: r.whoHref }) +
          '<div class="wg-recent-txt"><a class="wg-recent-title" href="' +
          esc(r.href) +
          '">' +
          esc(r.topic) +
          "</a>" +
          "<small>" +
          (r.sec ? 'in <a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> &middot; " : "") +
          "di " +
          esc(r.who) +
          "</small></div>" +
          "<time>" +
          esc(r.when) +
          "</time></div>"
        );
      })
      .join("");
  }
  /* campi della scheda di Shadowhunters Rebirth (nome interno, etichetta) */
  var FIELDS = [
    ["villaggio", "Vocazione"],
    ["razza", "Razza"],
    ["regno", "Ruolo"],
    ["natale", "Dimora"],
    ["casata", "Famiglia"],
    ["anno", "Rango"],
    ["alias", "Soprannome"],
    ["stilem", "Parabatai"],
    ["scuolam", "Sfogo"],
    ["eta", "Età"],
    ["pressione", "Sforzo"],
    ["esposizione", "Retaggio"],
    ["cicatrici", "Cicatrici"],
    ["talenti", "Talenti"],
    ["specialita", "Rune"],
    ["gadget", "Armi"],
    ["handler", "Mentore"],
    ["combattere", "Combattere"],
    ["mirare", "Mirare"],
    ["muoversi", "Muoversi"],
    ["abbattere", "Abbattere"],
    ["incidere", "Incidere"],
    ["studiare", "Studiare"],
    ["scrutare", "Scrutare"],
    ["percepire", "Percepire"],
    ["comandare", "Comandare"],
    ["persuadere", "Persuadere"],
    ["legare", "Legare"],
    ["ingannare", "Ingannare"],
    ["stato", "Stato"],
    ["pv", "Volto"],
    ["player", "Interpretato da"],
    ["citazione", "Citazione"],
    ["galleria", "Galleria"],
    ["scheda", "Scheda"],
    ["nome", "Nome"],
    ["ritratto", "Ritratto"],
  ];
  var ALIASES = {
    playbook: "villaggio",
    classe: "villaggio",
    specie: "razza",
    popolo: "razza",
    occupazione: "regno",
    residenza: "natale",
    istituto: "natale",
    casata: "casata",
    clan: "casata",
    branco: "casata",
    corte: "casata",
    grado: "anno",
    vizio: "scuolam",
    stress: "pressione",
    bruciatura: "esposizione",
    esaurimento: "esposizione",
    sete: "esposizione",
    luna: "esposizione",
    vincolo: "esposizione",
    velo: "esposizione",
    trauma: "cicatrici",
    incantesimi: "specialita",
    doni: "specialita",
    arma: "gadget",
    equipaggiamento: "gadget",
    prestavolto: "pv",
    faceclaim: "pv",
    giocatore: "player",
    "nome completo": "nome",
    moodboard: "galleria",
    immagini: "galleria",
    visioni: "galleria",
  };
  var KEYMAP = {};
  FIELDS.forEach(function (f) {
    KEYMAP[norm(f[1])] = f[0];
    KEYMAP[f[0]] = f[0];
  });
  Object.keys(ALIASES).forEach(function (k) {
    KEYMAP[norm(k)] = ALIASES[k];
  });
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function isUrl(s) {
    s = String(s || "").trim();
    return /^https?:\/\/\S+/i.test(s) && !/\s/.test(s);
  }
  function linesOf(el) {
    var out = [],
      cur = "";
    function walk(n) {
      Array.from(n.childNodes).forEach(function (c) {
        var tag = c.nodeName;
        if (c.nodeType === 3) cur += c.nodeValue;
        else if (tag === "BR") {
          out.push(cur);
          cur = "";
        } else if (tag === "A") cur += attr(c, "href") || c.textContent;
        else if (tag === "IMG") cur += attr(c, "src");
        else if (tag === "P" || tag === "DIV" || tag === "LI") {
          walk(c);
          out.push(cur);
          cur = "";
        } else if (c.nodeType === 1) walk(c);
      });
    }
    if (el) walk(el);
    out.push(cur);
    return out;
  }
  function parseChar(lines) {
    var o = {};
    lines.forEach(function (l) {
      var m = String(l).match(/^\s*([^:]{2,24}?)\s*:\s*(\S.*)/);
      if (!m) return;
      var k = KEYMAP[norm(m[1])];
      if (k && !o[k]) o[k] = m[2].trim();
    });
    return o;
  }
  function profileDl(root, re) {
    return (
      qa(".profile dl", root).filter(function (x) {
        return re.test(txt(q("dt", x)));
      })[0] || null
    );
  }
  function readProfile(root, mid) {
    var p = q(".profile", root);
    if (!p) return null;
    var interests = profileDl(root, /interessi/i);
    var c = parseChar(linesOf(interests ? q("dd", interests) : null));
    var img = q(".avatar img", p);
    var val = function (re) {
      var x = profileDl(root, re);
      return x ? txt(q("dd", x)) : "";
    };
    c.mid = mid;
    c.nick = txt(q(".nick", p));
    c.ava = img ? attr(img, "src") : "";
    c.sesso = c.sesso || val(/^sesso/i);
    c.gruppo = val(/^gruppo/i);
    c.msg = (val(/^messaggi/i).match(/[\d.]+/) || [""])[0];
    c.iscritto = val(/iscrizione/i);
    c.accesso = val(/ultimo accesso/i);
    c.online = /online/i.test(txt(q(".u_status dd", p)));
    var mail = q(".profile-email dd a", root),
      mp = q(".profile-mp dd a", root) || q(".profile-mp a", root);
    c.mailHref = mail ? attr(mail, "href") : "";
    c.mpHref = mp ? attr(mp, "href") : "";
    c.contatti = val(/altri contatti/i);
    return c;
  }
  function decodePage(r) {
    return r.arrayBuffer().then(function (buf) {
      var enc = d.characterSet || "windows-1252";
      try {
        return new TextDecoder(enc).decode(buf);
      } catch (e) {
        return new TextDecoder("utf-8").decode(buf);
      }
    });
  }
  function readSheetDoc(doc) {
    var sh = q(".wg-sheet", doc);
    if (!sh) {
      var fp = q("li.post .color", doc);
      if (!fp) return null;
      var pl = parseChar(linesOf(fp));
      return Object.keys(pl).length >= 4 ? pl : null;
    }
    var o = {};
    qa(".wg-sh-facts dt", sh).forEach(function (dt) {
      var k = KEYMAP[norm(txt(dt))],
        dd = dt.nextElementSibling;
      if (k && dd && txt(dd)) o[k] = txt(dd);
    });
    var src = function (sel) {
      var i = q(sel, sh);
      return i ? attr(i, "src") : "";
    };
    o.banner = src(".wg-sh-banner");
    o.stemma = src(".wg-sh-sigil");
    o.ritratto = src(".wg-sh-pic img");
    o.galleria = qa(".wg-sh-gal img", sh)
      .map(function (i) {
        return attr(i, "src");
      })
      .filter(function (u) {
        return isUrl(u) && !/placehold/.test(u);
      })
      .join(", ");
    var quote = q(".wg-sh-quote", sh);
    if (quote) o.citazione = txt(quote);
    var shn = q(".wg-sh-name", sh);
    if (shn) o.nome = txt(shn);
    var sub = q(".wg-sh-sub", sh);
    if (sub) o.titolo = txt(sub).split("\u00b7")[0].trim();
    qa(".wg-sh-foot span", sh).forEach(function (sp) {
      var t = txt(sp),
        bb = txt(q("b", sp));
      if (/interpretat|player|giocat/i.test(t)) o.player = bb;
      else if (/volto/i.test(t)) o.pv = bb;
    });
    Object.keys(o).forEach(function (k) {
      if (!o[k] || /placehold/.test(o[k])) delete o[k];
    });
    return o;
  }
  function withSheet(c) {
    FIELDS.forEach(function (f) {
      if (f[0] !== "scheda") delete c[f[0]];
    });
    return sheetFor(c)
      .then(function (x) {
        if (!x) return c;
        c.sheet = x;
        var tid = x.t || (String(x.href || "").match(/^(?:https?:\/\/[^\/]*\/)?\/?\?t=(\d+)/) || [])[1];
        if (tid && (!/^https?:/i.test(String(x.href || "")) || String(x.href).indexOf(location.host) > -1)) {
          if (x.u && !x.ok) return c;
          return apiJson("/api.php?t=" + tid).then(function (j) {
            var m = (j.messages || [])[0];
            if (!m) return c;
            var sh = readSheetDoc(
              new DOMParser().parseFromString(
                '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
                "text/html",
              ),
            );
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
        }
        return fetch(x.href, { credentials: "same-origin" })
          .then(decodePage)
          .then(function (html) {
            var sh = readSheetDoc(new DOMParser().parseFromString(html, "text/html"));
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
      })
      .catch(function () {
        return c;
      });
  }
  var charPending = {};
  function getChar(mid) {
    var key = "olf-char1:" + mid,
      hit = store(key);
    if (hit && hit.c && hit.t > Date.now() - 18e5) return Promise.resolve(hit.c);
    if (!charPending[mid]) {
      charPending[mid] = fetch("/?act=Profile" + AMP + "MID=" + mid, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return withSheet(readProfile(new DOMParser().parseFromString(html, "text/html"), mid) || { mid: mid });
        })
        .then(function (c) {
          store(key, { t: Date.now(), c: c });
          return c;
        });
    }
    return charPending[mid];
  }
  function normName(s) {
    return norm(
      String(s || "")
        .split("\u2019")
        .join("'"),
    );
  }
  function apiJson(u) {
    return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = document.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  var sheetPending = null;
  function sheetIndex() {
    var hit = store("wg-sheets6" + myId());
    if (hit && hit.m && hit.t > Date.now() - 18e5) return Promise.resolve(hit.m);
    if (sheetPending) return sheetPending;
    if (!window.fetch || !window.DOMParser) return Promise.resolve({});
    sheetPending = Promise.all(
      (C.sheetSections || []).map(function (id, i) {
        return apiJson("/api.php?f=" + id)
          .then(function (j) {
            return (j.threads || [])
              .map(function (x, k) {
                var inf = x.info || {},
                  m = String((inf.start || {}).id || ""),
                  ti = unHtml(x.title || "");
                if (!m || !ti) return null;
                if (/modello|regolamento|leggere|istruzioni|registro/i.test(ti)) return null;
                return { mid: m, href: "/?t=" + x.id, t: String(x.id), title: ti, ok: i === 0, fame: +inf.pinned === 1, u: +(inf.unread || 0) ? 1 : 0, n: k };
              })
              .filter(Boolean);
          })
          .catch(function () {
            return [];
          });
      }),
    ).then(function (lists) {
      var map = {};
      lists.forEach(function (list) {
        list.forEach(function (x) {
          var o = map[x.mid];
          if (!o || (x.ok && !o.ok) || (x.ok === o.ok && +x.t < +o.t)) map[x.mid] = x;
        });
      });
      store("wg-sheets6" + myId(), { t: Date.now(), m: map });
      return map;
    });
    return sheetPending;
  }
  function sheetFor(c) {
    if (isUrl(c.scheda)) return Promise.resolve({ href: c.scheda, ok: true });
    return sheetIndex().then(function (m) {
      return m[c.mid] || null;
    });
  }
  function sectionCfg() {
    var ids = [],
      hit = null;
    qa(".nav a, .navsub a.current_forum").forEach(function (a) {
      var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
      if (m) ids.push(m);
    });
    var cur = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (cur) ids.push(cur);
    ids.forEach(function (id) {
      if (C.sections && C.sections["f" + id]) hit = C.sections["f" + id];
    });
    return hit;
  }
  function buildTopic() {
    var cfg = sectionCfg(),
      box = q(".topic");
    if (cfg && box) paint(box, cfg);
    var t = q(".topic .mtitle");
    if (t) t.setAttribute("data-ghost", txt(t));
    decorateTopicBars();
    decorateBackLink();
    quickReply();
    qa(".topic li.post").forEach(movePostMeta);
    qa(".topic li.post").forEach(function (post) {
      post.classList.add("wg-char");
    });
  }
  function movePostMeta(post) {
    var top = q("tr.top", post) || q(".title2.top", post),
      color = q(".color", post);
    if (!top || !color || q(".wg-pmeta", post)) return;
    var cell = q("td.right", top) || top,
      meta = d.createElement("div");
    meta.className = "wg-pmeta";
    Array.from(cell.children).forEach(function (el) {
      if (!el.classList.contains("Break")) meta.appendChild(el);
    });
    color.parentNode.insertBefore(meta, color);
    post.classList.add("wg-meta-in");
  }
  function decorateTopicBars() {
    qa(".topic .title .left a").forEach(function (a) {
      var t = txt(a);
      if (/precedente/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = svg("left", 12) + "<span>Precedente</span>";
      } else if (/successiva/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = "<span>Successiva</span>" + svg("right", 12);
      }
    });
    var map = { similar: ["layers", "Discussioni simili"], print: ["print", "Stampa"], track: ["bell", ""] };
    qa(".topic .title .right a").forEach(function (a) {
      Object.keys(map).forEach(function (k) {
        if (!a.classList.contains(k) || a.getAttribute("data-wg")) return;
        a.setAttribute("data-wg", "1");
        a.setAttribute("title", map[k][1] || txt(a));
        a.classList.add("wg-tlink", "wg-tbtn");
        a.innerHTML = svg(map[k][0], 14);
      });
    });
  }
  function decorateBackLink() {
    qa(".navsub a.current_forum").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a);
      a.classList.add("wg-back");
      a.innerHTML = '<span class="wg-back-ico">' + svg("left", 14) + '</span><span class="wg-back-txt"><small>Torna alla sezione</small>' + esc(t) + "</span>";
    });
  }
  function quickReply() {
    var ta = q("#newReply textarea"),
      cfg = sectionCfg();
    if (!ta || q(".wg-qr-count")) return;
    var min = cfg ? (C.minChars === undefined ? 1500 : C.minChars) : 0,
      box = d.createElement("div");
    ta.setAttribute("placeholder", "Scrivi la tua risposta\u2026");
    box.className = "wg-qr-count";
    ta.parentNode.insertBefore(box, ta.nextSibling);
    function upd() {
      var n = ta.value.length;
      box.innerHTML = "<b>" + n.toLocaleString("it-IT") + "</b> caratteri" + (min ? "<span>minimo " + min.toLocaleString("it-IT") + "</span>" : "");
      box.classList.toggle("ok", !min || n >= min);
    }
    ta.addEventListener("input", upd);
    upd();
  }
  var MENU_ICONS = [
    [/email|opzioni/i, "mail"],
    [/notifiche/i, "bell"],
    [/profilo/i, "user"],
    [/avatar/i, "image"],
    [/firma/i, "pen"],
    [/album/i, "layers"],
    [/upload/i, "upload"],
    [/impostazioni|lingua/i, "gear"],
    [/password/i, "lock"],
    [/^esci|logout/i, "logout"],
    [/invia|nuovo messaggio|scrivi/i, "send"],
    [/cartell/i, "folder"],
    [/archivi/i, "archive"],
    [/rubrica/i, "users"],
    [/note|appunti/i, "note"],
    [/messaggi/i, "chat"],
    [/discussion/i, "scroll"],
    [/amministra|pannello/i, "crown"],
    [/moderaz/i, "shield"],
    [/statistic/i, "clock"],
    [/preferit/i, "star"],
    [/cerca|ricerca/i, "search"],
  ];
  function decorateMenus() {
    qa(".menuwrap .menu > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        hit = MENU_ICONS.filter(function (m) {
          return m[0].test(t);
        })[0];
      a.classList.add("wg-mi");
      if (/^esci/i.test(t)) a.parentNode.classList.add("wg-mi-out");
      a.insertAdjacentHTML("afterbegin", '<span class="wg-mi-ico">' + (hit ? svg(hit[1], 14) : "<i></i>") + "</span>");
    });
  }
  function decorateButtons() {
    qa(".navsub .buttons a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        ic = /rispondi/i.test(t) ? "reply" : /nuov/i.test(t) ? "plus" : /sondaggio/i.test(t) ? "chat" : "pen";
      qa("img", a).forEach(function (i) {
        i.remove();
      });
      a.classList.add("wg-btn");
      a.insertAdjacentHTML("afterbegin", '<i class="wg-bico">' + svg(ic, 16) + "</i>");
    });
  }
  function decorateCreate() {
    qa(".menuwrap > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg") || !(/newforum/.test(attr(a, "href")) || /crea.*forum/i.test(txt(a)))) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink", "al-ff-create");
      a.setAttribute("title", txt(a) || "Crea il tuo forum");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg("plus") + "</span>");
    });
  }
  function decorateLeftMenu() {
    var map = [
      [/messenger/i, "chat"],
      [/discussioni/i, "scroll"],
      [/notifiche/i, "bell"],
      [/amministrazione/i, "crown"],
      [/moderazione/i, "shield"],
    ];
    qa(".menuwrap .left > li > a").forEach(function (a) {
      if (q(".avatar", a) || a.getAttribute("data-wg")) return;
      var t = txt(a),
        hit = map.filter(function (m) {
          return m[0].test(t);
        })[0];
      if (!hit) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg(hit[1]) + "</span>");
    });
  }
  function isHiddenUser(nick) {
    return (C.hiddenUsers || []).some(function (n) {
      return normName(n) === normName(nick);
    });
  }
  function myId() {
    var a = qa(".menuwrap .left a").filter(function (x) {
      return /\buser\d+/.test(x.className);
    })[0];
    return a ? (a.className.match(/user(\d+)/) || [])[1] : "";
  }
  var memPending = null;
  function memberIds() {
    var hit = store("wg-mem1");
    if (hit && hit.ids && hit.t > Date.now() - 18e5) return Promise.resolve(hit.ids.slice());
    if (memPending) return memPending;
    var out = [],
      seen = {};
    function page(st) {
      return fetch("/?act=Members" + AMP + "max_results=100" + AMP + "sort_key=posts" + AMP + "sort_order=desc" + AMP + "st=" + st, {
        credentials: "same-origin",
      })
        .then(decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var ids = qa(".members .big_list > li", doc)
            .map(function (li) {
              return (li.className.match(/box_m(\d+)/) || [])[1];
            })
            .filter(Boolean);
          ids.forEach(function (id) {
            if (!seen[id]) {
              seen[id] = 1;
              out.push(id);
            }
          });
          if (ids.length >= 100 && st < 900) return page(st + 100);
        });
    }
    memPending = page(0)
      .catch(function () {})
      .then(function () {
        memPending = null;
        if (out.length) store("wg-mem1", { t: Date.now(), ids: out });
        return out.slice();
      });
    return memPending;
  }
  function apiUsers(ids) {
    var chunks = [];
    for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
    return Promise.all(
      chunks.map(function (ch) {
        return fetch("/api.php?mid=" + ch.join(","), { credentials: "same-origin" })
          .then(function (r) {
            return r.json();
          })
          .catch(function () {
            return {};
          });
      }),
    ).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o).forEach(function (k) {
          if (/^m\d+/.test(k) && o[k] && o[k].id) users.push(o[k]);
        });
      });
      return users;
    });
  }
  function active24() {
    var hit = store("wg-active7" + myId());
    if (hit && hit.list && hit.staff && hit.t > Date.now() - 6e5) return Promise.resolve(hit);
    var me = myId(),
      limit = Date.now() - 864e5;
    return memberIds()
      .then(function (ids) {
        if (me && ids.indexOf(me) < 0) ids.push(me);
        return apiUsers(ids);
      })
      .then(function (users) {
        var list = users
          .filter(function (u) {
            if (+u.banned || isHiddenUser(u.nickname)) return false;
            if (String(u.id) === String(me)) return true;
            if (/online/i.test(u.status)) return true;
            var t = Date.parse(u.lastActivity || u.lastVisit);
            return !isNaN(t) && t >= limit;
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: (u.group && u.group["class"]) || "" };
          });
        var staff = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname) && u.group && /amministr|moderat|staff|admin/i.test(u.group.name || "");
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: u.group["class"] || "", role: u.group.name || "", ava: u.avatar || "" };
          })
          .sort(function (a, b) {
            return /amm|admin/i.test(b.role) - /amm|admin/i.test(a.role);
          });
        var counts = {};
        users.forEach(function (u) {
          var k = normName(u.group && u.group.name);
          if (k && !isHiddenUser(u.nickname)) counts[k] = (counts[k] || 0) + 1;
        });
        var newest = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname);
          })
          .sort(function (a, b) {
            return b.id - a.id;
          })[0];
        var res = { t: Date.now(), list: list, staff: staff, counts: counts, newest: newest ? { id: newest.id, nick: newest.nickname } : null };
        store("wg-active7" + myId(), res);
        return res;
      });
  }
  function buildUserCP() {
    ["textarea[name=Interests]", "input[name=member_title]", "input[name=Location]", "input[name=WebSite]"].forEach(function (s) {
      var e = q(s);
      if (e) {
        var r = e.closest("tr,dl,li") || e.parentNode;
        r.style.display = "none";
      }
    });
  }
  function buildForum() {
    var box = q(".forum");
    if (!box || q(".wg-sec-head")) return;
    var cfg = sectionCfg() || {};
    var fid = (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
    var known = (store("wg-sec") || {})["f" + fid] || {};
    var name = known.name || txt(q(".mtitle", box)) || d.title;
    var crumbs = qa(".nav a").map(txt).slice(1);
    var head = d.createElement("div");
    head.className = "wg-sec-head";
    paint(head, cfg);
    head.innerHTML =
      '<div class="wg-sec-text">' +
      (crumbs.length ? "<small>" + esc(crumbs.join(" \u00b7 ")) + "</small>" : "") +
      '<h2 data-ghost="' +
      esc(name) +
      '">' +
      esc(name) +
      "</h2>" +
      (known.desc ? "<p>" + esc(known.desc) + "</p>" : "") +
      (cfg.seat || cfg.quote
        ? '<div class="wg-sec-meta">' +
          (cfg.seat ? "<span>Seggio \u00b7 " + esc(cfg.seat) + "</span>" : "") +
          (cfg.quote ? "<em>" + esc(cfg.quote) + "</em>" : "") +
          "</div>"
        : "") +
      '</div><div class="wg-sec-acts"></div>';
    var navEl = q(".container > .nav");
    if (navEl) navEl.parentNode.insertBefore(head, navEl.nextSibling);
    else box.parentNode.insertBefore(head, box);
    var acts = q(".wg-sec-acts", head);
    qa(".title.top a", box).forEach(function (a) {
      a.classList.add("wg-sec-link");
      acts.appendChild(a);
    });
    if (cfg.acc) d.body.style.setProperty("--acc", cfg.acc);
    qa(".container > .board > li.skin_tbl").forEach(function (cat) {
      var mt = q(".mtitle", cat);
      if (mt) {
        mt.textContent = "Da esplorare";
        mt.setAttribute("data-ghost", "Da esplorare");
      }
      qa(".big_list > li", cat).forEach(function (li) {
        buildCard(li);
        if (cfg.acc && !li.style.getPropertyValue("--acc")) li.style.setProperty("--acc", cfg.acc);
      });
    });
    topicRows(box);
  }
  function topicRows(box) {
    qa(".big_list > li", box).forEach(function (li) {
      if (li.getAttribute("data-wg")) return;
      li.setAttribute("data-wg", "1");
      li.classList.add("wg-trow");
      var pinned = li.classList.contains("annuncio") || li.classList.contains("importante");
      var aa = q(".aa", li),
        st = attr(q(".aa img", li), "alt");
      var ico =
        { B_PIN: "mark", B_ANNUNCIO: "horn", B_HOT: "flame", B_HOT_NN: "flame", B_POLL: "poll", B_POLL_NN: "poll", B_MOVED: "move", B_LOCKED: "lock" }[st] ||
        (li.classList.contains("chiusa") ? "lock" : pinned ? "mark" : "scroll");
      if (["B_NEW", "B_HOT", "B_POLL"].indexOf(st) > -1) li.classList.add("wg-unread");
      li.classList.remove("thumb");
      qa(".tmb", li).forEach(function (im) {
        im.remove();
      });
      if (aa) aa.innerHTML = '<span class="wg-ticon">' + svg(ico, 18) + "</span>";
      var bb = q(".bb", li);
      if (bb && pinned)
        bb.insertAdjacentHTML("afterbegin", '<span class="wg-ttag">' + (li.classList.contains("annuncio") ? "Annuncio" : "In evidenza") + "</span>");
      var who = q(".zz .who a", li),
        zz = q(".zz", li);
      if (who && zz && C.avatars)
        zz.insertAdjacentHTML("afterbegin", '<span class="wg-ava" data-user="' + esc(attr(who, "href")) + '">' + esc(txt(who).charAt(0)) + "</span>");
      var xx = q(".xx", li);
      if (xx && xx.firstChild) xx.insertAdjacentHTML("afterbegin", "<small>Aperta da</small>");
      var wf = (attr(q(".bb .where a", li), "href").match(/[?&]f=(\d+)/) || [])[1],
        sc = wf && C.sections && C.sections["f" + wf];
      if (sc && sc.acc) li.style.setProperty("--acc", sc.acc);
    });
    if (C.avatars) loadAvatars(d);
  }
  function rename() {
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) store("wg-real", rss);
    var real = store("wg-real") || rss || txt(q(".nav a"));
    if (!C.title || !real || real === C.title) return;
    function swap(t) {
      return t.split(real).join(C.title);
    }
    if (d.title.indexOf(real) > -1) d.title = swap(d.title);
    qa(".container > .header, .container > .nav, .menuwrap, .wg-stats, .wg-rail, .wg-sec-head").forEach(function (root) {
      var w = d.createTreeWalker(root, 4),
        n;
      while ((n = w.nextNode())) if (n.nodeValue.indexOf(real) > -1) n.nodeValue = swap(n.nodeValue);
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.warn("Skin WG:", e);
    }
  }
  var BASE = "";
  function siteBase() {
    if (location.hostname.indexOf("msg.") !== 0) return "";
    var a = q(".nav li a") || q(".header a");
    try {
      return a ? new URL(a.href).origin : "";
    } catch (e) {
      return "";
    }
  }
  function abs(href) {
    return BASE && /^\//.test(href) ? BASE + href : href;
  }
  function alignBar() {
    var bar = q(".wg-topbar"),
      box = q(".container"),
      body = d.body;
    if (!bar || !box) return;
    var rail = q(".wg-rail"),
      rw = rail && rail.getClientRects().length ? 68 : 0,
      r = box.getBoundingClientRect(),
      room = r.left - rw,
      boxed = !C.fullBar && window.innerWidth > 768 && room > 110;
    if (!r.width) return;
    body.classList.toggle("wg-bar-boxed", boxed);
    ["left", "width", "right"].forEach(function (k) {
      bar.style.removeProperty(k);
    });
    body.classList.remove("wg-bar-compact");
    var av = q(".menuwrap .left > li:first-child > a .avatar");
    if (av) av.style.removeProperty("left");
    if (!boxed) return;
    bar.style.setProperty("left", r.left + "px", "important");
    bar.style.setProperty("width", r.width + "px", "important");
    bar.style.setProperty("right", "auto", "important");
    if (av && av.offsetWidth) {
      var w = av.offsetWidth,
        edge = !rw ? 0 : r.left - 236 > w + 20 ? 236 : 68;
      av.style.setProperty(
        "left",
        parseFloat(getComputedStyle(av).left) + edge + (r.left - edge - w) / 2 - av.getBoundingClientRect().left + "px",
        "important",
      );
    }
    var L = q(".menuwrap .left"),
      R = q(".menuwrap .right");
    if (L && R && R.getBoundingClientRect().left - L.getBoundingClientRect().right < 12) body.classList.add("wg-bar-compact");
  }
  function watchBar() {
    var raf = 0;
    function later() {
      if (!raf)
        raf = requestAnimationFrame(function () {
          raf = 0;
          alignBar();
        });
    }
    alignBar();
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    [200, 800, 2000].forEach(function (ms) {
      setTimeout(later, ms);
    });
  }
  function isLight() {
    return d.documentElement.classList.contains("wg-light");
  }
  function setTheme(light) {
    d.documentElement.classList.toggle("wg-light", light);
    try {
      localStorage.setItem("wg-theme", light ? "light" : "dark");
    } catch (e) {}
    qa(".wg-theme-btn").forEach(function (b) {
      b.classList.toggle("is-light", light);
      b.setAttribute("aria-pressed", String(light));
      var l = q(".wg-rail-label", b);
      if (l) l.textContent = light ? "Tema chiaro" : "Tema scuro";
    });
  }
  function buildRail() {
    if (q(".wg-rail") || !C.rail) return;
    var bar = q(".menuwrap");
    if (bar && bar.parentNode && bar.parentNode !== d.body) bar.parentNode.classList.add("wg-topbar");
    var here = location.pathname + location.search,
      name = forumName() || "W";
    function item(r) {
      if (r.group) return '<span class="wg-rail-group">' + esc(r.group) + "</span>";
      var on = r.href !== "#" && (r.href === "/" ? here === "/" : here.indexOf(r.href.replace(/^\//, "")) > -1);
      return (
        '<a class="wg-rail-item' +
        (on ? " on" : "") +
        (r.href === "#" ? " is-soon" : "") +
        '" href="' +
        esc(abs(r.href)) +
        '" title="' +
        esc(r.label) +
        '">' +
        '<span class="wg-rail-ico">' +
        svg(r.icon, 18) +
        '</span><span class="wg-rail-label">' +
        esc(r.label) +
        "</span></a>"
      );
    }
    var nav = d.createElement("nav");
    nav.className = "wg-rail";
    nav.style.zIndex = "999";
    nav.setAttribute("aria-label", "Menu laterale");
    nav.innerHTML =
      '<a class="wg-rail-crest" href="' +
      esc(abs("/")) +
      '" title="' +
      esc(name) +
      '"><span class="wg-rail-shield">' +
      (isUrl(C.railLogo) ? '<img src="' + esc(C.railLogo) + '" alt="">' : "<b>" + esc(name.charAt(0)) + "</b>") +
      '</span><span class="wg-rail-label wg-rail-name">' +
      esc(name) +
      "</span></a>" +
      '<div class="wg-rail-list">' +
      C.rail.map(item).join("") +
      "</div>" +
      '<div class="wg-rail-foot">' +
      '<button type="button" class="wg-rail-item wg-theme-btn" title="Cambia tema"><span class="wg-rail-ico wg-theme-ico">' +
      svg("moon", 16) +
      svg("sun", 16) +
      '</span><span class="wg-rail-label">Tema scuro</span><i class="wg-switch" aria-hidden="true"></i></button>' +
      '<button type="button" class="wg-rail-item wg-up-btn" title="Torna su"><span class="wg-rail-ico">' +
      svg("up", 18) +
      '</span><span class="wg-rail-label">Torna su</span></button></div>';
    d.body.appendChild(nav);
    d.body.classList.add("wg-has-rail");
    setTheme(isLight());
    q(".wg-theme-btn", nav).addEventListener("click", function () {
      setTheme(!isLight());
    });
    q(".wg-up-btn", nav).addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  function freshSheets() {
    var ids = (C.sheetSections || []).map(String),
      f = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (!f)
      qa(".nav a").forEach(function (a) {
        var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
        if (m) f = m;
      });
    if (!f || ids.indexOf(String(f)) < 0) return;
    var hit = store("wg-sheets4" + myId());
    if (hit && hit.t > Date.now() - 6e4) return;
    try {
      localStorage.removeItem("wg-sheets4" + myId());
      qa('li[class*="box_m"], .big_list > li').forEach(function (li) {
        var m = (li.className.match(/(?:box_m|\bm)(\d+)/) || [])[1];
        if (m) localStorage.removeItem("olf-char1:" + m);
      });
    } catch (e) {}
  }
  function init() {
    BASE = siteBase();
    safe(freshSheets);
    qa(".wg-update").forEach(function (el) {
      if ((el.getAttribute("style") || "").indexOf("--img") > -1) el.classList.add("has-img");
    });
    safe(buildRail);
    var API = {
      ready: true,
      BASE: BASE,
      abs: abs,
      C: C,
      q: q,
      qa: qa,
      txt: txt,
      esc: esc,
      svg: svg,
      store: store,
      isUrl: isUrl,
      AMP: AMP,
      decodePage: decodePage,
      memberIds: memberIds,
      apiUsers: apiUsers,
      isHiddenUser: isHiddenUser,
      parseWhen: parseWhen,
      safe: safe,
      loadAvatars: loadAvatars,
      myId: myId,
      recent: RECENT,
      renderRecent: renderRecent,
      getChar: getChar,
      sheetIndex: sheetIndex,
      readSheetDoc: readSheetDoc,
      sheetFor: sheetFor,
      avatarBox: avatarBox,
      rawCats: RAWCATS,
      active24: active24,
    };
    window.WG = API;
    (window.WG_PLUGINS || []).forEach(function (fn) {
      safe(function () {
        fn(API);
      });
    });
    safe(decorateMenus);
    safe(buildHero);
    safe(buildNav);
    safe(watchBar);
    safe(decorateLeftMenu);
    safe(decorateCreate);
    safe(decorateButtons);
    if (d.body.id === "user") safe(buildUserCP);
    if (d.body.id === "topic") safe(buildTopic);
    if (d.body.id === "forum") safe(buildForum);
    if (d.body.id === "search")
      safe(function () {
        var f = q(".forum");
        if (f) topicRows(f);
      });
    if (d.body.id === "board") safe(boardParts);
    (API.after || []).forEach(safe);
    if (C.avatars && d.body.id === "board")
      safe(function () {
        loadAvatars(d);
      });
    safe(rename);
    [1500, 4000].forEach(function (ms) {
      setTimeout(function () {
        safe(rename);
      }, ms);
    });
  }
  function boardParts() {
    safe(function () {
      var map = {};
      qa(".board .big_list > li[id]").forEach(function (li) {
        map[li.id] = { name: txt(q(".web a", li)), desc: txt(q(".desc", li)) };
      });
      store("wg-sec", map);
    });
    safe(ghosts);
    var realms = (C.realmCategories || []).map(findCat);
    qa(".board > li.skin_tbl").forEach(function (cat) {
      RAWCATS.push(cat.cloneNode(true));
      safe(function () {
        if (realms.indexOf(cat) < 0) qa(".big_list > li", cat).forEach(buildCard);
      });
    });
    safe(buildStats);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})(window.WG_CONFIG);

/* ===== OLTRE LA FOSCHIA - aspetto: intestazioni delle categorie e sezioni ===== */
(function () {
  function run(W) {
    if (W.avLookDone) return;
    W.avLookDone = true;
    var C = W.C || {},
      d = document;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(x) {
      return String(x || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    /* categorie: sottotitolo e ideogramma nel cerchio */
    function cats() {
      var info = C.catInfo || {};
      all(".board > li.skin_tbl").forEach(function (cat) {
        if (cat.getAttribute("data-av")) return;
        var t = one(".mtitle", cat);
        if (!t) return;
        var name = t.getAttribute("data-ghost") || tx(t),
          k = fold(name),
          x = info[k];
        cat.setAttribute("data-av", "1");
        cat.classList.add("av-cat");
        cat.classList.add("av-cat-" + k.replace(/[^a-z]+/g, "-"));
        if (x) {
          t.setAttribute("data-kick", x[0]);
          var c = one(".mback_center", cat) || t.parentNode;
          if (c) c.setAttribute("data-k", x[1]);
        }
      });
    }
    /* sezioni: motivo della fascia in alto */
    function cards() {
      var S = C.sections || {};
      all("li.wg-card").forEach(function (li) {
        if (li.getAttribute("data-av")) return;
        li.setAttribute("data-av", "1");
        var cfg = S[li.id] || {};
        li.classList.add("av-pat-" + (cfg.pat || "lattice"));
      });
    }
    /* pagina di una sezione: colore della sezione nella testata */
    function page() {
      if (d.body.id !== "forum" && d.body.id !== "topic") return;
      var S = C.sections || {},
        f = "";
      all("ul.nav a").forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&]f=([0-9]+)/);
        if (m) f = m[1];
      });
      var m = location.search.match(/[?&]f=([0-9]+)/);
      if (m) f = m[1];
      var cfg = S["f" + f];
      if (cfg && cfg.acc) {
        d.documentElement.style.setProperty("--sec-acc", cfg.acc);
        d.body.classList.add("av-sec-" + (cfg.pat || "lattice"));
      }
    }
    /* pulsante giorno / notte nella barra in alto: sole di giorno, luna di notte */
    function themeBtn() {
      var b = one(".wg-topbar .al-theme button");
      if (!b || b.getAttribute("data-av")) return;
      b.setAttribute("data-av", "1");
      b.title = "Giorno / notte";
      b.setAttribute("aria-label", "Giorno / notte");
      b.innerHTML =
        '<svg class="av-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="av-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
    }
    /* barra in alto: i menu si aprono con un clic, in un pannello a tutta pagina */
    var PK = {
      account: ["A", "Il mio account"],
      msg: ["M", "Messenger"],
      disc: ["D", "Discussioni"],
      admin: ["A", "Amministrazione"],
      mod: ["M", "Moderazione"],
      users: ["U", "Utenti"],
      ff: ["F", "Utenti e ForumFree"],
    };
    var PI = {
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
      up: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
      out: '<path d="M15 4h4v16h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      talk: '<path d="M4 5h16v11H9l-5 4z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      folder: '<path d="M3 6h7l2 2h9v11H3z"/>',
      box: '<path d="M3 7h18v13H3zM3 7l2-3h14l2 3M10 12h4"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      move: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><path d="M16 4a3.5 3.5 0 0 1 0 7M19 14a5 5 0 0 1 3 5v1"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
      star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
      check: '<path d="M5 12l5 5 9-10"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      grid: '<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>',
      dot: '<path d="M12 7l5 5-5 5-5-5z"/>',
    };
    var PW = [
      [/esci|logout/, "out"],
      [/password/, "key"],
      [/avatar|album|logo|immagin|emotic/, "img"],
      [/upload/, "up"],
      [/firma|modifica (profilo|titolo|nome)|modifica$/, "edit"],
      [/profilo|utente|convalida/, "user"],
      [/impostaz|opzion|colori|skin|codice|script|grafica|tabs|men[uù]/, "gear"],
      [/email|newsletter|messagg|invia|rubrica/, "mail"],
      [/notific/, "bell"],
      [/attive|popolari/, "fire"],
      [/cartell|archivi/, "folder"],
      [/chiudi|apri discus|blocca/, "lock"],
      [/rilievo|annuncio|importante/, "pin"],
      [/spost|trasferisc|unisci|dividi/, "move"],
      [/elimin|cancell|ban\b/, "trash"],
      [/gruppi|staff|utenti|membri|livelli/, "users"],
      [/cerca|search/, "search"],
      [/online/, "eye"],
      [/preferit|top /, "star"],
      [/forumfree|crea il tuo|mobile|app|blog|forum/, "globe"],
      [/lette|approva/, "check"],
      [/discussion|post|iscrizion|sezion/, "talk"],
      [/pagine|wiki|guida|aiuto|categorie|regolam/, "book"],
    ];
    function pico(label) {
      var f = fold(label),
        k = "dot";
      for (var i = 0; i < PW.length; i++)
        if (PW[i][0].test(f)) {
          k = PW[i][1];
          break;
        }
      return '<svg viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + "</svg>";
    }
    function esc(x) {
      return String(x == null ? "" : x).replace(/[&<>"']/g, function (ch) {
        return "&#" + ch.charCodeAt(0) + ";";
      });
    }
    function kindOf(li) {
      var a = one(":scope > a", li);
      if (!a) return "";
      var t = fold(a.getAttribute("title") || "") + " " + fold(tx(a));
      if (li.parentNode && li.parentNode.classList.contains("left") && li === li.parentNode.firstElementChild) return "account";
      if (/messenger/.test(t)) return "msg";
      if (/amministraz/.test(t)) return "admin";
      if (/moderaz/.test(t)) return "mod";
      if (/^ ?discussioni\b/.test(t) && li.parentNode.classList.contains("left")) return "disc";
      if (li.classList.contains("icon") && !li.classList.contains("help")) return one('a[href*="act=Members"]', li) ? "users" : "ff";
      return "";
    }
    var POP = null,
      PLAST = null;
    function closePop() {
      if (!POP) return;
      POP.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      var p = POP;
      setTimeout(function () {
        if (p.parentNode && !p.classList.contains("is-open")) p.parentNode.removeChild(p);
      }, 220);
      POP = null;
      if (PLAST && PLAST.focus) PLAST.focus();
    }
    function openPop(li, kind, trigger) {
      closePop();
      var ul = one(":scope > ul", li),
        top = one(":scope > a", li);
      if (!ul) return;
      var info = PK[kind] || ["\u2726", tx(top)];
      var groups = [{ h: "", items: [] }],
        links = [];
      function add(a, label) {
        links.push(a);
        groups[groups.length - 1].items.push(
          '<a class="av-pop-i" href="' +
            esc(/^javascript:/i.test(a.getAttribute("href") || "") ? "#" : a.getAttribute("href") || "#") +
            '"' +
            (a.target ? ' target="' + esc(a.target) + '" rel="noopener"' : "") +
            ' data-i="' +
            (links.length - 1) +
            '"><i>' +
            pico(label) +
            "</i><span>" +
            esc(label) +
            "</span></a>",
        );
      }
      var th = top && (top.getAttribute("href") || "");
      if (th && !/^(#|javascript:)/i.test(th) && (kind === "account" || kind === "msg")) add(top, kind === "account" ? "Il mio profilo" : "Apri il Messenger");
      function walk(u) {
        all(":scope > li", u).forEach(function (x) {
          var sub = one(":scope > ul", x),
            a = one(":scope > a", x),
            label = a ? tx(a) : tx(x);
          if (sub) {
            groups.push({ h: label || "", items: [] });
            all("a", sub).forEach(function (s) {
              if (tx(s)) add(s, tx(s));
            });
            groups.push({ h: "", items: [] });
            return;
          }
          if (a && label) {
            add(a, label);
            return;
          }
          if (label) groups.push({ h: label, items: [] });
          else if (groups[groups.length - 1].items.length) groups.push({ h: "", items: [] });
        });
      }
      var uli = kind === "ff" ? one(".wg-topbar li.av-m-users") : null,
        uul = uli && one(":scope > ul", uli);
      if (kind === "users" || uul) {
        if (uul) groups[0].h = "Utenti";
        var on = d.createElement("a");
        on.setAttribute("href", "/?act=Online");
        add(on, "Chi \u00e8 online");
      }
      if (uul) {
        walk(uul);
        groups.push({ h: "ForumFree", items: [] });
      }
      walk(ul);
      var who = kind === "account" ? tx(one(".nick", top)) : "",
        ava = kind === "account" ? one(".avatar img", top) : null;
      var h =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-pop-t"><span class="av-pop-ghost" aria-hidden="true">' +
        info[0] +
        '</span><i class="av-pop-rod"></i><header class="av-pop-h">' +
        (ava ? '<span class="av-pop-ava"><img src="' + esc(ava.getAttribute("src")) + '" alt=""></span>' : "") +
        '<span class="av-pop-seal" aria-hidden="true">' +
        info[0] +
        '</span><div class="av-pop-tt"><small>Shadowhunters Rebirth · ' +
        esc(info[1]) +
        '</small><h2 id="av-pop-t">' +
        esc(who || info[1]) +
        '</h2></div><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">×</button></header><div class="av-pop-body">';
      groups.forEach(function (g) {
        if (!g.items.length) return;
        h += '<section class="av-pop-g">' + (g.h ? "<h3>" + esc(g.h) + "</h3>" : "") + '<div class="av-pop-grid">' + g.items.join("") + "</div></section>";
      });
      h += '</div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      var p = d.createElement("div");
      p.className = "av-pop av-pop-" + kind;
      p.innerHTML = h;
      d.body.appendChild(p);
      POP = p;
      PLAST = trigger;
      d.body.classList.add("av-pop-on");
      p.addEventListener("click", function (e) {
        var x = e.target.closest("[data-x]");
        if (x) {
          e.preventDefault();
          closePop();
          return;
        }
        var it = e.target.closest(".av-pop-i");
        if (!it) return;
        var orig = links[+it.getAttribute("data-i")];
        if (!orig) return;
        var hr = orig.getAttribute("href") || "",
          special = !hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick");
        if (special || !(e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) {
          if (special) {
            e.preventDefault();
            closePop();
            setTimeout(function () {
              orig.click();
            }, 30);
          }
        }
      });
      requestAnimationFrame(function () {
        p.classList.add("is-open");
        var f = one(".av-pop-i", p);
        if (f) f.focus();
      });
    }
    function menus() {
      all(".wg-topbar .menuwrap li.menu, .menuwrap li.menu").forEach(function (li) {
        if (li.getAttribute("data-avm")) return;
        var kind = kindOf(li),
          top = one(":scope > a", li);
        if (!kind || !top || !one(":scope > ul", li)) return;
        li.setAttribute("data-avm", kind);
        li.classList.add("av-m", "av-m-" + kind);
        top.setAttribute("aria-haspopup", "dialog");
        if (kind === "ff") {
          top.removeAttribute("title");
          top.setAttribute("data-av-tip", PK.ff[1]);
          top.setAttribute("aria-label", PK.ff[1]);
        } else if (!top.getAttribute("title")) top.setAttribute("title", (PK[kind] || [])[1] || tx(top));
        top.addEventListener(
          "click",
          function (e) {
            e.preventDefault();
            e.stopPropagation();
            openPop(li, kind, top);
          },
          true,
        );
      });
      all(".wg-topbar ul.right>li.wg-nav>a").forEach(function (a) {
        var l = tx(one(".wg-nav-label", a)) || tx(a);
        a.removeAttribute("title");
        a.removeAttribute("data-av-tip");
        if (l) a.setAttribute("aria-label", l);
      });
      all(".wg-topbar ul.left>li.menu>a").forEach(function (a) {
        if (a.getAttribute("title") || a.getAttribute("data-av-tip") || a.classList.contains("al-tt-btn") || a.classList.contains("al-cal-btn")) return;
        var l = (tx(one(".wg-nav-label", a)) || tx(a)).replace(/[0-9]+/g, "").trim();
        if (l) {
          a.setAttribute("title", l);
          if (!a.getAttribute("aria-label")) a.setAttribute("aria-label", l);
        }
      });
      var ffl = one(".wg-topbar ul.right>li.av-m-ff:not(.rss)");
      if (ffl)
        all(".wg-topbar ul.right>li").forEach(function (x) {
          var c = x.classList;
          if (
            c.contains("wg-nav") ||
            c.contains("av-m") ||
            c.contains("al-theme") ||
            c.contains("av-m-x") ||
            c.contains("login") ||
            one("form", x) ||
            getComputedStyle(x).display === "none"
          )
            return;
          c.add("av-m-x");
          ffl.parentNode.insertBefore(x, ffl.nextSibling);
        });
      if (!d.body.getAttribute("data-avm")) {
        d.body.setAttribute("data-avm", "1");
        d.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && POP) closePop();
        });
      }
    }
    /* suggerimenti al passaggio del mouse, nello stile del pannello a destra (al posto di quelli grigi del browser) */
    var TIP = null,
      TNO = ".wg-topbar li.wg-nav a, .wg-topbar li.al-tt-li a, .wg-topbar .al-tt-btn, .wg-topbar li.al-cal-li a",
      TSEL =
        ".wg-topbar [title], .wg-topbar ul.left>li.menu>a, .wg-topbar [data-av-tip], .al3-ns [title], .al3-ns [data-av-tip], .al3-pbar [title], .al3-pbar [data-av-tip], .al3-tools [title]";
    function tipShow(t) {
      if (t.matches(TNO)) {
        t.removeAttribute("title");
        t.removeAttribute("data-av-tip");
        return;
      }
      var s = t.getAttribute("title");
      if (s) {
        t.setAttribute("data-av-tip", s);
        t.removeAttribute("title");
        if (!t.getAttribute("aria-label")) t.setAttribute("aria-label", s);
      }
      s = t.getAttribute("data-av-tip") || (t.closest(".wg-topbar") ? t.getAttribute("aria-label") : "");
      if (!s) return;
      if (!TIP) {
        TIP = d.createElement("div");
        TIP.className = "av-tip";
        TIP.setAttribute("role", "tooltip");
        d.body.appendChild(TIP);
      }
      var p = s.split("|");
      TIP.innerHTML = esc(p[0]) + (p[1] ? "<small>" + esc(p.slice(1).join(" ")) + "</small>" : "");
      TIP.classList.add("is-on");
      var r = t.getBoundingClientRect(),
        w = TIP.offsetWidth,
        h = TIP.offsetHeight,
        x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8),
        y = t.closest(".wg-topbar") ? r.top + r.height / 2 + 23 : r.bottom + 10;
      if (y + h > innerHeight - 8) y = r.top - h - 10;
      TIP.style.left = Math.round(x) + "px";
      TIP.style.top = Math.round(y) + "px";
    }
    function tips() {
      if (d.documentElement.getAttribute("data-avtip")) return;
      d.documentElement.setAttribute("data-avtip", "1");
      d.addEventListener(
        "mouseover",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t) tipShow(t);
        },
        true,
      );
      d.addEventListener(
        "focusin",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t && t.matches && t.matches(":focus-visible")) tipShow(t);
        },
        true,
      );
      function hide(e) {
        var t = e.target.closest && e.target.closest("[data-av-tip]");
        if (!t || !TIP) return;
        if (e.relatedTarget && t.contains(e.relatedTarget)) return;
        TIP.classList.remove("is-on");
      }
      d.addEventListener("mouseout", hide, true);
      d.addEventListener("focusout", hide, true);
      window.addEventListener(
        "scroll",
        function () {
          if (TIP) TIP.classList.remove("is-on");
        },
        { passive: true },
      );
    }
    /* Messenger: lettura di un messaggio come una lettera (mittente in testa, testo a tutta larghezza) */
    function msgView() {
      var b = d.body;
      if (!b || b.id !== "msg" || !b.classList.contains("code-03")) return;
      all("li.post").forEach(function (li) {
        if (li.getAttribute("data-avmv")) return;
        var tb = one(":scope > table", li);
        if (!tb) return;
        li.setAttribute("data-avmv", "1");
        li.classList.add("av-mv");
        var nick = one(".nick a", li),
          img = one("td.left .avatar img", li),
          g = tx(one(".u_group dd", li)),
          ps = tx(one(".u_posts dd", li)),
          jn = tx(one(".u_joined dd", li)),
          when = tx(one(".when", li)).replace(/^inviato il\s*/i, ""),
          btn = one("tr.top .mini_buttons.rt", li);
        if (/^(utente|member)$/i.test(g)) g = "Nuovo arrivato";
        var h = d.createElement("div");
        h.className = "av-mv-head";
        h.innerHTML =
          '<a class="av-mv-ava"' +
          (nick ? ' href="' + esc(nick.getAttribute("href") || "#") + '"' : "") +
          ">" +
          (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="">' : "<span>" + esc((tx(nick) || "?").charAt(0)) + "</span>") +
          '</a><div class="av-mv-who"><small class="av-mv-k">Da</small>' +
          (nick ? '<a href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(tx(nick)) + "</a>" : "<b>" + esc("Utente") + "</b>") +
          "<small>" +
          esc([g, ps ? ps + " messaggi" : "", jn ? "iscritto il " + jn : ""].filter(Boolean).join(" · ")) +
          '</small></div><div class="av-mv-side"><span class="av-mv-when">' +
          esc(when) +
          "</span></div>";
        if (btn) one(".av-mv-side", h).appendChild(btn);
        li.insertBefore(h, tb);
      });
    }
    /* utenti collegati: una scheda per persona (ritratto, personaggio, dove si trova, da quanto) */
    function onlineView() {
      var b = d.body;
      if (!b || b.id !== "online") return;
      var list = one(".online ol.big_list") || one("ol.big_list");
      if (!list || list.getAttribute("data-avon")) return;
      list.setAttribute("data-avon", "1");
      list.classList.add("av-on-list");
      var GRP = { gruppo1: "Staff", gruppo2: "Giocatore", gruppo3: "Lettore" },
        MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
        PIN =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>';
      function ago(t) {
        if (!t) return "";
        var m = Math.round((Date.now() - t) / 6e4),
          x = new Date(t);
        if (m < 1) return "adesso";
        if (m < 60) return m + " min fa";
        return "alle " + x.getHours() + ":" + ("0" + x.getMinutes()).slice(-2);
      }
      var nu = 0,
        ng = 0;
      all(":scope > li", list).forEach(function (li) {
        var mid = (li.className.match(/\bbox_m(\d+)/) || [])[1] || "",
          nick = one(".bb .nick a", li),
          img = one(".aa img", li),
          dev = one(".bb .nick div", li),
          what = one(".yy .what", li),
          wl = what ? one("a", what) : null,
          whenEl = one(".yy .when", li),
          mp = one(".zz .mini_buttons a", li);
        if (mid) nu++;
        else ng++;
        var g = "";
        if (nick)
          Object.keys(GRP).forEach(function (k) {
            if (nick.classList.contains(k)) g = k;
          });
        var doing = what
            ? tx(what)
                .replace(wl ? tx(wl) : "\u0000", "")
                .replace(/[:\s]+$/, "")
            : "",
          t = whenEl ? (W.parseWhen ? W.parseWhen(tx(whenEl)) : 0) : 0,
          name = nick ? tx(nick) : tx(one(".bb .nick", li)) || "Visitatore";
        var c = d.createElement("div");
        c.className = "av-on-card" + (mid ? "" : " is-guest") + (li.classList.contains("box_mine") ? " is-me" : "") + (g ? " av-on-" + g : "");
        c.innerHTML =
          (mid
            ? '<a class="av-on-pic" href="' +
              esc(nick.getAttribute("href") || "#") +
              '" tabindex="-1" aria-hidden="true">' +
              (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="" loading="lazy">' : "<span>" + esc(name.charAt(0)) + "</span>") +
              "</a>"
            : '<span class="av-on-pic av-on-guest" aria-hidden="true">\u2726</span>') +
          '<div class="av-on-id">' +
          (mid
            ? '<a class="av-on-name" href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(name) + "</a>"
            : '<b class="av-on-name">' + esc(/^\s*$/.test(name) ? "Visitatore" : name) + "</b>") +
          '<small class="av-on-sub">' +
          (g ? '<em class="av-on-g">' + GRP[g] + "</em>" : "") +
          '<span class="av-on-pl"></span></small></div>' +
          (mp && mid
            ? '<a class="av-on-mp" href="' +
              esc(mp.getAttribute("href") || "#") +
              '" aria-label="Scrivi un messaggio a ' +
              esc(name) +
              '" data-av-tip="Messaggio">' +
              MAIL +
              "</a>"
            : "") +
          '<div class="av-on-act">' +
          PIN +
          '<span class="av-on-doing">' +
          esc(doing || "In giro per il forum") +
          (wl ? ' <a href="' + esc(wl.getAttribute("href") || "#") + '">' + esc(tx(wl)) + "</a>" : "") +
          "</span>" +
          (t ? '<time title="' + esc(tx(whenEl)) + '">' + ago(t) + "</time>" : "") +
          "</div>" +
          (dev && tx(dev) ? '<small class="av-on-dev" title="Visibile solo allo staff">' + esc(tx(dev)) + "</small>" : "");
        li.classList.add("av-on-li");
        li.insertBefore(c, li.firstChild);
        if (mid && W.getChar)
          Promise.resolve(W.getChar(mid))
            .then(function (ch) {
              ch = ch || {};
              if (ch.nome && ch.nome !== name) {
                var n = one(".av-on-name", c);
                n.textContent = ch.nome;
                one(".av-on-pl", c).textContent = "Interpretato da " + name;
              }
              if (ch.ritratto) {
                var p = one(".av-on-pic", c);
                p.innerHTML = '<img src="' + esc(ch.ritratto) + '" alt="" loading="lazy">';
              }
            })
            .catch(function () {});
      });
      var bar = one(".online .title.bottom") || one(".title.bottom");
      var head = d.createElement("div");
      head.className = "av-on-head";
      head.innerHTML =
        '<p class="av-on-count"><b>' +
        nu +
        "</b> " +
        (nu === 1 ? "utente" : "utenti") +
        (ng ? " · <b>" + ng + "</b> " + (ng === 1 ? "visitatore" : "visitatori") : "") +
        "</p>";
      if (bar) head.appendChild(bar);
      list.parentNode.insertBefore(head, list);
    }
    /* gruppi di sezioni in homepage: quando si chiudono e riaprono, ForumFree riscrive la classe del gruppo
   (solo "skin_tbl box_minus/box_plus") e la grafica si perde; qui le nostre classi vengono rimesse subito */
    function keepCats() {
      if (!window.MutationObserver) return;
      var skip = { skin_tbl: 1, box_minus: 1, box_plus: 1, nascosta: 1 };
      var mo = new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          var el = m.target,
            miss = String(m.oldValue || "")
              .split(/\s+/)
              .filter(function (c) {
                return c && !skip[c] && !el.classList.contains(c);
              });
          if (miss.length) el.classList.add.apply(el.classList, miss);
        });
      });
      all("ul.board>li.skin_tbl[id]").forEach(function (li) {
        if (li.getAttribute("data-avkeep")) return;
        li.setAttribute("data-avkeep", "1");
        mo.observe(li, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
      });
    }
    function boot() {
      [keepCats, cats, cards, page, themeBtn, menus, tips, msgView, onlineView].forEach(function (fn) {
        W.safe(fn);
      });
      setTimeout(function () {
        W.safe(cats);
        W.safe(cards);
        W.safe(themeBtn);
      }, 800);
      setTimeout(function () {
        W.safe(themeBtn);
        W.safe(menus);
      }, 2000);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* ===== OLTRE LA FOSCHIA - CALENDARIO: giocate in corso, turni, eventi e assenze =====
   Si apre dall'icona accanto a "Tocca a te" (o con #calendario nell'indirizzo).
   Legge i dati solo quando si preme Aggiorna, e solo dall'API di ForumFree (api.php): nessuna pagina
   viene aperta, quindi le visite delle discussioni non cambiano. Le sezioni si rileggono solo se hanno
   messaggi nuovi, le discussioni solo se e' cambiato il numero di risposte e se le hai gia' lette
   (cosi' il segno "nuovo" resta finche' non le apri tu). In memoria, solo nel browser di chi lo usa:
   id delle discussioni, titoli, id di chi ha scritto e date dei messaggi, date delle assenze.
   - Ogni turno dura C.turnDays giorni (7) dall'ultimo messaggio; tocca a chi aspetta da piu' tempo.
   - Eventi: discussioni di gioco con il titolo che comincia per [Evento] (date facoltative nel titolo).
   - Assenze: messaggi nel topic C.absenceTopic, es. "Assente dal 10/12 al 15/12"; i giorni di assenza
     di chi deve rispondere spostano la scadenza in avanti. */
(function () {
  function run(W) {
    if (W.alCalDone) return;
    W.alCalDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var GAME = (C.turnSections || []).map(String),
      SKIP = (C.turnSkip || []).map(String),
      DAY = 864e5,
      TURN = +(C.turnDays || 7),
      WIN = 12,
      ACTIVE = 45,
      MAXS = 8,
      MAXT = 12,
      KEY = "al-cal1",
      CID = String(C.forumId || "1090762");
    var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
      GG = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
      GW = ["domenica", "luned\u00ec", "marted\u00ec", "mercoled\u00ec", "gioved\u00ec", "venerd\u00ec", "sabato"];
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>';
    function dec(h) {
      var t = d.createElement("textarea");
      t.innerHTML = String(h || "");
      return t.value;
    }
    function day0(t) {
      var x = new Date(t);
      x.setHours(0, 0, 0, 0);
      return x.getTime();
    }
    function dm(t) {
      var x = new Date(t);
      return x.getDate() + "/" + (x.getMonth() + 1);
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function aj(u) {
      return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("api " + r.status);
        return r.json();
      });
    }
    function plain(h) {
      var x = new DOMParser().parseFromString(String(h || ""), "text/html");
      return String(x.body ? x.body.textContent : "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function msgs(j) {
      return ((j && j.messages) || [])
        .map(function (m) {
          var u = (m && m.user) || {},
            i = (m && m.info) || {};
          return m && m.id && u.id ? { id: String(m.id), m: String(u.id), t: Date.parse(i.date || "") || 0, c: m.content } : null;
        })
        .filter(Boolean);
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.v === 1 ? o : { v: 1, api: null, sec: {}, top: {}, abs: null };
    }
    function save(o) {
      try {
        var keep = {};
        Object.keys(o.sec).forEach(function (f) {
          (o.sec[f].rows || []).forEach(function (r) {
            keep[r.t] = 1;
          });
        });
        Object.keys(o.top).forEach(function (t) {
          if (!keep[t]) delete o.top[t];
        });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    /* ----- date scritte a mano: 10/12, 10/12/2026, 10 dicembre, "dal 10 al 15/12" ----- */
    function mon(w) {
      w = String(w || "")
        .toLowerCase()
        .slice(0, 3);
      for (var i = 0; i < 12; i++) if (MESI[i].slice(0, 3) === w) return i;
      return -1;
    }
    function dates(t, ref) {
      var out = [],
        R = new Date(ref || Date.now()),
        m;
      t = String(t || "").replace(
        /\bdal\s+(\d{1,2})\s+al\s+(\d{1,2})((?:\s*[\/.\-]\s*\d{1,2}(?:[\/.\-]\d{2,4})?)|(?:\s+[a-z\u00e0-\u00f9]{3,}))/gi,
        "dal $1$3 al $2$3",
      );
      var re = /\b(\d{1,2})(?:\s*[\/.\-]\s*(\d{1,2})(?:[\/.\-](\d{2,4}))?|\s+([a-z]{3,9})\.?(?:\s+(\d{4}))?)/gi;
      while ((m = re.exec(t))) {
        var dd = +m[1],
          mm = m[2] ? +m[2] - 1 : mon(m[4]),
          yy = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : m[5] ? +m[5] : 0;
        if (mm < 0 || mm > 11 || dd < 1 || dd > 31) continue;
        var y = yy || R.getFullYear(),
          x = new Date(y, mm, dd).getTime();
        if (!yy && x < (ref || Date.now()) - 60 * DAY) x = new Date(y + 1, mm, dd).getTime();
        out.push(x);
      }
      return out;
    }
    function isEvent(ti) {
      return /^\s*[\[(]\s*evento\b|^\s*evento\s*[:\-\u2013\u2014]/i.test(String(ti || ""));
    }
    function evTitle(ti) {
      return (
        String(ti || "")
          .replace(/^\s*[\[(]\s*evento\s*[\])]?\s*[:\-\u2013\u2014]?\s*/i, "")
          .replace(/^\s*evento\s*[:\-\u2013\u2014]\s*/i, "")
          .replace(/\s*[(\[]\s*\d{1,2}[^)\]]*[)\]]\s*$/, "") || ti
      );
    }
    /* ----- turni (stessa regola di "Tocca a te") ----- */
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", solo: order.length < 2 };
    }
    function awayAt(abs, mid, t) {
      for (var i = 0; i < abs.length; i++) {
        var x = abs[i];
        if (x.m === mid && t >= x.a && t <= x.b) return x;
      }
      return null;
    }
    function due(lt, mid, abs) {
      var end = lt + TURN * DAY,
        used = {},
        frozen = 0,
        again = true,
        n = 0;
      while (again && n++ < 12) {
        again = false;
        abs.forEach(function (x, i) {
          if (used[i] || x.m !== mid) return;
          var s = Math.max(x.a, lt),
            e = Math.min(x.b, end);
          if (e > s) {
            used[i] = 1;
            end += e - s;
            frozen += e - s;
            again = true;
          }
        });
      }
      return { end: end, frozen: frozen };
    }
    /* ----- caricamento ----- */
    function api(o) {
      return aj("/api.php?cid=" + CID)
        .then(function (j) {
          var s = {},
            k = {};
          (function walk(list) {
            (list || []).forEach(function (x) {
              var id = String(x.id || "");
              if (id) {
                var lt = x.lastTopic || {},
                  v = {
                    n: dec(x.name || ""),
                    d: lt.date ? Date.parse(lt.date) : 0,
                    c: +(x.topics || 0),
                    k: +(x.topics || 0) + "/" + +(x.replies || 0) + "@" + (lt.date || ""),
                  };
                k[id] = v.k;
                if (GAME.indexOf(id) > -1) s[id] = v;
              }
              walk(x.subsections || x.sections);
            });
          })(j.sections);
          o.api = { t: Date.now(), s: s, k: k };
          return s;
        })
        .catch(function () {
          return (o.api && o.api.s) || {};
        });
    }
    function sections(o, s) {
      var now = Date.now(),
        ids = Object.keys(s)
          .filter(function (f) {
            return s[f].d ? s[f].d > now - ACTIVE * DAY : s[f].c > 0;
          })
          .sort(function (a, b) {
            return s[b].d - s[a].d || s[b].c - s[a].c;
          }),
        todo = ids
          .filter(function (f) {
            var c = o.sec[f];
            return !c || c.k !== s[f].k;
          })
          .slice(0, MAXS);
      Object.keys(o.sec).forEach(function (f) {
        if (ids.indexOf(f) < 0) delete o.sec[f];
      });
      return Promise.all(
        todo.map(function (f) {
          return aj("/api.php?f=" + f)
            .then(function (j) {
              o.sec[f] = { k: s[f].k, n: s[f].n, rows: rowsOf(j) };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return ids;
      });
    }
    function topics(o, ids) {
      var now = Date.now(),
        list = [];
      ids.forEach(function (f) {
        var c = o.sec[f];
        if (!c) return;
        (c.rows || []).forEach(function (r) {
          if (r.x) return;
          var ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: c.n, r: r });
        });
      });
      list.sort(function (a, b) {
        return (b.r.lt || 0) - (a.r.lt || 0);
      });
      var todo = list
        .filter(function (x) {
          var c = o.top[x.r.t];
          return (!c || c.n !== x.r.n) && !x.r.u;
        })
        .slice(0, MAXT);
      return Promise.all(
        todo.map(function (x) {
          var tot = x.r.n + 1,
            got = [];
          function pg(st, k) {
            return aj("/api.php?t=" + x.r.t + (st ? "&st=" + st : "")).then(function (j) {
              var ms = msgs(j);
              got = got.concat(ms);
              if (ms.length && st + ms.length < tot && k < 2) return pg(st + ms.length, k + 1);
            });
          }
          return pg(Math.max(0, tot - 15), 0)
            .then(function () {
              var old = (o.top[x.r.t] || {}).p || [];
              o.top[x.r.t] = {
                n: x.r.n,
                p: merge(
                  old,
                  got.map(function (q) {
                    return [q.m, q.t, q.id];
                  }),
                ).slice(-30),
              };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return list;
      });
    }
    function absences(o) {
      var id = String(C.absenceTopic || "");
      if (!id) return P([]);
      var A = o.abs,
        K = (o.api && o.api.k) || {};
      if (A && A.id === id && A.f && A.k && K[A.f] === A.k) return P(A.l);
      var all = [],
        info = {};
      function pg(st, k) {
        return aj("/api.php?t=" + id + (st ? "&st=" + st : "")).then(function (j) {
          if (j.info) info = j.info;
          var ms = msgs(j);
          all = all.concat(ms);
          var tot = +(info.replies || 0) + 1,
            nx = st + ms.length;
          if (!st && nx < tot - 45) nx = tot - 45;
          if (ms.length && nx < tot && k < 4) return pg(nx, k + 1);
        });
      }
      return pg(0, 0)
        .then(function () {
          var map = {},
            seen = {},
            sp = String(info.start_pid || "");
          all
            .sort(function (a, b) {
              return a.t - b.t;
            })
            .forEach(function (q) {
              if (seen[q.id] || q.id === sp) return;
              seen[q.id] = 1;
              var m = q.m,
                t0 = q.t || Date.now(),
                t = plain(q.c);
              if (!t || /GG\/MM/i.test(t)) return;
              if (/rientrat|tornat|sono di nuovo|fine (dell')?assenza|annull/i.test(t)) {
                (map[m] || []).forEach(function (p) {
                  if (p[1] > t0) p[1] = t0;
                });
                return;
              }
              var ds = dates(t, t0),
                a,
                z;
              if (!ds.length && !/\bassent|\bvia\b|vacanz|ferie|impegn|\bpausa|non (ci )?sar[o\u00f2]|non potr[o\u00f2]|\bfuori\b|lontan|\bgiorn/i.test(t))
                return;
              if (ds.length > 1) {
                a = ds[0];
                z = ds[ds.length - 1];
              } else if (ds.length === 1) {
                if (/\b(dal|da|a partire)\b/i.test(t) && !/\bfino\b/i.test(t)) {
                  a = ds[0];
                  z = ds[0] + 6 * DAY;
                } else {
                  a = day0(t0);
                  z = ds[0];
                }
              } else {
                a = day0(t0);
                var nd = t.match(/\b(\d{1,2})\s+giorn/i);
                z = a + ((nd ? Math.max(1, +nd[1]) : 7) - 1) * DAY;
              }
              if (z < a) {
                var k = a;
                a = z;
                z = k;
              }
              (map[m] = map[m] || []).push([day0(a), day0(z) + DAY - 1]);
            });
          var l = [];
          Object.keys(map).forEach(function (m) {
            map[m].forEach(function (p) {
              if (p[1] > p[0]) l.push({ m: m, a: p[0], b: p[1] });
            });
          });
          var f = String(info.section_id || "");
          o.abs = { id: id, f: f, k: K[f] || "", l: l };
          return l;
        })
        .catch(function () {
          return (o.abs && o.abs.l) || [];
        });
    }
    function rowsOf(j) {
      return (j.threads || []).map(function (x) {
        var i = x.info || {},
          n = i.stats || {},
          a = i.start || {},
          z = i.last || {};
        return {
          t: String(x.id),
          ti: dec(x.title || ""),
          st: String(a.id || ""),
          lw: String(z.id || ""),
          lt: Date.parse(z.date || "") || 0,
          n: +(n.replies || 0),
          x: /clos|chius/i.test(String(i.status || "")) ? 1 : 0,
          u: +(i.unread || 0) ? 1 : 0,
        };
      });
    }
    function done(o) {
      var id = String(C.doneSection || ""),
        K = (o.api && o.api.k) || {};
      if (!id) return P();
      var c = o.done;
      if (c && c.k && c.k === K[id]) return P();
      return aj("/api.php?f=" + id)
        .then(function (j) {
          o.done = { k: K[id] || "", n: dec((j.info && j.info.name) || "Giocate concluse"), rows: rowsOf(j).slice(0, 30) };
        })
        .catch(function () {});
    }
    function doneList(o) {
      var list = [],
        seen = {};
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.x && !seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: f, sn: o.sec[f].n, r: r });
          }
        });
      });
      if (o.done)
        (o.done.rows || []).forEach(function (r) {
          if (!seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: String(C.doneSection || ""), sn: o.done.n, r: r });
          }
        });
      return list
        .sort(function (a, b) {
          return (b.r.lt || 0) - (a.r.lt || 0);
        })
        .slice(0, 30)
        .map(function (x) {
          var r = x.r,
            tp = o.top[r.t],
            parts = [];
          (tp ? tp.p : []).concat([[r.st], [r.lw]]).forEach(function (q) {
            var m = q && q[0];
            if (m && parts.indexOf(m) < 0 && SKIP.indexOf(String(m)) < 0) parts.push(m);
          });
          return {
            t: r.t,
            ti: r.ti,
            sn: x.sn,
            ev: isEvent(r.ti),
            lt: r.lt || 0,
            lw: r.lw,
            parts: parts,
            order: parts,
            done: true,
            st: "done",
            mine: false,
            me: parts.indexOf(ME) > -1,
          };
        });
    }
    /* ----- modello: una voce per giocata ----- */
    function uniq(list) {
      var by = {};
      list.forEach(function (x) {
        var k = x.r.t,
          c = by[k];
        if (!c || (x.r.lt || 0) > (c.r.lt || 0)) by[k] = x;
      });
      return Object.keys(by).map(function (k) {
        return by[k];
      });
    }
    function model(o, list, abs) {
      var now = Date.now();
      return uniq(list).map(function (x) {
        var r = x.r,
          tp = o.top[r.t],
          seq = tp ? tp.p.slice() : [],
          lp = seq[seq.length - 1],
          g = { t: r.t, ti: r.ti, sn: x.sn, ev: isEvent(r.ti), lt: Math.max(r.lt || 0, lp ? lp[1] : 0), parts: [], next: "", solo: false, exact: !!tp };
        if (tp && r.lw && lp && lp[0] !== r.lw && (r.lt || 0) > lp[1]) seq.push([r.lw, r.lt, ""]);
        if (seq.length) {
          var seen = {};
          seq.forEach(function (q) {
            if (!seen[q[0]] && SKIP.indexOf(String(q[0])) < 0) {
              seen[q[0]] = 1;
              g.parts.push(q[0]);
            }
          });
          var t = turnOf(seq);
          g.next = t.next;
          g.solo = t.solo;
          g.order = t.order;
        } else {
          [r.st, r.lw].forEach(function (m) {
            if (m && g.parts.indexOf(m) < 0) g.parts.push(m);
          });
          g.solo = g.parts.length < 2;
          g.next = g.solo
            ? ""
            : g.parts.filter(function (m) {
                return m !== r.lw;
              })[0] || "";
          g.order = g.next
            ? [g.next].concat(
                g.parts.filter(function (m) {
                  return m !== g.next;
                }),
              )
            : g.parts.slice();
        }
        if (g.ev) {
          g.span = dates(r.ti, r.lt);
          if (g.span.length === 1) g.span.push(g.span[0]);
        }
        if (!g.solo && g.lt) {
          var dd = due(g.lt, g.next, abs);
          g.due = dd.end;
          g.frozen = dd.frozen;
          var aw = awayAt(abs, g.next, now);
          g.away = aw;
          g.st = aw ? "pause" : g.due < now ? "late" : g.due - now < 2 * DAY ? "soon" : "ok";
        } else g.st = "wait";
        g.mine = g.next === ME;
        return g;
      });
    }
    /* ----- nomi e ritratti ----- */
    var WHO = {};
    function who(mid) {
      if (!WHO[mid])
        WHO[mid] = P(W.getChar(mid))
          .then(function (c) {
            c = c || {};
            return { name: c.nome || c.nick || "", nick: c.nick || "", pic: (c.nome && c.ritratto) || c.ava || "" };
          })
          .catch(function () {
            return { name: "", nick: "", pic: "" };
          });
      return WHO[mid];
    }
    function fillNames(root) {
      all("[data-mid]", root).forEach(function (n) {
        var mid = n.getAttribute("data-mid");
        who(mid).then(function (w) {
          if (n.classList.contains("av-cal-av")) {
            n.title = w.name + (w.nick && w.nick !== w.name ? " (" + w.nick + ")" : "");
            if (w.pic) n.innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
            else n.textContent = (w.name || "?").charAt(0);
          } else n.textContent = mid === ME && !n.classList.contains("av-cal-nm") ? "te" : w.name || "?";
        });
      });
    }

    /* ----- eventi: "[Evento]" diventa un'etichetta dorata, con le date leggibili ----- */
    function fmtSpan(sp) {
      if (!sp.length) return "";
      var a = new Date(sp[0]),
        b = new Date(sp[sp.length - 1]);
      if (sp.length < 2 || day0(sp[0]) === day0(sp[sp.length - 1])) return a.getDate() + " " + MESI[a.getMonth()];
      return a.getMonth() === b.getMonth()
        ? "dal " + a.getDate() + " al " + b.getDate() + " " + MESI[b.getMonth()]
        : "dal " + a.getDate() + " " + MESI[a.getMonth()] + " al " + b.getDate() + " " + MESI[b.getMonth()];
    }
    function decorate() {
      var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, {
          acceptNode: function (n) {
            return /^\s*[\[(]\s*evento\s*[\])]/i.test(n.nodeValue) &&
              !(n.parentElement && n.parentElement.closest("script,style,textarea,input,select,[contenteditable],.av-pop,.av-ev-done"))
              ? 1
              : 3;
          },
        }),
        list = [],
        n;
      while ((n = w.nextNode())) list.push(n);
      list.forEach(function (n) {
        var el = n.parentElement;
        if (!el) return;
        var raw = n.nodeValue,
          span = dates(raw, Date.now()),
          ti = evTitle(raw).trim(),
          head = el.closest(".av-thead"),
          frag = d.createDocumentFragment(),
          chip = d.createElement("em");
        chip.className = "av-ev-chip";
        chip.textContent = "Evento";
        if (head) {
          var kick = one(".al-topic-kick", head);
          if (kick && !one(".av-ev-chip", kick)) kick.appendChild(chip);
          head.classList.add("av-thead-ev");
        } else frag.appendChild(chip);
        frag.appendChild(d.createTextNode(ti));
        if (span.length) {
          var wh = d.createElement("small");
          wh.className = "av-ev-when";
          wh.textContent = fmtSpan(span);
          frag.appendChild(wh);
        }
        el.replaceChild(frag, n);
        el.classList.add("av-ev-done");
        var row = el.closest("li.wg-trow");
        if (row) row.classList.add("av-ev-row");
      });
    }
    /* ----- finestra ----- */
    var box = null,
      trig = null,
      S = { y: 0, m: 0, sel: 0, data: null, done: [], abs: [], busy: false, f: "all", t: 0 };
    function chip(g) {
      var now = Date.now();
      if (g.done) return '<span class="av-cal-due">Conclusa' + (g.lt ? " \u00b7 " + dm(g.lt) : "") + "</span>";
      if (g.st === "wait") return '<span class="av-cal-due">In attesa di altri</span>';
      if (g.st === "pause")
        return '<span class="av-cal-due" title="Il conteggio riparte al rientro">In pausa \u00b7 assente fino al ' + dm(g.away.b) + "</span>";
      var left = g.due - now,
        lab;
      if (left < 0) {
        var n = Math.ceil(-left / DAY);
        lab = "Scaduto da " + n + (n === 1 ? " giorno" : " giorni");
      } else if (day0(g.due) === day0(now)) lab = "Scade oggi";
      else if (day0(g.due) === day0(now + DAY)) lab = "Scade domani";
      else lab = "Fra " + Math.ceil(left / DAY) + " giorni";
      return (
        '<span class="av-cal-due" title="Scadenza: ' +
        esc(GW[new Date(g.due).getDay()] + " " + dm(g.due)) +
        (g.frozen ? " (spostata per assenza)" : "") +
        '">' +
        lab +
        (g.frozen ? " \u00b7 +" + Math.round(g.frozen / DAY) + " g" : "") +
        "</span>"
      );
    }
    function card(g) {
      var ord = (g.order && g.order.length ? g.order : g.parts).slice(),
        pp =
          ord
            .slice(0, 6)
            .map(function (m, i) {
              return '<i class="av-cal-av' + (i === 0 && g.st !== "wait" && !g.done ? " is-cur" : "") + '" data-mid="' + esc(m) + '"></i>';
            })
            .join("") + (ord.length > 6 ? '<i class="av-cal-av av-cal-more">+' + (ord.length - 6) + "</i>" : "");
      var w = g.done
        ? g.lw
          ? 'Ultimo messaggio di <b data-mid="' + esc(g.lw) + '">\u2026</b>'
          : "Conclusa"
        : g.st === "wait"
          ? "Solo " + (g.parts[0] ? '<b data-mid="' + esc(g.parts[0]) + '">\u2026</b>' : "un giocatore")
          : g.mine
            ? "<b>Tocca a te</b>"
            : 'Tocca a <b data-mid="' + esc(g.next) + '">\u2026</b>';
      return (
        '<a class="av-cal-g is-' +
        g.st +
        (g.mine ? " is-me" : "") +
        (g.ev ? " is-ev" : "") +
        '" href="/?t=' +
        esc(g.t) +
        '&amp;view=getnewpost"><span class="av-cal-g-top"><small>' +
        esc(g.sn || "") +
        "</small>" +
        (g.ev
          ? '<em class="av-cal-tag">Evento' +
            (g.span && g.span.length ? " \u00b7 " + dm(g.span[0]) + (g.span[1] !== g.span[0] ? "\u2013" + dm(g.span[1]) : "") : "") +
            "</em>"
          : "") +
        '</span><b class="av-cal-g-ti">' +
        esc(g.ev ? evTitle(g.ti) : g.ti) +
        '</b><span class="av-cal-g-pp"' +
        (g.done ? "" : ' title="In ordine di turno"') +
        ">" +
        pp +
        '</span><span class="av-cal-g-bot"><span class="av-cal-who">' +
        w +
        "</span>" +
        chip(g) +
        "</span></a>"
      );
    }
    function awayRow(x) {
      var now = Date.now(),
        on = now >= x.a && now <= x.b;
      return (
        '<div class="av-cal-a' +
        (on ? " is-on" : "") +
        '"><i class="av-cal-av" data-mid="' +
        esc(x.m) +
        '"></i><span><b data-mid="' +
        esc(x.m) +
        '">\u2026</b><small>' +
        (on ? "Assente fino al " + dm(x.b) : "Dal " + dm(x.a) + " al " + dm(x.b)) +
        "</small></span></div>"
      );
    }
    function dayInfo(t) {
      var e = t + DAY - 1,
        g = S.data || [];
      return {
        turn: g.filter(function (x) {
          return x.due && x.st !== "wait" && x.due >= t && x.due <= e;
        }),
        ev: g.filter(function (x) {
          return x.ev && x.span && x.span.length && x.span[0] <= e && x.span[1] + DAY - 1 >= t;
        }),
        away: S.abs.filter(function (x) {
          return x.a <= e && x.b >= t;
        }),
      };
    }
    function grid() {
      var first = new Date(S.y, S.m, 1),
        start = first.getTime() - ((first.getDay() + 6) % 7) * DAY,
        today = day0(Date.now()),
        h = "";
      GG.forEach(function (n) {
        h += '<span class="av-cal-wd">' + n + "</span>";
      });
      for (var i = 0; i < 42; i++) {
        var t = day0(start + i * DAY + 3600e3 * 3),
          dt = new Date(t),
          inm = dt.getMonth() === S.m,
          inf = dayInfo(t),
          cls =
            "av-cal-d" +
            (inm ? "" : " is-out") +
            (t === today ? " is-today" : "") +
            (t < today ? " is-past" : "") +
            (S.sel === t ? " is-sel" : "") +
            (inf.ev.length ? " has-ev" : "") +
            (inf.away.length ? " has-away" : "");
        var dots = "";
        if (inf.turn.length) {
          var me = inf.turn.some(function (x) {
            return x.mine;
          });
          dots += '<i class="k-turn' + (me ? " k-me" : "") + '"></i>';
          if (inf.turn.length > 1) dots += '<i class="k-turn"></i>';
        }
        if (inf.away.length) dots += '<i class="k-away"></i>';
        var lab =
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          (inf.turn.length ? ", " + inf.turn.length + (inf.turn.length === 1 ? " scadenza" : " scadenze") : "") +
          (inf.ev.length ? ", evento" : "") +
          (inf.away.length ? ", " + inf.away.length + (inf.away.length === 1 ? " assenza" : " assenze") : "");
        h +=
          '<button type="button" class="' +
          cls +
          '" data-d="' +
          t +
          '" aria-label="' +
          esc(lab) +
          '"' +
          (S.sel === t ? ' aria-pressed="true"' : "") +
          "><b>" +
          dt.getDate() +
          '</b><span class="av-cal-dots">' +
          dots +
          "</span></button>";
        if (i === 34 && new Date(start + 35 * DAY + 3600e3 * 3).getMonth() !== S.m) break;
      }
      return h;
    }
    function side() {
      var g = (S.data || []).slice(),
        h = "",
        now = Date.now();
      if (S.sel) {
        var inf = dayInfo(S.sel),
          dt = new Date(S.sel);
        h +=
          '<div class="av-cal-sh"><h3>' +
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          '</h3><button type="button" class="av-cal-all" data-all="1">Tutte le giocate</button></div>';
        var gt = inf.turn.filter(function (x) {
          return !x.ev;
        });
        if (inf.ev.length) h += "<h4>Eventi</h4>" + inf.ev.map(card).join("");
        if (gt.length) h += "<h4>Giocate</h4>" + gt.map(card).join("");
        if (inf.away.length) h += "<h4>Assenti</h4>" + inf.away.map(awayRow).join("");
        if (!inf.ev.length && !gt.length && !inf.away.length) h += '<p class="av-cal-none">Nessuna scadenza, evento o assenza in questo giorno.</p>';
        return h;
      }
      var rank = { late: 0, pause: 1, soon: 2, ok: 3, wait: 4 };
      g.sort(function (a, b) {
        return b.ev - a.ev || b.mine - a.mine || rank[a.st] - rank[b.st] || (a.due || 9e15) - (b.due || 9e15);
      });
      var meIn = function (x) {
          return x.parts.indexOf(ME) > -1;
        },
        nMine = g.filter(meIn).length,
        nTurn = g.filter(function (x) {
          return x.mine;
        }).length,
        tot = g.length,
        F = S.f,
        TT = { all: "In corso", mine: "Le mie giocate", turn: "Tocca a me", done: "Concluse" };
      if (F === "mine") g = g.filter(meIn);
      else if (F === "turn")
        g = g.filter(function (x) {
          return x.mine;
        });
      else if (F === "done") g = (S.done || []).slice();
      var cnt =
        F === "done"
          ? g.length + (g.length === 1 ? " giocata conclusa" : " giocate concluse")
          : tot + (tot === 1 ? " giocata" : " giocate") + (nTurn ? " \u00b7 <b>" + nTurn + " tocca a te</b>" : "");
      h +=
        '<div class="av-cal-sh"><h3>' +
        TT[F] +
        '</h3><span class="av-cal-n">' +
        cnt +
        '</span></div><div class="av-cal-fl" role="group" aria-label="Mostra">' +
        [
          ["all", "Tutte"],
          ["mine", "Le mie" + (nMine ? " \u00b7 " + nMine : "")],
          ["turn", "Tocca a me" + (nTurn ? " \u00b7 " + nTurn : "")],
          ["done", "Concluse"],
        ]
          .map(function (b) {
            return '<button type="button" data-fl="' + b[0] + '" aria-pressed="' + (F === b[0]) + '">' + b[1] + "</button>";
          })
          .join("") +
        "</div>";
      var ge = g.filter(function (x) {
          return x.ev;
        }),
        gg = g.filter(function (x) {
          return !x.ev;
        });
      ge.sort(function (a, b) {
        return F === "done" ? b.lt - a.lt : ((a.span && a.span[0]) || 9e15) - ((b.span && b.span[0]) || 9e15);
      });
      var none = {
        all: "Nessuna giocata attiva negli ultimi " + ACTIVE + " giorni.",
        mine: "Non partecipi a nessuna giocata in corso.",
        turn: "Al momento non tocca a te in nessuna giocata.",
        done: "Nessuna giocata conclusa, per ora.",
      };
      h += g.length
        ? (ge.length ? "<h4>Eventi</h4>" + ge.map(card).join("") : "") + (gg.length ? (ge.length ? "<h4>Giocate</h4>" : "") + gg.map(card).join("") : "")
        : S.busy
          ? '<p class="av-cal-none">Caricamento\u2026</p>'
          : !S.t
            ? '<p class="av-cal-none">Premi <b>Aggiorna</b> per caricare le giocate.<br><button type="button" class="av-cal-go" data-rf="1">Aggiorna</button></p>'
            : '<p class="av-cal-none">' + none[F] + "</p>";
      if (F === "done") return h;
      var aw = S.abs
        .filter(function (x) {
          return x.b >= now;
        })
        .sort(function (a, b) {
          return a.a - b.a;
        });
      if (aw.length) h += "<h4>Assenze</h4>" + aw.map(awayRow).join("");
      return h;
    }
    function paint() {
      if (!box) return;
      one(".av-cal-mt", box).textContent = MESI[S.m] + " " + S.y;
      one(".av-cal-grid", box).innerHTML = grid();
      var sd = one(".av-cal-side", box);
      sd.innerHTML = side();
      fillNames(sd);
      var t = S.t ? new Date(S.t) : null;
      one(".av-cal-st", box).textContent = S.busy
        ? "Aggiornamento\u2026"
        : t
          ? "Aggiornato " + (day0(S.t) === day0(Date.now()) ? "alle " : "il " + dm(S.t) + " alle ") + t.getHours() + ":" + ("0" + t.getMinutes()).slice(-2)
          : "";
    }
    function compute(o, list, abs) {
      S.abs = abs || [];
      S.data = model(o, list || [], S.abs);
      S.done = doneList(o);
      dot();
    }
    function fromCache() {
      var o = load(),
        list = [];
      S.t = o.t || 0;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          var now = Date.now(),
            ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if (r.x) return;
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: o.sec[f].n, r: r });
        });
      });
      compute(o, list, o.abs ? o.abs.l : []);
    }
    function refresh() {
      if (S.busy) return;
      S.busy = true;
      paint();
      var o = load();
      api(o)
        .then(function (s) {
          return Promise.all([
            sections(o, s).then(function (ids) {
              return topics(o, ids);
            }),
            absences(o),
            done(o),
          ]);
        })
        .then(function (r) {
          o.t = Date.now();
          save(o);
          compute(o, r[0], r[1]);
        })
        .catch(function () {})
        .then(function () {
          S.busy = false;
          S.t = load().t || S.t;
          paint();
        });
    }
    function open() {
      if (box) return;
      var now = new Date();
      S.y = now.getFullYear();
      S.m = now.getMonth();
      S.sel = 0;
      fromCache();
      box = d.createElement("div");
      box.className = "av-pop av-pop-cal";
      box.innerHTML =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-cal-t"><span class="av-pop-ghost" aria-hidden="true">C</span><i class="av-pop-rod"></i><header class="av-pop-h"><span class="av-pop-seal" aria-hidden="true">C</span><div class="av-pop-tt"><small>Shadowhunters Rebirth \u00b7 Turni, eventi e assenze</small><h2 id="av-cal-t">Calendario delle giocate</h2></div><span class="av-cal-st" aria-live="polite"></span><button type="button" class="av-cal-rf" data-rf="1" aria-label="Aggiorna"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">\u00d7</button></header>' +
        '<div class="av-cal-body"><section class="av-cal-mon"><div class="av-cal-nav"><button type="button" data-nav="-1" aria-label="Mese precedente">\u2039</button><b class="av-cal-mt"></b><button type="button" data-nav="1" aria-label="Mese successivo">\u203a</button></div><div class="av-cal-grid"></div>' +
        '<ul class="av-cal-leg"><li><i class="k-turn"></i>Scadenza di un turno</li><li><i class="k-turn k-me"></i>Tocca a te</li><li><i class="k-ev"></i>Evento</li><li><i class="k-away"></i>Assenze</li></ul>' +
        '<p class="av-cal-rule">Ogni turno dura <b>' +
        TURN +
        " giorni</b> dall\u2019ultimo messaggio. Se chi deve rispondere ha segnalato un\u2019assenza, il conteggio si ferma per quei giorni." +
        (C.absenceTopic ? ' <a href="/?t=' + esc(C.absenceTopic) + '&amp;view=getlastpost">Segnala un\u2019assenza</a>' : "") +
        '</p></section><section class="av-cal-side" aria-live="polite"></section></div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      d.body.appendChild(box);
      d.body.classList.add("av-pop-on");
      box.addEventListener("click", onClick);
      paint();
      requestAnimationFrame(function () {
        box.classList.add("is-open");
        var f = one(".av-cal-d.is-today", box) || one(".av-pop-x", box);
        if (f) f.focus();
      });
    }
    function close() {
      if (!box) return;
      var b = box;
      box = null;
      b.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      setTimeout(function () {
        if (b.parentNode) b.parentNode.removeChild(b);
      }, 220);
      if (trig) trig.focus();
      if (location.hash === "#calendario") history.replaceState(null, "", location.pathname + location.search);
    }
    function onClick(e) {
      if (e.target.closest("[data-x]")) {
        e.preventDefault();
        close();
        return;
      }
      var fo = e.target.closest("[data-fl]");
      if (fo) {
        S.f = fo.getAttribute("data-fl");
        paint();
        return;
      }
      var n = e.target.closest("[data-nav]");
      if (n) {
        S.m += +n.getAttribute("data-nav");
        if (S.m < 0) {
          S.m = 11;
          S.y--;
        }
        if (S.m > 11) {
          S.m = 0;
          S.y++;
        }
        paint();
        return;
      }
      var dd = e.target.closest(".av-cal-d");
      if (dd) {
        var t = +dd.getAttribute("data-d");
        S.sel = S.sel === t ? 0 : t;
        var dt = new Date(t);
        if (dt.getMonth() !== S.m) {
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
        }
        paint();
        var k = one('.av-cal-d[data-d="' + t + '"]', box);
        if (k) k.focus();
        return;
      }
      if (e.target.closest("[data-all]")) {
        S.sel = 0;
        paint();
        return;
      }
      if (e.target.closest("[data-rf]")) {
        refresh();
      }
    }
    function dot() {}
    function topbar() {
      var b = one(".wg-topbar .al-tt-btn");
      if (!b) return false;
      if (b.getAttribute("data-cal")) return true;
      b.setAttribute("data-cal", "1");
      b.setAttribute("aria-haspopup", "dialog");
      trig = b;
      b.addEventListener(
        "click",
        function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          open();
        },
        true,
      );
      return true;
    }
    function learn() {
      if (d.body.id !== "topic") return;
      var t = (location.search.match(/[?&]t=(\d+)/) || [])[1];
      if (!t) return;
      var o = load(),
        row = null;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.t === t) row = r;
        });
      });
      if (!row) return;
      row.u = 0;
      var ps = all("li.post")
        .map(function (li) {
          var m = li.className.match(/box_m(\d+)/),
            pid = (li.id || "").replace(/\D/g, "");
          return m && pid ? [m[1], when(tx(one(".when", li))), pid] : null;
        })
        .filter(Boolean);
      if (ps.length) {
        var c = o.top[t] || {},
          p = merge(c.p || [], ps).slice(-30),
          lp = p[p.length - 1];
        o.top[t] = { n: lp && lp[1] >= (row.lt || 0) - 6e4 ? row.n : c.n, p: p };
      }
      save(o);
    }
    function boot() {
      setTimeout(function () {
        try {
          learn();
        } catch (e) {}
      }, 600);
      [0, 1500, 4000].forEach(function (ms) {
        setTimeout(function () {
          try {
            decorate();
          } catch (e) {}
        }, ms);
      });
      var n = 0;
      (function k() {
        if (topbar() || ++n > 20) return;
        setTimeout(k, 300);
      })();
      if (location.hash === "#calendario") setTimeout(open, 400);
      d.addEventListener("keydown", function (e) {
        if (!box) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          return;
        }
        var a = d.activeElement;
        if (!a || !a.classList.contains("av-cal-d")) return;
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!step) return;
        e.preventDefault();
        var t = day0(+a.getAttribute("data-d") + step * DAY + 3600e3 * 3),
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        if (!x) {
          var dt = new Date(t);
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
          paint();
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        }
        if (x) x.focus();
      });
      window.addEventListener("hashchange", function () {
        if (location.hash === "#calendario") open();
      });
    }
    boot();
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - arrivo in homepage: gli archi scorrono fino al mondo ===== */
(function () {
  function go(e) {
    var a = e.target.closest ? e.target.closest("a.tc-arch, a.tc-land-cue, a.olf-jump") : null;
    if (!a) return;
    var id = (a.getAttribute("href") || "").replace(/^#/, "");
    var el = id ? document.getElementById(id) : null;
    if (!el) return;
    var box = el.closest ? el.closest("li.skin_tbl") || el : el;
    e.preventDefault();
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
  }
  document.addEventListener("click", go);
})();
/* ===== OLTRE LA FOSCHIA - homepage: lo staff nel cruscotto, con i ritratti ===== */
(function () {
  function run(W) {
    if (W.tcStaffDone || document.body.id !== "board") return;
    W.tcStaffDone = true;
    var box = document.querySelector(".tc-staff-list[data-auto]");
    if (!box || !W.memberIds || !W.apiUsers) return;
    var esc = W.esc;
    Promise.resolve(W.memberIds())
      .then(function (ids) {
        return W.apiUsers(ids);
      })
      .then(function (users) {
        var staff = (users || []).filter(function (u) {
          return /^(Amministrazione|Moderazione)$/.test(tcGroup(u)) && !(W.isHiddenUser && W.isHiddenUser(u.nickname));
        });
        if (!staff.length) return;
        staff.sort(function (a, b) {
          return (tcGroup(a) === "Amministrazione" ? 0 : 1) - (tcGroup(b) === "Amministrazione" ? 0 : 1);
        });
        box.innerHTML = staff
          .map(function (u) {
            var n = String(u.nickname || "");
            return (
              '<a class="tc-mem" href="/?act=Profile&amp;MID=' +
              u.id +
              '"><span class="tc-pic">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">' : esc(n.charAt(0))) +
              '</span><span class="tc-mem-t"><b>' +
              esc(n) +
              "</b><small>" +
              esc(tcGroup(u).toLowerCase()) +
              "</small></span></a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* =====================================================================
   OLTRE LA FOSCHIA - i personaggi
   Piu' personaggi per account: ogni scheda approvata e' un personaggio, di chi
   ha aperto la discussione. Nei post di gioco si sceglie "Chi scrive?" e il post
   comincia con un codice [pg:NUMERO] (il numero della scheda): la skin lo nasconde
   e mostra quel personaggio. Identita' (pannello a sinistra) raccoglie i tuoi
   personaggi, tutti quelli del Campo e le Costellazioni (le schede importanti).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    C = window.WG_CONFIG || {},
    LIMIT = C.pgLimit || 3,
    RE = /\[pg[:=](\d{3,12})\]/i,
    REG = /\s*\[pg[:=]\d{3,12}\]\s*/gi;
  var W = null;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function ls(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem(k) || "null");
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function me() {
    return W && W.myId ? String(W.myId() || "") : "";
  }
  function api(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = d.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  function NR() {
    return window.NR || {};
  }
  function vOf(c) {
    var n = NR();
    return (n.villageOf && n.villageOf(c)) || n.NONE || {};
  }
  function sub(c) {
    return window.olfSub ? window.olfSub(c, vOf(c)) : c.villaggio || "";
  }
  function crest(v, cls) {
    var n = NR();
    return v && v.name && n.crest ? n.crest(v, cls) : "";
  }

  /* ---------- l'indice: tutte le schede, approvate e in revisione ---------- */
  var idxP = null;
  function index(fresh) {
    if (idxP && !fresh) return idxP;
    var hit = ls("olf-pgx1");
    if (!fresh && hit && hit.t > Date.now() - 6e5 && hit.list) {
      idxP = Promise.resolve(shape(hit.list));
      return idxP;
    }
    var secs = C.sheetSections || [];
    idxP = Promise.all(
      secs.map(function (id, i) {
        return pages(id).then(function (threads) {
          return threads
            .map(function (x) {
              var inf = x.info || {},
                st = inf.start || {},
                ti = unHtml(x.title || "");
              if (!st.id || !ti) return null;
              if (/modello|regolamento|leggere|istruzioni|registro|come si/i.test(ti)) return null;
              return { t: String(x.id), mid: String(st.id), nick: st.name || "", title: ti, ok: i === 0 ? 1 : 0, fame: +inf.pinned === 1 ? 1 : 0 };
            })
            .filter(Boolean);
        });
      }),
    )
      .then(function (lists) {
        var seen = {},
          list = [];
        lists.forEach(function (l) {
          l.forEach(function (x) {
            if (seen[x.t]) return;
            seen[x.t] = 1;
            list.push(x);
          });
        });
        ls("olf-pgx1", { t: Date.now(), list: list });
        return shape(list);
      })
      .catch(function () {
        return shape([]);
      });
    return idxP;
  }
  function pages(fid) {
    return api("/api.php?f=" + fid)
      .then(function (j) {
        var n = Math.min(+((j.info || {}).pages || 1), 10),
          more = [];
        for (var p = 2; p <= n; p++) more.push(api("/api.php?f=" + fid + "&st=" + (p - 1) * 30).catch(function () {
          return {};
        }));
        return Promise.all(more).then(function (rest) {
          var all = (j.threads || []).slice();
          rest.forEach(function (r) {
            all = all.concat(r.threads || []);
          });
          return all;
        });
      })
      .catch(function () {
        return [];
      });
  }
  function shape(list) {
    var byT = {},
      byMid = {};
    list.sort(function (a, b) {
      return +a.t - +b.t;
    });
    list.forEach(function (x) {
      byT[x.t] = x;
      (byMid[x.mid] = byMid[x.mid] || []).push(x);
    });
    return { list: list, byT: byT, byMid: byMid };
  }

  /* ---------- una scheda: i campi letti dal primo messaggio ---------- */
  var shP = {};
  function sheet(x) {
    var t = String(x.t || x);
    if (shP[t]) return shP[t];
    var hit = ls("olf-pgs2:" + t);
    if (hit && hit.c && hit.at > Date.now() - 18e5) {
      shP[t] = Promise.resolve(dress(hit.c, x));
      return shP[t];
    }
    shP[t] = api("/api.php?t=" + t)
      .then(function (j) {
        var m = (j.messages || [])[0],
          c = {};
        if (m && W && W.readSheetDoc) {
          var doc = new DOMParser().parseFromString(
            '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
            "text/html",
          );
          c = W.readSheetDoc(doc) || {};
        }
        ls("olf-pgs2:" + t, { at: Date.now(), c: c });
        return dress(c, x);
      })
      .catch(function () {
        return dress({}, x);
      });
    return shP[t];
  }
  function dress(c, x) {
    var o = {};
    Object.keys(c || {}).forEach(function (k) {
      o[k] = c[k];
    });
    if (x && x.t) {
      o.t = x.t;
      o.mid = x.mid;
      o.nick = o.nick || x.nick;
      o.nome = o.nome || x.title;
      o.sheet = { href: "/?t=" + x.t, t: x.t, ok: x.ok, fame: x.fame, title: x.title };
    }
    return o;
  }
  function all() {
    return index().then(function (ix) {
      return Promise.all(
        ix.list
          .filter(function (x) {
            return x.ok;
          })
          .slice(0, 200)
          .map(sheet),
      );
    });
  }
  function mine() {
    var m = me();
    return index().then(function (ix) {
      return Promise.all((ix.byMid[m] || []).map(sheet));
    });
  }
  function current(list) {
    var t = ls("olf-pg-cur" + me()),
      ok = (list || []).filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
    for (var i = 0; i < ok.length; i++) if (ok[i].t === t) return ok[i];
    return ok[0] || null;
  }
  function setCurrent(t) {
    ls("olf-pg-cur" + me(), String(t));
    d.dispatchEvent(new CustomEvent("olf-pg", { detail: { t: String(t) } }));
  }

  /* ---------- il codice nei post: si legge, si toglie dal testo ---------- */
  function bodyCell(li) {
    var cells = qa("tr.center > td.right table.color td", li);
    return cells[cells.length - 1] || q("tr.center > td.right", li);
  }
  function stripPost(li) {
    if (li.hasAttribute("data-pgok")) return;
    li.setAttribute("data-pgok", "1");
    var cell = bodyCell(li);
    if (!cell) return;
    var tw = d.createTreeWalker(cell, 4, null),
      n,
      first = true,
      hits = [];
    while ((n = tw.nextNode())) if (n.nodeValue.indexOf("[pg") > -1 || n.nodeValue.indexOf("[PG") > -1) hits.push(n);
    hits.forEach(function (t) {
      var m = t.nodeValue.match(RE);
      if (m && first && !(t.parentNode.closest && t.parentNode.closest(".quote,blockquote,.code"))) {
        li.setAttribute("data-pg", m[1]);
        first = false;
      }
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+/, "");
      if (!t.nodeValue) {
        var nx = t.nextSibling;
        if (nx && nx.nodeName === "BR") nx.parentNode.removeChild(nx);
      }
    });
  }
  function scrub(root) {
    qa("li.post", root).forEach(stripPost);
    var tw = d.createTreeWalker(root || d.body, 4, {
        acceptNode: function (n) {
          if (n.nodeValue.indexOf("[pg") < 0 && n.nodeValue.indexOf("[PG") < 0) return 3;
          var p = n.parentNode;
          if (!p || /^(TEXTAREA|SCRIPT|STYLE|INPUT)$/.test(p.nodeName)) return 2;
          return 1;
        },
      }),
      n,
      hit = [];
    while ((n = tw.nextNode())) hit.push(n);
    hit.forEach(function (t) {
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+(?=\S)/, "");
    });
  }

  /* il personaggio di un post: il codice vale solo se la scheda e' di chi scrive */
  function charFor(li, mid, game) {
    stripPost(li);
    var t = li.getAttribute("data-pg");
    if (!t || !W) return W.getChar(mid);
    return index().then(function (ix) {
      var x = ix.byT[t];
      if (!x || String(x.mid) !== String(mid) || !x.ok) return W.getChar(mid);
      return Promise.all([W.getChar(mid).catch(function () {
        return {};
      }), sheet(x)]).then(function (r) {
        var acc = r[0] || {},
          c = {};
        Object.keys(r[1]).forEach(function (k) {
          c[k] = r[1][k];
        });
        c.mid = String(mid);
        c.nick = acc.nick || c.nick;
        c.ava = acc.ava || "";
        c.gruppo = acc.gruppo || "";
        c.msg = acc.msg || "";
        return c;
      });
    });
  }

  /* ---------- "Chi scrive?" nei moduli di risposta delle sezioni di gioco ---------- */
  function forms() {
    qa("form").forEach(function (f) {
      var ta = q('textarea[name="Post"]', f),
        act = q('input[name="act"]', f),
        fi = q('input[name="f"]', f);
      if (!ta || !act || act.value !== "Post" || f.getAttribute("data-pgf")) return;
      var fid = fi ? String(fi.value) : (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
      if ((C.turnSections || []).indexOf(fid) < 0) return;
      f.setAttribute("data-pgf", "1");
      picker(f, ta);
    });
  }
  function picker(f, ta) {
    var ti = q('input[name="t"]', f),
      tid = ti ? String(ti.value || "") : "",
      pre = null,
      m = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
    if (m) {
      pre = m[1];
      ta.value = ta.value.slice(m[0].length);
    }
    var box = d.createElement("div");
    box.className = "olf-chi is-loading";
    box.innerHTML = '<span class="olf-chi-k">Chi scrive?</span><div class="olf-chi-list"><i class="olf-chi-wait">Caricamento…</i></div>';
    var host = ta.closest(".wg-qr-box, .editor, td") || ta.parentNode;
    if (host === f || !f.contains(host)) host = ta;
    host.parentNode.insertBefore(box, host);
    var sel = null;
    mine().then(function (list) {
      var ok = list.filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
      box.classList.remove("is-loading");
      var L = q(".olf-chi-list", box);
      if (!ok.length) {
        L.innerHTML = '<p class="olf-chi-none">Non hai ancora un personaggio approvato: scriverai come giocatore. <a href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">Crea il tuo personaggio</a></p>';
        return;
      }
      var want = pre || ls("olf-pg-t:" + tid) || (current(list) || {}).t;
      if (!ok.some(function (c) {
          return c.t === want;
        }))
        want = ok[0].t;
      L.innerHTML = ok
        .map(function (c) {
          var v = vOf(c);
          return (
            '<button type="button" class="olf-chi-c" data-t="' +
            esc(c.t) +
            '" style="--vc:' +
            esc(v.c || "#d4a554") +
            '" aria-pressed="false"><span class="olf-chi-pic">' +
            (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") +
            '</span><span class="olf-chi-t"><b>' +
            esc(c.nome) +
            "</b><small>" +
            esc(sub(c)) +
            "</small></span></button>"
          );
        })
        .join("");
      function pick(t) {
        sel = t;
        qa(".olf-chi-c", box).forEach(function (b) {
          var on = b.getAttribute("data-t") === t;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-pressed", String(on));
        });
        var c = null;
        ok.forEach(function (x) {
          if (x.t === t) c = x;
        });
        if (c)
          qa(".al3-qr-as").forEach(function (el) {
            var b = q("b", el),
              im = q("img", el);
            if (b) b.textContent = c.nome;
            if (im && W.isUrl(c.ritratto)) im.src = c.ritratto;
          });
      }
      pick(want);
      L.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".olf-chi-c") : null;
        if (b) pick(b.getAttribute("data-t"));
      });
    });
    function stamp() {
      if (!sel) return;
      if (!/^\s*\[pg[:=]\d+\]/i.test(ta.value)) ta.value = "[pg:" + sel + "]\n" + ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
      if (tid) ls("olf-pg-t:" + tid, sel);
    }
    function unstamp() {
      var mm = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
      if (mm) ta.value = ta.value.slice(mm[0].length);
    }
    f.addEventListener("submit", stamp, true);
    qa('input[type="submit"], button[type="submit"], button:not([type])', f).forEach(function (b) {
      b.addEventListener("pointerdown", stamp, true);
      b.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") stamp();
      }, true);
    });
    ta.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") stamp();
    }, true);
    ta.addEventListener("focus", unstamp);
  }

  /* ---------- "Gioca come" nella barra in alto ---------- */
  function who() {
    if (!me() || q(".olf-who")) return;
    var acc = q(".wg-topbar li.av-m-account");
    if (!acc) return;
    var li = d.createElement("li");
    li.className = "menu olf-who";
    li.innerHTML = '<button type="button" class="olf-who-btn" aria-haspopup="true" aria-expanded="false"><span class="olf-who-pic"><i>✦</i></span><span class="olf-who-t"><small>Gioca come</small><b>…</b></span><i class="olf-who-car" aria-hidden="true"></i></button>';
    acc.parentNode.insertBefore(li, acc.nextSibling);
    var btn = q(".olf-who-btn", li),
      pop = null,
      LIST = [];
    function paint() {
      var c = current(LIST);
      if (!c) {
        q(".olf-who-t", li).innerHTML = "<small>Nessun personaggio</small><b>Crea il tuo personaggio</b>";
        q(".olf-who-pic", li).innerHTML = "<i>✦</i>";
        return;
      }
      var v = vOf(c);
      li.style.setProperty("--vc", v.c || "#d4a554");
      q(".olf-who-t", li).innerHTML = "<small>Gioca come</small><b>" + esc(c.nome) + "</b>";
      q(".olf-who-pic", li).innerHTML = W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>";
    }
    function close() {
      if (!pop) return;
      pop.parentNode && pop.parentNode.removeChild(pop);
      pop = null;
      btn.setAttribute("aria-expanded", "false");
    }
    function open() {
      close();
      var cur = current(LIST);
      pop = d.createElement("div");
      pop.className = "olf-who-pop";
      pop.setAttribute("role", "menu");
      var ok = LIST.filter(function (c) {
          return c.sheet && c.sheet.ok;
        }),
        pend = LIST.filter(function (c) {
          return !(c.sheet && c.sheet.ok);
        });
      pop.innerHTML =
        '<div class="olf-who-h">I tuoi personaggi <span>' +
        LIST.length +
        " di " +
        LIMIT +
        "</span></div>" +
        ok
          .map(function (c) {
            return (
              '<button type="button" role="menuitemradio" class="olf-who-i' +
              (cur && cur.t === c.t ? " is-on" : "") +
              '" data-t="' +
              esc(c.t) +
              '"><span class="olf-who-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span><span><b>" +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small></span></button>"
            );
          })
          .join("") +
        pend
          .map(function (c) {
            return '<a class="olf-who-i is-pend" href="/?t=' + esc(c.t) + '"><span class="olf-who-pic"><i>⌛</i></span><span><b>' + esc(c.nome) + "</b><small>Scheda in revisione</small></span></a>";
          })
          .join("") +
        '<div class="olf-who-f"><button type="button" class="olf-who-pf">Apri Portfolio</button>' +
        (LIST.length < LIMIT ? '<a class="olf-who-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">+ Nuovo personaggio</a>' : "") +
        "</div>";
      li.appendChild(pop);
      btn.setAttribute("aria-expanded", "true");
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!LIST.length) {
        location.href = "/?f=" + ((C.sheetSections || [])[1] || "");
        return;
      }
      if (pop) close();
      else open();
    });
    li.addEventListener("click", function (e) {
      var i = e.target.closest ? e.target.closest("button.olf-who-i") : null;
      if (i) {
        setCurrent(i.getAttribute("data-t"));
        close();
      }
      if (e.target.closest && e.target.closest(".olf-who-pf")) {
        close();
        openPortfolio("mine");
      }
    });
    d.addEventListener("click", function (e) {
      if (pop && !li.contains(e.target)) close();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    d.addEventListener("olf-pg", paint);
    mine().then(function (list) {
      LIST = list;
      paint();
    });
  }

  /* ---------- il Portfolio: i tuoi personaggi, il Campo, le Costellazioni ---------- */
  function openPortfolio(pane) {
    var tab = q("#al-side-tab");
    if (!d.body.classList.contains("al-side-open") && tab) tab.click();
    if (pane) {
      var b = q('.olf-pf-tabs [data-p="' + pane + '"]');
      if (b) b.click();
    }
  }
  function portfolio(side, tab) {
    var body = q(".al-side-body", side);
    side.classList.add("olf-pf");
    var head = q(".al-side-head > span", side);
    if (head) head.textContent = "Portfolio";
    side.setAttribute("aria-label", "Portfolio");
    var tl = q(".al-tab-l", tab);
    if (tl) tl.textContent = "Portfolio";
    body.innerHTML =
      '<div class="olf-pf-tabs" role="tablist"><button type="button" role="tab" data-p="mine" class="is-on" aria-selected="true">I miei</button><button type="button" role="tab" data-p="camp" aria-selected="false">Tutta l&rsquo;agenzia</button></div>' +
      '<div class="olf-pf-pane" data-p="mine"><p class="al-muted">Caricamento…</p></div>' +
      '<div class="olf-pf-pane" data-p="camp" hidden><p class="al-muted">Caricamento…</p></div>';
    var filled = {};
    function show(p) {
      qa(".olf-pf-tabs button", body).forEach(function (b) {
        var on = b.getAttribute("data-p") === p;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", String(on));
      });
      qa(".olf-pf-pane", body).forEach(function (x) {
        x.hidden = x.getAttribute("data-p") !== p;
      });
      ls("olf-pf-p", p);
      if (!filled[p]) {
        filled[p] = 1;
        if (p === "mine") fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab);
        else fillCamp(q('.olf-pf-pane[data-p="camp"]', body));
      }
    }
    q(".olf-pf-tabs", body).addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-p]") : null;
      if (b) show(b.getAttribute("data-p"));
    });
    show(ls("olf-pf-p") === "camp" ? "camp" : "mine");
    if (!filled.mine) fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    d.addEventListener("olf-pg", function () {
      filled.mine = 0;
      if (!q('.olf-pf-pane[data-p="mine"]', body).hidden) show("mine");
      else fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    });
  }
  function pic(c, cls) {
    return '<span class="' + (cls || "olf-pp") + '">' + (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") + "</span>";
  }
  function fillMine(box, tab, quiet) {
    mine().then(function (list) {
      var cur = current(list);
      if (tab && cur) {
        var v = vOf(cur);
        tab.style.setProperty("--vc", v.c || "#d4a554");
        var k = q(".al-tab-k", tab);
        if (k) k.innerHTML = '<span class="olf-tab-pic">' + (W.isUrl(cur.ritratto) ? '<img src="' + esc(cur.ritratto) + '" alt="">' : esc(cur.nome.charAt(0))) + "</span>";
      }
      if (quiet && box.hidden) {
        box.setAttribute("data-wait", "1");
      }
      var newBtn =
        list.length < LIMIT
          ? '<a class="olf-pf-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '"><b>+ Crea un nuovo personaggio</b><small>' + list.length + " di " + LIMIT + " personaggi</small></a>"
          : '<p class="olf-pf-full">' + LIMIT + " personaggi su " + LIMIT + ": il tuo roster &egrave; al completo.</p>";
      if (!list.length) {
        box.innerHTML =
          '<div class="olf-pf-empty"><span class="olf-pf-empty-k">✦</span><b>Nessun personaggio, ancora</b><p>Ogni scheda approvata diventa un personaggio: il ritratto, la vocazione e il Fuoco Celeste compariranno qui.</p></div>' +
          newBtn;
        return;
      }
      box.innerHTML =
        list
          .map(function (c) {
            var v = vOf(c),
              ok = c.sheet && c.sheet.ok,
              on = cur && cur.t === c.t;
            return (
              '<article class="olf-pc' +
              (on ? " is-cur" : "") +
              (ok ? "" : " is-pend") +
              '" style="--vc:' +
              esc(v.c || "#d4a554") +
              '"><a class="olf-pc-pic" href="/?t=' +
              esc(c.t) +
              '">' +
              pic(c, "olf-pc-img") +
              (v.name ? crest(v) : "") +
              (ok ? "" : '<em class="olf-pc-stamp">In revisione</em>') +
              '</a><div class="olf-pc-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small>" +
              (window.NR && NR().statTiles && ok ? NR().statTiles(c, true) : "") +
              '<div class="olf-pc-acts">' +
              (ok ? (on ? '<span class="olf-pc-on">In gioco</span>' : '<button type="button" class="olf-pc-use" data-t="' + esc(c.t) + '">Gioca come</button>') : "") +
              '<a href="/?t=' +
              esc(c.t) +
              '">Scheda</a></div></div></article>'
            );
          })
          .join("") + newBtn;
      box.onclick = function (e) {
        var b = e.target.closest ? e.target.closest(".olf-pc-use") : null;
        if (b) setCurrent(b.getAttribute("data-t"));
      };
    });
  }
  function fillCamp(box) {
    all().then(function (list) {
      list = list.filter(function (c) {
        return c.nome;
      });
      list.sort(function (a, b) {
        return String(a.nome).localeCompare(String(b.nome));
      });
      var fame = list.filter(function (c) {
        return c.sheet && c.sheet.fame;
      });
      var gods = {},
        kinds = {};
      list.forEach(function (c) {
        var v = vOf(c);
        if (v.name) gods[v.k || v.name] = v;
        if (c.regno) kinds[c.regno] = 1;
      });
      var godOpts = Object.keys(gods)
        .map(function (k) {
          return gods[k];
        })
        .sort(function (a, b) {
          return (a.n || 99) - (b.n || 99);
        });
      box.innerHTML =
        '<section class="olf-stars"><h3><span class="olf-stars-k">✦</span> Nomi incisi</h3><p>I nomi che il Mondo delle Ombre non dimentica: lo staff li mette in evidenza.</p>' +
        (fame.length
          ? '<div class="olf-stars-list">' +
            fame
              .map(function (c) {
                var v = vOf(c);
                return '<a class="olf-star" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#d4a554") + '">' + pic(c, "olf-star-pic") + "<b>" + esc(c.nome) + "</b><small>" + esc(sub(c)) + "</small></a>";
              })
              .join("") +
            "</div>"
          : '<p class="olf-stars-none">La galleria aspetta il suo primo ritratto.</p>') +
        "</section>" +
        '<div class="olf-pf-filters"><input type="search" class="olf-pf-q" placeholder="Cerca un nome o un giocatore" aria-label="Cerca un personaggio"><select class="olf-pf-g" aria-label="Casa"><option value="">Tutte le case</option>' +
        godOpts
          .map(function (v) {
            return '<option value="' + esc(v.k || v.name) + '">' + esc((v.kanji ? v.kanji + " · " : "") + v.name) + "</option>";
          })
          .join("") +
        '</select><select class="olf-pf-s" aria-label="Ruolo"><option value="">Tutti i ruoli</option>' +
        Object.keys(kinds)
          .sort()
          .map(function (k) {
            return '<option value="' + esc(k) + '">' + esc(k) + "</option>";
          })
          .join("") +
        '</select></div><p class="olf-pf-count"><b>' +
        list.length +
        "</b> personaggi a New York</p>" +
        '<div class="olf-pf-grid">' +
        list
          .map(function (c) {
            var v = vOf(c);
            return (
              '<a class="olf-gt" href="/?t=' +
              esc(c.t) +
              '" data-g="' +
              esc(v.k || v.name || "") +
              '" data-s="' +
              esc(c.regno || "") +
              '" data-q="' +
              esc(String((c.nome || "") + " " + (c.nick || "") + " " + (v.name || "")).toLowerCase()) +
              '" style="--vc:' +
              esc(v.c || "#d4a554") +
              '">' +
              pic(c, "olf-gt-pic") +
              '<span class="olf-gt-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(window.olfSub ? window.olfSub(c, v) : v.name || "") +
              "</small>" +
              (c.nick ? "<em>" + esc(c.nick) + "</em>" : "") +
              "</span></a>"
            );
          })
          .join("") +
        "</div>";
      var Q = q(".olf-pf-q", box),
        G = q(".olf-pf-g", box),
        S = q(".olf-pf-s", box),
        N = q(".olf-pf-count b", box);
      function filter() {
        var s = Q.value.trim().toLowerCase(),
          g = G.value,
          k = S.value,
          n = 0;
        qa(".olf-gt", box).forEach(function (a) {
          var on = (!s || a.getAttribute("data-q").indexOf(s) > -1) && (!g || a.getAttribute("data-g") === g) && (!k || a.getAttribute("data-s") === k);
          a.hidden = !on;
          if (on) n++;
        });
        N.textContent = n;
      }
      Q.addEventListener("input", filter);
      G.addEventListener("change", filter);
      S.addEventListener("change", filter);
    });
  }

  /* ---------- fuori gioco: sotto il giocatore, i suoi personaggi ---------- */
  function playerRows() {
    qa(".al3-ac:not([data-pgr])").forEach(function (b) {
      b.setAttribute("data-pgr", "1");
      var li = b.closest("li.post"),
        m = li && (String(li.className).match(/(?:^|\s)m(\d+)(?:\s|$)/) || [])[1];
      if (!m) {
        var a = li && q(".nick a", li);
        m = a && (String(a.getAttribute("href") || "").match(/MID=(\d+)/i) || [])[1];
      }
      if (!m) return;
      index().then(function (ix) {
        var mine = (ix.byMid[m] || []).filter(function (x) {
          return x.ok;
        });
        if (!mine.length) return;
        Promise.all(mine.map(sheet)).then(function (cs) {
          var r = d.createElement("div");
          r.className = "olf-ac-pgs";
          r.innerHTML =
            "<small>I suoi personaggi</small><div>" +
            cs
              .map(function (c) {
                var v = vOf(c);
                return '<a href="/?t=' + esc(c.t) + '" title="' + esc(c.nome) + '" style="--vc:' + esc(v.c || "#d4a554") + '">' + pic(c, "olf-ac-pic") + "</a>";
              })
              .join("") +
            "</div>";
          b.appendChild(r);
        });
      });
    });
  }

  /* ---------- avvio ---------- */
  var mo = null,
    tm = 0;
  function watch() {
    if (mo || !window.MutationObserver) return;
    mo = new MutationObserver(function () {
      clearTimeout(tm);
      tm = setTimeout(function () {
        scrub(d.body);
        forms();
        playerRows();
      }, 250);
    });
    mo.observe(d.body, { childList: true, subtree: true });
  }
  window.OLF_PG = {
    index: index,
    sheet: sheet,
    all: all,
    mine: mine,
    current: current,
    setCurrent: setCurrent,
    charFor: charFor,
    portfolio: portfolio,
    open: openPortfolio,
    scrub: scrub,
    LIMIT: LIMIT,
  };
  (window.WG_PLUGINS = window.WG_PLUGINS || []).push(function (api) {
    W = api;
    try {
      scrub(d.body);
    } catch (e) {}
    (api.after = api.after || []).push(function () {
      forms();
      who();
      playerRows();
      watch();
    });
  });
})();
/* =====================================================================
   SHADOWHUNTERS REBIRTH - i dettagli
   Ombra e Adamas (i due temi, con la luce stregata), le icone, la fascia di rune
   sotto la barra, il Portale (il menu delle destinazioni), il sigillo runico delle
   sezioni, l'almanacco di New York (ora, alba e tramonto, luna, cielo), l'attivita'
   demoniaca, gli Accordi e la Rinascita, chi c'e', il censimento dei popoli, gli
   ultimi arrivi, la mappa delle Ombre, la Vista sulla testata, il Codice e i Prestavolti.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    B = d.body;
  if (!B || H.classList.contains("shr-on")) return;
  H.classList.add("shr-on");
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var C = window.WG_CONFIG || {};
  var FRAMED = true;
  try {
    FRAMED = window.self !== window.top;
  } catch (e) {}
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* ForumFree a volte infila un trattino invisibile negli attributi: si legge senza */
  function attr(el, k) {
    return String((el && el.getAttribute(k)) || "").replace(/[­​]/g, "");
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function R(n, cls) {
    return window.SHR_RUNA ? window.SHR_RUNA(n, cls) : "";
  }
  var RUNE_KEYS = Object.keys(window.SHR_RUNE || {});
  var HOME_ABS = "https://shrgdr.forumfree.it",
    ROOT = /^msg\./i.test(location.hostname) ? HOME_ABS : "";

  /* ---------- icone di linea ---------- */
  var ICO = {
    cloud: "M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 18z",
    rain: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
    snow: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM8 19h.01M12 21h.01M16 19h.01M10 21h.01M14 19h.01",
    storm: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM12 15l-2 4h3l-2 4",
    fog: "M4 9h16M2 13h20M5 17h14M8 21h8",
    partly: "M8 4v1M3.5 6.5l.7.7M2 11h1M12.5 6.5l-.7.7M5.5 11a2.5 2.5 0 0 1 4.6-1.4M9 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.5 1.3A2.9 2.9 0 0 0 9 20z",
    nightc: "M14 3.5A6 6 0 0 0 19.5 11 6 6 0 0 1 14 3.5zM8 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.5 1.3A2.9 2.9 0 0 0 8 20z",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    sunrise: "M3 18h18M6.3 13.5a6 6 0 0 1 11.4 0M12 3v5M9 6l3-3 3 3M3.5 21h17",
    sunset: "M3 18h18M6.3 13.5a6 6 0 0 1 11.4 0M12 3v5M9 5l3 3 3-3M3.5 21h17",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 0 1 0 7.5M18 14c2.5.8 4 3.4 4 7",
    letter: "M3 6h18v12H3zM3 6l9 7 9-7",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7",
    scroll: "M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2h4M11 9h5M11 13h5",
    mask: "M2 9c3-2 6-2 10 0 4-2 7-2 10 0-.5 4-2.5 7-5 7-2 0-3-2-5-2s-3 2-5 2c-2.5 0-4.5-3-5-7zM7.5 11h.01M16.5 11h.01",
    bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h2M14 14h2M8 17h2",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    flame: "M12 2.5c1.2 4 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.6-4.4 2.7-5.4 0 2.2 1 3.3 2.3 3.3 0-3.2-1-5.8.5-8.4z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    blade: "M12 2.5l2 3v10h-4v-10zM7 15.5h10M12 15.5v6M10 21.5h4",
    pin: "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    portal: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7c3 0 5 2 5 5s-2 5-5 5-4-2-4-4 1.5-3 3-3 2 1 2 2",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    alert: "M12 3 2 20h20zM12 10v4M12 17h.01",
    shield: "M12 3l8 3.5v5.5c0 5-3.5 8.5-8 9.5-4.5-1-8-4.5-8-9.5V6.5z",
    seal: "M12 3l2.6 2.2 3.4-.4.8 3.3 2.9 1.9-1.4 3.1 1.4 3.1-2.9 1.9-.8 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.8-3.3-2.9-1.9 1.4-3.1-1.4-3.1 2.9-1.9.8-3.3 3.4.4z",
    witch: "M12 2.5l3.2 5.3-3.2 13.7-3.2-13.7zM8.8 7.8h6.4M12 2.5v19",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    hourglass: "M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  };
  function ico(n) {
    var p = ICO[n] || ICO.star;
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>';
  }
  window.INC_ICO = ico;
  window.SHR_ICO = ico;
  function icons(root) {
    qa(".shr-i[data-ico]", root).forEach(function (s) {
      if (s.firstChild) return;
      s.innerHTML = ico(attr(s, "data-ico"));
    });
    qa("[data-rune]", root).forEach(function (s) {
      if (s.getAttribute("data-on")) return;
      s.setAttribute("data-on", "1");
      s.innerHTML = R(attr(s, "data-rune"));
    });
  }

  /* ---------- Ombra e Adamas: la luce stregata cambia il tema ---------- */
  function isDay() {
    return H.classList.contains("wg-light");
  }
  var WITCH =
    '<svg class="shr-witch" viewBox="0 0 24 24" aria-hidden="true"><path class="w-s" d="M12 2.6l3.4 5.6L12 21.4 8.6 8.2z"/><path class="w-f" d="M8.6 8.2h6.8M12 2.6v18.8"/><circle class="w-g" cx="12" cy="9.5" r="7"/></svg>';
  function themeNames() {
    qa(".wg-theme-btn, .al-theme button, .al-theme a").forEach(function (b) {
      var t = isDay() ? "Ombra: spegni la luce stregata" : "Adamas: accendi la luce stregata";
      b.setAttribute("title", t);
      b.setAttribute("aria-label", t);
      if (b.closest(".al-theme") && !b.querySelector(".shr-witch")) b.innerHTML = WITCH;
    });
  }
  if ("MutationObserver" in window) new MutationObserver(themeNames).observe(H, { attributes: true, attributeFilter: ["class"] });
  /* il cambio si apre a cerchio dalla pietra, come una luce stregata che si accende (o si spegne) */
  d.addEventListener(
    "click",
    function (e) {
      var b = e.target.closest ? e.target.closest(".al-theme button") : null;
      if (!b || !d.startViewTransition || RM || b._shrGo) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      var r = b.getBoundingClientRect(),
        x = r.left + r.width / 2,
        y = r.top + r.height / 2,
        Rr = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      H.style.setProperty("--shr-x", x + "px");
      H.style.setProperty("--shr-y", y + "px");
      H.style.setProperty("--shr-r", Rr + "px");
      H.classList.toggle("shr-to-day", !isDay());
      var vt = d.startViewTransition(function () {
        b._shrGo = 1;
        b.click();
        b._shrGo = 0;
      });
      H.classList.add("shr-vt");
      vt.finished.then(function () {
        H.classList.remove("shr-vt", "shr-to-day");
      });
    },
    true,
  );

  /* ---------- la fascia di rune sotto la barra: si accende dove passa il cursore ---------- */
  function band() {
    var bar = q(".wg-topbar");
    if (!bar || q(".shr-band", bar) || FRAMED) return;
    var el = d.createElement("div");
    el.className = "shr-band";
    el.setAttribute("aria-hidden", "true");
    var h = "",
      n = Math.ceil((screen.width || 1920) / 34) + 4;
    for (var i = 0; i < n; i++) h += R(RUNE_KEYS[(i * 7 + 3) % RUNE_KEYS.length] || "rinascita");
    el.innerHTML = '<div class="shr-band-in">' + h + '</div><div class="shr-band-in is-hot">' + h + "</div>";
    bar.appendChild(el);
    var raf = 0,
      mx = -999;
    d.addEventListener(
      "pointermove",
      function (e) {
        if (e.clientY > 140) {
          if (mx !== -999) {
            mx = -999;
            el.style.setProperty("--mx", "-999px");
          }
          return;
        }
        mx = e.clientX;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          el.style.setProperty("--mx", mx + "px");
        });
      },
      { passive: true },
    );
  }

  /* ---------- il Portale: le destinazioni del Mondo delle Ombre in un vortice ---------- */
  var DEST = [
    ["New York", [["65123452", "L’Istituto di New York"], ["65123453", "Manhattan"], ["65123454", "Brooklyn"], ["65123455", "Queens e Bronx"], ["65123456", "Il Mercato delle Ombre"], ["65123457", "Sotto la città"]]],
    ["Il Mondo delle Ombre", [["65123458", "Idris e Alicante"], ["65123459", "Il Regno Fatato"], ["65123460", "Gli Istituti del mondo"], ["65123461", "I Regni Demoniaci"], ["65123462", "Ricordi"]]],
    ["Il Santuario", [["65118155", "Bacheca"], ["65123446", "Il Codice"], ["65118156", "Presentazioni"], ["65118157", "Alleanze"]]],
    ["Gli Archivi", [["65123447", "Il Registro"], ["65123448", "Schede approvate"], ["65123449", "Schede in revisione"], ["65123450", "Prestavolti"], ["65123451", "Richieste e legami"]]],
    ["Fuori dal glamour", [["65123463", "Chiacchiere"], ["65123464", "Giochi e contest"], ["65123465", "L’Archivio"]]],
  ];
  var portalBox = null;
  function portalOpen(on) {
    if (!portalBox) return;
    portalBox.hidden = !on;
    H.classList.toggle("shr-portal-on", on);
    qa(".shr-portal-btn").forEach(function (b) {
      b.setAttribute("aria-expanded", String(on));
    });
    if (on) {
      vortex(true);
      var f = q(".shr-pd a", portalBox);
      if (f)
        setTimeout(function () {
          f.focus();
        }, 80);
    } else vortex(false);
  }
  function portal() {
    var bar = q(".wg-topbar");
    if (!bar || FRAMED || q(".shr-portal-btn")) return;
    var right = q(".menuwrap ul.right", bar) || bar;
    var li = d.createElement("li");
    li.className = "menu shr-portal-li";
    li.innerHTML =
      '<button type="button" class="shr-portal-btn" aria-haspopup="dialog" aria-expanded="false" title="Apri un Portale (Alt+P)"><span class="shr-pb-ring" aria-hidden="true"></span><span class="shr-pb-t">Portale</span></button>';
    var navs = qa(":scope > li.wg-nav", right);
    right.insertBefore(li, navs.length ? navs[navs.length - 1].nextSibling : right.firstChild);
    var S = C.sections || {};
    portalBox = d.createElement("div");
    portalBox.id = "shr-portal";
    portalBox.setAttribute("role", "dialog");
    portalBox.setAttribute("aria-label", "Il Portale: scegli dove andare");
    portalBox.hidden = true;
    portalBox.innerHTML =
      '<div class="shr-po-bg" data-x="1"></div>' +
      '<div class="shr-po-in">' +
      '<div class="shr-po-vx"><canvas class="shr-po-cv" aria-hidden="true"></canvas><span class="shr-po-img" aria-hidden="true"></span><span class="shr-po-rune" aria-hidden="true">' + R("rinascita") + "</span>" +
      '<p class="shr-po-where"><small>Il Portale si apre su</small><b>&hellip;</b><em>Scegli una destinazione</em></p></div>' +
      '<nav class="shr-po-list" aria-label="Destinazioni"><header><p class="shr-po-k">Portale &middot; Alt+P</p><h2>Dove ti porta<br>il Portale?</h2><p class="shr-po-s">Pensa al luogo, con chiarezza. Il resto lo fa la magia.</p></header>' +
      DEST.map(function (g) {
        return (
          '<section class="shr-pg"><h3>' + esc(g[0]) + "</h3><ul>" +
          g[1]
            .map(function (s) {
              var c = S["f" + s[0]] || {};
              return '<li class="shr-pd"><a href="' + ROOT + "/?f=" + s[0] + '" data-f="' + s[0] + '"' + (c.img ? ' data-img="' + esc(c.img.replace(/w=\d+/, "w=600")) + '"' : "") + ' data-q="' + esc(c.quote || "") + '"><span>' + esc(s[1]) + "</span></a></li>";
            })
            .join("") +
          "</ul></section>"
        );
      }).join("") +
      "</nav>" +
      '<button type="button" class="shr-po-x" data-x="1" aria-label="Chiudi il Portale">&times;</button></div>';
    B.appendChild(portalBox);
    var where = q(".shr-po-where", portalBox),
      img = q(".shr-po-img", portalBox);
    function aim(a) {
      if (!a) return;
      q("b", where).textContent = q("span", a).textContent;
      q("em", where).textContent = attr(a, "data-q") || "";
      var u = attr(a, "data-img");
      img.style.backgroundImage = u ? "url(" + u + ")" : "";
      portalBox.classList.toggle("has-aim", !!u);
    }
    portalBox.addEventListener("mouseover", function (e) {
      var a = e.target.closest(".shr-pd a");
      if (a) aim(a);
    });
    portalBox.addEventListener("focusin", function (e) {
      var a = e.target.closest(".shr-pd a");
      if (a) aim(a);
    });
    portalBox.addEventListener("click", function (e) {
      if (e.target.closest("[data-x]")) return portalOpen(false);
      var a = e.target.closest(".shr-pd a");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || RM) return;
      e.preventDefault();
      aim(a);
      portalBox.classList.add("is-jump");
      setTimeout(function () {
        location.href = a.href;
      }, 700);
    });
    q(".shr-portal-btn", li).addEventListener("click", function () {
      portalOpen(portalBox.hidden);
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && portalBox && !portalBox.hidden) portalOpen(false);
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "p" || e.key === "P" || e.code === "KeyP")) {
        e.preventDefault();
        portalOpen(portalBox.hidden);
      }
    });
  }
  /* il vortice: scintille che girano a spirale verso il centro */
  var vx = { on: false, raf: 0 };
  function vortex(on) {
    vx.on = on;
    if (!on || RM) return;
    var cv = q(".shr-po-cv", portalBox);
    if (!cv) return;
    var ctx = cv.getContext("2d"),
      P = [],
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1);
    function size() {
      var r = cv.getBoundingClientRect();
      W = r.width;
      Hh = r.height;
      cv.width = W * dpr;
      cv.height = Hh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    for (var i = 0; i < 320; i++) P.push({ a: Math.random() * 6.283, r: Math.random(), s: 0.004 + Math.random() * 0.012, z: Math.random() });
    var t0 = 0;
    function step(t) {
      if (!vx.on) return;
      var jump = portalBox.classList.contains("is-jump"),
        cx = W / 2,
        cy = Hh / 2,
        M = Math.min(W, Hh) / 2;
      ctx.fillStyle = "rgba(10,6,8,0.18)";
      ctx.fillRect(0, 0, W, Hh);
      P.forEach(function (p) {
        p.a += p.s * (jump ? 4 : 1) * (1.6 - p.r);
        p.r -= 0.0018 * (jump ? 5 : 1) * (0.5 + p.z);
        if (p.r < 0.06) {
          p.r = 1;
          p.a = Math.random() * 6.283;
        }
        var rr = p.r * M * 0.95,
          x = cx + Math.cos(p.a) * rr,
          y = cy + Math.sin(p.a) * rr * 0.92,
          gold = p.z > 0.72;
        ctx.beginPath();
        ctx.fillStyle = gold ? "rgba(240,205,150," + (0.35 + p.z * 0.5) + ")" : "rgba(222,50,72," + (0.25 + p.z * 0.55) + ")";
        ctx.arc(x, y, 0.6 + p.z * 1.8 * (1.2 - p.r), 0, 6.283);
        ctx.fill();
      });
      vx.raf = requestAnimationFrame(step);
    }
    cancelAnimationFrame(vx.raf);
    vx.raf = requestAnimationFrame(step);
    window.addEventListener("resize", size, { passive: true });
  }

  /* ---------- il messaggio di fuoco: un tasto con la fiamma nella barra ---------- */
  function fireBtn() {
    var bar = q(".wg-topbar");
    if (!bar || FRAMED || q(".shr-fire-li", bar)) return;
    var right = q(".menuwrap ul.right", bar);
    if (!right) return;
    var li = d.createElement("li");
    li.className = "menu icon shr-fire-li";
    li.innerHTML = '<a href="#" class="shr-fire-btn" data-olf="iris" data-iris="falo" title="Messaggio di fuoco: la chat di New York (Alt+I)" aria-label="Messaggio di fuoco">' + ico("flame") + "</a>";
    right.insertBefore(li, right.firstChild);
  }

  /* ---------- il sigillo runico sulle sezioni ---------- */
  var SEAL = {
    65118155: "protezione", 65118156: "visione", 65118157: "legame", 65123446: "memoria", 65123447: "ricerca",
    65123448: "rinascita", 65123449: "precisione", 65123450: "glamour", 65123451: "legame", 65123452: "protezione",
    65123453: "velocita", 65123454: "glamour", 65123455: "forza", 65123456: "equilibrio", 65123457: "silenzio",
    65123458: "coraggio", 65123459: "visione", 65123460: "ricerca", 65123461: "lutto", 65123462: "memoria",
    65123463: "equilibrio", 65123464: "precisione", 65123465: "lutto",
  };
  function seals() {
    qa("li.wg-card").forEach(function (li) {
      if (li.getAttribute("data-shr")) return;
      li.setAttribute("data-shr", "1");
      var f = String(li.id || "").replace(/\D/g, ""),
        top = q(".wg-card-top", li) || li;
      var s = d.createElement("span");
      s.className = "shr-seal";
      s.setAttribute("aria-hidden", "true");
      s.innerHTML = R(SEAL[f] || "rinascita");
      top.insertBefore(s, top.firstChild);
    });
    /* le intestazioni delle sezioni e delle discussioni: una runa grande in filigrana */
    qa(".wg-sec-head").forEach(function (h) {
      if (h.getAttribute("data-shr")) return;
      h.setAttribute("data-shr", "1");
      var f = (String(B.className).match(/(^|\s)f(\d+)(\s|$)/) || [])[2] || (location.search.match(/[?&]f=(\d+)/) || [])[1];
      var s = d.createElement("span");
      s.className = "shr-sec-rune";
      s.setAttribute("aria-hidden", "true");
      s.innerHTML = R(SEAL[f] || "rinascita");
      h.appendChild(s);
    });
  }

  /* ---------- l'ora di New York ---------- */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
    GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function nyNow() {
    var n = new Date();
    try {
      var p = {};
      new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23", weekday: "short" })
        .formatToParts(n)
        .forEach(function (x) {
          p[x.type] = x.value;
        });
      var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
      return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second, wd: wd < 0 ? n.getDay() : wd };
    } catch (e) {
      return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate(), h: n.getHours(), mi: n.getMinutes(), s: n.getSeconds(), wd: n.getDay() };
    }
  }
  /* l'anno di gioco: quello del riquadro homepage (data-shr-year), altrimenti 2027 */
  function gameYear() {
    var el = q("[data-shr-year]");
    var y = el ? parseInt(attr(el, "data-shr-year"), 10) : NaN;
    if (!isNaN(y)) {
      try {
        localStorage.setItem("shr-year", String(y));
      } catch (e) {}
      return y;
    }
    try {
      y = parseInt(localStorage.getItem("shr-year"), 10);
    } catch (e) {}
    return isNaN(y) ? 2027 : y;
  }
  window.INC_DATE = function () {
    var t = nyNow();
    return new Date(gameYear(), t.m, t.d, 12);
  };
  function season(m, dd) {
    var k = m * 100 + dd;
    if (k >= 1121 || k < 220) return "Inverno";
    if (k < 521) return "Primavera";
    if (k < 822) return "Estate";
    return "Autunno";
  }
  function clock() {
    var boxes = qa("[data-shr-clock]");
    if (!boxes.length || clock.on) return;
    clock.on = 1;
    var gy = gameYear();
    function tick() {
      var t = nyNow();
      boxes.forEach(function (b) {
        var put = function (k, v) {
          qa("[data-c]", b).forEach(function (x) {
            if (attr(x, "data-c") === k && x.textContent !== String(v)) x.textContent = v;
          });
        };
        put("hm", pad(t.h) + ":" + pad(t.mi));
        put("s", pad(t.s));
        put("wd", GIORNI[t.wd]);
        put("date", t.d + " " + MESI[t.m]);
        put("y", gy);
        put("season", season(t.m, t.d));
        put("part", t.h < 5 ? "notte fonda" : t.h < 7 ? "prima dell’alba" : t.h < 12 ? "mattina" : t.h < 18 ? "pomeriggio" : t.h < 21 ? "sera" : "notte");
        b.classList.toggle("is-night", t.h < 6 || t.h >= 18);
      });
    }
    tick();
    setInterval(tick, 1000);
  }
  /* alba e tramonto a New York (algoritmo del NOAA, semplificato) */
  function sunTimes() {
    var box = qa("[data-shr-sun]");
    if (!box.length || sunTimes.on) return;
    sunTimes.on = 1;
    var lat = 40.7128,
      lng = -74.006,
      now = new Date(),
      start = Date.UTC(now.getUTCFullYear(), 0, 0),
      N = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - start) / 864e5),
      rad = Math.PI / 180;
    function calc(rise) {
      var lh = lng / 15,
        t = N + ((rise ? 6 : 18) - lh) / 24,
        M = 0.9856 * t - 3.289,
        L = M + 1.916 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 282.634;
      L = (L + 360) % 360;
      var RA = Math.atan(0.91764 * Math.tan(L * rad)) / rad;
      RA = (RA + 360) % 360;
      RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
      var sd = 0.39782 * Math.sin(L * rad),
        cd = Math.cos(Math.asin(sd)),
        ch = (Math.cos(90.833 * rad) - sd * Math.sin(lat * rad)) / (cd * Math.cos(lat * rad));
      if (ch > 1 || ch < -1) return null;
      var Hh = rise ? 360 - Math.acos(ch) / rad : Math.acos(ch) / rad;
      Hh /= 15;
      var T = Hh + RA - 0.06571 * t - 6.622,
        UT = (T - lh + 48) % 24;
      var u = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + UT * 36e5);
      try {
        return new Intl.DateTimeFormat("it-IT", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit" }).format(u);
      } catch (e) {
        return pad(u.getHours()) + ":" + pad(u.getMinutes());
      }
    }
    var r = calc(true),
      s = calc(false);
    box.forEach(function (b) {
      qa("[data-sun]", b).forEach(function (x) {
        x.textContent = attr(x, "data-sun") === "rise" ? r || "--:--" : s || "--:--";
      });
    });
  }
  /* la fase della luna (i licantropi ringraziano) */
  var FASI = ["Luna nuova", "Falce crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Falce calante"];
  function moon() {
    var box = qa("[data-shr-moon]");
    if (!box.length || moon.on) return;
    moon.on = 1;
    var syn = 29.530588853,
      ref = Date.UTC(2000, 0, 6, 18, 14),
      age = (((Date.now() - ref) / 864e5) % syn + syn) % syn,
      f = age / syn,
      idx = Math.round(f * 8) % 8,
      lit = Math.round((1 - Math.cos(f * 2 * Math.PI)) * 50);
    /* il disco: la parte illuminata disegnata con due archi */
    var k = Math.cos(f * 2 * Math.PI),
      wax = f < 0.5,
      rx = Math.abs(k) * 9;
    var path = wax ? "M12 3a9 9 0 0 1 0 18a" + rx + " 9 0 0 " + (k > 0 ? 1 : 0) + " 0-18z" : "M12 3a9 9 0 0 0 0 18a" + rx + " 9 0 0 " + (k > 0 ? 0 : 1) + " 0-18z";
    box.forEach(function (b) {
      qa("[data-moon]", b).forEach(function (x) {
        var k2 = attr(x, "data-moon");
        if (k2 === "n") x.textContent = FASI[idx];
        else if (k2 === "p") x.textContent = lit + "% illuminata";
        else if (k2 === "i") x.innerHTML = '<svg viewBox="0 0 24 24" class="shr-moon" aria-hidden="true"><circle cx="12" cy="12" r="9" class="m-d"/><path class="m-l" d="' + path + '"/></svg>';
      });
      b.classList.toggle("is-full", idx === 4);
    });
  }
  /* il cielo sopra New York (Open-Meteo, senza chiavi), tenuto da parte per 20 minuti */
  var WX = [
    [[0], "Sereno", "sun", "moon"],
    [[1, 2], "Qualche nuvola", "partly", "nightc"],
    [[3], "Coperto", "cloud", "cloud"],
    [[45, 48], "Nebbia sull’Hudson", "fog", "fog"],
    [[51, 53, 55, 56, 57], "Pioviggine", "rain", "rain"],
    [[61, 63, 65, 66, 67, 80, 81, 82], "Pioggia", "rain", "rain"],
    [[71, 73, 75, 77, 85, 86], "Neve", "snow", "snow"],
    [[95, 96, 99], "Temporale", "storm", "storm"],
  ];
  function wxPaint(j) {
    var cu = (j && j.current) || {},
      code = +cu.weather_code,
      day = +cu.is_day === 1,
      w = WX.filter(function (x) {
        return x[0].indexOf(code) >= 0;
      })[0] || [[], "Il cielo di New York", "cloud", "cloud"];
    qa(".shr-wx-t").forEach(function (x) {
      x.textContent = isFinite(cu.temperature_2m) ? Math.round(cu.temperature_2m) + "°" : "--°";
    });
    qa(".shr-wx-d").forEach(function (x) {
      x.textContent = w[1];
    });
    qa(".shr-wx-w").forEach(function (x) {
      x.textContent = isFinite(cu.wind_speed_10m) ? Math.round(cu.wind_speed_10m) + " km/h" : "–";
    });
    qa(".shr-wx-i").forEach(function (x) {
      x.innerHTML = ico(day ? w[2] : w[3]);
    });
  }
  function weather() {
    if (!q("[data-shr-wx]") || weather.on) return;
    weather.on = 1;
    var key = "shr-wx",
      old = null;
    try {
      old = JSON.parse(sessionStorage.getItem(key) || "null");
    } catch (e) {}
    if (old && Date.now() - old.at < 20 * 60000) {
      wxPaint(old.j);
      return;
    }
    fetch("https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01&current=temperature_2m,weather_code,wind_speed_10m,is_day&timezone=America%2FNew_York")
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        wxPaint(j);
        try {
          sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), j: j }));
        } catch (e) {}
      })
      .catch(function () {
        qa(".shr-wx-d").forEach(function (x) {
          x.textContent = "Il cielo non risponde";
        });
      });
  }

  /* ---------- attivita' demoniaca, Accordi e Rinascita: li regola lo staff nel riquadro homepage ---------- */
  var DEMONI = [
    ["", ""],
    ["Quiete", "I sensori tacciono. Quasi."],
    ["Bassa", "Qualche Raum nelle gallerie, niente di più."],
    ["Elevata", "I sensori non smettono di vibrare."],
    ["Alta", "Ronde doppie in tutta la città."],
    ["Critica", "Tutti all’Istituto. Subito."],
  ];
  var FASI_R = [
    ["La Notte Spenta", "21 dicembre 2026: per un’ora ogni runa sulla Terra si spegne"],
    ["Il Ritorno", "All’alba le rune tornano, ma non sono più le stesse"],
    ["Le Rune Nuove", "Nel Libro Grigio compaiono rune che nessuno ha scritto"],
    ["Gli Accordi Riscritti", "Nephilim e Nascosti al tavolo: si riscrive tutto"],
    ["La Rinascita", "Quello che si è svegliato sotto New York ha un nome"],
  ];
  function levels() {
    qa("[data-shr-demon]").forEach(function (b) {
      if (b.getAttribute("data-on")) return;
      b.setAttribute("data-on", "1");
      var n = Math.max(1, Math.min(5, parseInt(attr(b, "data-shr-demon"), 10) || 3)),
        seg = "";
      for (var i = 1; i <= 5; i++) seg += '<i class="' + (i <= n ? "on" : "") + '" style="--i:' + i + '"></i>';
      b.style.setProperty("--lv", n);
      b.classList.add("lv-" + n);
      b.innerHTML = '<span class="shr-al-k">Attività demoniaca</span><span class="shr-al-seg" aria-hidden="true">' + seg + '</span><span class="shr-al-v"><b>' + DEMONI[n][0] + "</b><small>" + DEMONI[n][1] + "</small></span>";
    });
    qa("[data-shr-phase]").forEach(function (b) {
      if (b.getAttribute("data-on")) return;
      b.setAttribute("data-on", "1");
      var n = Math.max(1, Math.min(5, parseInt(attr(b, "data-shr-phase"), 10) || 3)),
        keys = ["lutto", "rinascita", "memoria", "legame", "rinascita"];
      b.style.setProperty("--ph", n);
      b.innerHTML =
        '<ol class="shr-ph-l">' +
        FASI_R.map(function (x, i) {
          return (
            '<li class="' + (i + 1 < n ? "is-past" : i + 1 === n ? "is-now" : "is-next") + '" style="--i:' + i + '"><span class="shr-ph-r">' + R(keys[i]) + "</span><b>" + ["I", "II", "III", "IV", "V"][i] + " &middot; " + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small></li>"
          );
        }).join("") +
        '</ol><span class="shr-ph-bar" aria-hidden="true"><i style="width:' + ((n - 1) / 4) * 100 + '%"></i></span>';
    });
  }

  /* ---------- chi c'e' adesso ---------- */
  function online() {
    var box = q("[data-shr-online]");
    if (!box || box.getAttribute("data-on")) return;
    var us = qa(".stats ol.users > li > a, .stats .users a[href*='MID=']");
    var seen = {},
      list = [];
    us.forEach(function (a) {
      var n = (a.textContent || "").trim();
      if (!n || seen[n] || /snapshot|bot\b/i.test(n)) return;
      seen[n] = 1;
      list.push('<li><a href="' + esc(a.getAttribute("href")) + '"><i aria-hidden="true"></i><span>' + esc(n) + "</span></a></li>");
    });
    var g = q(".stats .online_guests"),
      gn = g ? +((g.textContent || "").match(/\d+/) || [0])[0] : 0;
    if (gn) list.push('<li class="is-none">e ' + gn + (gn === 1 ? " Mondano di passaggio" : " Mondani di passaggio") + ": non vedono niente</li>");
    if (!list.length && !q(".stats")) return;
    box.setAttribute("data-on", "1");
    box.innerHTML = list.length ? list.join("") : '<li class="is-none">Nessuno in ronda, per ora.</li>';
    qa("[data-shr-online-n]").forEach(function (n) {
      n.textContent = Object.keys(seen).length;
    });
  }

  /* ---------- in fondo a ogni pagina: una frase diversa a ogni visita ---------- */
  var FRASI = [
    "Le rune si sono spente una volta. Nessuno ha promesso che non succederà di nuovo.",
    "Il glamour nasconde il mondo. Non nasconde chi lo guarda.",
    "Ogni cicatrice è una runa che qualcuno ha pagato.",
    "A New York c’è sempre qualcuno sveglio. Non sempre è umano.",
    "Una stele, una lama, un giuramento: il resto si impara.",
    "I Nascosti ricordano. Il Conclave, a volte, preferisce di no.",
    "Non tutte le rune nuove sono un dono.",
  ];
  function foot() {
    var q0 = q(".shr-foot q");
    if (!q0 || q0.getAttribute("data-on")) return;
    q0.setAttribute("data-on", "1");
    q0.textContent = FRASI[Math.floor(Math.random() * FRASI.length)];
    var y = q(".shr-foot [data-c=y]");
    if (y) y.textContent = gameYear();
  }
  /* nelle discussioni di gioco il testo diventa racconto */
  function gameTopic() {
    if (B.id !== "topic" && B.id !== "forum") return;
    var m = String(B.className).match(/(^|\s)f(\d+)(\s|$)/),
      ids = C.turnSections || [];
    if (m && ids.indexOf(m[2]) >= 0) H.classList.add(B.id === "topic" ? "ex-game-topic" : "shr-game-sec");
  }
  function decorate() {
    gameTopic();
    themeNames();
    foot();
    band();
    portal();
    fireBtn();
    seals();
    icons();
  }

  /* =====================================================================
     HOMEPAGE
     ===================================================================== */
  var castP = null;
  function cast() {
    if (castP) return castP;
    if (window.OLF_PG) {
      castP = window.OLF_PG.all()
        .then(function (l) {
          return (l || []).filter(function (c) {
            return c && c.nome;
          });
        })
        .catch(function () {
          return [];
        });
      return castP;
    }
    return Promise.resolve([]);
  }
  function vOf(c) {
    return (window.NR && window.NR.villageOf && window.NR.villageOf(c)) || (window.NR && window.NR.NONE) || {};
  }
  function raceOf(c) {
    var r = window.shrRace ? window.shrRace(c) : null;
    if (r) return r.k;
    var v = vOf(c);
    return v.sp || "altro";
  }
  /* ---------- il censimento: quanti personaggi per popolo ---------- */
  function census() {
    var box = q("[data-shr-census]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var P = window.SHR_POPOLI || [],
      G = window.OLF_GODS || [],
      GL = window.OLF_GLYPH || function () {
        return "";
      };
    function glyphFor(k) {
      var g = G.filter(function (x) {
        return x.sp === k;
      })[0];
      return g ? GL(g) : "";
    }
    box.innerHTML = P.map(function (p) {
      return '<div class="shr-cn" data-k="' + p[0] + '" style="--vc:' + p[3] + '"><span class="shr-cn-b">' + glyphFor(p[0]) + "</span><b>" + esc(p[1]) + '</b><em data-n="0">0</em><small>' + esc(p[2]) + '</small><i class="shr-cn-bar"><u></u></i></div>';
    }).join("");
    cast().then(function (list) {
      var n = {},
        tot = 0;
      list.forEach(function (c) {
        if (!(c.sheet && c.sheet.ok)) return;
        var k = raceOf(c);
        n[k] = (n[k] || 0) + 1;
        tot++;
      });
      qa(".shr-cn", box).forEach(function (el) {
        var k = attr(el, "data-k"),
          e = q("em", el),
          x = n[k] || 0;
        e.textContent = x;
        e.setAttribute("data-n", x);
        el.classList.toggle("is-zero", !x);
        el.style.setProperty("--p", tot ? Math.round((x / tot) * 100) + "%" : "0%");
      });
      qa("[data-shr-total]").forEach(function (t) {
        t.textContent = tot;
      });
    });
  }
  /* ---------- ultimi arrivi ---------- */
  function arrivals() {
    var box = q("[data-shr-new]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    cast().then(function (list) {
      var last = list
        .slice()
        .sort(function (a, b) {
          return +((b.sheet && b.sheet.t) || 0) - +((a.sheet && a.sheet.t) || 0);
        })
        .slice(0, 5);
      if (!last.length) return;
      box.innerHTML = last
        .map(function (c) {
          var v = vOf(c),
            r = window.shrRace ? window.shrRace(c) : null;
          return (
            '<li><a href="' + esc((c.sheet && c.sheet.href) || "/?act=Profile&MID=" + c.mid) + '" style="--vc:' + esc(v.c || "#D4253F") + '">' +
            '<span class="shr-na-pic">' + (/^https?:/.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") + "</span>" +
            '<span class="shr-na-t"><b>' + esc(c.nome) + "</b><small>" + esc([r ? r.n : "", c.casata].filter(Boolean).join(" · ") || v.name || "") + "</small></span>" +
            (c.sheet && !c.sheet.ok ? '<em class="is-rev">in revisione</em>' : "<em>" + esc(v.name || "registrato") + "</em>") +
            "</a></li>"
          );
        })
        .join("");
    });
  }

  /* ---------- la mappa delle Ombre: New York, i quartieri, i luoghi nascosti ---------- */
  var DIST = [
    { f: "65123455", id: "nord", n: "Queens e Bronx", k: "Il territorio dei branchi", c: "#D58C3E", x: 63.8, y: 38.1, z: 1.45,
      d: "Officine, linee sopraelevate, parchi immensi e cimiteri ancora più grandi. Nelle notti di luna piena comandano i branchi, e chi entra senza chiedere esce zoppicando.",
      p: ["Il deposito della linea 7", "Flushing Meadows", "Il cimitero di Woodlawn"], ctl: "I branchi di New York", r: 3,
      path: "M644.3 273.9l-3 16.9l3 1.2l2.6 6l16.2 3.4l11 -0.4l3.8 -1.9l-1.2 -6l-4.1 -5.7l-3.4 0.8l0 -3.4l-5.3 -3.8l-8.7 -1.9l-6 -6zM630.3 264.1l-2.2 1.5l-0.8 3l0.8 2.2l1.9 0l2.6 -3.4l0 -1.1zM818.2 133.5l-3 2.3l-1.5 5.3l5.2 9.4l-3.4 10.6l4.2 6l-0.4 3l2.7 2.3l1.1 3.4l2.2 1.9l1.2 4.5l1.9 1.9l1.5 0l3.4 -4.5l-0.4 -6.8l-3 -4.2l0 -1.9l1.9 -2.2l0.3 -2.3l-3 -7.2l-0.4 -3.4l-2.6 -0.7l-3 -3.8l-2.3 -5.3l-1.1 -7.5zM850.2 130.1l-1.8 1.2l-0.4 16.9l2.6 5.7l-0.7 6.4l4.9 4.9l1.9 0l-0.4 -2.6l-2.3 -2.7l1.1 -14.3l1.9 -2.6l3.1 -0.4l0.3 -1.5l-7.9 -9.8zM606.9 5.3l-3.4 18.8l-3.7 9.5l-7.2 29.4l-7.5 24.1l2.6 0.4l6 6l14.4 4.6l3 4.1l0 9.1l-4.2 9.4l-13.2 18.1l-3.4 7.6l-8.6 13.5l-12.1 29.5l2.3 27.9l0.3 30.2l1.5 4.9l6.1 10.1l2.2 1.6l6.8 0.3l11.4 11.3l6.4 0.8l3.4 -1.9l7.1 -9l2.7 -6.5l1.1 -1.1l3.8 -0.7l0.3 -1.5l2.3 -1.6l16.6 0l2.6 1.6l6.1 9l4.5 -1.9l6.8 0l4.1 0.8l3.1 2.2l0 1.5l3.7 -0.3l2.3 -2.3l5.3 -10.9l-6.1 -15.1l-12 -5.7l-4.2 -4.5l1.5 -1.9l4.6 3.8l10.9 4.1l6.8 9.8l8.7 0.8l1.5 -1.1l4.5 0l1.5 5.2l-0.7 5.3l3.7 8.3l15.5 -3l-1.1 -8.7l-3.8 -2.2l0 -2.7l2.6 -6l1.9 0.7l0.8 3.4l1.9 0.4l0 -2.3l2.2 -3.3l0.8 -5.7l3.4 -2.3l0.7 -4.5l2.7 -3l-2.3 -11l0.8 -3l5.2 8.7l-2.6 9.4l-0.4 15.9l4.2 10.9l9.4 1.5l2.3 -12.4l9 -0.4l6.4 -3.8l9.5 -2.2l11.3 2.2l9.4 9.5l4.5 -0.4l6.8 5.6l4.2 0.8l4.9 4.1l3 0.4l1.5 -3l-0.4 -2.3l-12 -7.5l-7.2 -1.1l-4.9 -5.3l-1.5 -3.8l0.4 -1.9l3 2.3l0.7 2.6l1.5 0l5.3 -5.6l2.3 -0.8l0 -1.5l-6.8 -4.1l-3.4 0l-4.2 -4.6l-2.2 -11.7l-1.9 -0.7l-6.4 3.4l-1.9 0.4l-1.1 -0.8l0 -4.9l1.5 -3.4l-4.2 -7.9l-1.5 -16.6l2.3 -0.8l0.4 -1.9l-1.6 -5.6l-2.6 -3l1.1 -1.2l3.1 0.4l0.3 -2.6l-3 -4.2l0.8 -8.7l-2.7 -2.6l0.8 -5.6l-3.8 -5.7l0.8 -1.9l5.6 -2.6l0 -5.3l-4.5 0l-4.2 -6.4l-0.3 -9.1l-3.8 -3.8l-2.6 -12l5.6 -18.1l-0.4 -6.8l2.7 -0.8l0.7 3l-1.5 14l-2.2 2.3l-0.4 5.6l0.7 2.7l-1.5 2.2l0.4 5.7l5.3 4.1l1.1 0l2.3 -3.4l1.9 0.4l1.1 4.2l-3 5.2l0 2.3l2.2 0l0.8 1.9l2.6 -0.4l3.1 1.9l6 8.7l1.1 0l1.2 -3.4l3.7 -0.4l-1.1 14.3l1.5 0.4l0 4.2l5.7 5.6l1.1 3l1.5 0.4l0.8 -2.2l3 -3.1l-1.5 -7.1l4.1 -4.9l2.7 -1.5l1.1 -5.3l3.8 -4.2l1.9 -15.8l8.2 -3.4l3.8 -3l0.4 -4.2l-2.3 -1.1l-3 0l-1.1 -1.1l3.8 -8.3l-0.8 -3.8l-1.5 -1.5l-6 0l0 -3.4l-2.3 0l-1.5 2.3l-3.4 1.8l-1.1 2.3l1.1 4.1l-2.3 7.6l-4.1 1.5l-7.2 14.7l-1.5 1.1l-1.1 -0.7l-0.4 -2.6l-3 -0.4l0 -3.8l3.4 -1.1l1.1 -3.4l2.6 -3l0 -2.3l3.8 -3.4l2.7 -0.8l0.3 -4.1l2.3 -4.9l-0.4 -3.8l1.9 -0.7l2.3 -6.1l-51.3 -16.6l-0.4 1.9l-1.5 0.4l-24.9 -9.4l-2.7 -7.2l0.4 -6.4l-1.9 -3l-1.5 -6.1l-5.6 -0.3l-1.2 -3.1l-7.5 -3.7l-2.3 1.1l-3.4 -2.3l1.9 -5.2l-1.9 0l-3 3.7l0.8 2.7l-4.6 3.7l-0.7 5.7l-3.8 3l-0.7 2.3l-2.7 0zM727.3 739l-2.7 4.9l0.8 2.2l6 0.4l1.2 -2.3l2.6 -1.5l1.1 0.8l-0.7 4.5l1.5 4.9l3.8 0.8l6 -0.8l0 -2.6l1.9 -3.4l0 -1.9l-1.9 -2.3l-4.5 -1.5l-3.1 -4.5l-4.5 -0.8zM784.2 715.2l-1.5 0l-6 3.8l0.7 6l4.2 6l2.3 0l1.8 -1.8l0.4 -6.5l-1.5 -1.8zM790.6 708l-3 1.9l0 2.3l3 -1.9zM755.2 705l0.4 3.8l-1.2 4.9l1.9 0.4l2.3 -0.8l0.4 -1.5l-1.2 -2.6l0 -3.4zM747.6 705l-1.5 0.8l-4.5 6l0.4 4.2l9.4 -1.9l-0.7 -5.7zM797.1 706.5l-1.6 3.4l1.6 7.6l11.7 1.1l4.9 -3.4l-0.8 -6l-3 -3.8l-4.2 -1.9l-4.5 0zM911.4 720.1l-8.7 -9.8l-0.4 -3l-3.8 -7.6l-2.6 0.4l-2.7 -1.1l-10.9 5.3l-1.9 -1.9l-7.5 -0.8l-1.2 -1.5l-4.9 -0.4l-1.8 -3.7l-2.7 -1.2l-11.3 0.4l-1.5 1.5l0.7 4.2l2.3 0l5.3 4.5l-1.1 1.5l0 5.7l-1.6 4.5l1.2 4.5l0 7.2l3 1.5l-0.4 1.9l-3.8 -0.8l-3.7 0.8l-2.7 -2.7l-1.1 -5.6l-1.9 0.4l-4.5 7.5l-3.4 1.1l-2.6 -3.4l3 -3.4l3 -0.3l4.9 -5.3l1.5 -7.6l2.3 -2.2l-0.8 -3.8l-2.2 -3l-7.2 0l-2.3 2.2l-1.1 4.2l-4.9 4.1l1.5 4.2l-10.6 14.3l0 6.1l-2.2 0.3l-1.5 -3l2.6 -7.9l4.1 -3.8l2.3 -4.5l-0.7 -1.5l-1.2 0l-9.8 9l-9 1.6l-10.2 -0.4l-1.9 2.6l1.1 5.7l-1.9 0.4l-2.2 -1.2l-3 4.6l-2.7 1.1l-0.7 3.4l-4.6 1.9l-12 9.4l-1.5 0.4l-2.7 -1.2l-9.8 3.4l-0.4 2.7l-13.9 5.3l-4.9 0l-1.5 1.5l-11 0l-3.4 -1.2l-5.3 0l-17.3 12.9l-30.2 19.2l-6.8 0l-2.2 1.1l-4.2 -1.1l-5.3 1.5l-6.4 -1.1l-4.9 4.1l-1.9 3.4l-4.1 1.5l-1.1 1.9l-4.6 -0.4l-4.1 1.5l-5.7 -1.1l-4.1 -3.4l-3.8 0l-9.1 6.1l-4.1 1.1l-8.7 0l-2.6 1.9l-16.2 4.1l-4.6 4.9l0 11l1.5 5.6l43.4 -13.2l13.6 -1.5l6 -2.3l1.9 0l1.2 1.6l49.7 -17.4l10.2 -4.5l0.8 -2.3l5.3 0.4l41.1 -21.9l54.7 -19.6l32 -6.4l3.1 -2.7l19.2 -4.9l7.2 -0.3l13.5 1.1l17.8 -1.1l4.5 -4.2l9.4 -4.9l12.9 0.8zM776.3 695.2l0 1.1l2.7 1.9l0.7 -3l-0.4 -1.1zM820.4 670.7l-4.5 0.7l-2.6 1.6l-0.8 3.7l-3.4 5.3l-0.3 2.6l-4.6 6.5l-0.7 4.1l-2.7 3.8l0 1.5l9.1 0.7l6.4 5.3l1.1 4.6l7.9 -7.6l5.7 -2.6l7.2 -6.8l-0.4 -1.9l-4.9 -3.8l-0.4 -2.6l-3 -3l0.4 -2.3l-2.3 -1.1l0.4 -2.7l-3.8 -3.4l-3 -0.7zM805.7 662.8l-2.6 0.3l-9.8 6.1l-2.7 3.8l0.4 5.2l3.4 7.6l-0.4 2.2l1.9 1.9l0 5.7l3 -0.4l2.7 -6.8l0 -6l2.2 -0.4l0.8 -5.7l3.8 -4.9l3 -1.5l0 -1.1l-2.6 0.4l-0.8 -0.8l1.9 -3zM774.8 654.1l-0.8 4.5l2.3 4.9l0.4 4.9l2.6 2.7l0.4 5.6l2.6 5.7l1.6 0.7l-1.6 -7.9l1.9 -7.5l-3.4 -9.1l-3.7 -4.1zM762.7 637.1l-1.5 0l0 5.7l-4.9 2.6l-1.1 0l-6 -5.6l-3.1 -0.4l2.3 14.3l-3.4 9.8l0.4 2.7l-1.9 1.8l0 3.8l-2.6 2.7l-1.2 6.8l1.2 6l-4.2 0.4l-1.5 2.2l4.9 4.9l-0.8 1.9l1.6 3.8l1.5 0l2.2 -2.3l0.4 -4.1l1.5 -0.8l4.5 -0.4l1.5 2.3l3.4 1.9l3.4 -0.8l5.7 11l3 1.9l-4.1 4.9l0.7 7.9l-2.2 3l-0.4 2.3l-3.4 0.3l-8.3 4.2l-2.7 0l-2.6 2.3l0 4.1l5.3 1.5l3.8 -0.7l7.5 0.3l7.9 -5.6l1.5 -1.9l2.7 -9.1l0.3 -6.7l5.3 -4.9l-0.3 -4.2l-1.9 -0.8l-4.9 -18.8l0 -1.1l5.6 -4.9l0 -2.7l-2.6 -1.9l-3 1.5l-1.9 -1.5l-0.4 -3l4.9 -0.4l0 -1.5l-2.6 -3.4l0.7 -4.9l-1.9 -4.1l-4.5 -2.7l0 -4.1l1.9 -3.4l-4.2 -5.7zM568.1 318.4l-6.8 10.2l0.8 3.7l4.9 2.3l-0.4 2.3l-2.3 3l-5.6 3.4l-3.1 3l-12.4 20.4l-14 18.8l-7.5 13.6l-1.5 15.1l9.8 -4.9l8.3 0l17.3 7.9l4.6 9.8l3.7 3.4l14.4 4.9l2.6 3.4l3 8.7l3 4.9l0.4 4.5l1.9 1.9l-1.9 4.9l0.8 2.6l3 2.7l0.8 4.5l1.5 1.9l-1.2 3l15.9 12.1l-0.4 3.4l3.4 3l-1.1 3l11.3 8.7l-1.5 4.1l6.8 5.3l1.5 10.2l6.8 9.4l1.1 0l2.6 -4.1l3 2.6l1.6 0l1.8 -1.5l2.7 0.4l3.4 -4.5l5.3 -2.7l7.9 -8.3l9.8 -7.1l7.2 -1.5l2.2 0.7l4.5 28.3l3.8 0.4l1.1 6.8l2.7 0.7l2.6 16.6l5.3 0l3.4 15.9l-0.8 2.2l-3.7 1.2l0.7 7.1l-3.7 0.8l-4.9 2.6l-0.4 1.9l3.4 5.3l2.2 0l3.4 4.9l2.3 0.4l2.6 5.2l3.4 0l4.6 -1.8l1.5 0.3l0 1.5l-4.2 6.5l0.4 4.5l3.4 3.4l12.4 -1.9l3.4 0.7l7.2 -0.7l-1.5 -8.3l2.6 -0.8l1.9 1.9l6.8 -0.4l-0.4 -5.2l2.7 0.3l4.1 4.2l1.2 0l1.1 -1.5l7.1 0l50.6 30.2l3.8 4.1l2.2 0l4.2 4.9l3 0.8l2.3 2.6l17.7 9.1l3 4.5l-2.3 10.6l-5.2 6l0 1.5l1.1 1.5l9.4 1.5l3.4 -0.4l3 -3.4l-1.1 -8.3l-4.1 -1.8l3.4 -4.2l-0.4 -6.8l2.2 -1.5l3.4 -4.9l13.6 -7.9l14 -5.3l0.7 -7.5l3 -0.8l8 -6.4l-0.8 -2.6l1.1 -2.7l0.8 -9.4l5.3 -1.5l5.6 -3.8l8.3 -1.1l9.5 -5.3l-1.2 -4.2l0 -6.4l-4.9 -10.9l0 -1.9l1.5 -0.8l0.4 -1.8l-1.5 -2.7l1.1 -21.5l3.1 -7.5l-0.8 -71.3l-7.2 -29.1l6.8 -4.1l19.6 -6.8l6.8 -0.4l6.1 -2.2l13.5 -25.7l-3 -30.2l-85.6 -70.1l-3 1.5l-4.5 9.8l0 4.5l2.6 7.6l-3.8 2.6l2.3 11.3l-1.9 0.4l-5.3 -2.3l-10.2 -12.4l-5.2 -14.7l-11.7 -15.9l1.5 -1.9l4.5 -0.7l0 -2.7l-2.6 -4.1l-4.2 -10.6l-4.9 -3.4l-4.5 0.4l-3.4 2.3l0 1.1l2.2 1.5l0 3.4l-1.1 3.4l-1.9 1.9l-18.1 0.4l-4.5 -3.4l0.7 -6.4l-3.7 -2.3l-10.6 -2.3l-3 1.2l-4.5 -1.5l-3.4 0.7l-3 -2.6l-4.2 0.7l-9.4 -7.1l-2.3 -0.8l-3.8 3l-3 4.5l-4.1 0l-1.2 1.6l-3.4 0.3l2.3 3.8l-0.7 5.3l-4.9 3l-1.6 2.3l0 2.2l-2.2 1.5l-5.7 -1.5l-1.1 -1.1l-0.8 -2.3l1.2 -1.9l-1.9 -9.8l-1.9 -2.2l-3.4 1.1l-1.1 4.5l-2.3 0l-0.4 -1.1l-7.1 1.5l-0.4 2.7l-4.2 0l-4.1 -3.1l-2.3 1.2l0 3.4l1.2 3.4l-1.2 1.8l2.3 0.8l-0.8 3.8l-2.6 2.6l-2.3 0l-2.6 2.3l-2.7 0.7l-0.3 1.2l1.5 1.1l0 2.3l3.4 1.5l0.3 1.5l9.9 0.3l0.7 8.3l2.7 1.6l0 2.6l-1.9 4.9l0.3 3l-1.8 1.5l0.7 7.2l2.7 4.9l4.5 3l7.5 0.8l-0.4 1.5l-9.8 10.5l-6 1.9l-9.8 -1.9l-8.3 -7.9l-4.9 -7.5l0.4 -1.5l11.3 -1.2l3 1.2l-0.4 -1.5l-4.9 -2.7l3 -4.9l0 -1.9l-28.3 -18.8l-5.2 -0.4l-16.3 2.6l1.9 12.9l-8.6 1.1l-1.9 1.5l-1.9 0l0.4 -4.9l-2.3 -0.8l0 -2.2l1.9 -3.8l-8.7 -7.5l0.4 -2.3l-2.7 -1.9l3.4 -3.8l0 -1.1l-1.5 -2.3l-2.2 -0.3l-8 -6.4l-2.2 1.1l0 2.2l-1.5 1.2l-4.2 -4.5l-0.4 -1.9l-5.6 -1.5l-9.1 7.9l-11.3 14.3l-13.6 11l-3 -0.4l-1.1 -3z" },
    { f: "65123454", id: "brooklyn", n: "Brooklyn", k: "Oltre il ponte", c: "#9A6BFF", x: 55.2, y: 63.9, z: 2,
      d: "Loft di stregoni a Williamsburg, magazzini a Red Hook, tetti affacciati sul ponte. Qui i Nascosti pagano l’affitto come tutti, e la magia si compra a ore.",
      p: ["I loft di Williamsburg", "I moli di Red Hook", "Sotto il ponte di Brooklyn"], ctl: "Il Sommo Stregone di Brooklyn", r: 3,
      path: "M682.8 745.4l-3.8 3.8l1.5 8.6l4.5 0.4l-3.7 6.4l2.2 9.8l1.5 0.4l2.3 -1.5l6.8 -11.3l0.4 -7.2l-3.1 -5.6zM692.2 726.5l1.5 2.7l10.2 8.6l9 -3l1.2 -3.8l-0.4 -2.2l-15.9 -6.4zM680.1 696.7l0 6.1l2.3 2.6l-0.4 2.6l1.9 0.8l0 -3l-2.3 -4.2l0.4 -4.1zM705.4 691.8l1.5 4.9l-3.4 3l-0.7 5.7l3.7 4.1l0 4.9l4.2 0.4l7.1 -9l0.4 -10.2l-0.4 -0.8l-3.7 0l-1.5 1.5l1.1 2.7l-0.8 0.7l-3.7 0l0 -6.4zM729.2 688l-4.6 1.6l-1.1 6.4l-2.3 3.7l0.8 8.7l-3.4 1.9l-1.9 2.3l0 1.5l6.4 6l10.2 -4.5l3.4 -17.8l-3.8 0.8l-6.4 -3.8l0.8 -4.1l2.2 -0.4zM687.3 664.3l-14.7 9.8l-4.6 16.6l12.5 -3l8.7 -4.2l1.5 -14.7zM720.9 661.3l-1.9 0l-2.3 2.6l-6 -0.4l-0.4 1.9l-5.3 -1.5l-5.6 7.5l-2.3 -1.8l-3.4 0l0 5.6l3 -0.4l0.4 3.8l-0.8 6l-3.7 0.8l0.3 2.3l4.9 0.7l5.7 -4.1l16.2 -7.2l4.9 0l2.7 -1.5l0.3 -1.1l-2.2 -4.6l-2.7 -1.9l-4.1 0zM740.9 652.2l-2.7 -0.4l-6 2.3l-4.2 3.8l-0.4 1.9l4.6 9.8l1.1 0l7.2 -12.9zM728 642l-5.6 -3l-1.5 0l-15.1 10.2l-1.9 8.3l16.6 0.7l1.1 -3.7l4.2 -3zM538.3 409.7l-8.3 0l-10.2 5.2l0 9.5l1.9 5.6l0 11.7l-3.4 4.5l-3.8 9.5l-3.4 4.5l-4.5 15.1l0 5.3l-1.1 0.4l-2.7 -3.1l-1.1 0l-8.3 6.8l-4.5 1.9l-18.5 0.4l-3 -0.8l-6.1 6.4l-12.4 29.8l-27.5 22.7l-0.4 7.9l3.4 6.4l9 6.4l2.7 3.4l-2.7 7.9l-6.4 0.8l-1.5 -12.8l-2.6 -0.8l1.1 12.5l3 3.4l7.9 -0.8l10.6 -14l1.5 0.4l-1.1 7.6l1.5 0l5.3 -3.4l4.5 0.4l3 2.6l-2.3 2.3l-4.1 -1.2l-2.6 1.5l4.9 4.6l-1.6 3.4l-1.5 0l-5.2 -4.2l-1.6 0l0 1.5l2.3 3.8l-3 1.5l-5.3 -4.2l-1.5 0l-7.5 5.7l1.1 1.9l-4.9 4.1l-3.4 -1.1l-9.8 10.6l-1.1 2.6l3.3 3l0 1.2l-1.5 1.5l-2.2 0l-1.9 2.2l0.7 3l-1.1 1.6l-2.3 0.7l-4.5 -1.9l-2.6 3l1.9 3.1l-1.9 3l-1.5 0.4l-2.3 -1.2l-5.6 7.2l0.7 3l-2.3 4.2l-7.5 21.1l-0.8 5.3l0.8 15.4l5.7 20.4l5.6 6l-0.7 4.9l3 -1.1l8.3 6l15.1 2.3l4.5 3l6.8 0.4l17.3 11.7l2.7 3.8l2.6 -0.4l1.1 1.1l3.4 0.4l0.4 1.9l-3.4 3.8l0.8 0.7l3.7 -0.7l0.8 1.1l-2.3 2.3l0.8 4.9l-4.2 2.6l-0.3 5.3l8.3 3.4l7.1 -0.8l2.3 0.8l-1.5 3.7l4.1 2.3l0 1.5l-2.6 2.7l-17 -3.8l-5.3 0.4l-1.5 -1.5l-2.2 -0.4l-2.7 2.2l-5.3 1.2l-4.9 4.1l1.6 8.3l1.5 2.3l6.8 1.1l9.8 5.3l20.3 0.7l52.5 -9.4l10.9 0l29 -3.4l2.3 -1.1l4.9 0.4l1.5 -0.4l0 -13.6l3 -2.6l3.8 -1.5l2.7 0l21.1 7.1l0.4 -2.2l4.5 1.5l1.5 -0.8l0.4 -2.2l-3.8 -4.9l0 -3.1l1.1 -1.1l2.3 1.9l1.5 0l2.3 -2.3l5.6 -1.5l3 0.4l4.9 -2.6l1.9 0l1.9 6l4.2 6l0.3 4.9l-4.5 1.5l-7.2 -6l-1.8 0.8l-0.4 1.8l4.5 2.3l10.2 9.1l31.7 -8.7l2.6 -5.3l0 -2.6l-15.8 -46.4l-19.6 1.1l-4.6 -0.8l0 -2.6l12.1 -8.7l5.7 0.8l1.1 -1.2l-0.4 -2.2l-14.3 -23.4l-1.1 -4.2l3.7 -0.7l6.8 1.5l3 -2.6l0 -5.3l3.8 -1.9l5.7 -6.4l2.2 0l-0.3 -2.3l7.9 -10.2l1.5 1.2l0 1.1l1.1 0l0.4 -3.8l1.1 -1.5l5.3 1.5l7.2 -5.6l0.3 -2.7l-7.1 -12.8l0.4 -1.5l2.6 0l1.9 1.5l9.8 -2.6l1.1 2.6l8.3 -1.9l-0.4 -7.9l1.9 -4.5l-4.9 -6.4l-4.5 -3.1l1.5 -3.7l-1.9 -3.4l6.1 -3.8l3.4 -0.4l-0.8 -7.1l4.5 -1.9l-3.4 -17.4l-5.3 0l-2.6 -16.6l-2.6 -0.7l-1.2 -6.8l-2.6 0.4l-1.1 -0.8l-4.9 -28.7l-8.7 1.5l-9.8 7.2l-7.9 8.3l-5.3 2.6l-3.4 4.6l-2.7 -0.4l-3 1.9l-3.4 -3l-3.4 4.5l-7.5 -10.2l-1.5 -10.2l-6.8 -5.3l1.5 -4.1l-11.3 -8.7l0.7 -3.4l-3.4 -3l0.8 -3l-15.8 -12.1l0.7 -3.8l-1.1 -1.1l-0.8 -4.5l-3 -2.7l-0.8 -2.6l1.9 -4.9l-1.9 -1.9l-0.3 -4.5l-3 -4.9l-4.2 -10.2l-1.9 -2.3l-7.5 -1.5l-7.2 -3.4l-3 -3l-4.2 -9.4z" },
    { f: "65123453", id: "manhattan", n: "Manhattan", k: "Il cuore che non dorme", c: "#D4253F", x: 48.4, y: 40.8, z: 2,
      d: "Times Square, Central Park, i grattacieli di Midtown, le gallerie di Chelsea. La folla è il nascondiglio preferito dei demoni: in otto milioni, nessuno guarda in alto.",
      p: ["Times Square", "Central Park di notte", "Il Lethe, club senza insegna"], ctl: "Nessuno, e tutti", r: 4,
      path: "M371.9 521.3l3.1 4.9l3 0.4l1.1 -0.8l-2.3 -4.1l-2.2 -1.1zM428.9 514.9l-3 -1.1l-8.3 0.7l-1.2 3.8l-8.3 8.7l-1.1 2.6l0 3.8l2.7 2.2l3 0l10.5 -7.9l5.7 -1.1l3 -4.5l0 -3.1zM383.6 497.9l-6 6.1l3 3.4l1.5 0l2.7 -3.4l2.6 0l0.4 -3.1zM557.5 329.7l-1.1 0l-6 5.3l-1.9 5.6l-3.8 4.2l-20.4 30.5l-2.2 6.4l1.1 0l4.1 -3.7l19.3 -26.1l10.2 -15.4l1.1 -4.5zM588.1 264.4l-5.3 0.4l-2.3 6.8l0.4 7.9l-3.8 7.2l-6.4 7.2l-5.3 9.4l0 3.4l1.2 1.1l7.5 1.9l4.2 2.6l2.2 0l8.3 -5.2l4.6 -13.2l9 -9.1l-2.2 -8.7zM586.9 92l-5.6 -0.3l-3.8 1.8l-4.5 6.8l-1.9 8l0.8 3.4l-2.3 3.4l-0.8 3.3l-18.4 31.4l-4.6 4.1l1.5 12.8l-6.4 21.2l-9.4 22.6l-6.4 8.7l-2.3 -0.4l-5.6 7.5l0.7 3l-44.5 83.8l-1.5 2.3l-3.8 0l-0.4 1.5l1.2 1.5l-4.9 7.5l0 1.1l1.5 0.8l-1.5 2.3l-3.8 -1.2l-4.1 7.2l0 1.1l2.2 1.2l0.8 1.8l-0.8 0.8l-2.6 -1.1l-2.3 0.7l-7.5 15.1l0 1.5l3 1.9l-1.1 1.5l-3.4 -0.7l-4.9 6l0.7 3.8l2.3 1.1l-1.5 3.8l-3.8 0l-2.3 6.8l2.3 1.5l-1.5 4.9l-2.3 0.7l-2.6 15.5l2.6 1.1l0.8 4.9l2.2 1.2l-0.3 2.6l-5.3 0l-0.8 7.6l5.3 0.7l-0.7 4.5l-4.6 -0.7l-0.4 4.9l5.3 1.9l-0.3 6.8l-0.8 1.1l-6.4 -0.8l-7.2 48.3l3.8 0.4l0.4 5.3l4.1 3.4l3.8 0l2.3 -1.2l3 3.1l0.7 -0.4l-0.7 -3.4l2.6 -1.5l2.3 1.9l1.5 0l9.8 -9.8l-1.9 -3.4l6.4 -4.9l11.7 -1.6l0.8 2.3l17.7 -2.6l0.4 -1.5l6.4 -2.7l5.6 -14.7l3.4 -20.7l0 -5.7l-4.5 -4.9l0.4 -8.3l1.9 -0.4l1.1 -16.2l7.2 -13.6l11.7 -17.7l31.7 -43.8l0 -5.2l-2.7 -6.8l0.8 -4.9l8.3 -8.3l5.2 -11.7l11 -10.6l-0.8 -13.9l-7.5 -14l-0.8 -3l0.8 -21.5l-2.3 -35.9l2.3 -7.5l13.9 -30.9l8.7 -15.1l12.5 -17.4l3.7 -10.2l0 -5.2l-1.5 -1.9l-15.1 -4.9z" },
    { f: "65123452", id: "istituto", n: "L’Istituto", k: "Upper West Side · sotto il glamour", c: "#F0CD96", x: 50, y: 32.5, z: 2.6, hq: 1,
      d: "Una chiesa sconsacrata con le finestre murate e un cartello di demolizione che nessuno firma mai. Dentro: la biblioteca, la sala d’addestramento, l’armeria, l’infermeria e un ascensore di ferro battuto che sale fino al tetto.",
      p: ["La biblioteca", "La sala d’addestramento", "La serra sul tetto"], ctl: "Il Conclave", r: 1 },
    { f: "65123456", id: "mercato", n: "Il Mercato delle Ombre", k: "Canal Street · dopo il tramonto", c: "#62B482", x: 46.5, y: 50.9, z: 2.8, pin: 1,
      d: "Quando chiudono i negozi di Canal Street, i vicoli si riempiono di bancarelle che i Mondani non vedono: pozioni, armi, lettere d’amore incantate e segreti venduti a peso.",
      p: ["Il banco della veggente", "L’armaiolo senza nome", "La fontana dei desideri"], ctl: "Le Fate e i mercanti", r: 2 },
    { f: "65123457", id: "sotto", n: "Sotto la città", k: "Gallerie e stazioni dimenticate", c: "#86B6DC", x: 43.9, y: 56.7, z: 2.8, pin: 1,
      d: "La stazione di City Hall chiusa da ottant’anni, le gallerie del treno, i bacini del porto. Le linee di potere corrono sotto l’asfalto, e da un anno qualcosa le segue.",
      p: ["La stazione di City Hall", "La galleria 9", "I bacini del porto"], ctl: "Nessuno sa chi", r: 5 },
  ];
  /* il disegno: i cinque quartieri ricalcati dalla carta, strade, parchi, ponti e linee di potere */
  var MAPX = {"land": "M883.4 767.3l0.4 1.1l2.3 0l17 -4.2l16.6 0l4.5 1.2l12.4 -0.4l11 1.9l23 1.5l4.9 1.1l24.1 0l0 -13.9l-21.1 1.1l-16.6 -0.4l-25.6 -2.2l-22.3 -3.4l-10.6 -0.4l-4.1 6.4l-5.7 0.4zM948.3 110.1l-4.1 3.1l-3 4.9l-6.1 2.2l-8.3 -2.6l-4.5 0.4l6.4 21.8l0 4.6l-8.7 9.4l-10.9 1.5l-1.1 1.9l13.5 13.6l3.4 5.6l0 12.5l1.2 3l1.9 1.9l0.7 0l-1.1 -11.3l1.5 -1.9l11.7 3.8l4.9 -1.2l3.4 -1.9l3.7 -0.3l2.3 1.8l3.4 9.1l3 0.8l6.8 -5.7l-2.6 -5.3l0 -1.1l1.9 -0.8l8.6 8.7l-0.3 3.4l-3.4 3.8l-5.7 13.2l3.4 16.2l1.1 8.7l-0.3 4.1l-2.7 0.8l-3 -2.7l-2.3 1.2l-1.9 3.7l-4.1 16.3l-1.1 9.8l4.1 2.6l-1.5 4.9l1.9 3l0 2.3l-2.3 0.4l-2.2 -1.9l-4.2 -9.1l-4.1 -15.4l0 -9.8l-5.3 -18.5l-9.8 -10.2l-7.6 -0.4l-2.2 -2.3l-2.7 -5.2l-7.1 0l-6.4 -4.2l-6.1 -7.9l-10.9 -4.2l-4.6 -9l-1.5 0.7l-1.8 5.7l-4.2 3.8l-1.9 3.4l0.8 2.2l5.6 7.6l2.3 5.6l0.4 6.1l-1.9 6.8l-3.4 4.1l-7.2 1.9l-4.5 2.6l-5.3 6.1l0 4.9l3.4 5.6l0.4 3.1l8.7 12l5.6 2.3l0.8 1.1l4.1 32.5l9.8 9.8l0.4 3l79.6 65.6l3 30.2l-14.3 26.4l-5.7 1.9l-6.8 0.4l-19.6 6.8l-6.4 3.7l7.2 29.1l0.7 71.3l-3 7.5l-1.1 21.5l1.5 2.7l-0.4 1.8l-1.5 0.8l0 1.9l4.9 10.9l0 6.4l1.1 4.2l-9.8 5.6l-8.3 1.2l-3.7 1.9l-0.8 1.5l22.3 -2.7l1.1 1.2l0 1.8l-25.3 8.7l-1.1 2.7l2.6 5.6l-0.7 1.5l-3.8 0.4l-2.3 6.8l4.6 0.8l1.5 1.1l0 6l2.2 0.8l3.8 -1.5l4.2 -4.2l12 -4.1l2.7 0l0.4 0.7l-3.8 4.9l-8.7 0.4l-5.7 4.9l-11.6 3.8l-2.7 -1.5l0 -4.6l-1.9 -0.7l-4.1 4.5l2.6 7.2l-2.6 1.1l-1.2 2.7l-2.2 0.3l-2.3 1.9l-11.7 5.3l-7.1 8.3l-1.9 0.8l-4.2 -0.8l-0.7 3.8l-4.2 1.1l0 2.6l-2.6 2.7l0 1.1l16.6 3l5.3 -4.5l3.3 4.9l-2.2 1.9l-6 2.3l-0.8 1.8l5.7 1.2l0.3 1.1l11.3 -4.9l6.1 1.5l3.4 7.2l0.4 3l8.6 9.8l0 18.9l-3.7 0.3l0 1.2l4.5 5.6l3.4 0l3 -4.1l-1.1 -14.4l-1.2 -3l6.1 -4.9l4.5 -2.2l2.3 -2.7l4.5 0l2.6 -2.2l1.5 0l0.4 3l-1.5 1.5l-10.2 5.6l-0.4 4.9l-3 5.3l0 5.7l3.4 3.8l7.2 1.5l27.1 2.2l12.5 3.8l6 0.4l20 -2.7l0 -20.3l-1.9 -0.4l-4.9 -5.3l-4.1 -0.4l-2.3 1.5l1.9 7.2l-0.7 1.1l-3.1 -1.5l-1.5 -5.6l-2.6 -1.5l-5.7 0l-2.2 4.1l-2.7 1.1l0.4 -4.5l-2.6 -3.7l-2.3 -11.4l6.8 -6.4l0 -4.1l6.4 -2.3l1.5 -4.9l-0.4 -3.8l2.7 -1.5l2.6 -3.7l3 -0.8l0.4 1.9l-1.5 2.6l0 6.8l6 10.6l2.7 2.2l-0.8 10.2l1.9 3l0 1.9l0.8 0.8l2.2 -0.4l0 -590l-34.3 -13.5l-12.1 -6.5zM607.3 2.6l0 2.3l86 33.2l2.7 0l0.3 -1.9l3.8 -3l0.8 -5.7l4.1 -3l-0.4 -3.4l3.4 -4.1l1.9 0l0.8 0.7l-2.3 3.8l0.4 1.5l1.5 1.1l3.4 -0.7l7.5 3.8l1.2 3l5.2 0l0.8 0.7l1.5 6.1l2.3 4.1l-0.8 5.3l2.3 6.8l26 9.4l0.4 -1.9l1.5 -0.3l50.9 17.3l3.8 -0.7l2.6 2.2l1.2 0l1.1 -1.5l0.4 -4.5l4.1 -2.3l0 -1.1l-2.2 -0.4l-1.2 -1.9l3 -3l1.2 0l1.1 1.9l2.3 0l6 -9.1l3.8 -7.9l1.1 -7.9l2.3 -1.9l2.6 -0.4l0.8 0.8l-4.2 14.3l-5.6 7.9l0 3.1l1.1 1.1l2.3 -0.4l7.9 -4.5l-0.8 -3.4l2.7 -4.5l3.7 0l-0.3 -5.3l5.2 -1.9l0.8 -6.8l2.6 -3.8l-0.3 -1.5l-4.9 -1.1l-1.9 -1.9l1.9 -9l-4.9 0.3l-0.8 -2.2l11.3 -17.4l0.8 -3l-254.3 0zM560.2 0l-560.2 0l0 899.7l11.3 0l1.1 -2.7l-5.2 -24.9l0 -23.7l-1.2 -2.7l0.4 -5.3l3.8 -11.3l5.3 -4.1l9.4 -3l20 -13.2l4.1 0l12.9 7.1l4.5 0.4l7.2 -14.7l0.7 -10.2l-1.1 -2.6l5.6 0.3l0 -18.8l3.1 -17.8l6.7 -9.8l-0.7 -4.1l-8.3 -7.6l0 -1.1l2.6 -1.1l5.7 3l4.9 4.5l3.8 -12l-1.2 -5.7l-7.1 -6l1.1 -24.9l1.5 -11.4l-3.8 -5.6l-0.3 -3.8l3.4 -5.3l4.9 -12.4l6.4 -6l6 -10.2l6.4 -6.8l7.2 -5.3l8.3 -1.9l8.7 -6l4.5 -0.4l5.3 -2.3l2.2 -1.9l2.7 -6l2.2 -2.2l2.7 -0.8l-0.4 -6.8l-19.2 -13.6l-1.5 -2.2l2.2 -1.9l23 16.2l6.1 -6.8l6.4 -11.7l11.3 1.1l13.2 -18.4l-1.1 -1.9l-32.5 -24.9l1.9 -3.4l2.3 -1.1l23.7 17.7l1.2 0l10.9 -17l-0.4 -2.3l-6 -10.1l-21.9 -9.5l-1.1 -1.1l2.6 -3.8l22.7 10.2l11.6 17l1.2 0.4l13.2 -17.4l5.3 -18.9l-0.4 -7.1l-3 -13.2l1.5 -16.2l2.6 -4.6l2.3 0.8l2.2 9.8l3.1 3l3.4 -1.1l7.9 -5.3l9.4 0l1.9 -2.6l3.4 -22.3l7.2 -12.1l10.5 -8.3l16.6 -5.6l6.1 -5.7l0.7 -3.4l-2.3 -2.6l-5.2 -1.5l-10.2 0.4l-6.4 -1.2l-2.3 -1.9l-2.6 -4.9l-1.2 -8.3l8 -21.5l0 -4.1l-4.2 -16.6l0.8 -7.6l4.1 -10.1l10.9 -14.4l1.9 -4.1l3.1 -12.9l3.3 -4.9l6.8 0.8l7.2 -4.5l3.8 -3.8l3 -5.7l8.3 -6.8l12.8 -2.6l24.9 -1.1l4.2 -1.5l1.5 -1.5l3.4 -8.3l0.7 -7.6l-6 -12.1l-3 -12l1.1 -2.7l4.1 -3l5 -5.6l1.5 -3.8l-4.2 -17.4l0 -6.8l2.3 -7.1l1.5 -1.2l3 4.9l0 8.7l-1.5 3.8l0 6l3.4 9.1l-1.1 3l-9.5 13.6l1.2 8.3l5.2 8.7l2.3 5.6l-0.8 6l-3 9.1l-4.9 6l-6 3.1l-31.3 2.6l-7.6 3l-4.5 4.2l-8.3 10.9l-7.9 1.5l-3.8 1.9l0.8 1.5l4.9 1.9l2.2 3.8l-7.1 1.5l-19.6 23.4l-3.1 7.5l-0.3 5.7l4.5 13.9l0 4.5l-6.4 21.5l-1.5 12.9l1.1 1.5l2.6 0.7l5.7 -0.3l9.1 -2.3l3 0.4l6 6l-0.4 10.6l-1.9 3.7l-2.6 2.7l-21.1 11.7l-8.7 9.8l-2.6 6.4l-1.5 21.9l-3.1 3.4l-7.9 3.4l-3 2.6l-1.1 1.9l0.7 4.1l-3.4 2.7l3 7.5l-0.7 8.3l3.4 1.5l3 3.8l-4.9 6.8l-5.7 1.1l-7.5 11l-1.5 3.4l1.9 1.8l-5.3 8.7l0.4 3.4l-5.3 15.1l-14 20.8l-0.4 9.4l-1.1 0.7l-3.4 -1.8l-1.9 1.1l-3.4 4.9l0 1.5l2.3 1.9l0 1.5l-8.7 9.4l-3 -0.4l-3.8 5l-0.7 4.9l-3 4.5l-2.7 1.1l-1.5 12.1l2.3 2.2l2.6 0.4l8.3 -2.2l25.7 -1.5l3 -1.2l6.4 -6.4l4.5 -2.6l-1.9 -3.1l0.8 -1.1l3 0l3.4 3.8l9.4 0l10.2 2.6l7.9 -0.3l12.1 -5.7l3.8 -4.9l1.9 -6l-5.3 -4.9l-1.5 -7.2l-2.3 -4.9l-3.8 -1.5l-2.2 4.1l-7.2 -2.6l-2.2 -1.5l0.7 -4.9l-6.4 -1.9l-7.9 -0.8l-0.8 -1.5l1.5 -3l40.8 10.2l19.2 11.3l2.3 0.4l2.2 -6.1l-0.3 -1.8l-37.8 -23.1l-1.1 -1.5l0.8 -0.7l8.3 -0.4l2.6 5.3l31.3 14.7l2.3 -6l-27.2 -15.9l1.1 -2.2l1.6 0l7.1 3.4l7.9 -14l-13.5 -14l2.2 -1.8l5.3 1.1l7.5 7.5l1.2 0l0 -14.3l1.1 -1.5l6.4 -2.3l-1.5 -3.7l-4.1 -1.9l3.4 -3.8l1.8 1.1l3.4 -1.1l6.5 7.2l0 3.4l2.6 2.2l1.9 0.4l2.6 -4.5l-3 -2.7l5.3 -4.9l3.8 1.9l4.1 -4.9l0 -1.1l-2.6 -1.5l2.6 -3.1l2.3 1.2l1.5 -0.4l9.8 -16.2l-1.9 -3.4l0.8 -0.8l14.7 1.2l-0.4 -3.1l-22.6 -3l-0.8 -3.4l3 -0.3l13.6 1.8l6 -0.3l2.3 -0.8l1.9 -7.9l3.4 -0.8l0 -2.2l-4.5 -1.2l0 -3l2.2 -0.7l0.8 -4.2l-2.7 -0.4l-0.3 -1.8l1.1 -2.3l6 0.4l0.4 -3.4l-5.3 -1.5l-0.7 -2.3l3.7 -1.1l3.1 -2.3l2.6 -11.3l-0.8 -6l1.5 -10.6l3.1 -2.3l0.7 -8.3l-3 -2.6l1.5 -15.9l-3.8 -0.7l-0.3 -3.4l4.9 0l4.5 -15.1l3.4 -3l2.2 -5.7l-1.1 -2.6l4.9 -8.3l4.9 -5.7l-2.6 -2.6l3.8 -5.7l4.5 -0.3l12.8 -23l-1.1 -3.1l7.5 -11.7l3.8 0.4l2.3 -6.4l-2.7 -1.5l11 -20.8l1.1 -1.1l5.3 -0.4l-1.2 -3.7l4.2 -2.7l2.2 -3.4l0 -1.1l-3.3 -1.5l8.3 -7.9l-0.8 -4.2l9.8 -11.7l8.3 -24.9l0 -1.9l-4.1 -1.5l4.5 -13.2l4.5 -0.7l5.7 -11.7l6.8 -7.6l-0.4 -10.5l1.5 -5.7l1.5 -2.2l2.6 0l1.9 -1.6l0 -7.9l2.7 -4.1l8.3 -19.6l1.5 -7.2l3.7 -7.2l6.5 -20.7l6.4 -13.2l2.2 -9.8l4.9 -10.2l2.3 -11.3l5.7 -15.5z", "si": "M329.7 623.2l-3 0.3l-3 -2.6l0 -3l-5 -1.9l-5.6 1.5l-10.9 -0.8l-11.7 7.2l-7.2 -0.4l-1.1 1.5l-4.2 -1.1l-15.5 1.1l-2.2 1.9l-3.4 0.4l-8.7 4.5l-3 0.4l-0.8 2.7l-4.5 2.2l-6 0l-3.8 -3.4l-15.1 -0.4l-4.9 4.2l-3.4 -0.8l0 1.2l-3 2.2l-1.9 -0.7l-6.4 0.4l-0.8 3l-1.5 0l-2.6 -3l-1.1 0l-0.4 2.6l-2.7 0l-2.2 -3.8l-10.2 -1.9l-2.6 -2.6l-2.7 0l-1.1 -1.1l-1.1 0l-0.4 1.1l-9.1 -0.4l-3.8 -7.5l-4.5 -0.8l-0.4 2.7l-2.6 0.7l-1.9 1.9l-1.9 -1.1l0.4 -4.2l-1.9 0l-1.9 1.5l-3.7 0l-1.2 1.5l-2.2 -0.7l-3.8 3l-0.4 2.6l-2.2 -0.7l-6.8 7.2l-4.2 8.3l-7.1 7.5l-4.2 17l1.1 7.1l-0.3 5.3l1.1 4.2l7.5 1.9l2.7 5.6l-1.2 0.4l-3 10.6l-2.6 4.5l-1.5 -1.9l0 -3.4l3.7 -8.3l-1.1 -1.5l-3.4 0.4l-1.5 -1.2l-3 1.2l-0.8 16.6l3.8 3.4l3.8 6l1.1 -0.4l1.1 -5.6l1.2 0l2.2 6.4l-1.5 2.6l-0.7 7.2l-2.3 5.6l-10.2 12.5l-1.1 3.4l1.5 5.6l-5.7 28.3l11.4 -1.5l1.1 -6.4l2.6 -5.6l7.2 -0.8l4.2 4.9l3.3 0l0.4 2.3l-3.7 1.1l-2.3 -2.6l-7.6 -2.3l-1.5 9.8l-5.2 4.2l-9.1 -0.4l-1.5 1.5l-5.7 19.2l0.8 5.7l-5.3 10.2l-2.6 0.7l-3.8 3l-7.5 -1.1l-5.7 -2.6l-6.8 0l-8.7 8.6l-3.4 0.8l-1.5 3.4l-9 7.9l-3.4 -0.7l-4.2 4.1l-3 5.7l1.9 1.9l3.4 8.3l-1.9 3.3l0 1.9l3 0.8l3.4 3.8l1.1 7.1l-4.1 14.4l139.6 0l24.9 -16.3l7.5 -3.4l0.4 -2.6l2.6 -1.9l0.8 -2.6l3.4 -0.8l-0.4 -12.4l3 -1.2l0 -3.7l6.1 -1.2l1.1 -2.6l6.4 0l4.9 2.6l2.6 5.3l-1.1 5.3l-9.4 11.7l-10.2 0l-0.8 3.8l4.6 8.3l5.6 -2.7l21.9 -26l6.8 -2.3l3 -3.7l3 -1.2l6.4 -9.8l7.6 -7.5l3.8 0.7l7.1 -13.2l6.1 -1.5l5.2 -7.1l4.2 -8l20.4 -20.7l7.1 -6l1.2 -3.8l11.3 -9.5l6 -10.1l12.5 -10.2l10.5 -28.7l-7.1 -5.6l-3.4 -5l-4.6 -4.1l-1.9 -6.8l-4.1 -4.9l0.8 -2.6l-0.8 -3.8l-3 -1.1l0.7 -3.1l-7.1 -13.2l-0.8 -37.3z", "parks": "M488.9 343.8L504.5 351.4L541.6 276.6L526 269.5ZM508.7 559.6L521.8 575.6L521.2 596.8L506.7 606.9L492.1 601.4L493.6 584.6ZM719.8 362.7L733.9 389.5L731.8 429.7L718.2 437.6L709.2 405.2L708.7 369.4ZM629.2 45.5L658.3 45.5L658.8 81.2L633.1 83.5ZM679.3 485.8L727.4 487.9L731 505.7L679.5 501.4Z", "mgrid": "M393.6 437.6L501.3 490.6M396.5 431.7L504.1 484.8M399.4 425.9L507 478.9M402.2 420.1L509.9 473.1M405.1 414.2L512.8 467.3M408 408.4L515.6 461.4M410.9 402.6L518.5 455.6M413.7 396.7L521.4 449.8M416.6 390.9L524.2 443.9M419.5 385.1L527.1 438.1M422.3 379.3L530 432.3M425.2 373.4L532.9 426.5M428.1 367.6L535.7 420.6M431 361.8L538.6 414.8M433.8 355.9L541.5 409M436.7 350.1L544.4 403.1M439.6 344.3L547.2 397.3M442.4 338.4L550.1 391.5M445.3 332.6L553 385.6M448.2 326.8L555.8 379.8M451.1 320.9L558.7 374M453.9 315.1L561.6 368.1M456.8 309.3L564.5 362.3M459.7 303.5L567.3 356.5M462.6 297.6L570.2 350.7M465.4 291.8L573.1 344.8M468.3 286L575.9 339M471.2 280.1L578.8 333.2M474 274.3L581.7 327.3M476.9 268.5L584.6 321.5M479.8 262.6L587.4 315.7M482.7 256.8L590.3 309.8M485.5 251L593.2 304M488.4 245.1L596.1 298.2M491.3 239.3L598.9 292.3M494.2 233.5L601.8 286.5M497 227.7L604.7 280.7M499.9 221.8L607.5 274.8M502.8 216L610.4 269M505.6 210.2L613.3 263.2M508.5 204.3L616.2 257.4M511.4 198.5L619 251.5M514.3 192.7L621.9 245.7M517.1 186.8L624.8 239.9M520 181L627.6 234M522.9 175.2L630.5 228.2M525.7 169.3L633.4 222.4M528.6 163.5L636.3 216.5M531.5 157.7L639.1 210.7M534.4 151.8L642 204.9M537.2 146L644.9 199M540.1 140.2L647.8 193.2M543 134.4L650.6 187.4M545.9 128.5L653.5 181.6M548.7 122.7L656.4 175.7M551.6 116.9L659.2 169.9M554.5 111L662.1 164.1M557.3 105.2L665 158.2M560.2 99.4L667.9 152.4M563.1 93.5L670.7 146.6M566 87.7L673.6 140.7M568.8 81.9L676.5 134.9M571.7 76L679.4 129.1M409.8 445.5L599.5 60.3M415.1 448.2L604.9 62.9M420.5 450.8L610.3 65.6M425.9 453.5L615.7 68.2M431.3 456.1L621.1 70.9M436.7 458.8L626.4 73.5M442.1 461.4L631.8 76.2M447.4 464.1L637.2 78.8M452.8 466.7L642.6 81.5M458.2 469.4L648 84.1M463.6 472L653.4 86.8M469 474.7L658.7 89.4M474.4 477.3L664.1 92.1M479.7 480L669.5 94.8M485.1 482.6L674.9 97.4", "mband": "M539 482.2L369.3 422.3L467.7 143.2L637.4 203.1Z", "broad": "M441.4 488.3C443.3 485.3 448.8 477.5 453 470.2C457.3 462.8 463 453.1 466.9 444.3C470.9 435.4 474.7 423.8 476.8 417C478.8 410.1 478.3 408.3 479 403.1C479.7 397.9 480.1 391.7 480.9 385.7C481.7 379.6 482.5 373.8 483.8 366.8C485.1 359.9 488.1 351.6 488.9 343.8C489.6 336.1 485.8 330.3 488.1 320.4C490.4 310.6 498.1 295.9 502.7 284.8C507.2 273.7 510.3 265.1 515.3 253.8C520.2 242.4 526.1 229.6 532.4 216.9C538.6 204.2 547.7 190 552.8 177.6C557.9 165.1 558.2 152.7 563.1 142.2C568.1 131.6 579.2 118.8 582.4 114.2", "bgrid": "M253.6 471.9L685.9 314.6M259.6 459.1L416.9 891.4M257.4 482.3L689.6 324.9M269.9 455.4L427.3 887.6M261.2 492.6L693.4 335.3M280.3 451.6L437.6 883.8M264.9 502.9L697.2 345.6M290.6 447.8L447.9 880.1M268.7 513.3L700.9 355.9M300.9 444.1L458.3 876.3M272.4 523.6L704.7 366.3M311.3 440.3L468.6 872.6M276.2 534L708.5 376.6M321.6 436.5L479 868.8M280 544.3L712.2 387M332 432.8L489.3 865M283.7 554.6L716 397.3M342.3 429L499.6 861.3M287.5 565L719.7 407.6M352.6 425.3L510 857.5M291.2 575.3L723.5 418M363 421.5L520.3 853.8M295 585.6L727.3 428.3M373.3 417.7L530.6 850M298.8 596L731 438.6M383.6 414L541 846.2M302.5 606.3L734.8 449M394 410.2L551.3 842.5M306.3 616.6L738.6 459.3M404.3 406.4L561.6 838.7M310.1 627L742.3 469.7M414.7 402.7L572 834.9M313.8 637.3L746.1 480M425 398.9L582.3 831.2M317.6 647.7L749.8 490.3M435.3 395.2L592.7 827.4M321.3 658L753.6 500.7M445.7 391.4L603 823.7M325.1 668.3L757.4 511M456 387.6L613.3 819.9M328.9 678.7L761.1 521.3M466.3 383.9L623.7 816.1M332.6 689L764.9 531.7M476.7 380.1L634 812.4M336.4 699.3L768.7 542M487 376.3L644.3 808.6M340.2 709.7L772.4 552.3M497.3 372.6L654.7 804.8M343.9 720L776.2 562.7M507.7 368.8L665 801.1M347.7 730.3L779.9 573M518 365.1L675.3 797.3M351.4 740.7L783.7 583.4M528.4 361.3L685.7 793.6M355.2 751L787.5 593.7M538.7 357.5L696 789.8M359 761.4L791.2 604M549 353.8L706.4 786M362.7 771.7L795 614.4M559.4 350L716.7 782.3M366.5 782L798.8 624.7M569.7 346.2L727 778.5M370.3 792.4L802.5 635M580 342.5L737.4 774.7M374 802.7L806.3 645.4M590.4 338.7L747.7 771M377.8 813L810 655.7M600.7 335L758 767.2M381.5 823.4L813.8 666M611 331.2L768.4 763.5M385.3 833.7L817.6 676.4M621.4 327.4L778.7 759.7M389.1 844.1L821.3 686.7M631.7 323.7L789.1 755.9M392.8 854.4L825.1 697.1M642.1 319.9L799.4 752.2M396.6 864.7L828.8 707.4M652.4 316.2L809.7 748.4M400.4 875.1L832.6 717.7M662.7 312.4L820.1 744.6M404.1 885.4L836.4 728.1M673.1 308.6L830.4 740.9", "qgrid": "M431.2 224.7L1025.3 141.2M431.2 224.7L514.7 818.8M432.8 236.6L1027 153.1M443.1 223L526.6 817.2M434.5 248.4L1028.7 164.9M454.9 221.3L538.4 815.5M436.2 260.3L1030.3 176.8M466.8 219.7L550.3 813.8M437.8 272.2L1032 188.7M478.7 218L562.2 812.2M439.5 284.1L1033.7 200.6M490.6 216.3L574.1 810.5M441.2 296L1035.3 212.5M502.5 214.7L586 808.8M442.9 307.9L1037 224.4M514.4 213L597.9 807.1M444.5 319.7L1038.7 236.2M526.2 211.3L609.7 805.5M446.2 331.6L1040.4 248.1M538.1 209.6L621.6 803.8M447.9 343.5L1042 260M550 208L633.5 802.1M449.5 355.4L1043.7 271.9M561.9 206.3L645.4 800.5M451.2 367.3L1045.4 283.8M573.8 204.6L657.3 798.8M452.9 379.2L1047 295.6M585.6 203L669.2 797.1M454.5 391L1048.7 307.5M597.5 201.3L681 795.5M456.2 402.9L1050.4 319.4M609.4 199.6L692.9 793.8M457.9 414.8L1052 331.3M621.3 198L704.8 792.1M459.6 426.7L1053.7 343.2M633.2 196.3L716.7 790.4M461.2 438.6L1055.4 355.1M645.1 194.6L728.6 788.8M462.9 450.5L1057.1 366.9M656.9 192.9L740.5 787.1M464.6 462.3L1058.7 378.8M668.8 191.3L752.3 785.4M466.2 474.2L1060.4 390.7M680.7 189.6L764.2 783.8M467.9 486.1L1062.1 402.6M692.6 187.9L776.1 782.1M469.6 498L1063.7 414.5M704.5 186.3L788 780.4M471.2 509.9L1065.4 426.4M716.4 184.6L799.9 778.8M472.9 521.8L1067.1 438.2M728.2 182.9L811.8 777.1M474.6 533.6L1068.8 450.1M740.1 181.2L823.6 775.4M476.3 545.5L1070.4 462M752 179.6L835.5 773.7M477.9 557.4L1072.1 473.9M763.9 177.9L847.4 772.1M479.6 569.3L1073.8 485.8M775.8 176.2L859.3 770.4M481.3 581.2L1075.4 497.7M787.7 174.6L871.2 768.7M482.9 593.1L1077.1 509.5M799.5 172.9L883.1 767.1M484.6 604.9L1078.8 521.4M811.4 171.2L894.9 765.4M486.3 616.8L1080.4 533.3M823.3 169.6L906.8 763.7M488 628.7L1082.1 545.2M835.2 167.9L918.7 762M489.6 640.6L1083.8 557.1M847.1 166.2L930.6 760.4M491.3 652.5L1085.5 569M859 164.5L942.5 758.7M493 664.4L1087.1 580.8M870.8 162.9L954.4 757M494.6 676.2L1088.8 592.7M882.7 161.2L966.2 755.4M496.3 688.1L1090.5 604.6M894.6 159.5L978.1 753.7M498 700L1092.1 616.5M906.5 157.9L990 752M499.6 711.9L1093.8 628.4M918.4 156.2L1001.9 750.4M501.3 723.8L1095.5 640.3M930.3 154.5L1013.8 748.7M503 735.6L1097.1 652.1M942.1 152.9L1025.6 747M504.7 747.5L1098.8 664M954 151.2L1037.5 745.3M506.3 759.4L1100.5 675.9M965.9 149.5L1049.4 743.7M508 771.3L1102.2 687.8M977.8 147.8L1061.3 742M509.7 783.2L1103.8 699.7M989.7 146.2L1073.2 740.3M511.3 795.1L1105.5 711.6M1001.6 144.5L1085.1 738.7M513 806.9L1107.2 723.4M1013.4 142.8L1096.9 737M514.7 818.8L1108.8 735.3M1025.3 141.2L1108.8 735.3M488.8 21L821.4 -49.7M490.3 18.6L561 351.2M491.3 32.8L823.9 -37.9M502.1 16.1L572.8 348.7M493.8 44.5L826.3 -26.2M513.8 13.7L584.5 346.2M496.3 56.2L828.8 -14.5M525.5 11.2L596.2 343.7M498.8 68L831.3 -2.7M537.3 8.7L608 341.2M501.3 79.7L833.8 9M549 6.2L619.7 338.7M503.8 91.4L836.3 20.8M560.8 3.7L631.4 336.2M506.3 103.2L838.8 32.5M572.5 1.2L643.2 333.7M508.7 114.9L841.3 44.2M584.2 -1.3L654.9 331.3M511.2 126.7L843.8 56M596 -3.8L666.7 328.8M513.7 138.4L846.3 67.7M607.7 -6.3L678.4 326.3M516.2 150.1L848.8 79.4M619.4 -8.8L690.1 323.8M518.7 161.9L851.3 91.2M631.2 -11.3L701.9 321.3M521.2 173.6L853.8 102.9M642.9 -13.8L713.6 318.8M523.7 185.3L856.3 114.7M654.7 -16.3L725.3 316.3M526.2 197.1L858.8 126.4M666.4 -18.8L737.1 313.8M528.7 208.8L861.3 138.1M678.1 -21.3L748.8 311.3M531.2 220.6L863.8 149.9M689.9 -23.8L760.6 308.8M533.7 232.3L866.3 161.6M701.6 -26.3L772.3 306.3M536.2 244L868.8 173.3M713.3 -28.8L784 303.8M538.7 255.8L871.3 185.1M725.1 -31.3L795.8 301.3M541.2 267.5L873.7 196.8M736.8 -33.7L807.5 298.8M543.7 279.2L876.2 208.6M748.6 -36.2L819.2 296.3M546.2 291L878.7 220.3M760.3 -38.7L831 293.8M548.7 302.7L881.2 232M772 -41.2L842.7 291.3M551.2 314.5L883.7 243.8M783.8 -43.7L854.5 288.8M553.7 326.2L886.2 255.5M795.5 -46.2L866.2 286.3M556.1 337.9L888.7 267.2M807.2 -48.7L877.9 283.9M558.6 349.7L891.2 279M819 -51.2L889.7 281.4", "bridges": "M548 158.2L503.9 154.6M572.9 278L586.5 318.9M522.2 364.9L539.8 373.7M495 465.9L511.1 468.6M466.5 473.2L473.6 488.8M455.7 476.4L465.9 491.6M396 706.9L362.5 717.2M741.8 252.9L747.4 297M807.1 251.8L804.4 281", "runs": "M441.1 497.4C445.1 490.8 458.5 477.1 465 458.3C471.6 439.6 474.5 412.6 480.4 385C486.3 357.4 489.4 325.3 500.5 292.8C511.5 260.3 533.2 220.8 546.5 190.3C559.9 159.8 574.8 123.2 580.5 109.8M445.7 485.9C450.4 490.4 464.7 500.8 473.8 513.2C482.9 525.5 492.7 540.3 500.1 560C507.5 579.7 519.2 596.5 518.2 631.5C517.2 666.5 498.2 747 494.2 770.2M502.1 372.7C510.9 376 531.3 389 554.6 392.2C578 395.4 610.1 396.5 642.1 392C674.1 387.4 729 369.4 746.4 364.9M556.7 257.4C563.7 252.6 583.4 243 598.9 228.9C614.4 214.8 637 191.6 649.6 172.9C662.3 154.2 670.5 126.3 674.7 117", "lbls": "<text class=\"m-lbl is-sea\" x=\"500\" y=\"229\" transform=\"rotate(-64 500 229)\">FIUME HUDSON</text><text class=\"m-lbl is-sea is-river\" x=\"713\" y=\"270\" transform=\"rotate(-8 713 270)\">EAST RIVER</text><text class=\"m-lbl is-sea\" x=\"468\" y=\"808\" transform=\"rotate(-5 468 808)\">BAIA DI NEW YORK</text><text class=\"m-lbl is-sea\" x=\"722\" y=\"880\" transform=\"rotate(-5 722 880)\">OCEANO ATLANTICO</text><text class=\"m-lbl is-sea\" x=\"932\" y=\"88\" transform=\"rotate(-50 932 88)\">LONG ISLAND SOUND</text><text class=\"m-lbl is-out\" x=\"170\" y=\"330\">NEW JERSEY</text><text class=\"m-lbl is-out\" x=\"205\" y=\"770\">STATEN ISLAND</text><text class=\"m-lbl is-out\" x=\"806\" y=\"26\">WESTCHESTER</text><text class=\"m-lbl is-out\" x=\"975\" y=\"600\" transform=\"rotate(-90 975 600)\">LONG ISLAND</text><text class=\"m-lbl\" x=\"690\" y=\"150\">BRONX</text><text class=\"m-lbl\" x=\"805\" y=\"490\">QUEENS</text><text class=\"m-lbl\" x=\"545\" y=\"712\">BROOKLYN</text>", "gx": 500.5, "gy": 292.8};
  function mapArt() {
    var X = MAPX,
      U = function (id) {
        return '<use href="#' + id + '"/>';
      },
      shore = [X.land, X.si]
        .concat(
          DIST.filter(function (D) {
            return D.path;
          }).map(function (D) {
            return D.path;
          }),
        )
        .map(function (d) {
          return '<path d="' + d + '"/>';
        })
        .join("");
    return (
      '<svg class="shr-map-art" viewBox="0 0 1000 900" role="group" aria-label="New York: i quartieri del gioco">' +
      '<defs><pattern id="shr-wv" width="26" height="12" patternUnits="userSpaceOnUse"><path d="M0 6c3.5-3.5 9.5-3.5 13 0s9.5 3.5 13 0" class="m-wave"/></pattern>' +
      '<radialGradient id="shr-glowg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F0CD96" stop-opacity=".55"/><stop offset="1" stop-color="#F0CD96" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="shr-cl-man">' + U("shr-md-manhattan") + '</clipPath><clipPath id="shr-cl-band"><path d="' + X.mband + '"/></clipPath>' +
      '<clipPath id="shr-cl-bk">' + U("shr-md-brooklyn") + '</clipPath><clipPath id="shr-cl-nord">' + U("shr-md-nord") + "</clipPath></defs>" +
      '<rect class="m-sea" width="1000" height="900" data-sea="1"/><rect width="1000" height="900" fill="url(#shr-wv)" opacity=".5" pointer-events="none"/>' +
      /* le rive: aloni come le linee d'acqua delle carte incise */
      '<g class="m-shore is-1" pointer-events="none">' + shore + '</g><g class="m-shore is-2" pointer-events="none">' + shore + "</g>" +
      /* New Jersey, Westchester, Long Island e Staten Island: terra che non si gioca */
      '<path class="m-land-out" id="shr-ml" d="' + X.land + '"/><path class="m-land-out is-si" id="shr-ms" d="' + X.si + '"/>' +
      DIST.filter(function (D) {
        return D.path;
      }).map(function (D) {
        return '<path class="m-d" id="shr-md-' + D.id + '" data-f="' + D.f + '" d="' + D.path + '" style="--dc:' + D.c + '"><title>' + esc(D.n) + "</title></path>";
      }).join("") +
      '<g class="m-deco" pointer-events="none">' +
      '<g clip-path="url(#shr-cl-man)"><g clip-path="url(#shr-cl-band)"><path class="m-grid" d="' + X.mgrid + '"/></g><path class="m-broad" d="' + X.broad + '"/></g>' +
      '<g clip-path="url(#shr-cl-bk)"><path class="m-grid is-soft" d="' + X.bgrid + '"/></g>' +
      '<g clip-path="url(#shr-cl-nord)"><path class="m-grid is-soft" d="' + X.qgrid + '"/></g>' +
      '<path class="m-park" d="' + X.parks + '"/><path class="m-bridge" d="' + X.bridges + '"/><path class="m-run" d="' + X.runs + '"/>' +
      "</g>" +
      '<circle class="m-glow" cx="' + X.gx + '" cy="' + X.gy + '" r="64" fill="url(#shr-glowg)" pointer-events="none"/>' +
      '<g class="m-lbls" pointer-events="none">' + X.lbls + "</g>" +
      "</svg>"
    );
  }
  function secCard(f) {
    var li = q('.board li[id="f' + f + '"]') || q(".board .f" + f),
      o = { n: 0, last: null, isNew: false };
    if (!li) return o;
    var cnt = q(".wg-count", li),
      m = cnt ? String(cnt.textContent).match(/\d+/) : null;
    o.n = m ? +m[0] : 0;
    o.isNew = /(^|\s)on(\s|$)/.test(li.className);
    return o;
  }
  var LIVE = {};
  function liveTopics(f) {
    if (LIVE[f]) return LIVE[f];
    LIVE[f] = fetch("/?f=" + f, { credentials: "same-origin" })
      .then(function (r) {
        return r.arrayBuffer();
      })
      .then(function (buf) {
        try {
          return new TextDecoder(d.characterSet || "utf-8").decode(buf);
        } catch (e) {
          return new TextDecoder().decode(buf);
        }
      })
      .then(function (h) {
        var doc = new DOMParser().parseFromString(h, "text/html");
        return qa("ol.big_list > li", doc)
          .filter(function (li) {
            return q(".bb h3 a", li);
          })
          .slice(0, 4)
          .map(function (li) {
            var a = q(".bb h3 a", li),
              r = q(".yy .replies em", li);
            return {
              t: a.textContent.trim(),
              h: a.getAttribute("href"),
              d: ((q(".bb .desc", li) || {}).textContent || "").trim(),
              w: ((q(".zz .when", li) || {}).textContent || "").trim(),
              who: ((q(".zz .who a", li) || {}).textContent || "").trim(),
              r: r ? +r.textContent || 0 : 0,
              on: !/(^|\s)off(\s|$)/.test(li.className),
            };
          });
      })
      .catch(function () {
        return [];
      });
    return LIVE[f];
  }
  function risk(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += "<i" + (i <= n ? ' class="on"' : "") + "></i>";
    return '<span class="shr-risk" style="--r:' + n + '">' + s + "</span>";
  }
  function map() {
    var box = q("[data-shr-map]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var S = C.sections || {};
    var info = {};
    DIST.forEach(function (D) {
      info[D.f] = secCard(D.f);
    });
    box.innerHTML =
      '<div class="shr-map"><div class="shr-map-world">' + mapArt() +
      DIST.map(function (D) {
        var I = info[D.f];
        return (
          '<button type="button" class="shr-pin' + (D.hq ? " is-hq" : "") + (D.pin ? " is-spot" : "") + (I.isNew ? " is-new" : "") + '" data-f="' + D.f + '" style="left:' + D.x + "%;top:" + D.y + "%;--dc:" + D.c + '"><i>' + (D.hq || D.pin ? R(D.hq ? "protezione" : SEAL[D.f]) : "") + "</i><span>" + esc(D.n) + "</span>" +
          (I.n ? '<em class="shr-pin-n" title="Giocate aperte">' + I.n + "</em>" : "") + "</button>"
        );
      }).join("") +
      "</div>" +
      '<div class="shr-map-tools"><button type="button" data-z="in" aria-label="Avvicina">+</button><button type="button" data-z="out" aria-label="Allontana">&minus;</button><button type="button" data-z="home" aria-label="Tutta la citt&agrave;">&#8962;</button></div>' +
      '<p class="shr-map-k">trascina per spostarti &middot; clic e rotella (o +) per avvicinarti</p>' +
      "</div>" +
      '<aside class="shr-dist" aria-live="polite"><div class="shr-dist-in"><div class="shr-dchips" role="toolbar" aria-label="Luoghi">' +
      DIST.map(function (D) {
        return '<button type="button" data-f="' + D.f + '" style="--dc:' + D.c + '"><i></i>' + esc(D.n) + "</button>";
      }).join("") +
      '</div><div class="shr-dcard"></div></div></aside>';
    var stage = q(".shr-map", box),
      world = q(".shr-map-world", box),
      card = q(".shr-dcard", box),
      sc = 1,
      tx = 0,
      ty = 0,
      cur = "";
    function Wd() {
      return stage.clientWidth;
    }
    function Ht() {
      return stage.clientHeight;
    }
    function apply(anim) {
      var w = Wd(),
        h = Ht();
      sc = Math.max(1, Math.min(3.4, sc));
      tx = Math.min(0, Math.max(w - w * sc, tx));
      ty = Math.min(0, Math.max(h - h * sc, ty));
      world.classList.toggle("is-anim", !!anim && !RM);
      world.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + sc + ")";
      world.style.setProperty("--z", sc);
      stage.classList.toggle("is-zoomed", sc > 1.01);
    }
    function zoomAt(ns, px, py, anim) {
      ns = Math.max(1, Math.min(3.4, ns));
      var wx = (px - tx) / sc,
        wy = (py - ty) / sc;
      sc = ns;
      tx = px - wx * sc;
      ty = py - wy * sc;
      apply(anim);
    }
    function focusOn(D) {
      sc = D.z || 1.9;
      tx = Wd() / 2 - (D.x / 100) * Wd() * sc;
      ty = Ht() / 2 - (D.y / 100) * Ht() * sc;
      apply(true);
    }
    function intro() {
      var tot = 0,
        hot = null;
      DIST.forEach(function (D) {
        var I = info[D.f];
        tot += I.n;
        if (I.n && (!hot || I.n > info[hot.f].n)) hot = D;
      });
      card.style.removeProperty("--dc");
      card.className = "shr-dcard is-intro";
      card.innerHTML =
        '<div class="shr-dc-in"><p class="shr-dc-k">Il Conclave &middot; mappa delle Ombre</p><h3>New York</h3>' +
        '<p class="shr-dc-q">Otto milioni di Mondani. Nessuno vede quello che vedi tu.</p>' +
        '<p class="shr-dc-d">Trascina la mappa per spostarti e avvicinati con la rotella o con il +. Scegli un quartiere o un luogo per aprirne la voce: chi lo controlla, quanta attivit&agrave; demoniaca c&rsquo;&egrave; e quali giocate sono aperte adesso.</p>' +
        '<dl class="shr-dc-meta"><div><dt>Luoghi</dt><dd>' + DIST.length + "</dd></div><div><dt>Giocate aperte</dt><dd>" + tot + "</dd></div><div><dt>Zona calda</dt><dd>" + (hot ? esc(hot.n) : "tutto tace") + "</dd></div></dl>" +
        '<p class="shr-dc-tip">Oltre New York: <a href="/?f=65123458">Idris</a> &middot; <a href="/?f=65123459">il Regno Fatato</a> &middot; <a href="/?f=65123460">gli Istituti del mondo</a> &middot; <a href="/?f=65123461">i Regni Demoniaci</a></p></div>';
    }
    function show(D) {
      var I = info[D.f],
        s = S["f" + D.f] || {};
      card.className = "shr-dcard";
      card.style.setProperty("--dc", D.c);
      card.innerHTML =
        '<div class="shr-dc-img"' + (s.img ? ' style="background-image:url(' + esc(s.img.replace(/w=\d+/, "w=700")) + ')"' : "") + '><span class="shr-dc-k">' + esc(D.k) + "</span><h3>" + esc(D.n) + "</h3>" +
        '<button type="button" class="shr-dc-x" data-x="1" aria-label="Torna a tutta la citt&agrave;">&times;</button></div>' +
        '<div class="shr-dc-in">' +
        (s.quote ? '<p class="shr-dc-q">' + esc(s.quote) + "</p>" : "") +
        '<p class="shr-dc-d">' + esc(D.d) + "</p>" +
        '<dl class="shr-dc-meta"><div><dt>Controllo</dt><dd>' + esc(D.ctl) + "</dd></div><div><dt>Demoni</dt><dd>" + risk(D.r) + "</dd></div><div><dt>Giocate</dt><dd>" + (I.n ? I.n + (I.n === 1 ? " aperta" : " aperte") : "nessuna") + "</dd></div></dl>" +
        '<p class="shr-dc-l"><span>Luoghi</span>' + D.p.map(function (x) {
          return "<i>" + esc(x) + "</i>";
        }).join("") + "</p>" +
        '<p class="shr-dc-h">Ultime giocate</p><ul class="shr-dc-live"><li class="is-wait"><i></i><i></i><i></i></li></ul>' +
        '<p class="shr-dc-acts"><a class="shr-btn is-main" href="/?f=' + D.f + '">Entra &rarr;</a><a class="shr-btn" href="/?act=Post&amp;CODE=00&amp;f=' + D.f + '">+ Apri una giocata</a></p>' +
        "</div>";
      liveTopics(D.f).then(function (list) {
        if (cur !== D.f) return;
        var ul = q(".shr-dc-live", card);
        if (!ul) return;
        ul.innerHTML = list.length
          ? list
              .map(function (t) {
                return (
                  '<li><a href="' + esc(t.h) + '"' + (t.on ? ' class="is-new"' : "") + "><b>" + esc(t.t) + "</b>" + (t.d ? "<small>" + esc(t.d) + "</small>" : "") +
                  "<em>" + esc([t.w, t.who ? "di " + t.who : "", t.r ? t.r + (t.r === 1 ? " risposta" : " risposte") : "appena aperta"].filter(Boolean).join(" · ")) + "</em></a></li>"
                );
              })
              .join("")
          : '<li class="is-none">Qui tutto tace, per ora. Apri tu la prima giocata.</li>';
      });
    }
    function select(f) {
      var D = DIST.filter(function (x) {
        return x.f === f;
      })[0];
      cur = D ? D.f : "";
      qa(".m-d, .shr-pin, .shr-dchips button", box).forEach(function (el) {
        var on = attr(el, "data-f") === cur;
        el.classList.toggle("is-on", on);
        if (el.tagName === "BUTTON" && el.closest(".shr-dchips")) el.setAttribute("aria-pressed", String(on));
      });
      stage.classList.toggle("has-sel", !!D);
      if (D) {
        show(D);
        focusOn(D);
      } else {
        intro();
        sc = 1;
        tx = ty = 0;
        apply(true);
      }
    }
    function hover(f, on) {
      qa('.m-d[data-f="' + f + '"], .shr-pin[data-f="' + f + '"]', box).forEach(function (el) {
        el.classList.toggle("is-hover", on);
      });
      stage.classList.toggle("is-hovering", on);
    }
    var drag = null,
      moved = false;
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.target.closest(".shr-map-tools")) return;
      drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, id: e.pointerId };
      moved = false;
      stage.classList.add("is-live");
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) > 5) {
        moved = true;
        stage.classList.add("is-drag");
      }
      if (moved) {
        tx = drag.tx + dx;
        ty = drag.ty + dy;
        apply(false);
      }
    });
    window.addEventListener("pointerup", function () {
      if (!drag) return;
      drag = null;
      stage.classList.remove("is-drag");
      setTimeout(function () {
        moved = false;
      }, 0);
    });
    stage.addEventListener("pointerleave", function () {
      if (!drag) stage.classList.remove("is-live");
    });
    stage.addEventListener(
      "wheel",
      function (e) {
        if (!(e.ctrlKey || stage.classList.contains("is-live"))) return;
        e.preventDefault();
        var r = stage.getBoundingClientRect();
        zoomAt(sc * (e.deltaY < 0 ? 1.18 : 1 / 1.18), e.clientX - r.left, e.clientY - r.top, false);
      },
      { passive: false },
    );
    stage.addEventListener("dblclick", function (e) {
      if (e.target.closest(".shr-map-tools")) return;
      var r = stage.getBoundingClientRect();
      zoomAt(sc * 1.6, e.clientX - r.left, e.clientY - r.top, true);
    });
    box.addEventListener("click", function (e) {
      var t = e.target;
      var z = t.closest("[data-z]");
      if (z) {
        var k = attr(z, "data-z");
        if (k === "home") return select("");
        return zoomAt(sc * (k === "in" ? 1.4 : 1 / 1.4), Wd() / 2, Ht() / 2, true);
      }
      if (t.closest("[data-x]")) return select("");
      if (moved) return;
      var hit = t.closest(".shr-pin, .shr-dchips button") || (t.closest && t.closest(".m-d"));
      if (hit) return select(attr(hit, "data-f"));
      if (t.closest && t.closest("[data-sea]")) select("");
    });
    qa(".m-d, .shr-pin", box).forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        hover(attr(el, "data-f"), true);
      });
      el.addEventListener("mouseleave", function () {
        hover(attr(el, "data-f"), false);
      });
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cur) select("");
    });
    window.addEventListener("resize", function () {
      apply(false);
    });
    intro();
    apply(false);
  }

  /* ---------- la testata: la Vista (una lente che mostra il Mondo delle Ombre), cenere, braci e la scia della stele ---------- */
  function hero() {
    var h = q("[data-shr-hero]");
    if (!h || h.getAttribute("data-on")) return;
    h.setAttribute("data-on", "1");
    var sky = q(".shr-sky-rune", h);
    if (sky) sky.innerHTML = R("rinascita", "is-sky");
    var lens = q(".shr-lens", h) || h,
      tx = 0.5,
      ty = 0.66,
      x = tx,
      y = ty,
      user = 0,
      t0 = performance.now(),
      open = false;
    function set() {
      h.style.setProperty("--lx", (x * 100).toFixed(2) + "%");
      h.style.setProperty("--ly", (y * 100).toFixed(2) + "%");
    }
    set();
    h.addEventListener(
      "pointermove",
      function (e) {
        if (e.pointerType === "touch") return;
        var r = h.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width;
        ty = (e.clientY - r.top) / r.height;
        user = performance.now();
        trail(e.clientX - r.left, e.clientY - r.top);
      },
      { passive: true },
    );
    var tg = q("[data-shr-sight]", h);
    if (tg)
      tg.addEventListener("click", function () {
        open = !open;
        h.classList.toggle("is-open", open);
        tg.setAttribute("aria-pressed", String(open));
        q("span", tg).textContent = open ? "Chiudi gli occhi" : "Apri gli occhi";
      });
    /* cenere che cade e braci che salgono; la scia luminosa della stele dietro al cursore */
    var cv = q(".shr-ash", h),
      ctx = cv ? cv.getContext("2d") : null,
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1),
      P = [],
      T = [];
    function size() {
      if (!cv) return;
      var r = h.getBoundingClientRect();
      W = r.width;
      Hh = r.height;
      cv.width = W * dpr;
      cv.height = Hh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function trail(px, py) {
      if (RM || !ctx) return;
      T.push({ x: px, y: py, a: 1 });
      if (T.length > 40) T.shift();
    }
    if (ctx) {
      size();
      window.addEventListener("resize", size, { passive: true });
      for (var i = 0; i < 70; i++) P.push({ x: Math.random(), y: Math.random(), v: 0.0004 + Math.random() * 0.0012, s: 0.6 + Math.random() * 1.8, e: Math.random() < 0.28, w: Math.random() * 6.28 });
    }
    function loop(now) {
      /* la lente vaga da sola quando nessuno la guida */
      if (!RM) {
        if (now - user > 2600) {
          var k = (now - t0) / 1000;
          tx = 0.5 + Math.sin(k * 0.21) * 0.27;
          ty = 0.66 + Math.sin(k * 0.33 + 1) * 0.1;
        }
        x += (tx - x) * 0.08;
        y += (ty - y) * 0.08;
        set();
      }
      if (ctx && !RM && h.getBoundingClientRect().bottom > 0) {
        ctx.clearRect(0, 0, W, Hh);
        P.forEach(function (p) {
          p.w += 0.01;
          if (p.e) {
            p.y -= p.v * 1.4;
            if (p.y < -0.05) {
              p.y = 1.05;
              p.x = Math.random();
            }
          } else {
            p.y += p.v;
            if (p.y > 1.05) {
              p.y = -0.05;
              p.x = Math.random();
            }
          }
          var px = (p.x + Math.sin(p.w) * 0.01) * W,
            py = p.y * Hh;
          ctx.beginPath();
          ctx.fillStyle = p.e ? "rgba(236," + (70 + Math.round(p.s * 30)) + ",70," + (0.35 + 0.3 * Math.sin(p.w * 3)) + ")" : "rgba(160,150,150," + 0.16 * p.s + ")";
          ctx.arc(px, py, p.e ? p.s * 0.9 : p.s * 0.7, 0, 6.283);
          ctx.fill();
        });
        if (T.length > 1) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (var j = 1; j < T.length; j++) {
            var a = T[j - 1],
              b = T[j];
            b.a *= 0.94;
            ctx.strokeStyle = "rgba(240,205,150," + b.a * 0.7 + ")";
            ctx.shadowColor = "rgba(226,54,79,.9)";
            ctx.shadowBlur = 10;
            ctx.lineWidth = 1.6 * b.a + 0.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
          T = T.filter(function (p) {
            return p.a > 0.04;
          });
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  /* le scorciatoie sotto la testata (il calendario si apre dalla clessidra della barra) */
  function quick() {
    qa("[data-shr-cal]").forEach(function (a) {
      if (a.getAttribute("data-on")) return;
      a.setAttribute("data-on", "1");
      a.addEventListener("click", function (e) {
        var b = q(".wg-topbar .al-tt-btn");
        if (!b) return;
        e.preventDefault();
        b.click();
      });
    });
  }

  /* =====================================================================
     IL CODICE: le discussioni della sezione Il Codice si scrivono in BBCode semplice
     e la skin le impagina. Regole di scrittura:
     - una riga tutta in grassetto = un capitolo (finisce nell'indice);
     - una riga tutta in corsivo e breve = un sottotitolo;
     - righe che iniziano con "- " = elenco; con "Nome: testo" diventano voci;
     - "Nota:", "Attenzione:", "Esempio:", "Consiglio:", "Importante:", "In breve:" a inizio riga = riquadri;
     - [tabella: dadi], [tabella: azioni], [tabella: vocazioni], [tabella: talenti], [tabella: rune],
       [tabella: retaggi] = tabelle automatiche;
     - un blocco [code] diventa un modello con il tasto Copia.
     ===================================================================== */
  var MANUAL = [
    ["81309311", "Ambientazione", "New York, 2027: la Notte delle Rune Spente"],
    ["81309310", "Regolamento", "Come si gioca insieme"],
    ["81309309", "Forgiati nel Fuoco Celeste", "Dadi, azioni, vocazioni, talenti"],
    ["81309308", "La scheda", "Come si scrive, con il modello"],
  ];
  var VOC_ACT = { lama: ["Combattere", "Abbattere"], runista: ["Incidere", "Studiare"], segugio: ["Scrutare", "Mirare"], stregone: ["Percepire", "Comandare"], vampiro: ["Muoversi", "Persuadere"], licantropo: ["Combattere", "Scrutare"], fata: ["Ingannare", "Legare"], veggente: ["Percepire", "Studiare"] };
  var TU_M = { sempre: "Sempre attivo", ronda: "1 volta per ronda", scena: "1 volta per scena", resistere: "Per resistere", "tra le ronde": "Tra le ronde" };
  var RETAGGI = [
    ["nephilim", "Nephilim", "Bruciatura", "Tracci una runa per un dado in più o un effetto maggiore. A 4 le rune non attecchiscono più fino al riposo."],
    ["stregone", "Stregoni", "Esaurimento", "Lanci un incantesimo che nessun altro saprebbe lanciare. A 4 la magia si spegne fino al riposo."],
    ["vampiro", "Vampiri", "Sete", "Forza, velocità, fascino oltre l’umano. A 4 il sangue chiama e risponde lui al posto tuo."],
    ["licantropo", "Licantropi", "Luna", "Artigli, olfatto, la forza del lupo. A 4 la bestia prende il sopravvento."],
    ["fata", "Fate", "Vincolo", "Glamour, sentieri nascosti, parole che legano. A 4 una promessa ti lega alla tua Corte."],
    ["mondano", "Mondani", "Velo", "La Vista: vedere ciò che il glamour nasconde. A 4 vedi troppo, tutto insieme."],
  ];
  function mWidget(k) {
    var GODS = window.OLF_GODS || [],
      GLY = window.OLF_GLYPH || function () {
        return "";
      };
    if (k === "azioni")
      return (
        '<div class="shr-mw shr-mw-act">' +
        (window.SHR_ATTR || [])
          .map(function (A, i) {
            return (
              '<section style="--i:' + i + '"><header><b>' + esc(A[1]) + "</b><small>" + esc(A[2]) + "</small></header><ul>" +
              A[3]
                .map(function (x) {
                  return "<li><b>" + esc(x[2]) + "</b><span>" + esc(x[3]) + "</span></li>";
                })
                .join("") +
              "</ul></section>"
            );
          })
          .join("") +
        "</div>"
      );
    if (k === "vocazioni" || k === "archetipi")
      return (
        '<div class="shr-mw shr-mw-voc">' +
        GODS.map(function (g) {
          var a = VOC_ACT[g.k] || [];
          return (
            '<article style="--tc:' + g.c + '"><span class="fc-tal-g">' + GLY(g) + "</span><div><h4>" + esc(g.name) + "</h4><p>" + esc(g.land.split(":").slice(1).join(":").trim() || g.land) + "</p>" +
            (a.length ? '<p class="shr-mw-pts"><i>' + esc(a[0]) + " 2</i><i>" + esc(a[1]) + " 1</i></p>" : "") + "</div></article>"
          );
        }).join("") +
        "</div>"
      );
    if (k === "talenti") {
      var T = window.SHR_TALENTI || {};
      return (
        '<div class="shr-mw shr-mw-tal"><div class="shr-mw-tabs" role="tablist">' +
        GODS.map(function (g, i) {
          return '<button type="button" role="tab" data-t="' + g.k + '" style="--tc:' + g.c + '" aria-selected="' + (i === 0) + '"><span class="fc-tal-g">' + GLY(g) + "</span>" + esc(g.name) + "</button>";
        }).join("") +
        "</div>" +
        GODS.map(function (g, i) {
          return (
            '<div class="fc-tals" data-p="' + g.k + '"' + (i ? " hidden" : "") + ">" +
            (T[g.k] || [])
              .map(function (t, j) {
                return '<article class="fc-tal" style="--tc:' + g.c + ";--i:" + j + '"><span class="fc-tal-g">' + GLY(g) + '</span><div><p class="fc-tal-k">' + esc(g.name + " · " + (TU_M[t[1]] || t[1])) + "</p><h4>" + esc(t[0]) + "</h4><p>" + esc(t[2]) + "</p></div></article>";
              })
              .join("") +
            "</div>"
          );
        }).join("") +
        "</div>"
      );
    }
    if (k === "rune") {
      var RU = window.SHR_RUNE || {};
      return (
        '<div class="shr-mw shr-mw-rune">' +
        Object.keys(RU)
          .map(function (x, i) {
            return '<figure class="shr-glyph" style="--i:' + i + '">' + R(x) + "<figcaption><b>" + esc(RU[x][0]) + "</b><small>" + esc(RU[x][1]) + "</small></figcaption></figure>";
          })
          .join("") +
        "</div>"
      );
    }
    if (k === "retaggi")
      return (
        '<div class="shr-mw shr-mw-ret">' +
        RETAGGI.map(function (x) {
          var p = (window.SHR_POPOLI || []).filter(function (y) {
            return y[0] === x[0];
          })[0];
          return '<article style="--tc:' + (p ? p[3] : "#D4253F") + '"><p class="fc-tal-k">' + esc(x[1]) + "</p><h4>" + esc(x[2]) + '</h4><span class="shr-mw-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span><p>' + esc(x[3]) + "</p></article>";
        }).join("") +
        "</div>"
      );
    if (k === "dadi")
      return (
        '<div class="shr-mw shr-mw-dice">' +
        [
          ["6 6", "is-crit", "Fuoco celeste", "Due 6: riesci, con un vantaggio in più."],
          ["6", "is-ok", "Pulito", "Riesci, senza conseguenze."],
          ["4 5", "is-mix", "Con un prezzo", "Riesci, ma qualcosa costa: una ferita, un rumore, un sospetto."],
          ["1 2 3", "is-ko", "L’Ombra vince", "Non riesci e la situazione peggiora."],
        ]
          .map(function (x) {
            return (
              '<article class="' + x[1] + '"><span class="shr-dice">' +
              x[0]
                .split(" ")
                .map(function (n) {
                  return '<i data-n="' + n + '">' + n + "</i>";
                })
                .join("") +
              "</span><h4>" + x[2] + "</h4><p>" + x[3] + "</p></article>"
            );
          })
          .join("") +
        "</div>"
      );
    return "";
  }
  function manual() {
    if (B.id !== "topic" || !/(^|\s)f65123446(\s|$)/.test(B.className) || q(".shr-man")) return;
    var post = q("#topic .post");
    if (!post) return;
    var host = qa("table.color td", post).sort(function (a, b) {
      return b.textContent.length - a.textContent.length;
    })[0];
    if (!host || host.textContent.trim().length < 40) return;
    var tid = (location.search.match(/[?&]t=(\d+)/) || [])[1] || "",
      idx = -1;
    MANUAL.forEach(function (m, i) {
      if (m[0] === tid) idx = i;
    });
    var title = ((q(".av-thead .mtitle h1") || q(".av-thead .mtitle") || {}).textContent || d.title.split(" - ")[0] || "Il Codice").trim();
    var lines = [],
      cur = [];
    function flush() {
      lines.push({ nodes: cur });
      cur = [];
    }
    Array.prototype.slice.call(host.childNodes).forEach(function (n) {
      if (n.nodeName === "BR") return flush();
      if (n.nodeType === 1 && /^(P|DIV|TABLE|UL|OL|BLOCKQUOTE|H[1-6]|CENTER|HR)$/.test(n.nodeName)) {
        flush();
        lines.push({ block: n });
        return;
      }
      cur.push(n);
    });
    flush();
    function html(nodes) {
      var w = d.createElement("div");
      nodes.forEach(function (n) {
        w.appendChild(n.cloneNode(true));
      });
      return w.innerHTML.trim();
    }
    function only(nodes, tag) {
      var el = nodes.filter(function (n) {
        return !(n.nodeType === 3 && !n.nodeValue.trim());
      });
      return el.length === 1 && el[0].nodeName === tag ? el[0] : null;
    }
    var intro = [],
      secs = [],
      sec = null,
      list = null;
    function put(h) {
      (sec ? sec.body : intro).push(h);
    }
    function endList() {
      if (!list) return;
      var terms = list.every(function (x) {
        return x.t;
      });
      put(
        terms
          ? '<dl class="shr-mdl">' +
              list
                .map(function (x) {
                  return "<div><dt>" + x.t + "</dt><dd>" + x.d + "</dd></div>";
                })
                .join("") +
              "</dl>"
          : '<ul class="shr-mul">' +
              list
                .map(function (x) {
                  return "<li>" + (x.t ? "<b>" + x.t + "</b> " : "") + x.d + "</li>";
                })
                .join("") +
              "</ul>",
      );
      list = null;
    }
    lines.forEach(function (L) {
      if (L.block) {
        endList();
        var bl = L.block;
        if (bl.nodeName === "P" && !sec && bl.textContent.trim()) {
          var ii = q("i", bl);
          if (ii) intro.push('<p class="shr-mlead">' + ii.innerHTML + "</p>");
          return;
        }
        put('<div class="shr-mblock">' + bl.outerHTML + "</div>");
        return;
      }
      var nodes = L.nodes,
        text = nodes
          .map(function (n) {
            return n.textContent;
          })
          .join("")
          .trim();
      if (!text && !nodes.some(function (n) { return n.nodeName === "IMG"; })) return endList();
      var b = only(nodes, "B"),
        it = only(nodes, "I");
      var tb = text.match(/^\[\s*tabella\s*:\s*(azioni|vocazioni|archetipi|talenti|dadi|rune|retaggi)\s*\]$/i);
      if (tb) {
        endList();
        put(mWidget(tb[1].toLowerCase()));
        return;
      }
      if (b && text.length < 90) {
        endList();
        sec = { t: b.innerHTML, body: [] };
        secs.push(sec);
        return;
      }
      if (it && text.length < 70) {
        endList();
        put('<h3 class="shr-mh3">' + it.innerHTML + "</h3>");
        return;
      }
      var h = html(nodes);
      if (/^-\s/.test(text)) {
        h = h.replace(/^(\s|&nbsp;)*-\s*/, "");
        var t = "",
          dd = h,
          mb = h.match(/^<b>([\s\S]*?)<\/b>\s*:?\s*/);
        if (mb) {
          t = mb[1];
          dd = h.slice(mb[0].length);
        } else {
          var k = h.indexOf(": ");
          if (k > 0 && k < 60 && h.slice(0, k).indexOf("<") < 0) {
            t = h.slice(0, k);
            dd = h.slice(k + 2);
          }
        }
        (list = list || []).push({ t: t, d: dd });
        return;
      }
      endList();
      var co = text.match(/^(Nota|Attenzione|Esempio|Consiglio|Importante|In breve)\s*:/i);
      if (co) {
        var kind = co[1].toLowerCase().replace(/\s+/g, "-");
        put('<aside class="shr-mco is-' + kind + '"><b>' + esc(co[1]) + "</b><p>" + h.replace(new RegExp("^(<[^>]+>)*\\s*" + co[1] + "\\s*:\\s*(</[^>]+>)?", "i"), "") + "</p></aside>");
        return;
      }
      if (!sec && !intro.length && it) {
        intro.push('<p class="shr-mlead">' + it.innerHTML + "</p>");
        return;
      }
      put(sec ? "<p>" + h + "</p>" : '<p class="shr-mlead">' + h + "</p>");
    });
    endList();
    if (!secs.length) return;
    var words = host.textContent.split(/\s+/).length,
      mins = Math.max(1, Math.round(words / 200));
    var ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
    function rom(i) {
      return ROM[i] || String(i + 1);
    }
    var art = d.createElement("article");
    art.className = "shr-man";
    art.innerHTML =
      '<header class="shr-man-cover"><span class="shr-man-rune" aria-hidden="true">' + R(["memoria", "equilibrio", "rinascita", "ricerca"][idx] || "memoria") + "</span>" +
      '<p class="shr-man-k"><b>Il Codice</b>' + (idx >= 0 ? "<span>libro " + rom(idx) + " di " + rom(MANUAL.length - 1) + "</span>" : "") + "<span>" + mins + " min di lettura</span><span>" + secs.length + " capitoli</span></p>" +
      "<h1>" + esc(title) + "</h1>" + intro.join("") +
      '<nav class="shr-man-ch" aria-label="I libri del Codice">' +
      MANUAL.map(function (m, i) {
        return '<a href="/?t=' + m[0] + '"' + (i === idx ? ' aria-current="page" class="on"' : "") + "><b>" + rom(i) + "</b><span>" + esc(m[1]) + "<small>" + esc(m[2]) + "</small></span></a>";
      }).join("") +
      "</nav></header>" +
      '<div class="shr-man-body"><nav class="shr-man-toc" aria-label="In questo libro"><p>In questo libro</p><ol>' +
      secs.map(function (x, i) {
        return '<li><a href="#shr-m' + (i + 1) + '"><b>' + rom(i) + "</b>" + x.t + "</a></li>";
      }).join("") +
      '</ol><span class="shr-man-prog" aria-hidden="true"><i></i></span></nav><div class="shr-man-main">' +
      secs.map(function (x, i) {
        return '<section class="shr-man-sec" id="shr-m' + (i + 1) + '"><h2><span>' + rom(i) + "</span>" + x.t + "</h2>" + x.body.join("") + "</section>";
      }).join("") +
      "</div></div>" +
      (idx >= 0
        ? '<footer class="shr-man-nav">' +
          (idx > 0 ? '<a class="is-prev" href="/?t=' + MANUAL[idx - 1][0] + '"><small>&larr; libro precedente</small><b>' + esc(MANUAL[idx - 1][1]) + "</b></a>" : "<span></span>") +
          (idx < MANUAL.length - 1 ? '<a class="is-next" href="/?t=' + MANUAL[idx + 1][0] + '"><small>libro successivo &rarr;</small><b>' + esc(MANUAL[idx + 1][1]) + "</b></a>" : '<a class="is-next" href="/?f=65123449"><small>pronto? &rarr;</small><b>Scrivi la tua scheda</b></a>') +
          "</footer>"
        : "");
    host.innerHTML = "";
    host.appendChild(art);
    H.classList.add("shr-manual");
    var td = host.closest("table.color");
    td = td ? td.closest("td") : null;
    if (td) td.classList.add("shr-man-td");
    qa(".shr-mblock .code_top", art).forEach(function (top) {
      var code = top.parentNode.querySelector(".code");
      if (!code) return;
      var bt = d.createElement("button");
      bt.type = "button";
      bt.className = "shr-mcopy";
      bt.textContent = "Copia";
      bt.addEventListener("click", function () {
        var txt = code.innerText;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
          .then(function () {
            bt.textContent = "Copiato";
            bt.classList.add("is-ok");
            setTimeout(function () {
              bt.textContent = "Copia";
              bt.classList.remove("is-ok");
            }, 1800);
          })
          .catch(function () {
            var r = d.createRange();
            r.selectNodeContents(code);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(r);
          });
      });
      top.appendChild(bt);
    });
    art.addEventListener("click", function (e) {
      var b = e.target.closest(".shr-mw-tabs button");
      if (!b) return;
      var w = b.closest(".shr-mw-tal"),
        k = attr(b, "data-t");
      qa(".shr-mw-tabs button", w).forEach(function (x) {
        x.setAttribute("aria-selected", String(x === b));
      });
      qa(".fc-tals", w).forEach(function (p) {
        p.hidden = attr(p, "data-p") !== k;
      });
    });
    /* l'indice segue la lettura, e la barra sotto l'indice dice quanto manca */
    var links = qa(".shr-man-toc a", art),
      prog = q(".shr-man-prog i", art);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (en) {
          en.forEach(function (x) {
            if (!x.isIntersecting) return;
            links.forEach(function (l) {
              l.classList.toggle("on", l.getAttribute("href") === "#" + x.target.id);
            });
          });
        },
        { rootMargin: "-20% 0px -70% 0px" },
      );
      qa(".shr-man-sec", art).forEach(function (x) {
        io.observe(x);
      });
    }
    var main = q(".shr-man-main", art);
    window.addEventListener(
      "scroll",
      function () {
        if (!prog || !main) return;
        var r = main.getBoundingClientRect(),
          p = Math.max(0, Math.min(1, (innerHeight * 0.3 - r.top) / Math.max(1, r.height - innerHeight * 0.4)));
        prog.style.width = Math.round(p * 100) + "%";
      },
      { passive: true },
    );
    /* i link interni scorrono dolcemente */
    art.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#shr-m"]');
      if (!a) return;
      var t = q(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", a.getAttribute("href"));
    });
  }

  /* ---------- Prestavolti: la galleria si compone da sola dalle schede ---------- */
  function prestavolti() {
    if (B.id !== "forum" || !/[?&]f=65123450(&|$)/.test(location.search) || q(".ex-pv")) return;
    var host = q(".forum") || q(".mainbg");
    if (!host || !window.OLF_PG) return;
    var box = d.createElement("section");
    box.className = "ex-pv";
    box.innerHTML =
      '<header class="ex-pv-h"><span class="ex-pv-k">Il Registro dei volti</span><h2>Volti gi&agrave; registrati</h2><p>Si aggiorna da sola con le schede: il volto di ogni personaggio approvato o in revisione. Prima di prenotare, controlla che il tuo non sia gi&agrave; preso.</p></header><div class="ex-pv-grid"><p class="ex-pv-wait">Il Conclave sfoglia il Registro&hellip;</p></div>';
    host.parentNode.insertBefore(box, host);
    window.OLF_PG.index()
      .then(function (ix) {
        return Promise.all(ix.list.map(window.OLF_PG.sheet));
      })
      .then(function (list) {
        var g = q(".ex-pv-grid", box);
        list = list.filter(function (c) {
          return c && c.nome;
        });
        list.sort(function (a, b) {
          return String(a.pv || a.nome).localeCompare(String(b.pv || b.nome));
        });
        if (!list.length) {
          g.innerHTML = '<p class="ex-pv-wait">Nessun volto registrato, per ora: il primo &egrave; tuo.</p>';
          return;
        }
        g.innerHTML = list
          .map(function (c) {
            var v = vOf(c);
            return (
              '<a class="ex-pv-i' + (c.sheet && c.sheet.ok ? "" : " is-pend") + '" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#D4253F") + '"><span class="ex-pv-pic">' +
              (/^https?:/.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span>" + (c.pv ? "<b>" + esc(c.pv) + "</b><small>" + esc(c.nome) : "<b>" + esc(c.nome) + "</b><small>volto da indicare") + (c.nick ? " &middot; " + esc(c.nick) : "") + "</small>" +
              (c.sheet && c.sheet.ok ? "" : "<em>in revisione</em>") + "</a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  function home() {
    if (FRAMED) return;
    manual();
    prestavolti();
    if (B.id !== "board") return;
    icons();
    hero();
    quick();
    clock();
    sunTimes();
    moon();
    weather();
    levels();
    online();
    census();
    arrivals();
    map();
  }

  /* ---------- avvio: subito, poi quando il motore ha costruito la pagina ---------- */
  function all() {
    try {
      decorate();
    } catch (e) {}
    try {
      home();
    } catch (e) {}
  }
  all();
  function run(W) {
    W.after = W.after || [];
    W.after.push(all);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  var tm = 0,
    until = Date.now() + 20000;
  if ("MutationObserver" in window)
    new MutationObserver(function () {
      if (Date.now() > until) return;
      clearTimeout(tm);
      tm = setTimeout(decorate, 180);
    }).observe(B, { childList: true, subtree: true });
  setTimeout(all, 1200);
  setTimeout(all, 3500);
})();

/* =====================================================================
   OLTRE LA FOSCHIA - il Messaggio Iride
   Una finestra arcobaleno che si apre da ogni pagina (la moneta dell'Iride nella
   barra, o Alt+I): "Il Falo'" e' la tagboard del Campo come una chat, "Messaggi
   privati" e' il vero Messenger di ForumFree. Dentro la finestra le pagine si mostrano in versione
   compatta (html.olf-framed).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    CID = "1090160",
    HOME = "https://shrgdr.forumfree.it",
    MSG = "https://msg.forumfree.it/?act=Msg&CODE=01&c=" + CID,
    NEW = "https://msg.forumfree.it/?act=Msg&CODE=04&c=" + CID,
    framed = false;
  try {
    framed = window.self !== window.top;
  } catch (e) {
    framed = true;
  }
  var onMsg = /(^|\.)msg\.forumfree\.it$/i.test(location.hostname);
  if (onMsg) H.classList.add("olf-on-msg");

  /* ---------- dentro la finestra ---------- */
  if (framed) {
    H.classList.add("olf-framed");
    if (onMsg) H.classList.add("olf-fr-msg");
    var falo = /[?&]olf=falo(&|$)/.test(location.search);
    if (falo) H.classList.add("olf-fr-falo");
    /* i collegamenti che escono dal Messenger o dal falo' si aprono nella pagina vera */
    d.addEventListener(
      "click",
      function (e) {
        var a = e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        var raw = a.getAttribute("href") || "";
        if (!raw || raw.charAt(0) === "#" || /^javascript:/i.test(raw) || a.target === "_blank") return;
        var u = a.href;
        if (onMsg && /msg\.forumfree\.it/i.test(u) && /act=Msg/i.test(u)) return;
        a.target = "_top";
      },
      true,
    );
    if (falo) {
      var tries = 0;
      var lift = function () {
        var hub = d.querySelector(".mx-iris") || d.querySelector(".wg-hub");
        if (!hub || !d.body) {
          if (tries++ < 40) setTimeout(lift, 150);
          return;
        }
        if (d.querySelector(".olf-falo-root")) return;
        var root = d.createElement("div");
        root.className = "olf-falo-root";
        d.body.insertBefore(root, d.body.firstChild);
        root.appendChild(hub);
      };
      if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", lift);
      else lift();
    }
    return;
  }

  /* ---------- la finestra, su ogni pagina del forum ---------- */
  var box = null;
  function store(k, v) {
    try {
      if (arguments.length < 2) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function build() {
    if (box) return box;
    box = d.createElement("div");
    box.id = "olf-iris";
    box.className = "olf-iris";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Il Messaggio di fuoco");
    box.hidden = true;
    box.innerHTML =
      '<div class="olf-iris-in">' +
      '<div class="olf-iris-bar"><span class="olf-iris-dots"><button type="button" class="olf-iris-x" aria-label="Chiudi"></button><i></i><i></i></span><span class="shr-fire-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5c1.2 4 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.6-4.4 2.7-5.4 0 2.2 1 3.3 2.3 3.3 0-3.2-1-5.8.5-8.4z"/></svg></span>' +
      '<span class="olf-iris-tt"><b>Messaggio di fuoco</b><em>la carta brucia, le parole arrivano</em></span>' +
      '<a class="olf-iris-out" href="' + MSG + '" title="Apri il Messenger a tutta pagina" aria-label="Apri il Messenger a tutta pagina"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a></div>' +
      '<div class="olf-iris-tabs" role="tablist"><button type="button" role="tab" data-p="falo">Il fuoco</button><button type="button" role="tab" data-p="msg">Messaggi privati</button></div>' +
      '<div class="olf-iris-body"><div class="olf-iris-wait"><span class="olf-iris-rb"></span><p>La carta prende fuoco&hellip;</p></div>' +
      '<iframe data-p="falo" title="Il fuoco: la tagboard di Shadowhunters Rebirth" hidden></iframe><iframe data-p="msg" title="Messaggi privati" hidden></iframe></div>' +
      '<div class="olf-iris-foot" data-for="falo"><span>Il fuoco lo leggono tutti: per i segreti, scrivete in privato.</span></div>' +
      '<div class="olf-iris-foot" data-for="msg" hidden><button type="button" class="olf-iris-new">+ Nuovo messaggio</button><button type="button" class="olf-iris-inbox">In arrivo</button></div>' +
      "</div>";
    d.body.appendChild(box);
    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest(".olf-iris-x")) close();
      var tab = t.closest(".olf-iris-tabs button");
      if (tab) show(tab.getAttribute("data-p"));
      if (t.closest(".olf-iris-new")) load("msg", NEW, true);
      if (t.closest(".olf-iris-inbox")) load("msg", MSG, true);
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.addEventListener("load", function () {
        if (!f.hidden) box.classList.add("is-ready");
      });
    });
    return box;
  }
  function load(p, url, force) {
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (!f.getAttribute("src") || force) {
      box.classList.remove("is-ready");
      f.setAttribute("src", url);
    }
  }
  function show(p) {
    build();
    store("olf-iris-p", p);
    box.querySelectorAll(".olf-iris-tabs button").forEach(function (b) {
      var on = b.getAttribute("data-p") === p;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", String(on));
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.hidden = f.getAttribute("data-p") !== p;
    });
    box.querySelectorAll(".olf-iris-foot").forEach(function (x) {
      x.hidden = x.getAttribute("data-for") !== p;
    });
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (f.getAttribute("src")) box.classList.add("is-ready");
    else load(p, p === "msg" ? MSG : HOME + "/?olf=falo");
  }
  function open(p) {
    build();
    box.hidden = false;
    d.body.classList.add("olf-iris-open");
    show(p || store("olf-iris-p") || "falo");
  }
  function close() {
    if (!box) return;
    box.hidden = true;
    d.body.classList.remove("olf-iris-open");
  }
  function toggle(p) {
    if (box && !box.hidden) close();
    else open(p);
  }
  window.OLF_IRIS = { open: open, close: close, toggle: toggle };
  if (onMsg) return;
  /* la moneta dell'Iride nella barra apre la finestra invece del menu */
  d.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest ? e.target.closest(".wg-topbar li.av-m-msg > a, [data-olf='iris']") : null;
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      toggle(a.getAttribute("data-iris") || "");
    },
    true,
  );
  d.addEventListener("keydown", function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "i" || e.key === "I" || e.code === "KeyI")) {
      e.preventDefault();
      toggle();
    } else if (e.key === "Escape" && box && !box.hidden) close();
  });
})();

