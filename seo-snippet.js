// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.monicaleemusic.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.monicaleemusic.com/","title_tag":"Music for Kids Vancouver & Family Events | Monica Lee Music","meta_description":"Vancouver singer-songwriter and educator offering family music, String Bees shows, songwriting workshops and more. Discover Teacher Monica’s musical world."},{"page_url":"https://www.monicaleemusic.com/contact","title_tag":"Music for Kids Vancouver & Events Contact | Monica Lee Music","meta_description":"Contact Monica Lee for bookings, family music events, String Bees shows, songwriting workshops, private lessons and Vancouver music collaborations."},{"page_url":"https://www.monicaleemusic.com/music","title_tag":"Music for Kids Vancouver & Family Events | Monica Lee Music","meta_description":"Explore You, Me and the Moon and playful music for kids and families in Vancouver. Interactive shows, family music events and gentle songs for childhood."},{"page_url":"https://www.monicaleemusic.com/epk-1","title_tag":"Vancouver Music Education & Events | Monica Lee Music EPK","meta_description":"Electronic press kit for Vancouver singer-songwriter Monica Lee. Children’s music, interactive performances, festivals, songwriting and family music events."},{"page_url":"https://www.monicaleemusic.com/teacher-monica","title_tag":"Children's Music Classes & Teacher Monica Vancouver | Monica Lee","meta_description":"Join Teacher Monica in Vancouver for children’s music classes, Jump Into Music group lessons, private music lessons and playful early childhood musicology."},{"page_url":"https://www.monicaleemusic.com/string-bees","title_tag":"String Bees Vancouver & Family Music Events | Monica Lee Music","meta_description":"Book Monica Lee and The String Bees Vancouver for joyful family music events, festivals and community shows featuring interactive children’s performances."},{"page_url":"https://www.monicaleemusic.com/musical-life","title_tag":"Songwriting Workshops & Vancouver Music | Monica Lee Music","meta_description":"Discover Monica Lee’s albums, roots and country songs, and live shows. Vancouver-based songwriter available for songwriting workshops and performances."},{"page_url":"https://www.monicaleemusic.com/couch-choir","title_tag":"Interactive Music Performances Vancouver | Monica Lee & Couch Choir","meta_description":"Experience intimate, interactive music performances with Monica Lee and The Couch Choir. Story-rich songs, workshops and community-focused Vancouver shows."},{"page_url":"https://www.monicaleemusic.com/videos","title_tag":"Music for Kids Vancouver & Performances | Monica Lee Videos","meta_description":"Watch Monica Lee’s music videos, kids songs and film sync work. Discover Jump Into Music Vancouver content, live performances and family-friendly music."}],"keywords":["Music for Kids Vancouver","Children's Music Classes","Vancouver Music Education","Private Music Lessons","Family Music Events","Jump Into Music Vancouver","Songwriting Workshops","Teacher Monica Vancouver","Interactive Music Performances","String Bees Vancouver"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.monicaleemusic.com/#person",
  "name": "Monica Lee",
  "url": "https://www.monicaleemusic.com/",
  "image": "https://static.wixstatic.com/media/d77070_acf84309103746a2adea9fd0981a4609~mv2.png/v1/fill/w_117,h_72,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/WebMonicaLee.png",
  "description": "Monica Lee is a Vancouver-based multidisciplinary artist, singer-songwriter and educator with over 20 years of experience on stage, as a songwriter, and as a music teacher for children and families.",
  "jobTitle": [
    "Singer-Songwriter",
    "Music Educator",
    "Composer",
    "Event Host"
  ],
  "knowsAbout": [
    "Roots music",
    "Jazz",
    "Country",
    "Children's music",
    "Early childhood music education",
    "Songwriting",
    "Music composition for film"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Vancouver",
    "addressRegion": "British Columbia",
    "addressCountry": "CA"
  },
  "sameAs": [
    "https://www.monicaleemusic.com/",
    "https://www.monicaleemusic.com/music",
    "https://www.monicaleemusic.com/teacher-monica",
    "https://www.monicaleemusic.com/string-bees",
    "https://www.monicaleemusic.com/musical-life",
    "https://www.monicaleemusic.com/couch-choir",
    "https://www.monicaleemusic.com/videos"
  ],
  "brand": {
    "@type": "Brand",
    "name": "Monica Lee Music",
    "url": "https://www.monicaleemusic.com/",
    "logo": "https://static.wixstatic.com/media/d77070_cba74401392a4b2090577c5480bde2da%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/d77070_cba74401392a4b2090577c5480bde2da%7Emv2.png"
  },
  "worksFor": {
    "@type": "Organization",
    "name": "Jump Into Music",
    "url": "https://www.monicaleemusic.com/teacher-monica",
    "logo": "https://static.wixstatic.com/media/d77070_9aa1588a17be415ab8322ae1dcbeed50~mv2_d_1500_1500_s_2.jpg/v1/fill/w_218,h_218,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/jump_logo_rgb.jpg"
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Early Childhood Music Classes",
      "description": "Group 'Musicology for Families' classes for children 6 months to 4 years old and their caregivers through Jump Into Music in Vancouver.",
      "url": "https://www.monicaleemusic.com/teacher-monica"
    },
    {
      "@type": "Offer",
      "name": "Private Music Lessons",
      "description": "Private voice, piano, ukulele, viola, music theory, performance coaching and composition lessons.",
      "url": "https://www.monicaleemusic.com/teacher-monica"
    },
    {
      "@type": "Offer",
      "name": "Children's Performances - String Bees",
      "description": "Children's performance group for festivals and community events featuring original children's songs and curated music from around the world.",
      "url": "https://www.monicaleemusic.com/string-bees"
    },
    {
      "@type": "Offer",
      "name": "Couch Choir Performances",
      "description": "Performances and workshops by The Couch Choir, a quartet of songwriters exploring themes of love, life, loss, joy and community.",
      "url": "https://www.monicaleemusic.com/couch-choir"
    },
    {
      "@type": "Offer",
      "name": "Event Hosting",
      "description": "Professional event hosting for annual events and musical series in Vancouver.",
      "url": "https://www.monicaleemusic.com/"
    }
  ],
  "event": {
    "@type": "Event",
    "name": "Jump Into Music Winter Term",
    "startDate": "2026-01-06",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "description": "Jump Into Music Winter Term in Vancouver offering group music classes for young children and their caregivers.",
    "location": {
      "@type": "Place",
      "name": "Vancouver",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Vancouver",
        "addressRegion": "British Columbia",
        "addressCountry": "CA"
      }
    },
    "organizer": {
      "@type": "Person",
      "name": "Monica Lee",
      "url": "https://www.monicaleemusic.com/"
    },
    "url": "https://www.monicaleemusic.com/"
  },
  "subjectOf": [
    {
      "@type": "MusicAlbum",
      "name": "You, Me and the Moon",
      "genre": "Children's Music",
      "datePublished": "2023-05-24",
      "description": "A children's album exploring the deep connection between parents and their children through playful storytelling, sing-alongs and soothing songs.",
      "inLanguage": [
        "en",
        "fr"
      ],
      "url": "https://www.monicaleemusic.com/music"
    },
    {
      "@type": "MusicAlbum",
      "name": "Farewell",
      "genre": "Roots, Country",
      "datePublished": "2020",
      "description": "A full-length studio album featuring songs honed during Monica Lee's 15-year residency at The Libra Room in Vancouver, balancing confessional subject matter with vivid observations of everyday life.",
      "url": "https://www.monicaleemusic.com/musical-life"
    },
    {
      "@type": "TheaterEvent",
      "name": "You, Me and the Moon",
      "description": "An interactive theatrical presentation of Monica Lee’s album 'You, Me and the Moon', using projected visuals and puppets to explore the deep connection between parents and children.",
      "location": {
        "@type": "Place",
        "name": "Shadbolt Centre for the Arts",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Burnaby",
          "addressRegion": "British Columbia",
          "addressCountry": "CA"
        }
      },
      "eventStatus": "https://schema.org/EventCompleted",
      "url": "https://www.monicaleemusic.com/music"
    }
  ],
  "award": [
    "Talent is Timeless 2025 Award - Awarded Canadian Winning Country Song"
  ],
  "review": {
    "@type": "Review",
    "author": {
      "@type": "Organization",
      "name": "B-Side Guys"
    },
    "reviewBody": "Known for her delicate lyricism and potent vocals, Monica Lee’s “Summertime” offers a heartwarming reinterpretation of a classic, demonstrating her exceptional ability to breathe new life into enduring songs and weave them into the fabric of her own musical storytelling.",
    "itemReviewed": {
      "@type": "MusicRecording",
      "name": "Summertime",
      "byArtist": {
        "@type": "Person",
        "name": "Monica Lee"
      }
    }
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "Publicity",
      "email": "mavis@nicemarmotpr.com"
    },
    {
      "@type": "ContactPoint",
      "contactType": "Booking",
      "email": "info@monicaleemusic.com"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
