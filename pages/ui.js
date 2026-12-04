/*
 * Mejoras de interfaz (mejora progresiva: sin JavaScript el sitio sigue
 * siendo legible y usable).
 *   1. Aparición suave de tarjetas al hacer scroll.
 *   2. Contador animado en las cifras de Info general.
 *   3. Índice de página con sección activa (Info general).
 *   4. Carrusel de imágenes (Inicio), sin dependencias.
 * Todo movimiento se omite si la persona pidió reducir el movimiento.
 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasObserver = "IntersectionObserver" in window;

  /* 1. Aparición al hacer scroll ------------------------------------------ */
  if (!reduceMotion && hasObserver) {
    var revealSelector = [
      ".info-card", ".signal-list li", ".stats-grid li", ".values-grid li",
      ".steps-list li", ".team-grid li", ".figures-grid li", ".org-facts > div",
      ".faq-list details", ".support-card", ".campaign-carousel",
      ".contact-card", ".timeline li"
    ].join(",");

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(revealSelector).forEach(function (el) {
      var position = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.style.setProperty("--reveal-delay", (position % 4) * 70 + "ms");
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  /* 2. Contador animado ----------------------------------------------------- */
  var counters = document.querySelectorAll(".stat-num[data-count]");

  // Mismo formato que el HTML: coma decimal y espacio fino entre miles.
  function formatNumber(value, decimals) {
    var text = decimals ? value.toFixed(decimals).replace(".", ",") : String(Math.round(value));
    var parts = text.split(",");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return parts.join(",");
  }

  function animateCounter(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = parseInt(el.dataset.decimals || "0", 10);
    var finalText = el.dataset.final;
    var duration = 1400;
    var start = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = progress < 1 ? formatNumber(target * eased, decimals) : finalText;
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  if (counters.length && !reduceMotion && hasObserver) {
    counters.forEach(function (el) {
      el.dataset.final = el.textContent;
      el.textContent = formatNumber(0, parseInt(el.dataset.decimals || "0", 10));
    });

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll(".stat-num[data-count]").forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.25 });

    document.querySelectorAll(".stats-grid").forEach(function (grid) {
      counterObserver.observe(grid);
    });
  }

  /* 3. Índice de la página -------------------------------------------------- */
  var toc = document.querySelector(".page-toc");
  if (toc && hasObserver) {
    var tocList = toc.querySelector("ul");
    var tocLinks = {};
    toc.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var target = document.getElementById(link.getAttribute("href").slice(1));
      if (target) tocLinks[target.id] = link;
    });

    var activeLink = null;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (activeLink) activeLink.removeAttribute("aria-current");
        activeLink = tocLinks[entry.target.id];
        activeLink.setAttribute("aria-current", "true");
        // En pantallas estrechas el índice se desplaza en horizontal.
        tocList.scrollTo({
          left: activeLink.offsetLeft - (tocList.clientWidth - activeLink.offsetWidth) / 2,
          behavior: reduceMotion ? "auto" : "smooth"
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });

    Object.keys(tocLinks).forEach(function (id) {
      spy.observe(document.getElementById(id));
    });
  }

  /* 4. Carrusel de imágenes ------------------------------------------------- */
  var carousel = document.querySelector(".campaign-carousel");
  if (carousel) {
    var track = carousel.querySelector(".carousel-track");
    var slides = carousel.querySelectorAll(".carousel-slide");
    var controls = carousel.querySelector(".carousel-controls");
    var dotsBox = carousel.querySelector(".carousel-dots");
    var current = 0;

    var goTo = function (index) {
      current = (index + slides.length) % slides.length;
      track.scrollTo({
        left: current * track.clientWidth,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    };

    var dots = Array.prototype.map.call(slides, function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", "Ir a la imagen " + (i + 1) + " de " + slides.length);
      dot.addEventListener("click", function () { goTo(i); });
      dotsBox.appendChild(dot);
      return dot;
    });

    var markCurrent = function () {
      var index = Math.round(track.scrollLeft / track.clientWidth);
      current = Math.max(0, Math.min(index, slides.length - 1));
      dots.forEach(function (dot, i) {
        if (i === current) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };

    var scrollQueued = false;
    track.addEventListener("scroll", function () {
      if (scrollQueued) return;
      scrollQueued = true;
      window.requestAnimationFrame(function () {
        scrollQueued = false;
        markCurrent();
      });
    });

    carousel.querySelector('[data-carousel="prev"]').addEventListener("click", function () { goTo(current - 1); });
    carousel.querySelector('[data-carousel="next"]').addEventListener("click", function () { goTo(current + 1); });

    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { event.preventDefault(); goTo(current - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); goTo(current + 1); }
    });

    window.addEventListener("resize", function () {
      track.scrollTo({ left: current * track.clientWidth, behavior: "auto" });
    });

    controls.hidden = false;
    markCurrent();
  }
})();
