(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Reveal sections on scroll */
  var els = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* Pause the hero animation while it is off screen */
  var hv = document.querySelector(".hv");
  if (hv && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var on = entries[0].isIntersecting;
      hv.querySelectorAll(".stage,.cube,.orb,.mini").forEach(function (n) {
        n.style.animationPlayState = on ? "running" : "paused";
      });
    }).observe(hv);
  }

  /* Service prices */
  var prices = cfg.SERVICE_PRICES || {};
  document.querySelectorAll(".price[data-service]").forEach(function (el) {
    var v = String(prices[el.getAttribute("data-service")] || "").trim();
    el.textContent = v ? "From $" + v.replace(/^\$/, "") : "Free quote";
  });

  /* Project screenshots (only the ones listed in config.js) */
  var shots = cfg.PROJECT_SCREENSHOTS || [];
  document.querySelectorAll(".card[data-shot]").forEach(function (card) {
    var slug = card.getAttribute("data-shot");
    if (shots.indexOf(slug) === -1) return;
    var box = document.createElement("div");
    box.className = "thumb";
    var img = new Image();
    img.src = "/project-" + slug + ".png";
    img.alt = "Screenshot of " + card.getAttribute("data-title");
    img.loading = "lazy";
    img.width = 1600; img.height = 900;
    img.onerror = function () { box.remove(); if (mock) mock.style.display = ""; };
    box.appendChild(img);
    var mock = card.querySelector(".mock");
    if (mock) mock.style.display = "none";
    card.insertBefore(box, card.firstChild);
  });

  /* Testimonials (renders only when there are real ones) */
  var list = cfg.TESTIMONIALS || [];
  if (list.length) {
    var wrap = document.getElementById("testimonial-list");
    list.forEach(function (t) {
      var fig = document.createElement("figure");
      fig.className = "quote";
      var q = document.createElement("blockquote");
      q.textContent = "“" + t.quote + "”";
      var cap = document.createElement("figcaption");
      var n = document.createElement("strong");
      n.textContent = t.name || "";
      cap.appendChild(n);
      cap.appendChild(document.createTextNode(t.role || ""));
      fig.appendChild(q); fig.appendChild(cap);
      wrap.appendChild(fig);
    });
    document.getElementById("testimonials").hidden = false;
  }

  /* Pre-select "What do you need?" from buttons that point to the form */
  var need = document.getElementById("f-need");
  var map = { mockup: "Free mockup", website: "Website", store: "Online store or booking", apps: "Custom app", ai: "AI automation" };
  document.querySelectorAll('a[href="#contact"][data-need]').forEach(function (a) {
    a.addEventListener("click", function () {
      var v = map[a.getAttribute("data-need")];
      if (v && need) need.value = v;
    });
  });

  /* Contact form → Formspree */
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var btn = form.querySelector('button[type="submit"]');
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var rules = {
    name: function (v) { return v.length >= 2 || "Please enter your name."; },
    email: function (v) { return emailRe.test(v) || "Please enter a valid email address."; },
    business: function (v) { return v.length >= 2 || "Please enter your business name."; },
    need: function (v) { return !!v || "Please choose what you need."; },
    message: function (v) { return v.length >= 10 || "Please write at least a short message (10+ characters)."; }
  };
  function check(name) {
    var field = form.elements[name];
    var res = rules[name](field.value.trim());
    var err = document.getElementById("e-" + name);
    if (res === true) { field.removeAttribute("aria-invalid"); err.textContent = ""; return true; }
    field.setAttribute("aria-invalid", "true"); err.textContent = res; return false;
  }
  Object.keys(rules).forEach(function (n) {
    form.elements[n].addEventListener("blur", function () { if (this.value) check(n); });
  });
  function show(kind, msg) {
    status.className = "status " + kind;
    status.textContent = msg;
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var ok = true, first = null;
    Object.keys(rules).forEach(function (n) { if (!check(n)) { ok = false; first = first || form.elements[n]; } });
    if (!ok) { first.focus(); show("bad", "Please fix the highlighted fields."); return; }
    if (form.elements._gotcha.value) { show("ok", "Thanks! Your message has been sent."); form.reset(); return; }
    var id = String(cfg.FORMSPREE_ID || "").trim();
    if (!id) {
      show("bad", "Sorry, the form isn't connected yet. Please message me on WhatsApp or email nadeeem151214@gmail.com.");
      return;
    }
    btn.disabled = true; btn.textContent = "Sending…";
    fetch("https://formspree.io/f/" + encodeURIComponent(id), {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    }).then(function (r) {
      if (!r.ok) throw new Error("bad status");
      form.reset();
      show("ok", "Thanks! Your message has been sent. I'll reply within 24 hours.");
    }).catch(function () {
      show("bad", "Sorry, your message could not be sent. Please try again, or message me on WhatsApp or email nadeeem151214@gmail.com.");
    }).then(function () {
      btn.disabled = false; btn.textContent = "Send message";
    });
  });
})();
