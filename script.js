const profile = {
  name: "Alip Rivan Maulana",
  campus: "State Polytechnic",
  email: "alip.rivan.maulana@student.ac.id",
  github: "https://github.com",
  linkedin: "https://linkedin.com"
};

const projects = [
  {
    id: 1,
    title: "LaporWarga",
    category: "Web App / UI Prototype",
    type: "web",
    symbol: "LW/",
    desc: "A citizen-focused reporting portal for submitting public facility complaints and tracking their progress.",
    detail: "LaporWarga explores a clearer connection between residents and local administrators. The concept focuses on simple reporting, transparent status updates, and accessible information.",
    highlights: [
      "Designed user flows and wireframes in Figma.",
      "Built responsive layouts with category and status elements.",
      "Planned form validation for clearer incident submissions."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Figma"]
  },
  {
    id: 2,
    title: "IndraLaut",
    category: "Front-end / UI Design",
    type: "web",
    symbol: "≈°",
    desc: "A coastal weather dashboard that turns wave, wind, and safety information into readable visual cues.",
    detail: "IndraLaut is a dashboard concept for helping coastal communities and small-scale fishermen understand sea conditions before heading out.",
    highlights: [
      "Created visual cards for wind, tides, and wave alerts.",
      "Applied mobile-first layout principles.",
      "Prioritized readable information hierarchy."
    ],
    tech: ["Figma", "HTML5", "Tailwind CSS", "JavaScript"]
  },
  {
    id: 3,
    title: "VLSM Network Lab",
    category: "Computer Networking",
    type: "network",
    symbol: "↗NET",
    desc: "A multi-department network topology designed around efficient IPv4 address allocation.",
    detail: "A networking laboratory simulation for a multi-branch office environment. The work focuses on planning address spaces and testing connectivity across network segments.",
    highlights: [
      "Calculated host allocations using VLSM.",
      "Configured routers, switches, and end devices in Packet Tracer.",
      "Tested connectivity with ICMP ping and simulation mode."
    ],
    tech: ["VLSM", "Packet Tracer", "IPv4", "Linux CLI"]
  },
  {
    id: 4,
    title: "Mini POS System",
    category: "Python / Web Backend",
    type: "python",
    symbol: "{py}",
    desc: "A lightweight point-of-sale concept for checkout, stock updates, and daily sales records.",
    detail: "A small retail workflow built from Python fundamentals and expanded toward a Flask-based browser interface.",
    highlights: [
      "Created modular functions for cart and discount calculations.",
      "Explored Flask routes and Jinja templates.",
      "Structured transaction logs for CSV export."
    ],
    tech: ["Python", "Flask", "HTML/CSS", "Excel"]
  }
];

const $ = (s) => document.querySelector(s);

function toast(msg) {
  const t = $("#toast");

  if (!t) return;

  t.textContent = msg;
  t.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    t.classList.remove("show");
  }, 2600);
}

