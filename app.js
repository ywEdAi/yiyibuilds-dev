/* ------------------------------------------------------------------
   yiyi-builds.dev — behavior
   1. i18n        2. render       3. workbench drag       4. layers
   All content is authored locally in content.js, so template strings
   may contain intentional markup (<br>, entities).
------------------------------------------------------------------ */
(function () {
  "use strict";

  var D = window.YI;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var lang = "en";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var wide = window.matchMedia("(min-width: 821px)");
  var lastFocus = null;

  /* t(field) -> the string for the current language */
  function t(field) {
    if (field == null) return "";
    return typeof field === "string" ? field : (field[lang] || field.en || "");
  }
  function ui(key) { return (D.ui[lang] && D.ui[lang][key]) || D.ui.en[key] || ""; }

  /* ================= artifacts =================
     Abstract, tone-coloured. No screenshots anywhere on this site.
     Each takes the same 200x160 box so it works small (bench) and
     large (build block). ================================ */
  var ART = {
    /* Verso — a manuscript with one revision held up for review */
    manuscript: '<svg viewBox="0 0 200 160" role="img" aria-label="Lines of a manuscript with one passage held for review">' +
      '<g stroke="var(--tone-ink)" stroke-width="3" stroke-linecap="round" opacity=".28">' +
      '<path d="M32 30h96M32 42h116M32 54h74"/><path d="M32 106h116M32 118h88M32 130h104"/></g>' +
      '<rect x="26" y="64" width="130" height="30" rx="6" fill="#fff" stroke="var(--tone-ink)" stroke-width="2.4"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="3" stroke-linecap="round"><path d="M36 74h92M36 84h56"/></g>' +
      '<circle cx="168" cy="79" r="13" fill="var(--tone-ink)"/>' +
      '<path d="M162 79l4.5 4.5L175 75" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',

    /* Coach Presence — the line between two sessions */
    throughline: '<svg viewBox="0 0 200 160" role="img" aria-label="A line running between two sessions with checkpoints along it">' +
      '<path d="M24 80h152" stroke="var(--tone-ink)" stroke-width="2" stroke-dasharray="5 7" opacity=".45"/>' +
      '<circle cx="30" cy="80" r="13" fill="var(--tone-ink)"/><circle cx="170" cy="80" r="13" fill="var(--tone-ink)"/>' +
      '<g fill="#fff" stroke="var(--tone-ink)" stroke-width="2.4">' +
      '<circle cx="72" cy="80" r="8"/><circle cx="100" cy="80" r="8"/><circle cx="128" cy="80" r="8"/></g>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round" opacity=".6">' +
      '<path d="M72 62v-12M100 62v-20M128 62v-12"/></g>' +
      '<g stroke="var(--tone-ink)" stroke-width="3" stroke-linecap="round" opacity=".3">' +
      '<path d="M64 108h16M92 108h16M120 108h16M60 120h24M88 120h24M116 120h24"/></g>' +
      '</svg>',

    /* Omniverse — prose and structure, edits flowing both ways */
    textgraph: '<svg viewBox="0 0 200 160" role="img" aria-label="A column of prose beside nested structure, with edits flowing both ways">' +
      '<rect x="18" y="26" width="66" height="108" rx="7" fill="#fff" stroke="var(--tone-ink)" stroke-width="2.2"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round" opacity=".35">' +
      '<path d="M28 42h46M28 52h38M28 62h46M28 78h30M28 96h46M28 106h34M28 116h42"/></g>' +
      '<rect x="116" y="26" width="66" height="108" rx="7" fill="#fff" stroke="var(--tone-ink)" stroke-width="2.2"/>' +
      '<rect x="126" y="38" width="46" height="26" rx="5" fill="var(--tone)" opacity=".5"/>' +
      '<rect x="126" y="72" width="30" height="22" rx="5" fill="var(--tone)" opacity=".32"/>' +
      '<rect x="126" y="102" width="46" height="20" rx="5" fill="var(--tone)" opacity=".32"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M92 68h16M104 64l5 4-5 4"/><path d="M108 96H92M96 92l-5 4 5 4"/></g>' +
      '</svg>',

    /* Tako — a conversation that hardens into a shareable object */
    artifactcard: '<svg viewBox="0 0 200 160" role="img" aria-label="A speech bubble becoming a solid, shareable card">' +
      '<path d="M22 30h72a7 7 0 017 7v40a7 7 0 01-7 7H44l-14 14V84h-8a7 7 0 01-7-7V37a7 7 0 017-7z" ' +
      'fill="none" stroke="var(--tone-ink)" stroke-width="2.2" stroke-dasharray="6 5" opacity=".65"/>' +
      '<rect x="94" y="52" width="82" height="88" rx="9" fill="#fff" stroke="var(--tone-ink)" stroke-width="2.6"/>' +
      '<rect x="94" y="52" width="82" height="20" rx="9" fill="var(--tone)" opacity=".55"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="3" stroke-linecap="round" opacity=".35">' +
      '<path d="M106 88h58M106 100h44M106 112h52"/></g>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M150 30h22v22"/><path d="M172 30l-22 22"/></g>' +
      '</svg>',

    /* VideoSensei — footage, one segment pulled out and worked on */
    filmstrip: '<svg viewBox="0 0 200 160" role="img" aria-label="A strip of footage with one segment pulled out for practice">' +
      '<rect x="16" y="34" width="168" height="46" rx="6" fill="#fff" stroke="var(--tone-ink)" stroke-width="2.2"/>' +
      '<g fill="var(--tone)" opacity=".3"><rect x="24" y="42" width="30" height="30" rx="3"/>' +
      '<rect x="98" y="42" width="30" height="30" rx="3"/><rect x="136" y="42" width="30" height="30" rx="3"/></g>' +
      '<rect x="60" y="38" width="34" height="38" rx="4" fill="var(--tone-ink)"/>' +
      '<path d="M72 50l12 7-12 7z" fill="#fff"/>' +
      '<path d="M77 84v14" stroke="var(--tone-ink)" stroke-width="2.4" stroke-dasharray="4 4"/>' +
      '<rect x="30" y="100" width="140" height="38" rx="7" fill="#fff" stroke="var(--tone-ink)" stroke-width="2.4"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="3" stroke-linecap="round" opacity=".35">' +
      '<path d="M42 112h64M42 124h96"/></g>' +
      '<circle cx="120" cy="112" r="4.5" fill="var(--tone-ink)"/>' +
      '</svg>',

    /* Pedagogy Map — methods laid side by side to be compared */
    tiles: '<svg viewBox="0 0 200 160" role="img" aria-label="Teaching methods laid side by side as comparable tiles">' +
      '<g fill="#fff" stroke="var(--tone-ink)" stroke-width="2.2">' +
      '<rect x="20" y="24" width="48" height="36" rx="5"/><rect x="76" y="24" width="48" height="36" rx="5"/>' +
      '<rect x="132" y="24" width="48" height="36" rx="5"/><rect x="20" y="68" width="48" height="36" rx="5"/>' +
      '<rect x="76" y="68" width="48" height="36" rx="5"/><rect x="132" y="68" width="48" height="36" rx="5"/>' +
      '<rect x="20" y="112" width="48" height="30" rx="5"/><rect x="76" y="112" width="48" height="30" rx="5"/>' +
      '<rect x="132" y="112" width="48" height="30" rx="5"/></g>' +
      '<g fill="var(--tone)"><rect x="26" y="32" width="26" height="6" rx="3" opacity=".7"/>' +
      '<rect x="82" y="32" width="34" height="6" rx="3" opacity=".45"/><rect x="138" y="32" width="18" height="6" rx="3" opacity=".8"/>' +
      '<rect x="26" y="76" width="34" height="6" rx="3" opacity=".5"/><rect x="82" y="76" width="20" height="6" rx="3" opacity=".85"/>' +
      '<rect x="138" y="76" width="30" height="6" rx="3" opacity=".4"/></g>' +
      '<rect x="74" y="66" width="52" height="40" rx="6" fill="none" stroke="var(--tone-ink)" stroke-width="3"/>' +
      '</svg>',

    /* Paper → Intervention — a page turned into runnable steps */
    pagesteps: '<svg viewBox="0 0 200 160" role="img" aria-label="A research page turned into a sequence of runnable steps">' +
      '<path d="M22 22h52l14 14v102H22z" fill="#fff" stroke="var(--tone-ink)" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M74 22v14h14" fill="none" stroke="var(--tone-ink)" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round" opacity=".33">' +
      '<path d="M32 52h44M32 62h36M32 72h44M32 88h28M32 104h44M32 114h32"/></g>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M98 80h16M109 75l6 5-6 5"/></g>' +
      '<g fill="#fff" stroke="var(--tone-ink)" stroke-width="2.2">' +
      '<rect x="122" y="34" width="58" height="26" rx="6"/><rect x="122" y="68" width="58" height="26" rx="6"/>' +
      '<rect x="122" y="102" width="58" height="26" rx="6"/></g>' +
      '<g fill="var(--tone-ink)"><circle cx="134" cy="47" r="4"/><circle cx="134" cy="81" r="4"/><circle cx="134" cy="115" r="4"/></g>' +
      '<g stroke="var(--tone)" stroke-width="4" stroke-linecap="round"><path d="M146 47h22M146 81h16M146 115h24"/></g>' +
      '</svg>',

    /* History Timeline — time as something you can move through */
    timeline: '<svg viewBox="0 0 200 160" role="img" aria-label="A timeline with a handle that can be moved through time">' +
      '<path d="M20 96h160" stroke="var(--tone-ink)" stroke-width="2.4" stroke-linecap="round"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.4" stroke-linecap="round" opacity=".45">' +
      '<path d="M34 96V74M52 96V84M70 96V66M88 96V84M106 96V56M124 96V82M142 96V70M160 96V84M176 96V78"/></g>' +
      '<g fill="var(--tone)" opacity=".55"><circle cx="70" cy="62" r="5"/><circle cx="106" cy="52" r="6"/><circle cx="142" cy="66" r="5"/></g>' +
      '<rect x="96" y="88" width="20" height="16" rx="5" fill="var(--tone-ink)"/>' +
      '<path d="M106 110v14" stroke="var(--tone-ink)" stroke-width="2.4" stroke-linecap="round"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7">' +
      '<path d="M78 132h-14M69 127l-5 5 5 5"/><path d="M134 132h14M143 127l5 5-5 5"/></g>' +
      '</svg>'
  };
  function art(key) { return ART[key] || ""; }

  /* ================= bench layout =================
     Hand-placed, as fractions of the free space, so nothing can ever
     fall outside the table at any viewport width. Objects that share a
     through-line are deliberately NOT placed next to each other — the
     whole point is that you have to carry one across to the other. */
  var BENCH = [
    { ref: "build:verso",              fx: .00, fy: .02, w: 130, tilt: -2.5 },
    { ref: "build:tako",               fx: .44, fy: .00, w: 120, tilt:  1.8 },
    { ref: "build:sensei",             fx: .96, fy: .09, w: 128, tilt: -1.4 },
    { ref: "build:omniverse",          fx: .14, fy: .40, w: 134, tilt:  2.2 },
    { ref: "build:coach",              fx: .66, fy: .36, w: 128, tilt: -1.8 },
    { ref: "small:pedagogy-map",       fx: 1.0, fy: .68, w: 118, tilt:  1.5 },
    { ref: "small:paper-intervention", fx: .04, fy: .96, w: 130, tilt: -2.0 },
    { ref: "small:history-timeline",   fx: .50, fy: .78, w: 122, tilt:  1.2 }
  ];

  /* Door previews. Same rule as ART: hand-authored, tone-coloured,
     no screenshots. Each shows what is behind the door rather than
     decorating it, and comes alive on hover. 200x80 strip. */
  var DOOR_ART = {
    /* Work — the builds, stacked, ready to be dealt out */
    stack: '<svg viewBox="0 0 200 80" class="da da-stack" aria-hidden="true">' +
      '<g fill="#fffefb" stroke="var(--tone-ink)" stroke-width="2">' +
      '<rect class="k k3" x="56" y="8" width="94" height="58" rx="9"/>' +
      '<rect class="k k2" x="42" y="14" width="94" height="58" rx="9"/>' +
      '<rect class="k k1" x="28" y="20" width="94" height="58" rx="9"/></g>' +
      '<g stroke="var(--tone-ink)" stroke-width="3.4" stroke-linecap="round" opacity=".42">' +
      '<path d="M42 40h64M42 53h40"/></g></svg>',

    /* Atlas — the same objects, but wired up and laid out at once */
    constellation: '<svg viewBox="0 0 200 80" class="da da-map" aria-hidden="true">' +
      '<g class="ed" fill="none" stroke="var(--tone-ink)" stroke-width="1.7" stroke-dasharray="4 5">' +
      '<path d="M30 58L72 24"/><path d="M72 24L124 44"/><path d="M124 44L172 20"/>' +
      '<path d="M72 24L98 66"/><path d="M98 66L124 44"/></g>' +
      '<g fill="var(--tone-ink)">' +
      '<circle class="nd n1" cx="30" cy="58" r="5.5"/><circle class="nd n2" cx="72" cy="24" r="7.5"/>' +
      '<circle class="nd n3" cx="124" cy="44" r="6.5"/><circle class="nd n4" cx="172" cy="20" r="5"/>' +
      '<circle class="nd n5" cx="98" cy="66" r="5"/></g></svg>',

    /* Elsewhere — one thing said, carried outward to several places */
    broadcast: '<svg viewBox="0 0 200 80" class="da da-out" aria-hidden="true">' +
      '<circle cx="42" cy="40" r="7.5" fill="var(--tone-ink)"/>' +
      '<g fill="none" stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round">' +
      '<path class="w w1" d="M60 26a30 30 0 010 28"/>' +
      '<path class="w w2" d="M78 18a48 48 0 010 44"/>' +
      '<path class="w w3" d="M96 10a66 66 0 010 60"/></g>' +
      '<g fill="var(--tone-ink)" opacity=".55">' +
      '<circle class="pt p1" cx="132" cy="22" r="4.5"/><circle class="pt p2" cx="158" cy="42" r="4.5"/>' +
      '<circle class="pt p3" cx="128" cy="60" r="4.5"/><circle class="pt p4" cx="176" cy="18" r="3.5"/></g></svg>'
  };

  /* Channel previews. Same idea, one per medium: what the thing
     actually looks like when you get there. */
  var CHANNEL_ART = {
    /* GitHub — a history with branches, which is what a repo is */
    repo: '<svg viewBox="0 0 200 80" class="da da-repo" aria-hidden="true">' +
      '<g fill="none" stroke="var(--tone-ink)" stroke-width="2.2" stroke-linecap="round" opacity=".55">' +
      '<path d="M28 40h144"/><path d="M60 40c0-15 9-22 26-22"/><path d="M110 40c0 15 9 22 26 22"/></g>' +
      '<g fill="var(--tone-ink)">' +
      '<circle class="cm c1" cx="28" cy="40" r="5.5"/><circle class="cm c2" cx="86" cy="18" r="5"/>' +
      '<circle class="cm c3" cx="110" cy="40" r="5.5"/><circle class="cm c4" cx="136" cy="62" r="5"/>' +
      '<circle class="cm c5" cx="172" cy="40" r="6.5"/></g></svg>',

    /* 小红书 — a short stack of picture-and-caption notes */
    notes: '<svg viewBox="0 0 200 80" class="da da-notes" aria-hidden="true">' +
      '<g fill="#fffefb" stroke="var(--tone-ink)" stroke-width="2">' +
      '<rect class="nt n3" x="98" y="12" width="52" height="60" rx="7"/>' +
      '<rect class="nt n2" x="72" y="8" width="52" height="60" rx="7"/>' +
      '<rect class="nt n1" x="46" y="14" width="52" height="60" rx="7"/></g>' +
      '<rect x="54" y="22" width="36" height="22" rx="4" fill="var(--tone-ink)" opacity=".3"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round" opacity=".45">' +
      '<path d="M54 54h36M54 63h21"/></g></svg>',

    /* Substack — a column of prose with a drop cap */
    letter: '<svg viewBox="0 0 200 80" class="da da-letter" aria-hidden="true">' +
      '<rect x="34" y="10" width="132" height="60" rx="7" fill="#fffefb" stroke="var(--tone-ink)" stroke-width="2"/>' +
      '<rect class="cap" x="44" y="20" width="21" height="21" rx="4" fill="var(--tone-ink)"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round" opacity=".42">' +
      '<path class="ln l1" d="M73 25h83"/><path class="ln l2" d="M73 36h70"/>' +
      '<path class="ln l3" d="M44 51h112"/><path class="ln l4" d="M44 61h62"/></g></svg>',

    /* Podcast — a conversation with a waveform to enter through */
    wave: '<svg viewBox="0 0 200 80" class="da da-wave" aria-hidden="true">' +
      '<g fill="var(--tone-ink)"><rect class="bx" x="40" y="33" width="6" height="14" rx="3"/><rect class="bx" x="52" y="27" width="6" height="26" rx="3"/><rect class="bx" x="64" y="20" width="6" height="40" rx="3"/><rect class="bx" x="76" y="30" width="6" height="20" rx="3"/><rect class="bx" x="88" y="14" width="6" height="52" rx="3"/><rect class="bx" x="100" y="24" width="6" height="32" rx="3"/><rect class="bx" x="112" y="10" width="6" height="60" rx="3"/><rect class="bx" x="124" y="28" width="6" height="24" rx="3"/><rect class="bx" x="136" y="18" width="6" height="44" rx="3"/><rect class="bx" x="148" y="31" width="6" height="18" rx="3"/><rect class="bx" x="160" y="26" width="6" height="28" rx="3"/></g></svg>',

    /* LinkedIn — a record, read top to bottom */
    profile: '<svg viewBox="0 0 200 80" class="da da-profile" aria-hidden="true">' +
      '<rect x="34" y="10" width="132" height="60" rx="7" fill="#fffefb" stroke="var(--tone-ink)" stroke-width="2"/>' +
      '<circle class="av" cx="61" cy="31" r="11.5" fill="var(--tone-ink)"/>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round" opacity=".45">' +
      '<path class="ln l1" d="M82 26h58"/><path class="ln l2" d="M82 37h36"/></g>' +
      '<g stroke="var(--tone-ink)" stroke-width="2.6" stroke-linecap="round" opacity=".26">' +
      '<path class="ln l3" d="M46 53h108"/><path class="ln l4" d="M46 62h70"/></g></svg>',

    /* X — a short, public line in motion */
    x: '<svg viewBox="0 0 200 80" class="da da-x" aria-hidden="true">' +
      '<g fill="none" stroke="var(--tone-ink)" stroke-width="3" stroke-linecap="round">' +
      '<path d="M48 18l104 44M152 18L48 62"/></g>' +
      '<g fill="var(--tone)"><circle cx="48" cy="18" r="5"/><circle cx="152" cy="62" r="5"/>' +
      '<circle cx="152" cy="18" r="5"/><circle cx="48" cy="62" r="5"/></g></svg>'
  };

  /* Counts under each door are computed, never typed, so they cannot
     drift away from the data on the page they lead to. */
  var COUNTS = {
    builds:   function () { return D.builds.length; },
    small:    function () { return D.smallThings.length; },
    systems:  function () { return D.systems.length; },
    objects:  function () { return D.builds.length + D.smallThings.length; },
    lines:    function () { return D.lines.length; },
    channels: function () { return D.elsewhere.length; },
    stages:   function () { return D.talks.length; }
  };
  var COUNT_KEY = { builds: "statBuilds", small: "statExperiments", systems: "statSystems",
                    objects: "statObjects", lines: "statLines",
                    channels: "statChannels", stages: "statStages" };

  function lookup(ref) {
    var p = ref.split(":"), kind = p[0], id = p[1], i;
    var pool = kind === "build" ? D.builds : D.smallThings;
    for (i = 0; i < pool.length; i++) if (pool[i].id === id) return { kind: kind, item: pool[i] };
    return null;
  }

  /* ================= render =================
     Every section is optional: each page carries only the hosts it
     needs, so every render function no-ops when its host is absent. */

  function renderBench() {
    var host = $("#bench-items"); if (!host) return;
    hideReveal();
    host.innerHTML = BENCH.map(function (slot) {
      var hit = lookup(slot.ref); if (!hit) return "";
      var it = hit.item;
      var tone = it.tone || "blue";
      var title = hit.kind === "build" ? it.title : t(it.title);
      var kind = hit.kind === "build" ? t(it.kind) : ui("benchKind");
      return '<li data-slot="' + slot.ref + '" data-id="' + it.id + '">' +
        '<button class="obj" type="button" data-tone="' + tone + '" data-open="' + slot.ref + '"' +
        ' style="--w:' + slot.w + 'px;--tilt:' + slot.tilt + 'deg">' +
        '<span class="obj-art" aria-hidden="true">' + art(it.artifact) + '</span>' +
        '<span class="obj-kind">' + kind + '</span>' +
        '<span class="obj-title">' + title + '</span>' +
        '</button></li>';
    }).join("");
    layoutBench();
  }

  /* the three facts under the hero line */
  function renderFacts() {
    var host = $("#hero-facts"); if (!host) return;
    host.innerHTML = D.facts.map(function (f) { return "<li>" + t(f) + "</li>"; }).join("");
  }

  function layoutBench() {
    var bench = $("#bench");
    if (!bench || !wide.matches) return;
    var bw = bench.clientWidth, bh = bench.clientHeight;
    $$("#bench-items > li").forEach(function (li, i) {
      var slot = BENCH[i]; if (!slot) return;
      var ow = li.offsetWidth, oh = li.offsetHeight;
      li.style.left = Math.round(slot.fx * Math.max(0, bw - ow)) + "px";
      li.style.top = Math.round(slot.fy * Math.max(0, bh - oh)) + "px";
    });
  }

  /* ================= through-lines =================
     The reason the bench exists. Four lines run through the eight
     objects; carrying one object onto another surfaces the line they
     share, for a moment, then lets it go. Deliberately unlike the
     Atlas: nothing stays drawn, and you see two at a time, not all.
     Discovery is per-session on purpose — it should be replayable. */
  var found = {};
  var noteTimer = null;

  function linesFor(id) {
    return D.lines.filter(function (l) { return l.members.indexOf(id) >= 0; });
  }
  function sharedLines(a, b) {
    return D.lines.filter(function (l) {
      return l.members.indexOf(a) >= 0 && l.members.indexOf(b) >= 0;
    });
  }
  function foundCount() { return Object.keys(found).length; }

  function renderScore() {
    var host = $("#bench-score"); if (!host) return;
    host.innerHTML = D.lines.map(function (l) {
      return '<i data-tone="' + l.tone + '"' + (found[l.id] ? ' class="on"' : "") + ' aria-hidden="true"></i>';
    }).join("") + "<span>" + ui("benchFound") + " " + foundCount() + "/" + D.lines.length + "</span>";
  }

  /* the hint has to tell the truth about the device: below 820px the
     objects are a static grid and there is nothing to drag. */
  function syncHint() {
    var h = $("#bench-hint"); if (!h) return;
    h.dataset.i18n = wide.matches ? "benchHint" : "benchHintTouch";
    h.textContent = ui(h.dataset.i18n);
  }

  /* dim everything that has nothing in common with the held object */
  function setKin(id) {
    var kin = {};
    if (id) linesFor(id).forEach(function (l) {
      l.members.forEach(function (m) { if (m !== id) kin[m] = 1; });
    });
    $$("#bench-items > li").forEach(function (li) {
      var isKin = !!kin[li.dataset.id];
      li.classList.toggle("is-kin", isKin);
      li.classList.toggle("is-dim", !!id && !isKin && li.dataset.id !== id);
    });
  }

  function drawThread(a, b, on) {
    var svg = $("#bench-thread"), bench = $("#bench");
    if (!svg || !bench) return;
    if (!on) { svg.classList.remove("on"); return; }
    var r = bench.getBoundingClientRect(),
        ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(),
        ln = svg.querySelector("line");
    ln.setAttribute("x1", ra.left - r.left + ra.width / 2);
    ln.setAttribute("y1", ra.top - r.top + ra.height / 2);
    ln.setAttribute("x2", rb.left - r.left + rb.width / 2);
    ln.setAttribute("y2", rb.top - r.top + rb.height / 2);
    svg.classList.add("on");
  }

  function hideReveal() {
    window.clearTimeout(noteTimer);
    $$("#bench-items > li").forEach(function (li) {
      li.classList.remove("is-linked");
      /* give each card its own colour back */
      var obj = li.querySelector(".obj");
      if (obj && li.dataset.ownTone) { obj.dataset.tone = li.dataset.ownTone; }
    });
    drawThread(null, null, false);
    var note = $("#bench-note"); if (note) note.hidden = true;
  }

  /* dropping one card on another buries it; slide it alongside instead,
     so you can see the pair the line is about */
  function snapBeside(li, target) {
    var bench = $("#bench"), gap = 14,
        tx = target.offsetLeft, ty = target.offsetTop,
        tw = target.offsetWidth, w = li.offsetWidth, h = li.offsetHeight,
        x = tx + tw + gap;
    if (x + w > bench.clientWidth) x = tx - w - gap;
    if (x < 0) x = Math.max(0, Math.min(tx + tw + gap, bench.clientWidth - w));
    li.classList.add("is-snapping");
    li.style.left = Math.round(x) + "px";
    li.style.top = Math.round(Math.max(0, Math.min(ty, bench.clientHeight - h))) + "px";
    window.setTimeout(function () { li.classList.remove("is-snapping"); }, 420);
  }

  /* liA was dropped onto liB */
  function reveal(liA, liB) {
    var shared = sharedLines(liA.dataset.id, liB.dataset.id), line = null, fresh = false, i;
    hideReveal();
    if (!shared.length) {                       /* always answer the gesture */
      [liA, liB].forEach(function (li) {
        li.classList.add("is-nudge");
        window.setTimeout(function () { li.classList.remove("is-nudge"); }, 420);
      });
      return;
    }
    for (i = 0; i < shared.length; i++) if (!found[shared[i].id]) { line = shared[i]; fresh = true; break; }
    if (!line) line = shared[0];
    if (fresh) found[line.id] = true;

    snapBeside(liA, liB);
    [liA, liB].forEach(function (li) {
      var obj = li.querySelector(".obj");
      if (!li.dataset.ownTone) li.dataset.ownTone = obj.dataset.tone;
      obj.dataset.tone = line.tone;
      li.classList.add("is-linked");
    });
    /* the snap is animated — draw the thread where the card lands */
    window.setTimeout(function () { drawThread(liA, liB, true); }, 260);

    var note = $("#bench-note");
    note.dataset.tone = line.tone;
    note.innerHTML = '<p class="eyebrow">' + ui("benchLineEyebrow") + "</p>" +
      "<strong>" + t(line.label) + "</strong><span>" + t(line.note) + "</span>" +
      (foundCount() === D.lines.length ? '<span class="bench-all">' + ui("benchAll") + "</span>" : "");
    note.hidden = false;
    noteTimer = window.setTimeout(hideReveal, fresh ? 7600 : 4800);
    renderScore();
  }

  /* the lines an item sits on, shown in its detail sheet — the same
     information the bench hides, for anyone not on a pointer device */
  function lineChips(id) {
    var ls = linesFor(id);
    if (!ls.length) return "";
    return '<div class="line-chips"><h3>' + ui("labelLines") + "</h3><ul>" +
      ls.map(function (l) {
        return '<li data-tone="' + l.tone + '">' + t(l.label) + "</li>";
      }).join("") + "</ul></div>";
  }

  function stateChip(state) {
    if (!state) return "";
    var key = { live: "stateLive", preview: "statePreview", source: "stateSource",
                building: "stateBuilding", notpublic: "stateNotpublic" }[state];
    return '<span class="state" data-state="' + state + '">' + ui(key) + "</span>";
  }

  /* a jump list at the top of /work — the whole page at a glance */
  function renderWorkIndex() {
    var host = $("#work-index"); if (!host) return;
    host.innerHTML = D.builds.map(function (b) {
      return '<li><a href="#' + b.id + '" data-tone="' + b.tone + '">' +
        '<span class="wi-idx">' + b.index + "</span>" + b.title + "</a></li>";
    }).join("");
  }

  function renderBuilds() {
    var host = $("#build-list"); if (!host) return;
    host.innerHTML = D.builds.map(function (b) {
      return '<article class="build" id="' + b.id + '" data-tone="' + b.tone + '">' +
        '<div class="build-visual" aria-hidden="true">' + art(b.artifact) + '</div>' +
        '<div class="build-text">' +
          '<div class="build-meta"><span class="idx">' + b.index + '</span><span class="kind">' + t(b.kind) + '</span></div>' +
          '<p class="build-name"><a class="build-anchor" href="#' + b.id + '" title="' + ui("permalink") + '">' +
            b.title + '<span aria-hidden="true">#</span></a></p>' +
          '<h2 class="build-q">' + t(b.question) + '</h2>' +
          '<div class="build-secs">' +
            sec("labelFriction", t(b.friction)) +
            sec("labelBuilt", t(b.built)) +
            sec("labelLearned", t(b.learned), "learned") +
          '</div>' +
          '<div class="chips">' + b.tags.map(function (x) { return "<span>" + t(x) + "</span>"; }).join("") + '</div>' +
          '<div class="build-links">' + b.links.map(buildLink).join("") + '</div>' +
        '</div></article>';
    }).join("");
  }

  function buildLink(l) {
    if (!l.href) return stateChip(l.state);
    return '<a class="cta" href="' + l.href + '" target="_blank" rel="noopener">' + t(l.label) +
           ' <span aria-hidden="true">↗</span></a>' + stateChip(l.state);
  }

  function sec(labelKey, body, mod) {
    return '<div class="build-sec' + (mod ? " build-sec--" + mod : "") + '">' +
      "<h3>" + ui(labelKey) + "</h3><p>" + body + "</p></div>";
  }

  function renderSmall() {
    var host = $("#small-grid"); if (!host) return;
    host.innerHTML = D.smallThings.map(function (s) {
      return '<li><article class="small-card" data-tone="' + s.tone + '">' +
        '<div class="small-art" aria-hidden="true">' + art(s.artifact) + '</div>' +
        "<h3>" + t(s.title) + "</h3><p>" + t(s.note) + "</p>" +
        (s.href ? '<a class="small-link" href="' + s.href + '" target="_blank" rel="noopener">' +
                  ui("viewSource") + ' <span aria-hidden="true">↗</span></a>' : "") +
        "</article></li>";
    }).join("");
  }

  function renderLanguageProducts() {
    var host = $("#language-product-grid"); if (!host) return;
    host.innerHTML = D.languageProducts.map(function (p) {
      return '<li><a class="product-card" data-tone="' + p.tone + '" href="' + p.href +
        '" target="_blank" rel="noopener">' +
        '<div class="small-art" aria-hidden="true">' + art(p.artifact) + '</div>' +
        "<h3>" + p.title + "</h3><p>" + t(p.note) + "</p>" +
        '<em>' + ui("visitSite") + ' <span aria-hidden="true">↗</span></em></a></li>';
    }).join("");
  }

  function renderSystems() {
    var host = $("#system-row"); if (!host) return;
    host.innerHTML = D.systems.map(function (s) {
      var inner = "<h3>" + s.title + (s.href ? ' <span class="sys-arrow" aria-hidden="true">↗</span>' : "") +
        "</h3><p>" + t(s.note) + "</p>" +
        '<span class="system-cta">' + stateChip(s.state) + "</span>";
      return "<li>" + (s.href
        ? '<a class="system" href="' + s.href + '" target="_blank" rel="noopener">' + inner + "</a>"
        : '<div class="system">' + inner + "</div>") + "</li>";
    }).join("");
  }

  function doorStat(parts) {
    return parts.map(function (k) {
      return COUNTS[k]() + " " + ui(COUNT_KEY[k]);
    }).join(" \u00b7 ");
  }

  function renderDoors() {
    $$("[data-doors]").forEach(function (host) {
      var want = host.dataset.doors.split(",").map(function (x) { return x.trim(); });
      host.innerHTML = D.doors.filter(function (d) { return want.indexOf(d.id) >= 0; })
        .map(function (d) {
          return '<a class="door" data-tone="' + d.tone + '" href="' + pageHref(d.page) +
            '" data-page="' + d.page + '">' +
            '<span class="door-top"><i class="door-idx">' + d.index + "</i>" +
            "<small>" + ui(d.eyebrowKey) + "</small></span>" +
            '<span class="door-art" aria-hidden="true">' + DOOR_ART[d.art] + "</span>" +
            "<strong>" + ui(d.titleKey) + "</strong>" +
            '<span class="door-copy">' + ui(d.copyKey) + "</span>" +
            '<span class="door-stat">' + doorStat(d.stat) + "</span>" +
            '<em class="door-cta">' + ui(d.ctaKey) + ' <i aria-hidden="true">\u2192</i></em>' +
            "</a>";
        }).join("");
    });
  }

  /* The open stack closes every page. It is the one dark panel on the
     site on purpose — the footer was the quietest thing here and it is
     carrying the only link that is not mine alone. */
  function renderStack() {
    var host = $("#open-stack"); if (!host) return;
    var url = D.eduAiBuildersUrl || "https://github.com/edu-ai-builders";
    host.innerHTML =
      '<div class="stack-copy">' +
        '<p class="eyebrow">' + ui("footEabEyebrow") + "</p>" +
        "<h2>" + ui("footEabTitle") + "</h2>" +
        "<p>" + ui("footEabCopy") + "</p>" +
        '<a class="stack-cta" href="' + url + '" target="_blank" rel="noopener">' +
          ui("footEabCta") + ' <span aria-hidden="true">\u2197</span></a>' +
      "</div>" +
      '<div class="stack-list"><p class="eyebrow">' + ui("stackLabel") + "</p><ul>" +
        D.systems.map(function (sy) {
          var inner = '<span class="sn">' + sy.title + "</span>" + stateChip(sy.state) +
            (sy.href ? ' <i aria-hidden="true">\u2197</i>' : "");
          return "<li>" + (sy.href
            ? '<a href="' + sy.href + '" target="_blank" rel="noopener">' + inner + "</a>"
            : '<span class="sd">' + inner + "</span>") + "</li>";
        }).join("") + "</ul></div>";
  }

  function renderThreads() {
    var host = $("#thread-list"); if (!host) return;
    host.innerHTML = D.threads.map(function (th) {
      return '<li><button class="thread-btn" type="button" data-tone="' + th.tone +
        '" data-thread="' + th.id + '">' +
        '<span class="n">' + th.number + "</span>" +
        '<span class="tw"><span class="t">' + t(th.short) + "</span>" +
        '<span class="s">' + t(th.stance) + "</span></span>" +
        '<span class="go">' + ui("labelThread") + "</span></button></li>";
    }).join("");
  }

  function renderElsewhere() {
    var host = $("#channel-collage"); if (!host) return;
    host.innerHTML = D.elsewhere.map(function (c) {
      /* the size hint has to sit on the grid item (the li), not the card */
      var size = c.size ? ' data-size="' + c.size + '"' : "";
      var body =
        '<span class="ch-top"><i class="ch-idx">' + c.index + "</i>" +
        "<small>" + t(c.channel) + "</small></span>" +
        '<span class="ch-art" aria-hidden="true">' + (CHANNEL_ART[c.art] || "") + "</span>" +
        "<strong>" + t(c.label) + "</strong>" +
        '<span class="ch-stat">' +
          (c.signal ? '<b class="signal">' + c.signal + "</b> " : "") + t(c.stat) + "</span>" +
        '<em class="ch-cta">' + (c.href
          ? t(c.meta) + ' <i aria-hidden="true">\u2197</i>'
          : ui("soon")) + "</em>";
      return "<li" + size + ' data-tone="' + c.tone + '">' + (c.href
        ? '<a class="channel" href="' + c.href + '" target="_blank" rel="noopener">' + body + "</a>"
        : '<div class="channel is-soon">' + body + "</div>") + "</li>";
    }).join("");
  }

  function renderTalks() {
    var host = $("#talk-list"); if (!host) return;
    host.innerHTML = D.talks.map(function (k) {
      return '<li class="talk"><h3>' + t(k.venue) + "</h3><p>" + t(k.note) + "</p></li>";
    }).join("");
  }

  function renderAll() {
    renderBench(); renderFacts(); renderScore(); syncHint();
    renderWorkIndex(); renderBuilds(); renderLanguageProducts(); renderSmall();
    renderSystems(); renderThreads(); renderElsewhere(); renderTalks();
    renderDoors(); renderStack();
    fixLocalLinks();   /* the doors are rendered, so re-point them each time */
  }

  /* ================= i18n ================= */
  function applyLang(next) {
    lang = next === "zh" ? "zh" : "en";
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    try { localStorage.setItem("yiLang", lang); } catch (e) {}
    $$("[data-i18n]").forEach(function (el) { el.textContent = ui(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = ui(el.dataset.i18nHtml); });
    renderAll();
  }

  function initialLang() {
    var stored = null;
    try { stored = localStorage.getItem("yiLang"); } catch (e) {}
    if (stored === "en" || stored === "zh") return stored;
    return (navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
  }

  /* ================= layers ================= */
  function openLayer(layer, trigger) {
    if (!layer) return;
    lastFocus = trigger || document.activeElement;
    layer.hidden = false;
    document.body.classList.add("layer-open");
    var close = layer.querySelector(".sheet-close");
    if (close) window.setTimeout(function () { close.focus(); }, 20);
  }
  function closeLayers() {
    $$(".layer").forEach(function (l) { l.hidden = true; });
    document.body.classList.remove("layer-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function anyLayerOpen() { return $$(".layer").some(function (l) { return !l.hidden; }); }

  function openRef(ref, trigger) {
    var layer = $("#detail-layer"); if (!layer) return;
    var hit = lookup(ref); if (!hit) return;
    var it = hit.item, body = $("#detail-body");
    if (hit.kind === "build") {
      body.parentNode.dataset.tone = it.tone;
      body.innerHTML = '<p class="eyebrow">' + t(it.kind) + " · " + it.index + "</p>" +
        '<div class="d-art" aria-hidden="true">' + art(it.artifact) + "</div>" +
        '<h2 id="detail-title">' + it.title + "</h2>" +
        '<p class="d-q">' + t(it.question) + "</p>" +
        '<div class="build-secs">' + sec("labelFriction", t(it.friction)) +
          sec("labelBuilt", t(it.built)) + sec("labelLearned", t(it.learned), "learned") + "</div>" +
        '<div class="chips">' + it.tags.map(function (x) { return "<span>" + t(x) + "</span>"; }).join("") + "</div>" +
        lineChips(it.id) +
        '<div class="build-links">' + it.links.map(buildLink).join("") +
          '<a class="cta cta-ghost" href="' + pageHref("work") + "#" + it.id + '">' +
          ui("doorWorkCta") + ' <span aria-hidden="true">→</span></a></div>';
    } else {
      body.parentNode.dataset.tone = it.tone;
      body.innerHTML = '<p class="eyebrow">' + ui("smallEyebrow") + "</p>" +
        '<div class="d-art" aria-hidden="true">' + art(it.artifact) + "</div>" +
        '<h2 id="detail-title">' + t(it.title) + "</h2>" +
        "<p>" + t(it.note) + "</p>" +
        lineChips(it.id) +
        '<div class="build-links">' +
        (it.href ? '<a class="cta" href="' + it.href + '" target="_blank" rel="noopener">' +
                   ui("viewSource") + ' <span aria-hidden="true">↗</span></a>' : "") +
        '<a class="cta cta-ghost" href="' + pageHref("work") + '#small">' +
        ui("doorWorkCta") + ' <span aria-hidden="true">→</span></a></div>';
    }
    openLayer(layer, trigger);
  }

  /* A thread that only asks questions is not worth opening. Every row
     here is label-left, body-right so the sheet reads as a document
     rather than one column of text against a lot of paper. */
  function threadRow(labelKey, body, mod) {
    return '<section class="th-row' + (mod ? " th-row--" + mod : "") + '">' +
      "<h3>" + ui(labelKey) + "</h3><div>" + body + "</div></section>";
  }

  function openThread(id, trigger) {
    var layer = $("#thread-layer"); if (!layer) return;
    var th = null, i;
    for (i = 0; i < D.threads.length; i++) if (D.threads[i].id === id) th = D.threads[i];
    if (!th) return;

    var qs = '<ol class="q-answers">' + th.questions.map(function (q) {
      return "<li" + (q.open ? ' class="is-unsolved"' : "") + '><p class="q">' + t(q) + "</p>" +
        '<p class="a">' + t(q.take) + "</p></li>";
    }).join("") + "</ol>";

    var ev = '<ul class="th-evidence">' + th.evidence.map(function (rid) {
      var hit = lookup("build:" + rid) || lookup("small:" + rid);
      if (!hit) return "";
      var it = hit.item;
      return '<li><a data-tone="' + it.tone + '" href="' + pageHref("work") + "#" + it.id +
        '" data-page="work"><strong>' + (hit.kind === "build" ? it.title : t(it.title)) + "</strong>" +
        "<small>" + (hit.kind === "build" ? t(it.kind) : ui("smallEyebrow")) + "</small>" +
        '<i aria-hidden="true">\u2192</i></a></li>';
    }).join("") + "</ul>";

    var body = $("#thread-body");
    body.parentNode.dataset.tone = th.tone;
    body.innerHTML = '<p class="eyebrow">' + ui("threadsEyebrow") + " \u00b7 " + th.number + "</p>" +
      '<h2 id="thread-title">' + t(th.title) + "</h2>" +
      '<div class="th-rows">' +
        threadRow("labelPursuit", "<p>" + t(th.copy) + "</p>") +
        threadRow("labelStance", '<p class="th-stance">' + t(th.stance) + "</p><p>" +
                  t(th.stanceCopy) + "</p>", "stance") +
        threadRow("labelOpen", qs) +
        threadRow("labelTested", ev) +
      "</div>";
    openLayer(layer, trigger);
  }

  /* ================= workbench drag =================
     Picking one object up dims everything it has nothing in common
     with; dropping it on a lit one surfaces the line they share.
     Never captures wheel; never navigates. ======================== */
  var drag = null;

  function onPointerDown(e) {
    if (!wide.matches) return;
    var obj = e.target.closest(".obj"); if (!obj) return;
    var li = obj.parentNode, bench = $("#bench");
    drag = {
      li: li, obj: obj, id: e.pointerId, moved: false,
      sx: e.clientX, sy: e.clientY, lx: e.clientX,
      ox: li.offsetLeft, oy: li.offsetTop,
      maxX: bench.clientWidth - li.offsetWidth,
      maxY: bench.clientHeight - li.offsetHeight
    };
    /* capture keeps the drag alive if the pointer outruns the card;
       a pointer that is already gone is not an error worth throwing */
    try { obj.setPointerCapture(e.pointerId); } catch (err) {}
  }

  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;   /* click vs drag */
    if (!drag.moved) {
      drag.moved = true;
      hideReveal();
      drag.li.classList.add("is-dragging");
      setKin(drag.li.dataset.id);
    }
    e.preventDefault();
    /* lean into the direction of travel — the card has some weight */
    var lean = Math.max(-10, Math.min(10, (e.clientX - drag.lx) * 1.1));
    drag.lx = e.clientX;
    drag.li.style.setProperty("--lean", lean.toFixed(1) + "deg");
    drag.li.style.left = Math.min(Math.max(0, drag.ox + dx), Math.max(0, drag.maxX)) + "px";
    drag.li.style.top = Math.min(Math.max(0, drag.oy + dy), Math.max(0, drag.maxY)) + "px";
    markHover(dropTarget(drag.li));
  }

  function onPointerUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var moved = drag.moved, li = drag.li, target = moved ? dropTarget(li) : null;
    li.classList.remove("is-dragging");
    li.style.setProperty("--lean", "0deg");
    try { drag.obj.releasePointerCapture(e.pointerId); } catch (err) {}
    drag = null;
    markHover(null);
    setKin(null);
    if (!moved) return;

    /* let go and it settles, rather than stopping dead */
    li.classList.add("is-settling");
    window.setTimeout(function () { li.classList.remove("is-settling"); }, 420);
    if (target) reveal(li, target);

    /* swallow the click that follows a drag */
    var swallow = function (ev) { ev.stopPropagation(); ev.preventDefault(); };
    window.addEventListener("click", swallow, { capture: true, once: true });
    window.setTimeout(function () { window.removeEventListener("click", swallow, true); }, 0);
  }

  /* the object the held one is sitting on: biggest real overlap wins,
     so a corner graze on the way past does not count as a drop */
  function dropTarget(li) {
    var a = li.getBoundingClientRect(), best = null, bestArea = 0;
    $$("#bench-items > li").forEach(function (o) {
      if (o === li) return;
      var b = o.getBoundingClientRect(),
          w = Math.min(a.right, b.right) - Math.max(a.left, b.left),
          h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 0 && h > 0 && w * h > bestArea) { bestArea = w * h; best = o; }
    });
    return bestArea > a.width * a.height * 0.18 ? best : null;
  }

  function markHover(li) {
    $$("#bench-items > li").forEach(function (o) { o.classList.toggle("is-over", o === li); });
  }

  /* ================= routing =================
     Production runs on Vercel with cleanUrls, so /work and /elsewhere
     are extensionless. A plain local file server has neither, so the
     same hrefs are rewritten to their real filenames for preview. */
  var LOCAL = location.protocol === "file:" ||
              /^(localhost|127\.|0\.0\.0\.0|\[::1\]|::1)/.test(location.hostname);
  var PAGES = { work: "/work.html", elsewhere: "/elsewhere.html", atlas: "/atlas/" };

  function pageHref(name) {
    return LOCAL ? (PAGES[name] || "/") : "/" + name;
  }

  function fixLocalLinks() {
    if (!LOCAL) return;
    $$("[data-page]").forEach(function (a) {
      var target = PAGES[a.dataset.page];
      if (!target) return;
      var hash = a.getAttribute("href").split("#")[1];
      a.href = target + (hash ? "#" + hash : "");
    });
  }

  function markCurrentPage() {
    var id = document.body.dataset.pageId;
    $$(".nav-page").forEach(function (a) {
      if (a.dataset.page === id) a.setAttribute("aria-current", "page");
    });
  }

  /* content is rendered by JS, so a #build hash has nothing to scroll to
     until after the first render — do it once, manually. */
  function honourHash() {
    var id = (location.hash || "").slice(1);
    if (!id) return;
    /* jump, never glide: a deep link should land where it was asked to,
       and a smooth scroll started before the display font loads gets
       cancelled by the reflow when it does. */
    var jump = function () {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start", behavior: "auto" });
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { window.setTimeout(jump, 30); });
    } else {
      window.setTimeout(jump, 140);
    }
    window.addEventListener("load", function () { window.setTimeout(jump, 60); });
  }

  /* ================= wire up ================= */
  document.addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    if (open) { openRef(open.dataset.open, open); return; }

    var th = e.target.closest("[data-thread]");
    if (th) { openThread(th.dataset.thread, th); return; }

    if (e.target.closest("[data-open-about]")) { openLayer($("#about-layer"), e.target.closest("[data-open-about]")); return; }
    if (e.target.closest("[data-close]")) { closeLayers(); return; }
    if (e.target.closest("[data-lang-toggle]")) { applyLang(lang === "en" ? "zh" : "en"); }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && anyLayerOpen()) closeLayers();
  });

  var bench = $("#bench");
  if (bench) {
    bench.addEventListener("pointerdown", onPointerDown);
    bench.addEventListener("pointermove", onPointerMove);
    bench.addEventListener("pointerup", onPointerUp);
    bench.addEventListener("pointercancel", onPointerUp);

    /* hovering shows the same thing dragging does, one step earlier —
       otherwise nobody would know there was anything to find */
    bench.addEventListener("mouseover", function (e) {
      if (drag || !wide.matches) return;
      var obj = e.target.closest(".obj");
      setKin(obj ? obj.parentNode.dataset.id : null);
    });
    bench.addEventListener("mouseleave", function () { if (!drag) setKin(null); });

    var resizeTimer;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        hideReveal(); layoutBench(); syncHint();
      }, 140);
    });
    if (reduced.addEventListener) reduced.addEventListener("change", layoutBench);
    if (wide.addEventListener) wide.addEventListener("change", function () {
      hideReveal(); setKin(null); layoutBench(); syncHint();
    });
    /* the display face changes every card's height when it arrives —
       place them again once it has, or the last row sits wrong */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutBench);
    window.addEventListener("load", layoutBench);
  }

  applyLang(initialLang());
  fixLocalLinks();
  markCurrentPage();
  honourHash();
})();
