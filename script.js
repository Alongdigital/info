
/* =====================================================
   ALONG DIGITAL
   MAIN JAVASCRIPT
   Requires assets.js before script.js
===================================================== */

(() => {
  "use strict";

  // CENTRAL ASSETS
  const assets = window.ALONG_ASSETS || {};

  const pages = assets.pages || {};
  const social = assets.social || {};
  const contact = assets.contact || {};
  const images = assets.images || {};
  const external = assets.external || {};
  const settings = assets.settings || {};

  const mobileBreakpoint =
    Number(settings.mobileBreakpoint) || 760;

  document.documentElement.classList.add("js-enabled");


  /* =====================================================
     COMMON FUNCTIONS
  ===================================================== */

  function isValidUrl(value) {
    return typeof value === "string" &&
      value.trim().length > 0;
  }

  function setLink(element, url, externalLink = false) {

    if (!element || !isValidUrl(url)) {
      return false;
    }

    element.setAttribute("href", url.trim());

    if (
      externalLink &&
      settings.openExternalLinksInNewTab !== false
    ) {
      element.setAttribute("target", "_blank");
      element.setAttribute("rel", "noopener noreferrer");
    } else {
      element.removeAttribute("target");
      element.removeAttribute("rel");
    }

    element.removeAttribute("aria-disabled");
    element.classList.remove("is-disabled");

    return true;
  }

  function disableLink(element) {

    if (!element) return;

    element.setAttribute("href", "#");
    element.setAttribute("aria-disabled", "true");
    element.classList.add("is-disabled");
  }


  /* =====================================================
     INTERNAL PAGE LINKS
  ===================================================== */

  const pageHrefMap = {
    "index.html": pages.home,
    "services.html": pages.services,
    "projects.html": pages.projects,
    "demos.html": pages.demos,
    "about.html": pages.about,
    "contact.html": pages.contact,
    "start-project.html": pages.startProject
  };

  document.querySelectorAll("a[href]").forEach(link => {

    const originalHref = link.getAttribute("href");

    if (!originalHref) return;

    const cleanHref = originalHref.split(/[?#]/)[0];

    if (
      Object.prototype.hasOwnProperty.call(
        pageHrefMap,
        cleanHref
      )
    ) {

      const configuredUrl = pageHrefMap[cleanHref];

      if (isValidUrl(configuredUrl)) {

        const suffix =
          originalHref.slice(cleanHref.length);

        link.setAttribute(
          "href",
          configuredUrl.trim() + suffix
        );

      }

    }

  });


  // EXPLICIT PAGE CONNECTION
  // Example: data-page="contact"

  document.querySelectorAll("[data-page]").forEach(element => {

    const key = element.dataset.page;

    if (isValidUrl(pages[key])) {
      setLink(element, pages[key]);
    }

  });


  /* =====================================================
     SOCIAL MEDIA LINKS
  ===================================================== */

  // Example: data-social="instagram"

  document.querySelectorAll("[data-social]").forEach(link => {

    const key = link.dataset.social;

    if (!setLink(link, social[key], true)) {
      disableLink(link);
    }

  });


  /* =====================================================
     CONTACT LINKS
  ===================================================== */

  // Example: data-contact="whatsapp"
  // Example: data-contact="googleForm"

  document.querySelectorAll("[data-contact]").forEach(link => {

    const key = link.dataset.contact;

    if (!setLink(link, contact[key], true)) {
      disableLink(link);
    }

  });


  /* =====================================================
     EXTERNAL LINKS
  ===================================================== */

  // Example: data-external="portfolio"

  document.querySelectorAll("[data-external]").forEach(link => {

    const key = link.dataset.external;

    if (!setLink(link, external[key], true)) {
      disableLink(link);
    }

  });


  /* =====================================================
     IMAGE MANAGEMENT
  ===================================================== */

  // Example: data-image="logo"

  document.querySelectorAll("[data-image]").forEach(image => {

    const key = image.dataset.image;

    if (isValidUrl(images[key])) {
      image.setAttribute("src", images[key].trim());
    }

  });


  /* =====================================================
     MOBILE NAVIGATION
  ===================================================== */

  const menuToggle =
    document.getElementById("menuToggle");

  const navMenu =
    document.getElementById("navMenu");

  if (menuToggle && navMenu) {

    function isMenuOpen() {
      return menuToggle.getAttribute(
        "aria-expanded"
      ) === "true";
    }

    function closeMenu(returnFocus = false) {

      navMenu.classList.remove("show");

      menuToggle.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

      if (returnFocus) {
        menuToggle.focus();
      }

    }

    function openMenu() {

      navMenu.classList.add("show");

      menuToggle.classList.add("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "true"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Close navigation menu"
      );

    }

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    menuToggle.addEventListener("click", event => {

      event.stopPropagation();

      if (isMenuOpen()) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    // CLOSE AFTER NAVIGATION

    navMenu.addEventListener("click", event => {

      const clickedLink = event.target.closest("a");

      if (clickedLink) {
        closeMenu();
      }

    });

    // CLOSE ON OUTSIDE CLICK

    document.addEventListener("click", event => {

      if (
        isMenuOpen() &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    // ESCAPE KEY

    document.addEventListener("keydown", event => {

      if (
        event.key === "Escape" &&
        isMenuOpen()
      ) {
        closeMenu(true);
      }

    });

    // CLOSE WHEN SWITCHING TO DESKTOP

    window.addEventListener("resize", () => {

      if (window.innerWidth > mobileBreakpoint) {
        closeMenu();
      }

    }, { passive: true });

  }


  /* =====================================================
     SCROLL REVEAL ANIMATION
  ===================================================== */

  const revealElements =
    document.querySelectorAll(".reveal");

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

  if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
  ) {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  } else {

    const revealObserver =
      new IntersectionObserver(
        (entries, observer) => {

          entries.forEach(entry => {

            if (entry.isIntersecting) {

              entry.target.classList.add("visible");

              observer.unobserve(entry.target);

            }

          });

        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px 40px 0px"
        }
      );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  }


  /* =====================================================
     AUTOMATIC COPYRIGHT YEAR
  ===================================================== */

  const currentYear =
    document.getElementById("currentYear");

  if (currentYear) {

    currentYear.textContent =
      String(new Date().getFullYear());

  }


  /* =====================================================
     ACTIVE NAVIGATION LINK
  ===================================================== */

  const currentFile =
    window.location.pathname.split("/").pop() ||
    "index.html";

  document.querySelectorAll(
    ".nav-menu a[href]"
  ).forEach(link => {

    const linkFile =
      (link.getAttribute("href") || "")
        .split(/[?#]/)[0]
        .split("/")
        .pop();

    if (linkFile && linkFile === currentFile) {

      link.classList.add("active");

      link.setAttribute(
        "aria-current",
        "page"
      );

    }

  });


})();
