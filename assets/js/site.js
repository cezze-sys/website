/* Shared site script: header, footer, Work grid, project pages, WIP, typing text.
   You normally only edit projects.js, not this file. */
(function () {
  "use strict";

  var NAV = [
    { href: "works.html", label: "Work" },
    { href: "workinprogress.html", label: "In progress" },
    { href: "about.html", label: "About" },
    { href: "contact.html", label: "Contact" }
  ];
  var TYPES = {
    performance: "Performance",
    video: "Video & installation",
    workshop: "Workshops",
    research: "Research"
  };
  var IMG = "assets/img/";

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function visible() { return (window.PROJECTS || []).filter(function (p) { return !p.hidden; }); }
  function page() {
    var f = location.pathname.split("/").pop() || "index.html";
    return f.toLowerCase();
  }
  function credit(p) {
    var bits = [];
    if (p.with) bits.push("with " + p.with);
    if (p.role) bits.push(p.role);
    return bits.join(" · ");
  }
  function linkList(links) {
    if (!links || !links.length) return null;
    return el("ul", { class: "links" }, links.map(function (l) {
      var ext = /^https?:/.test(l.url);
      return el("li", null, [ext
        ? el("a", { href: l.url, target: "_blank", rel: "noopener", text: l.label + " ↗" })
        : el("a", { href: l.url, text: l.label + " →" })]);
    }));
  }

  /* ---------- header & footer ---------- */
  function header() {
    var slot = document.getElementById("site-header");
    if (!slot) return;
    var current = page();
    if (current === "project.html" || document.querySelector("[data-static]")) current = "works.html";
    var nav = el("nav", { class: "nav", "aria-label": "Main" }, NAV.map(function (n) {
      var a = el("a", { href: n.href, text: n.label });
      if (n.href === current) a.setAttribute("aria-current", "page");
      return a;
    }));
    slot.className = "site-header";
    slot.appendChild(el("a", { class: "brand", href: "index.html", text: "Cesar Vromman" }));
    slot.appendChild(nav);
  }
  function footer() {
    var slot = document.getElementById("site-footer");
    if (!slot) return;
    slot.className = "site-footer";
    slot.innerHTML = "<span>© " + new Date().getFullYear() + " Cesar Vromman · Brussels</span>" +
      "<span><a href=\"mailto:contact@cesarvromman.com\">contact@cesarvromman.com</a> · " +
      "<a href=\"https://www.instagram.com/c3zzzzz3/\" target=\"_blank\" rel=\"noopener\">Instagram</a></span>";
  }

  /* ---------- Work page ---------- */
  function works() {
    var grid = document.getElementById("works-grid");
    if (!grid) return;
    var filters = document.getElementById("works-filter");
    var list = visible();
    var active = (location.hash || "").replace("#", "") || "all";

    var view = "grid";
    try { view = localStorage.getItem("works-view") || "grid"; } catch (e) {}

    function renderList(items) {
      grid.className = "work-list";
      items.forEach(function (p) {
        grid.appendChild(el("a", { class: "row", href: p.slug + ".html" }, [
          el("span", { class: "year", text: String(p.year) }),
          el("span", { class: "row-title" }, [
            el("span", { text: p.title }),
            p.award ? el("span", { class: "award", text: " ★" }) : null
          ]),
          el("span", { class: "row-with", text: p.with ? "with " + p.with : "" }),
          el("span", { class: "kind", text: (p.type || []).map(function (t) { return TYPES[t]; }).join(", ") })
        ]));
      });
    }

    function render() {
      grid.innerHTML = "";
      var items = list.filter(function (p) { return active === "all" || (p.type || []).indexOf(active) > -1; });
      Array.prototype.forEach.call(document.querySelectorAll(".view-toggle button"), function (b) {
        b.setAttribute("aria-pressed", b.dataset.view === view ? "true" : "false");
      });
      Array.prototype.forEach.call(filters.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", b.dataset.type === active ? "true" : "false");
      });
      if (view === "list") { renderList(items); return; }
      grid.className = "grid";
      items.forEach(function (p) {
          grid.appendChild(el("a", { class: "card", href: p.slug + ".html" }, [
            el("div", { class: "card-img" + (p.image ? "" : " no-img") }, [
              p.image ? el("img", { src: IMG + p.image, alt: "", loading: "lazy", style: p.focus ? "object-position: center " + p.focus : "" }) : el("span", { text: p.title })
            ]),
            el("div", { class: "card-meta" }, [
              el("span", { class: "year", text: String(p.year) }),
              el("span", { class: "kind", text: (p.type || []).map(function (t) { return TYPES[t]; }).join(", ") })
            ]),
            p.award ? el("p", { class: "award", text: "★ " + p.award }) : null,
            el("h2", { class: "card-title", text: p.title }),
            p.with ? el("p", { class: "card-credit", text: "with " + p.with }) : null
          ]));
        });
    }
    var toggle = el("div", { class: "view-toggle", role: "group", "aria-label": "View" });
    [["grid", "Grid"], ["list", "List"]].forEach(function (v) {
      var b = el("button", { type: "button", "data-view": v[0], text: v[1] });
      b.addEventListener("click", function () {
        view = v[0];
        try { localStorage.setItem("works-view", view); } catch (e) {}
        render();
      });
      toggle.appendChild(b);
    });
    filters.parentNode.insertBefore(toggle, filters.nextSibling);
    var keys = ["all"].concat(Object.keys(TYPES));
    keys.forEach(function (k) {
      var used = k === "all" || list.some(function (p) { return (p.type || []).indexOf(k) > -1; });
      if (!used) return;
      var b = el("button", { type: "button", "data-type": k, text: k === "all" ? "All" : TYPES[k] });
      b.addEventListener("click", function () {
        active = k;
        history.replaceState(null, "", k === "all" ? location.pathname : "#" + k);
        render();
      });
      filters.appendChild(b);
    });
    render();
  }

  /* ---------- Project page ---------- */
  function project() {
    var root = document.getElementById("project");
    if (!root) return;
    // Fixed pages (made by build.js) are already filled in: only load a chat if there is one.
    if (root.dataset.static) {
      if (root.dataset.chat) loadChat(root.dataset.chat, root, root.querySelector(".pager"));
      return;
    }
    var slug = new URLSearchParams(location.search).get("p");
    // Old links (project.html?p=...) go to the fixed page.
    if (slug && (window.PROJECTS || []).some(function (x) { return x.slug === slug && !x.hidden; })) {
      location.replace(slug + ".html");
      return;
    }
    var list = window.PROJECTS || [];
    var p = list.filter(function (x) { return x.slug === slug; })[0];
    if (!p) {
      root.appendChild(el("p", { html: "Project not found. <a href=\"works.html\">Back to all work</a>." }));
      return;
    }
    document.title = p.title + " · Cesar Vromman";

    var meta = [String(p.year)].concat((p.type || []).map(function (t) { return TYPES[t]; }));
    root.appendChild(el("p", { class: "eyebrow", text: meta.join(" · ") }));
    root.appendChild(el("h1", { text: p.title }));
    if (credit(p)) root.appendChild(el("p", { class: "credit", text: credit(p) }));
    if (p.award) root.appendChild(el("p", { class: "award", text: "★ " + p.award }));
    if (p.videoFile) root.appendChild(el("figure", { class: "hero" }, [el("video", {
      src: "assets/video/" + p.videoFile, poster: p.image ? IMG + p.image : "",
      controls: "", playsinline: "", preload: "metadata"
    })]));
    else if (p.image) root.appendChild(el("figure", { class: "hero" }, [el("img", { src: IMG + p.image, alt: p.title })]));

    var body = el("div", { class: "prose" });
    (Array.isArray(p.text) ? p.text : [p.text || p.summary]).forEach(function (t) {
      if (t) body.appendChild(el("p", { text: t }));
    });
    if (p.quote) body.appendChild(el("blockquote", null, [
      el("p", { text: p.quote.text }),
      p.quote.by ? el("cite", { text: p.quote.by }) : null
    ]));
    if (p.credits) body.appendChild(el("p", { class: "credits", text: "Made by " + p.credits }));
    if (p.links && p.links.length) body.appendChild(linkList(p.links));
    var imgs = p.images || [];
    if (imgs.length === 1) {
      body.insertBefore(el("figure", { class: "side" }, [el("img", { src: IMG + imgs[0], alt: "", loading: "lazy" })]), body.firstChild);
      body.classList.add("prose-wrap");
      root.appendChild(body);
    } else root.appendChild(body);

    if (p.video) root.appendChild(el("div", { class: "video" }, [el("iframe", {
      src: "https://www.youtube-nocookie.com/embed/" + p.video,
      title: p.title, allow: "fullscreen; picture-in-picture", loading: "lazy"
    })]));
    if (p.vimeo) root.appendChild(el("div", { class: "video" }, [el("iframe", {
      src: "https://player.vimeo.com/video/" + p.vimeo + "?dnt=1",
      title: p.title, allow: "fullscreen; picture-in-picture", loading: "lazy"
    })]));
    if (imgs.length > 1) root.appendChild(el("div", { class: "extras" }, imgs.map(function (src) {
      return el("figure", null, [el("img", { src: IMG + src, alt: "", loading: "lazy" })]);
    })));
    if (p.chat) loadChat(p.chat, root);

    // previous / next
    var vis = visible(), i = vis.indexOf(p);
    if (i > -1) {
      var prev = vis[i - 1], next = vis[i + 1];
      root.appendChild(el("nav", { class: "pager" }, [
        prev ? el("a", { href: prev.slug + ".html", text: "← " + prev.title }) : el("span"),
        el("a", { href: "works.html", text: "All work" }),
        next ? el("a", { href: next.slug + ".html", text: next.title + " →" }) : el("span")
      ]));
    }
  }

  function loadChat(name, root, before) {
    var box = el("div", { class: "chat", "aria-label": "Chat conversation" });
    if (before) root.insertBefore(box, before); else root.appendChild(box);
    var s = document.createElement("script");
    s.src = "assets/chats/" + name + ".js";
    s.onload = function () {
      (window.CHATS && window.CHATS[name] || []).forEach(function (line) {
        if (line === "loop") { box.appendChild(el("div", { class: "chat-loop", text: "↻ the loop restarts" })); return; }
        var who = line[0] === "B" ? "b" : "a";
        box.appendChild(el("div", { class: "msg msg-" + who }, [
          el("span", { class: "who", text: line[0] }),
          el("p", { text: line[1] })
        ]));
      });
      box.appendChild(el("button", { class: "chat-again", type: "button", text: "↻ again" }));
      box.lastChild.addEventListener("click", function () { box.scrollIntoView({ behavior: "smooth" }); });
    };
    document.body.appendChild(s);
  }

  /* ---------- Work in progress ---------- */
  function wip() {
    var root = document.getElementById("wip-list");
    if (!root) return;
    (window.WIP || []).forEach(function (w) {
      var meta = [String(w.year)];
      if (w.type) meta.push(w.type);
      if (w.with) meta.push("with " + w.with);
      var kids = [
        el("p", { class: "eyebrow", text: meta.join(" · ") }),
        el("h2", { text: w.title }),
        w.subtitle ? el("p", { class: "wip-sub", text: w.subtitle }) : null,
        w.image ? el("img", { src: IMG + w.image, alt: "", loading: "lazy" }) : null
      ];
      if (w.videoFile) kids.push(el("div", { class: "wip-video" }, [el("video", { src: "assets/video/" + w.videoFile, controls: "", playsinline: "", preload: "metadata", poster: w.image ? IMG + w.image : "" })]));
      if (w.vimeo) kids.push(el("div", { class: "video" }, [el("iframe", { src: "https://player.vimeo.com/video/" + w.vimeo + "?dnt=1", title: w.title, allow: "fullscreen; picture-in-picture", loading: "lazy" })]));
      var paras = Array.isArray(w.text) ? w.text : [w.text];
      paras.forEach(function (t, i) {
        if (t) kids.push(el("p", { text: t }));
        if (i === 1 && w.quote) kids.push(el("blockquote", null, [el("p", { text: w.quote.text }), w.quote.by ? el("cite", { text: w.quote.by }) : null]));
      });
      if (w.steps && w.steps.length) kids.push(el("ul", { class: "steps" }, w.steps.map(function (t) { return el("li", { text: t }); })));
      if (w.credits) kids.push(el("p", { class: "credits", text: w.credits }));
      if (w.links && w.links.length) kids.push(linkList(w.links));
      root.appendChild(el("article", { class: "wip" + (w.featured ? " wip-featured" : "") }, kids));
    });
  }

  /* ---------- Home: typing text + latest project ---------- */
  function home() {
    var hero = document.querySelector(".hero-home");
    if (hero && window.HOME_IMAGE) hero.style.backgroundImage = "url(" + IMG + window.HOME_IMAGE + ")";
    var target = document.getElementById("typed");
    var source = document.getElementById("typed-strings");
    if (target && source) {
      var lines = Array.prototype.map.call(source.children, function (s) { return s.textContent; });
      var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) { target.textContent = lines[0]; }
      else {
        var li = 0, ci = 0, deleting = false;
        (function tick() {
          var line = lines[li];
          ci += deleting ? -1 : 1;
          target.textContent = line.slice(0, ci);
          var wait = deleting ? 25 : 70 + Math.random() * 60;
          if (!deleting && ci === line.length) { deleting = true; wait = 1600; }
          else if (deleting && ci === 0) { deleting = false; li = (li + 1) % lines.length; wait = 300; }
          setTimeout(tick, wait);
        })();
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    header(); footer(); works(); project(); wip(); home();
  });
})();
