(function () {
  "use strict";
  var TMDB_IMG = "https://image.tmdb.org/t/p/";
  var PLACEHOLDER =
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=342&auto=format&fit=crop&q=80";
  var FALLBACK = [
    { title: "Fight Club", poster: "w342/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", backdrop: "w780/mRnGTPha0Z75bYGOd8XfWwRN4qs.jpg" },
    { title: "Inception", poster: "w342/9gk7du1e9lftBlN5ILe3c1WR6O9.jpg", backdrop: "w780/s3TBrRGB1iav7goFIDOufPLNTlZ.jpg" },
    { title: "The Dark Knight", poster: "w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg", backdrop: "w780/hqkIcbrOHL86UncnHHI5wMyw6Y.jpg" },
    { title: "Interstellar", poster: "w342/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", backdrop: "w780/xu9zaAevzQ5nnrsXN6Yc65nTaDv.jpg" },
    { title: "Breaking Bad", poster: "w342/ggFHVNu6YYI5L9pCfOacjizRGh.jpg", backdrop: "w780/ggFHVNu6YYI5L9pCfOacjizRGh.jpg" },
    { title: "Avengers: Endgame", poster: "w342/or06FN3Dka5tukK1e9slcdwlcTo.jpg", backdrop: "w780/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg" },
    { title: "Spider-Man", poster: "w342/1g0dhYtq4irTY1GPXvft6kFM39v.jpg", backdrop: "w780/odJ4hxNzgqq2O0aNZN39D8doOi5.jpg" },
    { title: "Wednesday", poster: "w342/9PFonBhy4cQy7JzwaThnw0Y4SCT.jpg", backdrop: "w780/9GBhzXMFjgc83JYrrd4HMz0H4QT.jpg" },
    { title: "Dune", poster: "w342/d5NX3cFpPH03eHDHysQuXNrFiGL.jpg", backdrop: "w780/jYEW2x72GuHEvNQf6DlIXjTviIF.jpg" },
    { title: "Oppenheimer", poster: "w342/8Gxv8gSFCU0XGDykEGv7zR1n1ua.jpg", backdrop: "w780/fm6KqYK51BlQxavFXDIUr6oIuh.jpg" },
    { title: "The Last of Us", poster: "w342/uKvVjHNCOBqRtWXn48g6ZMvb0Ai.jpg", backdrop: "w780/uDgy6hyPd82kOHh6i5g2dlAI9iT.jpg" },
    { title: "Top Gun: Maverick", poster: "w342/62HCnURzAbW3oxGIFiRjTincOnl.jpg", backdrop: "w780/AoSZyb37ljMAxwcdRIpZJhXzLmY.jpg" },
  ];

  function tmdbSizeUrl(raw, size) {
    if (!raw || typeof raw !== "string") return "";
    raw = raw.trim();
    if (!raw) return "";
    if (raw.indexOf("http") === 0) return raw;
    if (/^w\d+\//.test(raw)) return TMDB_IMG + raw;
    if (raw.indexOf("/t/p/") !== -1) return raw.indexOf("http") === 0 ? raw : "https:" + raw.replace(/^\/\//, "");
    var path = raw[0] === "/" ? raw : "/" + raw;
    return TMDB_IMG + size + path;
  }

  function itemToSlides(item) {
    var poster = tmdbSizeUrl(item.image || item.poster || item.poster_path, "w342");
    var bd = tmdbSizeUrl(item.backdrop || item.backdrop_path, "w780");
    if (!bd) bd = poster;
    if (!poster && bd) poster = tmdbSizeUrl(bd.replace(/w780/g, "w342"), "w342") || bd;
    if (!poster) return null;
    return {
      title: item.title || item.name || "Movie",
      poster: poster,
      backdrop: bd || poster,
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
      if (!pool.length) return null;
      var out = [];
      pool.forEach(function (item) {
        var slide = itemToSlides(item);
        if (slide) out.push(slide);
      });
      return out.length ? out.slice(0, 14) : null;
    } catch (e) {
      return null;
    }
  }

  function normalizeFallback() {
    return FALLBACK.map(function (x) {
      return {
        title: x.title,
        poster: TMDB_IMG + x.poster,
        backdrop: TMDB_IMG + x.backdrop,
      };
    });
  }

  function mount(root) {
    var cached = fromCache();
    var items = cached && cached.length >= 4 ? cached : normalizeFallback();
    if (items.length < 6) items = items.concat(normalizeFallback()).slice(0, 14);

    var bg = root.querySelector(".lp-trending-bg");
    var track = root.querySelector(".lp-trending-track");
    if (!track) return;

    var doubled = items.concat(items);
    doubled.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "lp-trending-card";
      var img = document.createElement("img");
      img.src = item.poster || PLACEHOLDER;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = function () {
        if (img.src !== PLACEHOLDER) img.src = PLACEHOLDER;
      };
      var title = document.createElement("span");
      title.className = "lp-trending-card-title";
      title.textContent = item.title || "";
      card.appendChild(img);
      card.appendChild(title);
      track.appendChild(card);
    });

    if (!bg) return;
    var i = 0;
    function setBg() {
      var item = items[i % items.length];
      if (item.backdrop) bg.style.backgroundImage = "url('" + item.backdrop.replace(/'/g, "%27") + "')";
      i += 1;
    }
    setBg();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(setBg, 5000);
    }
  }

  document.querySelectorAll("[data-lp-trending]").forEach(mount);
})();