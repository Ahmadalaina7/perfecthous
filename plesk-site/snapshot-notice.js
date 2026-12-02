/* Statische momentopname van de site: de inhoud is echt, maar er is geen
   server en de client-runtime van Next is uit de pagina's gehaald (zie
   `stripRuntime` in scripts/make-static-snapshot.cjs).
   - Zonder runtime is er geen hydratie; de HTML en CSS zijn de site.
   - Het mobiele menu komt in de app pas bij een klik in de DOM. Hier bouwen we
     het uit het hoofdmenu dat al in de header staat.
   - Navigatie gaat met een volledige pagina-lading; er is geen router.
   - Mocht er ergens toch een optimizer-URL van next/image opduiken, dan zetten
     we hem terug op het originele bestand.
   - Formulieren kunnen niets versturen; dat zeggen we eerlijk. */
(function () {
  /* ---------- beelden ---------- */
  function plain(value) {
    var prefix = "/_next/image?url=";
    var text = value || "";
    if (text.indexOf(prefix) !== 0) return null;
    var encoded = text.slice(prefix.length).split("&")[0];
    try {
      return decodeURIComponent(encoded);
    } catch (error) {
      return null;
    }
  }

  function fixImage(image) {
    if (image.getAttribute("srcset")) image.removeAttribute("srcset");
    var fixed = plain(image.getAttribute("src"));
    if (fixed) image.setAttribute("src", fixed);
  }

  function fixWithin(node) {
    if (node.nodeType !== 1) return;
    if (node.tagName === "IMG") fixImage(node);
    if (node.querySelectorAll) {
      Array.prototype.forEach.call(node.querySelectorAll("img"), fixImage);
    }
  }

  function fixAll() {
    Array.prototype.forEach.call(document.images, fixImage);
  }
  document.addEventListener(
    "error",
    function (event) {
      if (event.target && event.target.tagName === "IMG") fixImage(event.target);
    },
    true
  );
  fixAll();
  window.addEventListener("load", fixAll);
  new MutationObserver(function (records) {
    for (var i = 0; i < records.length; i += 1) {
      var record = records[i];
      if (record.type === "attributes") fixWithin(record.target);
      else for (var j = 0; j < record.addedNodes.length; j += 1) fixWithin(record.addedNodes[j]);
    }
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src", "srcset"],
  });

  /* ---------- navigatie: altijd een volledige pagina ---------- */
  document.addEventListener(
    "click",
    function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var link = event.target.closest ? event.target.closest("a[href]") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;
      var url;
      try {
        url = new URL(link.href, location.href);
      } catch (error) {
        return;
      }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      event.preventDefault();
      event.stopPropagation();
      location.assign(url.href);
    },
    true
  );

  /* ---------- mobiel menu ----------
     De knop in de header verwijst met aria-controls naar #mobile-menu, dat in
     de app pas bij een klik wordt gerenderd. Hier klonen we het hoofdmenu (dat
     op mobiel alleen met CSS verborgen is) in een paneel onder de header. */
  function mobileMenu() {
    var toggle = document.querySelector('button[aria-controls="mobile-menu"]');
    if (!toggle || document.getElementById("mobile-menu")) return;
    var header = toggle.closest("header");
    if (!header) return;
    var nav = header.querySelector("nav[aria-label]");
    var list = nav && nav.querySelector("ul");
    if (!list) return;

    var panel = document.createElement("div");
    panel.id = "mobile-menu";
    panel.className = "border-t border-paper-line bg-paper lg:hidden";
    panel.hidden = true;

    var box = document.createElement("div");
    box.className = "container-page py-5";

    var cloned = list.cloneNode(true);
    cloned.className = "divide-y divide-paper-line";
    box.appendChild(cloned);

    var actions = document.createElement("div");
    actions.className = "mt-5 grid gap-2.5";
    ["/offerte", "tel:"].forEach(function (needle) {
      var source = header.querySelector(needle === "tel:" ? 'a[href^="tel:"]' : 'a[href*="' + needle + '"]');
      if (!source) return;
      var link = source.cloneNode(true);
      // De knop in de header is op mobiel verborgen met `hidden sm:inline-flex`;
      // die twee klassen moeten eraf, de rest van de knopstijl blijft staan.
      link.className = source.className
        .split(/\s+/)
        .filter(function (name) {
          return name !== "hidden" && name !== "sm:inline-flex";
        })
        .concat("w-full")
        .join(" ");
      actions.appendChild(link);
    });
    if (actions.children.length) box.appendChild(actions);

    panel.appendChild(box);
    header.appendChild(panel);

    function setOpen(open) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      setOpen(panel.hidden);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }
  mobileMenu();

  /* ---------- formulieren ---------- */
  var message =
    "Dit is een voorbeeldversie van de site: het formulier verstuurt niets. Bel of stuur WhatsApp voor een offerte.";
  function banner() {
    var bar = document.createElement("div");
    bar.setAttribute("role", "status");
    bar.textContent = message;
    bar.style.cssText =
      "position:fixed;inset-inline:0;bottom:0;z-index:9999;background:#1a1d21;color:#f6f4f0;" +
      "font:500 13px/1.5 system-ui,sans-serif;padding:10px 16px;text-align:center;";
    var close = document.createElement("button");
    close.textContent = "×";
    close.setAttribute("aria-label", "Melding sluiten");
    close.style.cssText =
      "position:absolute;inset-inline-end:8px;top:50%;transform:translateY(-50%);background:none;" +
      "border:0;color:inherit;font-size:20px;line-height:1;cursor:pointer;padding:4px 8px;";
    close.onclick = function () {
      bar.remove();
    };
    bar.appendChild(close);
    document.body.appendChild(bar);
  }
  document.addEventListener(
    "submit",
    function (event) {
      event.preventDefault();
      event.stopPropagation();
      banner();
    },
    true
  );
})();
