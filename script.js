
document.addEventListener("DOMContentLoaded", () => {

  const c = SITE_CONFIG;

  document.getElementById("year").textContent =
    new Date().getFullYear();

  document.getElementById("introPhoto").src = c.profileImage;

  const phoneLink = document.getElementById("phoneLink");
  phoneLink.textContent = c.phone;
  phoneLink.href = `tel:${c.phone.replace(/[^0-9+]/g, "")}`;

  const emailLink = document.getElementById("emailLink");
  emailLink.textContent = c.email;
  emailLink.href = `mailto:${c.email}`;

  document.getElementById("whatsappFloat").href =
    `https://wa.me/${c.whatsapp}`;

  document.getElementById("socialLinks").innerHTML =
    Object.entries(c.socials)
      .map(([name, url]) =>
        `<a href="${url}" target="_blank" rel="noopener">${name}</a>`
      ).join("");


  // SERVICES

  document.getElementById("servicesGrid").innerHTML =
    SERVICES.map((s, i) => `
      <article class="service-card reveal" style="--delay:${i * 40}ms">
        <div class="service-icon">${s[0]}</div>
        <h3>${s[1]}</h3>
        <p>${s[2]}</p>
        <a class="mini-btn" href="#contact">Hire Now ↗</a>
      </article>
    `).join("");


  // PORTFOLIO

  document.getElementById("portfolioGrid").innerHTML =
    PORTFOLIO.map((p) => {

      const id = getYoutubeId(p[1]);

      return `
        <a class="work-card reveal"
           href="${p[1]}"
           target="_blank"
           rel="noopener">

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


  // PRICING

  document.getElementById("pricingGrid").innerHTML =
    PRICING.map((p, i) => `

      <article class="price-card ${i === 2 ? "featured" : ""} reveal">

        ${i === 2 ? '<div class="popular">MOST POPULAR</div>' : ""}

        <h3>${p[0]}</h3>

        <div class="price">${p[1]}</div>

        <ul>
          ${p[2].map(x => `<li>${x}</li>`).join("")}
        </ul>

        <a class="btn ${i === 2 ? "btn-primary" : "btn-glass"}"
           href="#contact">
          Hire Now
        </a>

      </article>

    `).join("");


  // MOBILE MENU

  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-links");

  menuBtn.addEventListener("click", () =>
    nav.classList.toggle("open")
  );

  nav.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () =>
      nav.classList.remove("open")
    )
  );


  // DARK / LIGHT THEME

  document.getElementById("themeToggle").addEventListener("click", () => {

    document.body.classList.toggle("light");

    document.getElementById("themeToggle").textContent =
      document.body.classList.contains("light") ? "☀" : "☾";

  });


  // BEFORE & AFTER

  const range = document.getElementById("compareRange");
  const before = document.querySelector(".compare-before");
  const handle = document.querySelector(".compare-handle");

  function updateCompare() {

    before.style.width = range.value + "%";
    handle.style.left = range.value + "%";

  }

  range.addEventListener("input", updateCompare);
  updateCompare();


  // BACK TO TOP

  const topBtn = document.getElementById("topBtn");

  window.addEventListener("scroll", () =>
    topBtn.classList.toggle("show", scrollY > 600)
  );

  topBtn.addEventListener("click", () =>
    scrollTo({ top: 0, behavior: "smooth" })
  );


  // SCROLL ANIMATIONS

  const observer = new IntersectionObserver(entries => {

    entries.forEach(e => {

      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }

    });

  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el =>
    observer.observe(el)
  );


  // PRELOADER

  setTimeout(() => {

    document.getElementById("preloader").classList.add("hide");

  }, 2000);

});


// YOUTUBE VIDEO ID

function getYoutubeId(url) {

  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([^?&/]+)/
  );

  return m ? m[1] : null;

}


// =============================================
// SECURE NETLIFY CONTACT FORM
// =============================================

async function sendMessage(e) {

  e.preventDefault();

  const form = e.target;

  const button = document.getElementById("contactSubmit");

  const status = document.getElementById("contactStatus");

  if (!form.checkValidity()) {

    form.reportValidity();
    return;

  }

  const originalText = button.textContent;

  button.disabled = true;
  button.textContent = "Sending...";

  status.textContent = "";
  status.style.color = "#ffffff";

  try {

    const formData = new FormData(form);

    const response = await fetch("/", {

      method: "POST",

      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },

      body: new URLSearchParams(formData).toString()

    });

    if (!response.ok) {

      throw new Error("Netlify form submission failed");

    }

    // SUCCESS MESSAGE

    status.textContent =
      "✓ Your message has been sent successfully! Thank you for contacting us.";

    status.style.color = "#25d366";

    // RESET FORM

    form.reset();

    // RESET CUSTOM SERVICE DROPDOWN

    const dropdownValue =
      document.getElementById("serviceDropdownValue");

    const dropdownMenu =
      document.getElementById("serviceDropdownMenu");

    if (dropdownValue) {

      dropdownValue.textContent = "Video Editing";

    }

    if (dropdownMenu) {

      Array.from(dropdownMenu.children).forEach((item, index) => {

        item.setAttribute(
          "aria-selected",
          index === 0 ? "true" : "false"
        );

      });

    }

  } catch (error) {

    console.error("Contact form error:", error);

    status.textContent =
      "Sorry! Your message could not be sent. Please try again or contact us on WhatsApp.";

    status.style.color = "#ff3030";

  } finally {

    button.disabled = false;
    button.textContent = originalText;

  }

}
