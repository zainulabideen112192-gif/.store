(function () {
  "use strict";

  var TMDB_IMG = "https://image.tmdb.org/t/p/";
  var TMDB_KEY = "b31d2e5f33b74ffa7b3b483ff353f760";
  var HOME = "/home/";

  function detailUrl(item) {
    if (!item || !item.id) return HOME;
    var isTv = item.mediaType === "tv" || item.category === "Series";
    var type = isTv ? "tv" : "movie";
    return (
      "/details?id=" + encodeURIComponent(item.id) + "&type=" + encodeURIComponent(type)
    );
  }

  var FALLBACK = [
    {
      id: 1003596,
      title: "Avengers: Doomsday",
      year: "2026",
      imdb: "7.6",
      category: "Movies",
      description:
        "Heroes from across the multiverse face an existential threat in this epic feature event.",
      image: TMDB_IMG + "w342/or06FN3Dka5tukK1e9slcdwlcTo.jpg",
      backdrop: TMDB_IMG + "w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    },
    {
      id: 533535,
      title: "Deadpool & Wolverine",
      year: "2024",
      imdb: "7.8",
      category: "Movies",
      description: "Wade Wilson reunites with Wolverine for a reality-bending adventure.",
      image: TMDB_IMG + "w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
      backdrop: TMDB_IMG + "w1280/yDHYTfA3R0jFYba16jBB1jv82ew.jpg",
    },
    {
      id: 1022789,
      title: "Inside Out 2",
      year: "2024",
      imdb: "7.6",
      category: "Movies",
      description: "Riley's mind headquarters makes room for surprising new Emotions.",
      image: TMDB_IMG + "w342/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
      backdrop: TMDB_IMG + "w1280/stKGOmPAgWk0e5wA0d3r948vBvU.jpg",
    },
    {
      id: 693134,
      title: "Dune: Part Two",
      year: "2024",
      imdb: "8.5",
      category: "Movies",
      description: "Paul Atreides unites with the Fremen while war looms over Arrakis.",
      image: TMDB_IMG + "w342/d5NX3cFpPH03eHDHysQuXNrFiGL.jpg",
      backdrop: TMDB_IMG + "w1280/jYEW2x72GuHEvNQf6DlIXjTviIF.jpg",
    },
    {
      id: 872585,
      title: "Oppenheimer",
      year: "2023",
      imdb: "8.1",
      category: "Movies",
      description: "The story of the scientist who shaped the atomic age.",
      image: TMDB_IMG + "w342/8Gxv8gSFCU0XGDykEGv7zR1n1ua.jpg",
      backdrop: TMDB_IMG + "w1280/fm6KqYK51BlQxavFXDIUr6oIuh.jpg",
    },
    {
      id: 1396,
      title: "Breaking Bad",
      year: "2008",
      imdb: "9.5",
      category: "Series",
      description: "A chemistry teacher turned meth kingpin changes Albuquerque forever.",
      image: TMDB_IMG + "w342/ggFHVNu6YYI5L9pCfOacjizRGh.jpg",
      backdrop: TMDB_IMG + "w1280/ggFHVNu6YYI5L9pCfOacjizRGh.jpg",
    },
    {
      id: 119051,
      title: "Wednesday",
      year: "2022",
      imdb: "8.1",
      category: "Series",
      description: "Wednesday Addams navigates deadly mysteries at Nevermore Academy.",
      image: TMDB_IMG + "w342/9PFonBhy4cQy7JzwaThnw0Y4SCT.jpg",
      backdrop: TMDB_IMG + "w1280/9GBhzXMFjgc83JYrrd4HMz0H4QT.jpg",
    },
    {
      id: 157336,
      title: "Interstellar",
      year: "2014",
      imdb: "8.7",
      category: "Movies",
      description: "Explorers travel through a wormhole to save humanity.",
      image: TMDB_IMG + "w342/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      backdrop: TMDB_IMG + "w780/xu9zaAevzQ5nnrsXN6Yc65nTaDv.jpg",
    },
    {
      id: 155,
      title: "The Dark Knight",
      year: "2008",
      imdb: "9.0",
      category: "Movies",
      description: "Batman faces the Joker in Gotham's darkest hour.",
      image: TMDB_IMG + "w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      backdrop: TMDB_IMG + "w780/hqkIcbrOHL86UncnHHI5wMyw6Y.jpg",
    },
    {
      id: 27205,
      title: "Inception",
      year: "2010",
      imdb: "8.8",
      category: "Movies",
      description: "Thieves plant an idea inside a target's subconscious dreamscape.",
      image: TMDB_IMG + "w342/9gk7du1e9lftBlN5ILe3c1WR6O9.jpg",
      backdrop: TMDB_IMG + "w780/s3TBrRGB1iav7goFIDOufPLNTlZ.jpg",
    },
  ];

  function tmdbUrl(raw, size) {
    if (!raw) return "";
    if (raw.indexOf("http") === 0) return raw;
    if (/^w\d+\//.test(raw)) return TMDB_IMG + raw;
    var p = raw[0] === "/" ? raw : "/" + raw;
    return TMDB_IMG + size + p;
  }

  function normalizeItem(item) {
    if (!item) return null;
    var image = tmdbUrl(item.image || item.poster || item.poster_path, "w342");
    var backdrop = tmdbUrl(item.backdrop || item.backdrop_path, "w1280");
    if (!backdrop) backdrop = image;
    if (!image && backdrop) image = backdrop;
    if (!image) return null;
    var category =
      item.category || (item.mediaType === "tv" ? "Series" : "Movies");
    return {
      id: item.id || 0,
      mediaType:
        item.mediaType || (category === "Series" ? "tv" : "movie"),
      title: item.title || item.name || "Movie",
      year: item.year || "2026",
      imdb: item.imdb || "8.2",
      category: category,
      description: item.description || "",
      image: image,
      backdrop: backdrop,
    };
  }

  function fromCache() {
    try {
      var raw =
        localStorage.getItem("cinehd_live_cache_v3") ||
        localStorage.getItem("cinehd_live_cache_v2");
      if (!raw) return null;
      var cache = JSON.parse(raw);
      var pool = []
        .concat(cache.top10 || [], cache.trendingMovies || [], cache.trendingTv || [])
        .filter(Boolean);
      var out = [];
      pool.forEach(function (it) {
        var n = normalizeItem(it);
        if (n) out.push(n);
      });
      return out.length ? out.slice(0, 12) : null;
    } catch (e) {
      return null;
    }
  }

  function fetchTrending(cb) {
    if (!window.fetch) return cb(null);
    fetch(
      "https://api.themoviedb.org/3/trending/movie/day?api_key=" +
        encodeURIComponent(TMDB_KEY)
    )
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        var list = (data.results || [])
          .filter(function (m) {
            return m.poster_path && m.backdrop_path;
          })
          .slice(0, 12)
          .map(function (m) {
            return normalizeItem({
              id: m.id,
              title: m.title || m.name,
              year: (m.release_date || "2026").slice(0, 4),
              imdb: m.vote_average ? m.vote_average.toFixed(1) : "8.0",
              category: "Movies",
              description: m.overview || "",
              poster_path: m.poster_path,
              backdrop_path: m.backdrop_path,
            });
          })
          .filter(Boolean);
        cb(list.length ? list : null);
      })
      .catch(function () {
        cb(null);
      });
  }

  function paintBillboard(root, item) {
    var img = root.querySelector(".lp-chd-billboard-img");
    var title = root.querySelector(".lp-chd-title");
    var desc = root.querySelector(".lp-chd-desc");
    var meta = root.querySelector(".lp-chd-meta");
    var type = root.querySelector(".lp-chd-badge-type");
    if (img) {
      img.src = item.backdrop;
      img.alt = item.title;
    }
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.description || "";
    if (type) type.textContent = item.category === "Series" ? "TV Series" : "Feature Film";
    if (meta) {
      meta.innerHTML =
        '<span class="lp-chd-rating">&#9733; ' +
        (item.imdb || "8.2") +
        " TMDB</span>" +
        '<span>' +
        (item.year || "") +
        "</span>" +
        '<span>4K Ultra HD</span>';
    }
  }

  function paintRail(rail, items) {
    if (!rail) return;
    rail.innerHTML = items
      .slice(0, 10)
      .map(function (item) {
        return (
          '<a class="lp-chd-poster" href="' +
          detailUrl(item) +
          '"><div class="lp-chd-poster-card"><img src="' +
          item.image +
          '" alt="" loading="lazy" decoding="async"></div><span class="lp-chd-poster-title">' +
          (item.title || "").replace(/</g, "&lt;") +
          "</span></a>"
        );
      })
      .join("");
  }

  function mount(root) {
    var billboard = root.querySelector(".lp-chd-billboard");
    var rail = root.querySelector(".lp-chd-rail");
    if (!billboard) return;

    function start(items) {
      if (!items || !items.length) items = FALLBACK;
      paintBillboard(root, items[0]);
      paintRail(rail, items);
      var idx = 0;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && items.length > 1) {
        setInterval(function () {
          idx = (idx + 1) % Math.min(items.length, 6);
          paintBillboard(root, items[idx]);
        }, 7000);
      }
    }

    var cached = fromCache();
    if (cached && cached.length >= 4) {
      start(cached);
      return;
    }
    start(FALLBACK);
    fetchTrending(function (live) {
      if (live && live.length >= 4) start(live);
    });
  }

  document.querySelectorAll("[data-lp-chd-preview]").forEach(mount);

  function navHomeLabel(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim().toUpperCase();
  }

  function fixNavHomeLinks() {
    if (!document.querySelector("[data-lp-chd-preview]")) return;
    document.querySelectorAll("nav a, header a, .main-nav a, .nav-links a").forEach(function (a) {
      if (a.querySelector("img")) return;
      var label = (a.textContent || "").replace(/\s+/g, " ").trim();
      var lab = label.toUpperCase();
      var isHome =
        lab === "HOME" || lab === "HOME PAGE" || label === "Home";
      if (!isHome) return;
      var h = a.getAttribute("href") || "";
      if (h === "/" || h === "" || h === "#" || h === "#top") {
        a.setAttribute("href", "/home/");
      }
    });
  }

  function ensureNavSearch() {
    var preview = document.querySelector("[data-lp-chd-preview]");
    if (!preview) return;
    var nav =
      document.querySelector("nav.site-header") ||
      document.querySelector("header.site-header nav") ||
      document.querySelector("header.site-header") ||
      document.querySelector("header .header-inner") ||
      document.querySelector(".navbar");
    if (!nav) return;
    if (
      nav.querySelector(
        'form[action*="search"], input[placeholder*="Search"], .nav-search, .site-nav-search'
      )
    ) {
      return;
    }
    var row =
      nav.querySelector(".flex.items-center.justify-between") ||
      nav.querySelector(".header-inner") ||
      nav.querySelector(".nav-inner") ||
      nav;
    var form = document.createElement("form");
    form.className = "lp-chd-nav-search";
    form.setAttribute("action", "/search/");
    form.setAttribute("method", "get");
    form.setAttribute("role", "search");
    var inp = document.createElement("input");
    inp.type = "search";
    inp.name = "q";
    inp.placeholder = "Search movies & TV...";
    inp.setAttribute("aria-label", "Search movies and TV");
    var btn = document.createElement("button");
    btn.type = "submit";
    btn.textContent = "Search";
    form.appendChild(inp);
    form.appendChild(btn);
    row.appendChild(form);
  }

  function wrapGuideZone() {
    var preview = document.querySelector("[data-lp-chd-preview]");
    if (!preview || document.querySelector(".lp-chd-guide-zone")) return;
    var wrap = document.createElement("div");
    wrap.className = "lp-chd-guide-zone";
    var el = preview.nextElementSibling;
    var any = false;
    while (el) {
      var tag = (el.tagName || "").toUpperCase();
      if (
        tag === "FOOTER" ||
        tag === "SCRIPT" ||
        (el.classList &&
          (el.classList.contains("site-footer") ||
            el.classList.contains("footer") ||
            el.classList.contains("site-footer")))
      ) {
        break;
      }
      var next = el.nextElementSibling;
      wrap.appendChild(el);
      el = next;
      any = true;
    }
    if (any) preview.insertAdjacentElement("afterend", wrap);
  }

  function initLandingChrome() {
    fixNavHomeLinks();
    ensureNavSearch();
    wrapGuideZone();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLandingChrome);
  } else {
    initLandingChrome();
  }
})();