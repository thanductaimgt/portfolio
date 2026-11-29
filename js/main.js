(function () {
  "use strict";

  var data = window.PORTFOLIO;
  if (!data) return;

  /* ---------- Shared: fill site-wide placeholders ---------- */

  function fillSiteFields() {
    var s = data.site;
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var key = el.getAttribute("data-site");
      if (s[key] != null) el.textContent = s[key];
    });
    document.querySelectorAll("[data-site-href]").forEach(function (el) {
      var key = el.getAttribute("data-site-href");
      if (key === "email") el.href = "mailto:" + s.email;
      else if (s[key]) el.href = s[key];
    });
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Work: slideshow ---------- */

  function initSlideshow() {
    var stage = document.getElementById("stage");
    var tabs = document.getElementById("collections");
    var caption = document.getElementById("caption");
    var counter = document.getElementById("counter");
    var prevBtn = document.getElementById("prev");
    var nextBtn = document.getElementById("next");
    if (!stage) return;

    var collections = data.collections;
    var current = 0; // collection index
    var index = 0; // look index within collection
    var slides = [];

    function findCollection(id) {
      for (var i = 0; i < collections.length; i++) {
        if (collections[i].id === id) return i;
      }
      return -1;
    }

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function buildTabs() {
      collections.forEach(function (c, i) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = c.title;
        b.title = c.name;
        b.addEventListener("click", function () {
          openCollection(i, 0);
        });
        li.appendChild(b);
        tabs.appendChild(li);
      });
    }

    function buildSlides() {
      stage.querySelectorAll(".slide").forEach(function (n) {
        n.remove();
      });
      var firstZone = stage.querySelector(".zone");
      slides = collections[current].looks.map(function (look) {
        var slide = document.createElement("div");
        slide.className = "slide";
        var img = document.createElement("img");
        img.alt = look.alt || look.caption || "";
        img.decoding = "async";
        img.dataset.src = look.src;
        slide.appendChild(img);
        stage.insertBefore(slide, firstZone);
        return slide;
      });
    }

    function load(i) {
      var n = slides.length;
      if (!n) return;
      var idx = ((i % n) + n) % n;
      var img = slides[idx].querySelector("img");
      if (!img.src && img.dataset.src) img.src = img.dataset.src;
    }

    function render() {
      var c = collections[current];
      var n = slides.length;

      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === index);
      });
      load(index);
      load(index + 1);
      load(index - 1);

      var look = c.looks[index];
      caption.innerHTML = "";
      caption.appendChild(document.createTextNode(look.caption));
      if (look.detail) {
        var small = document.createElement("small");
        small.textContent = c.title + " · " + c.name + " · " + look.detail;
        caption.appendChild(small);
      }
      counter.textContent = pad(index + 1) + " / " + pad(n);

      Array.prototype.forEach.call(tabs.querySelectorAll("button"), function (b, i) {
        if (i === current) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });

      var hash = "#" + c.id + "/" + (index + 1);
      if (location.hash !== hash) history.replaceState(null, "", hash);
    }

    function openCollection(ci, li) {
      current = ci;
      index = li || 0;
      buildSlides();
      render();
    }

    function go(delta) {
      var n = slides.length;
      index = (index + delta + n) % n;
      render();
    }

    function readHash() {
      var m = location.hash.replace("#", "").split("/");
      var ci = findCollection(m[0]);
      if (ci < 0) return { c: 0, i: 0 };
      var li = parseInt(m[1], 10);
      var max = collections[ci].looks.length;
      return { c: ci, i: li >= 1 && li <= max ? li - 1 : 0 };
    }

    buildTabs();
    var start = readHash();
    openCollection(start.c, start.i);

    window.addEventListener("hashchange", function () {
      var h = readHash();
      if (h.c !== current) openCollection(h.c, h.i);
      else if (h.i !== index) {
        index = h.i;
        render();
      }
    });

    /* Controls */
    prevBtn.addEventListener("click", function () {
      go(-1);
    });
    nextBtn.addEventListener("click", function () {
      go(1);
    });
    stage.querySelector(".zone--prev").addEventListener("click", function () {
      go(-1);
    });
    stage.querySelector(".zone--next").addEventListener("click", function () {
      go(1);
    });

    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    });

    /* Touch swipe */
    var x0 = null;
    stage.addEventListener(
      "touchstart",
      function (e) {
        x0 = e.touches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      function (e) {
        if (x0 == null) return;
        var dx = e.changedTouches[0].clientX - x0;
        x0 = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );
  }

  /* ---------- About page ---------- */

  function initAbout() {
    var root = document.getElementById("about");
    if (!root) return;
    var a = data.about;

    var img = root.querySelector("[data-about-portrait]");
    if (img) img.src = a.portrait;

    var lead = root.querySelector("[data-about-lead]");
    if (lead) lead.textContent = a.lead;

    var prose = root.querySelector("[data-about-prose]");
    if (prose) {
      a.paragraphs.forEach(function (t) {
        var p = document.createElement("p");
        p.textContent = t;
        prose.appendChild(p);
      });
    }

    var facts = root.querySelector("[data-about-facts]");
    if (facts) {
      a.facts.forEach(function (f) {
        var li = document.createElement("li");
        var l = document.createElement("span");
        var v = document.createElement("span");
        l.textContent = f.label;
        v.textContent = f.value;
        li.appendChild(l);
        li.appendChild(v);
        facts.appendChild(li);
      });
    }
  }

  fillSiteFields();
  initSlideshow();
  initAbout();
})();
