/* =========================================
   SHAHZAIB PORTFOLIO WEBSITE
   Main JavaScript + Supabase contact form
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const c = SITE_CONFIG;

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const introPhoto = document.getElementById("introPhoto");
  if (introPhoto) introPhoto.src = c.profileImage;

  const phoneLink = document.getElementById("phoneLink");
  if (phoneLink) {
    phoneLink.textContent = c.phone;
    phoneLink.href = `tel:${c.phone.replace(/[^0-9+]/g, "")}`;
  }

  const emailLink = document.getElementById("emailLink");
  if (emailLink) {
    emailLink.textContent = c.email;
    emailLink.href = `mailto:${c.email}`;
  }

  const whatsappFloat = document.getElementById("whatsappFloat");
  if (whatsappFloat) whatsappFloat.href = `https://wa.me/${c.whatsapp}`;

  const socialLinks = document.getElementById("socialLinks");
  if (socialLinks) {
    socialLinks.innerHTML = Object.entries(c.socials)
      .map(([name, url]) =>
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`
      ).join("");
  }

  // SERVICES
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map((s, i) => `
      <article class="service-card reveal" style="--delay:${i * 40}ms">
        <div class="service-icon">${s[0]}</div>
        <h3>${s[1]}</h3>
        <p>${s[2]}</p>
        <a class="mini-btn" href="#contact">Hire Now ↗</a>
      </article>
    `).join("");
  }

  // PORTFOLIO
  const portfolioGrid = document.getElementById("portfolioGrid");
  if (portfolioGrid) {
    portfolioGrid.innerHTML = PORTFOLIO.map((p) => {
      const id = getYoutubeId(p[1]);
      return `
        <a class="work-card reveal"
           href="${p[1]}"
           target="_blank"
           rel="noopener noreferrer">
          <div class="work-thumb">
            ${id
              ? `<img loading="lazy"
                      src="https://img.youtube.com/vi/${id}/hqdefault.jpg"
                      alt="${p[0]}">`
              : `<div class="short-placeholder">▶</div>`}
            <span class="work-play">▶</span>
          </div>
          <div class="work-meta">
            <strong>${p[0]}</strong>
            <span>Watch ↗</span>
          </div>
        </a>
      `;
    }).join("");
  }

  // PRICING
  const pricingGrid = document.getElementById("pricingGrid");
  if (pricingGrid) {
    pricingGrid.innerHTML = PRICING.map((p, i) => `
      <article class="price-card ${i === 2 ? "featured" : ""} reveal">
        ${i === 2 ? '<div class="popular">MOST POPULAR</div>' : ""}
        <h3>${p[0]}</h3>
        <div class="price">${p[1]}</div>
        <ul>${p[2].map(x => `<li>${x}</li>`).join("")}</ul>
        <a class="btn ${i === 2 ? "btn-primary" : "btn-glass"}" href="#contact">
          Hire Now
        </a>
      </article>
    `).join("");
  }

  // MOBILE MENU
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-links");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  // DARK / LIGHT THEME
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light");
      themeToggle.textContent =
        document.body.classList.contains("light") ? "☀" : "☾";
    });
  }

  // BACK TO TOP
  const topBtn = document.getElementById("topBtn");
  if (topBtn) {
    window.addEventListener("scroll", () =>
      topBtn.classList.toggle("show", window.scrollY > 600)
    );
    topBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  // SCROLL ANIMATIONS
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }

  // PRELOADER
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.setTimeout(() => preloader.classList.add("hide"), 2000);
  }
});

// YOUTUBE VIDEO ID
function getYoutubeId(url) {
  const m = String(url).match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([^?&/]+)/
  );
  return m ? m[1] : null;
}

// =============================================
// SUPABASE CONTACT FORM
// Saves inquiries in public.inquiries
// =============================================
async function sendMessage(e) {
  e.preventDefault();

  const form = e.currentTarget || e.target;
  const button = document.getElementById("contactSubmit");
  const status = document.getElementById("contactStatus");

  if (!form || !button || !status) {
    console.error("Contact form is missing required HTML elements.");
    return;
  }

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const name = document.getElementById("formName")?.value.trim() || "";
  const email = document.getElementById("formEmail")?.value.trim() || "";
  const service = document.getElementById("formService")?.value || "";
  const message = document.getElementById("formMessage")?.value.trim() || "";

  if (!name || !email || !service || !message) {
    status.textContent = "Please complete all fields before submitting.";
    status.style.color = "#ff5555";
    return;
  }

  const supabase = SITE_CONFIG.supabase;
  if (!supabase?.url || !supabase?.publishableKey || !supabase?.table) {
    status.textContent = "The contact form is not configured yet. Please try again later.";
    status.style.color = "#ff5555";
    console.error("Supabase configuration is missing in config.js.");
    return;
  }

  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Sending...";
  status.textContent = "";
  status.style.color = "";

  try {
    const endpoint =
      `${supabase.url.replace(/\/+$/, "")}/rest/v1/${encodeURIComponent(supabase.table)}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": supabase.publishableKey,
        "Authorization": `Bearer ${supabase.publishableKey}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        name,
        email,
        service,
        message
      })
    });

    if (!response.ok) {
      let detail = "";
      try {
        const errorData = await response.json();
        detail = errorData.message || errorData.details || errorData.hint || "";
      } catch (_) {
        detail = await response.text().catch(() => "");
      }
      console.error("Supabase inquiry insert failed:", response.status, detail);
      throw new Error(
        response.status === 401 || response.status === 403
          ? "Database permissions are not configured for public submissions."
          : response.status === 404
            ? "The inquiries table could not be found."
            : "Supabase could not save this inquiry."
      );
    }

    status.textContent =
      "✓ Your message has been sent successfully! Thank you for contacting us.";
    status.style.color = "#25d366";

    form.reset();

    // Restore the custom service dropdown to its first option.
    const serviceSelect = document.getElementById("formService");
    const dropdownValue = document.getElementById("serviceDropdownValue");
    const dropdownMenu = document.getElementById("serviceDropdownMenu");

    if (serviceSelect && serviceSelect.options.length) {
      serviceSelect.selectedIndex = 0;
      if (dropdownValue) {
        dropdownValue.textContent = serviceSelect.options[0].textContent;
      }
      if (dropdownMenu) {
        Array.from(dropdownMenu.children).forEach((item, index) => {
          item.setAttribute("aria-selected", index === 0 ? "true" : "false");
        });
      }
      serviceSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  } catch (error) {
    console.error("Contact form error:", error);
    status.textContent =
      `${error.message || "Sorry, your message could not be sent."} Please try again or contact us on WhatsApp.`;
    status.style.color = "#ff3030";
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}