function renderProjects(filter = "all") {
  const grid = $("#projects-grid");

  if (!grid) return;

  const list = projects.filter(
    (p) => filter === "all" || p.type === filter
  );

  grid.innerHTML = list.map((p) => `
    <article class="project">
      <div class="project-top">
        <span class="project-type">${p.category}</span>
        <span class="project-number">0${p.id} / 04</span>
      </div>

      <div class="project-visual">
        <div class="project-symbol">${p.symbol}</div>
      </div>

      <div class="project-body">
        <h3>${p.title}</h3>

        <p>${p.desc}</p>

        <div class="project-foot">
          <div class="chips">
            ${p.tech
              .slice(0, 3)
              .map((t) => `<span>${t}</span>`)
              .join("")}
          </div>

          <button
            class="detail-btn"
            data-project="${p.id}"
          >
            Details ↗
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function openModal(id) {
  const p = projects.find((x) => x.id === id);

  if (!p) return;

  if ($("#modal-category")) {
    $("#modal-category").textContent = p.category;
  }

  if ($("#modal-title")) {
    $("#modal-title").textContent = p.title;
  }

  if ($("#modal-description")) {
    $("#modal-description").textContent = p.detail;
  }

  if ($("#modal-highlights")) {
    $("#modal-highlights").innerHTML =
      p.highlights
        .map((x) => `<li>${x}</li>`)
        .join("");
  }

  if ($("#modal-tags")) {
    $("#modal-tags").innerHTML =
      p.tech
        .map((x) => `<span>${x}</span>`)
        .join("");
  }

  if ($("#project-modal")) {
    $("#project-modal").classList.add("show");
  }
}

function closeModal(id) {
  const modal = $(id);

  if (modal) {
    modal.classList.remove("show");
  }
}

function applyProfile() {
  [
    "nav-name",
    "hero-name",
    "footer-name"
  ].forEach((id) => {
    const el = $("#" + id);

    if (el) {
      el.textContent = profile.name;
    }
  });

  if ($("#about-campus")) {
    $("#about-campus").textContent = profile.campus;
  }

  if ($("#edu-campus")) {
    $("#edu-campus").textContent =
      profile.campus +
      " — Department of Computer & Informatics Engineering";
  }

  if ($("#github-link")) {
    $("#github-link").href =
      profile.github || "https://github.com";
  }

  if ($("#linkedin-link")) {
    $("#linkedin-link").href =
      profile.linkedin || "https://linkedin.com";
  }

  document.title =
    profile.name + " — Informatics Portfolio";
}


/* =========================
   PROJECT DETAILS
========================= */

const projectsGrid = $("#projects-grid");

if (projectsGrid) {
  projectsGrid.addEventListener("click", (e) => {
    const button = e.target.closest("[data-project]");

    if (button) {
      openModal(Number(button.dataset.project));
    }
  });
}


/* =========================
   PROJECT FILTER
========================= */

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {

    document
      .querySelectorAll(".filter")
      .forEach((x) => {
        x.classList.remove("active");
      });

    button.classList.add("active");

    renderProjects(button.dataset.filter);
  });
});


/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle = $("#theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
      "portfolio-theme",
      document.body.classList.contains("dark")
        ? "dark"
        : "light"
    );
  });
}

if (
  localStorage.getItem("portfolio-theme") === "dark"
) {
  document.body.classList.add("dark");
}


/* =========================
   MOBILE MENU
========================= */

const menuToggle = $("#menu-toggle");
const navLinks = $("#navlinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks
    .querySelectorAll("a")
    .forEach((a) => {

      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });

    });
}


/* =========================
   PROJECT MODAL
========================= */

const modalClose = $("#modal-close");

if (modalClose) {
  modalClose.addEventListener("click", () => {
    closeModal("#project-modal");
  });
}

const projectModal = $("#project-modal");

if (projectModal) {

  projectModal.addEventListener("click", (e) => {

    if (e.target.id === "project-modal") {
      closeModal("#project-modal");
    }

  });

}


/* =========================
   CUSTOMIZE PROFILE
========================= */

const customizeOpen = $("#customize-open");

if (customizeOpen) {

  customizeOpen.addEventListener("click", () => {

    if ($("#edit-name")) {
      $("#edit-name").value = profile.name;
    }

    if ($("#edit-campus")) {
      $("#edit-campus").value = profile.campus;
    }

    if ($("#edit-email")) {
      $("#edit-email").value = profile.email;
    }

    if ($("#edit-github")) {
      $("#edit-github").value = profile.github;
    }

    if ($("#edit-linkedin")) {
      $("#edit-linkedin").value =
        profile.linkedin;
    }

    if ($("#custom-modal")) {
      $("#custom-modal").classList.add("show");
    }

  });

}


/* =========================
   CUSTOM MODAL
========================= */

const customClose = $("#custom-close");

if (customClose) {

  customClose.addEventListener("click", () => {
    closeModal("#custom-modal");
  });

}

const customModal = $("#custom-modal");

if (customModal) {

  customModal.addEventListener("click", (e) => {

    if (e.target.id === "custom-modal") {
      closeModal("#custom-modal");
    }

  });

}


/* =========================
   CUSTOM PROFILE FORM
========================= */

const customForm = $("#custom-form");

if (customForm) {

  customForm.addEventListener("submit", (e) => {

    e.preventDefault();

    if ($("#edit-name")) {
      profile.name =
        $("#edit-name").value.trim();
    }

    if ($("#edit-campus")) {
      profile.campus =
        $("#edit-campus").value.trim();
    }

    if ($("#edit-email")) {
      profile.email =
        $("#edit-email").value.trim();
    }

    if ($("#edit-github")) {
      profile.github =
        $("#edit-github").value.trim();
    }

    if ($("#edit-linkedin")) {
      profile.linkedin =
        $("#edit-linkedin").value.trim();
    }

    applyProfile();

    closeModal("#custom-modal");

    toast("Profile updated");

  });

}


/* =========================
   COPY EMAIL
========================= */

const emailCopy = $("#email-copy");

if (emailCopy) {

  emailCopy.addEventListener(
    "click",
    async (e) => {

      e.preventDefault();

      try {

        await navigator.clipboard.writeText(
          profile.email
        );

        toast("Email copied");

      } catch {

        toast(profile.email);

      }

    }
  );

}


/* =========================
   CONTACT FORM
========================= */

const contactForm = $("#contact-form");

if (contactForm) {

  contactForm.addEventListener(
    "submit",
    (e) => {

      e.preventDefault();

      const name =
        $("#sender-name")?.value.trim() || "";

      const email =
        $("#sender-email")?.value.trim() || "";

      const message =
        $("#sender-message")?.value.trim() || "";

      const subject = encodeURIComponent(
        "Portfolio inquiry from " + name
      );

      const body = encodeURIComponent(
        "From: " +
        name +
        " (" +
        email +
        ")\n\n" +
        message
      );

      window.location.href =
        "mailto:" +
        profile.email +
        "?subject=" +
        subject +
        "&body=" +
        body;

    }
  );

}


/* =========================
   ESCAPE KEY
========================= */

window.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    closeModal("#project-modal");

    closeModal("#custom-modal");

  }

});


/* =========================
   YEAR
========================= */

if ($("#year")) {
  $("#year").textContent =
    new Date().getFullYear();
}


/* =========================
   INITIALIZE
========================= */

renderProjects();
applyProfile();