// مدیریت زبان (FA / EN) و توابع کمکی دوزبانه
let CURRENT_LANG = localStorage.getItem("NP_LANG") || "fa";

if (CURRENT_LANG === "en") {
  document.cookie = "googtrans=/fa/en; path=/";
} else {
  document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

function toggleLanguage() {
  CURRENT_LANG = CURRENT_LANG === "fa" ? "en" : "fa";
  localStorage.setItem("NP_LANG", CURRENT_LANG);
  if (CURRENT_LANG === "fa") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }
  location.reload();
}


function getTxt(obj, field) {
  if (!obj) return "";
  if (CURRENT_LANG === "en" && obj[field + "_en"] && obj[field + "_en"].trim() !== "") {
    return obj[field + "_en"];
  }
  return obj[field] || "";
}

document.addEventListener("DOMContentLoaded", () => {
  // تنظیم جهت صفحه بر اساس زبان انتخاب‌شده
  document.documentElement.lang = CURRENT_LANG;
  document.documentElement.dir = CURRENT_LANG === "en" ? "ltr" : "rtl";

  const cfg = typeof SITE_SETTINGS !== "undefined" ? SITE_SETTINGS : {};
  const menus = cfg.menus || [
    { fa: "صفحه اصلی", en: "Home", url: "index.html" },
    { fa: "محصولات و تجهیزات", en: "Products", url: "products.html" },
    { fa: "راهکارهای BMS", en: "BMS Solutions", url: "solutions.html" },
    { fa: "مقالات و آموزش", en: "Articles & Learning", url: "archive.html?cat=articles" },
    { fa: "اخبار و تازه‌ها", en: "News", url: "archive.html?cat=news" },
    { fa: "درباره ما و تماس", en: "About & Contact", url: "about-contact.html" }
  ];

  const currentFullUrl = (window.location.pathname.split("/").pop() || "index.html") + window.location.search;
  const isActive = (url) => currentFullUrl.includes(url) ? 'style="color:#9e1b22; border-bottom:2px solid #9e1b22;"' : '';

  // ۱. ساخت هدر یکپارچه، بزرگ‌تر و دوزبانه در تمام صفحات
  const headerEl = document.querySelector("header");
  if (headerEl) {
    const hLabel = CURRENT_LANG === "en" ? (cfg.headerLabel_en || "Sales & Support:") : (cfg.headerLabel || "مشاوره و فروش:");
    const hVal = cfg.headerValue || "۰۲۱-۲۲۶۲۱۴۷۶";
    const hLink = cfg.headerLink || "tel:02122621476";
    const tagline = CURRENT_LANG === "en" ? (cfg.tagline_en || "National Protect Official Archive") : (cfg.tagline || "آرشیو رسمی محصولات National Protect");
    const searchPlaceholder = CURRENT_LANG === "en" ? "Search products..." : "جستجو در محصولات...";
    const langBtnText = CURRENT_LANG === "en" ? "فارسی (FA)" : "English (EN)";

    const menuLinksHTML = menus.map(m => {
      const label = CURRENT_LANG === "en" ? m.en : m.fa;
      return `<li><a href="${m.url}" ${isActive(m.url)}>${label}</a></li>`;
    }).join("");

    const mobileLinksHTML = menus.map(m => {
      const label = CURRENT_LANG === "en" ? m.en : m.fa;
      return `<a href="${m.url}">${label}</a>`;
    }).join("");

    headerEl.innerHTML = `
      <div>
        <a href="index.html"><img src="images/logo/logo.png" alt="National Protect - NP" /></a>
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="font-size:12.5px; background:#f9fafb; padding:7px 14px; border-radius:8px; border:1px solid #eee;">
            <strong style="color:#9e1b22;">${hLabel}</strong>
            <a href="${hLink}" dir="ltr" style="font-weight:bold;">${hVal}</a>
          </div>
          <form action="products.html" method="get" class="relative hidden md:block">
            <input type="text" name="q" placeholder="${searchPlaceholder}" />
          </form>
          <button class="lang-btn" onclick="toggleLanguage()">${langBtnText}</button>
          <button id="mobile-menu-btn" aria-label="Menu">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </div>
      <nav>
        <ul>${menuLinksHTML}</ul>
        <span>${tagline}</span>
      </nav>
      <div id="mobile-menu" class="hidden">
        <form action="products.html" method="get">
          <input type="text" name="q" placeholder="${searchPlaceholder}" />
        </form>
        ${mobileLinksHTML}
      </div>
    `;

    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("mobile-menu")?.classList.toggle("hidden");
    });
  }

  // ۲. ساخت فوتر ۴ ستونه با بخش شبکه‌های اجتماعی
  const footerEl = document.querySelector("footer");
  if (footerEl) {
    const socials = cfg.socials || [
      { fa: "مخزن گیت‌هاب پروژه", en: "GitHub Repository", url: "https://github.com" },
      { fa: "ارسال ایمیل به ما", en: "Email Contact", url: "mailto:info@natpro.ir" }
    ];
    const socialHTML = socials.map(s => `<a href="${s.url}" target="_blank">• ${CURRENT_LANG === "en" ? s.en : s.fa}</a>`).join("");
    const fText = CURRENT_LANG === "en"
      ? (cfg.footerText_en || "Tehran Head Office: +98 21 22621472\nSales & Technical Support: +98 21 22621476").replace(/\n/g, "<br>")
      : (cfg.footerText || "دفتر مرکزی: تهران، ۲۲۶۲۱۴۷۲ - ۲۲۶۲۱۴۷۴\nمشاوره و فروش: ۰۲۱-۲۲۶۲۱۴۷۶\nمرکز پخش: شرکت تجارت الکترونیک عرش گستر").replace(/\n/g, "<br>");

    footerEl.innerHTML = `
      <div>
        <div>
          <h3>${CURRENT_LANG === "en" ? "Quick Access" : "دسترسی سریع"}</h3>
          <ul>
            <li><a href="index.html">• ${CURRENT_LANG === "en" ? "Home" : "صفحه اصلی"}</a></li>
            <li><a href="products.html">• ${CURRENT_LANG === "en" ? "Products" : "محصولات و تجهیزات"}</a></li>
            <li><a href="solutions.html">• ${CURRENT_LANG === "en" ? "BMS Solutions" : "راهکارهای BMS"}</a></li>
          </ul>
        </div>
        <div>
          <h3>${CURRENT_LANG === "en" ? "Knowledge & News" : "دانشنامه و اخبار"}</h3>
          <ul>
            <li><a href="archive.html?cat=articles">• ${CURRENT_LANG === "en" ? "Articles & Guides" : "مقالات و منابع آموزشی"}</a></li>
            <li><a href="archive.html?cat=news">• ${CURRENT_LANG === "en" ? "Latest News" : "اخبار و تازه‌های افق"}</a></li>
            <li><a href="about-contact.html">• ${CURRENT_LANG === "en" ? "About & Contact" : "درباره ما و تماس"}</a></li>
          </ul>
        </div>
        <div>
          <h3>${CURRENT_LANG === "en" ? "Social & Links" : "شبکه‌های اجتماعی"}</h3>
          <div class="social-links">${socialHTML}</div>
        </div>
        <div>
          <h3>${CURRENT_LANG === "en" ? "Contact Us" : "تماس با اتوماسیون افق"}</h3>
          <p style="line-height:1.9;">${fText}</p>
        </div>
      </div>
      <div>
        <p>${cfg.copyright || "Copyright 2016 © By National Protect. All rights reserved."}</p>
        <img src="images/logo/footer-logo.png" alt="NP Footer" />
      </div>
    `;
  }
  // ۳. اسلایدر ۱۵ تصویری صفحه اصلی
  const slidesWrapper = document.getElementById("slides-wrapper");
  const dotsContainer = document.getElementById("slider-dots");
  if (slidesWrapper && typeof SLIDER_IMAGES !== "undefined") {
    let currentSlide = 0;

    SLIDER_IMAGES.forEach((src, idx) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Slide " + (idx + 1);
      img.className = `absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
        idx === 0 ? "opacity-100" : "opacity-0 pointer-events-none"
      }`;
      slidesWrapper.appendChild(img);

      const dot = document.createElement("button");
      dot.className = idx === 0 ? "bg-npRed" : "";
      dot.addEventListener("click", () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const slides = slidesWrapper.querySelectorAll("img");
    const dots = dotsContainer.querySelectorAll("button");

    function goToSlide(n) {
      slides[currentSlide].classList.replace("opacity-100", "opacity-0");
      slides[currentSlide].classList.add("pointer-events-none");
      dots[currentSlide].classList.remove("bg-npRed");

      currentSlide = (n + slides.length) % slides.length;

      slides[currentSlide].classList.replace("opacity-0", "opacity-100");
      slides[currentSlide].classList.remove("pointer-events-none");
      dots[currentSlide].classList.add("bg-npRed");
    }

    document.getElementById("next-slide")?.addEventListener("click", () => goToSlide(currentSlide + 1));
    document.getElementById("prev-slide")?.addEventListener("click", () => goToSlide(currentSlide - 1));
    setInterval(() => goToSlide(currentSlide + 1), 6000);
  }

  // ۴. نوار اخبار چرخشی و کاروسل تازه‌های افق (دوزبانه)
  const tickerLink = document.getElementById("news-ticker-link");
  if (tickerLink && typeof NEWS_CAROUSEL !== "undefined" && NEWS_CAROUSEL.length > 0) {
    let newsIdx = 0;
    tickerLink.textContent = getTxt(NEWS_CAROUSEL[0], "title");
    tickerLink.href = `article.html?type=news&id=${NEWS_CAROUSEL[0].id}`;
    setInterval(() => {
      newsIdx = (newsIdx + 1) % NEWS_CAROUSEL.length;
      tickerLink.textContent = getTxt(NEWS_CAROUSEL[newsIdx], "title");
      tickerLink.href = `article.html?type=news&id=${NEWS_CAROUSEL[newsIdx].id}`;
    }, 4500);
  }

  const newsCarousel = document.getElementById("news-carousel");
  if (newsCarousel && typeof NEWS_CAROUSEL !== "undefined") {
    const readMoreLabel = CURRENT_LANG === "en" ? "Read more →" : "ادامه مطلب ←";
    newsCarousel.innerHTML = NEWS_CAROUSEL.map((item) => {
      const title = getTxt(item, "title");
      const rawDetails = getTxt(item, "details");
      const textOnly = rawDetails ? rawDetails.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : "";
      const summary = getTxt(item, "intro") || (textOnly ? textOnly.slice(0, 110) + "..." : "");
      return `
      <article>
        <div>
          <a href="article.html?type=news&id=${item.id}">
            <img src="${item.img || 'images/logo/logo.png'}" alt="${title}" />
          </a>
          <h3><a href="article.html?type=news&id=${item.id}">${title}</a></h3>
          <p>${summary}</p>
        </div>
        <a href="article.html?type=news&id=${item.id}" class="hover:underline">${readMoreLabel}</a>
      </article>`;
    }).join("");
  }

  // ۵. کاروسل محصولات در صفحه اصلی (دوزبانه)
  const productsCarousel = document.getElementById("products-carousel");
  if (productsCarousel && typeof PRODUCTS_DATA !== "undefined") {
    productsCarousel.innerHTML = PRODUCTS_DATA.map((prod) => {
      const title = getTxt(prod, "title");
      return `
      <div>
        <a href="product-detail.html?id=${prod.id}">
          <img src="${prod.img}" alt="${title}" />
        </a>
        <h3><a href="product-detail.html?id=${prod.id}">${title}</a></h3>
      </div>`;
    }).join("");
  }

  // ۶. حرکت خودکار کاروسل‌ها
  ["news-carousel", "products-carousel"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    let isHovered = false;
    el.addEventListener("mouseenter", () => (isHovered = true));
    el.addEventListener("mouseleave", () => (isHovered = false));

    setInterval(() => {
      if (isHovered) return;
      const step = CURRENT_LANG === "en" ? 220 : -220;
      el.scrollBy({ left: step, behavior: "smooth" });
    }, 3500);
  });

  // ۷. مترجم خودکار گوگل برای بخش‌هایی که متن انگلیسی دستی ندارند
  if (CURRENT_LANG === "en") {
    const gtDiv = document.createElement("div");
    gtDiv.id = "google_translate_element";
    gtDiv.style.cssText = "position:fixed; bottom:10px; right:10px; z-index:999; background:#fff; padding:4px 8px; border-radius:8px; box-shadow:0 2px 10px rgba(0,0,0,0.15);";
    document.body.appendChild(gtDiv);

    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: "fa", includedLanguages: "en,fa", autoDisplay: false }, "google_translate_element");
    };
    const gtScript = document.createElement("script");
    gtScript.src = "https://translate.google." + "com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(gtScript);
  }
});

function scrollCarousel(id, amount) {
  const el = document.getElementById(id);
  if (el) el.scrollBy({ left: amount, behavior: "smooth" });
}
