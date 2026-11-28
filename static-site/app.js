(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (id) => document.getElementById(id);

  /** Allowlist URL sanitizer preventing javascript:/data: XSS injection */
  function safeUrl(url, allowRelative) {
    if (typeof url !== "string") return "#";
    const trimmed = url.trim();
    if (allowRelative && (trimmed.startsWith("./") || trimmed.startsWith("/") || trimmed.startsWith("#"))) {
      return trimmed;
    }
    if (trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("mailto:")) {
      return trimmed;
    }
    return "#";
  }

  /** Safe DOM builder using textContent and explicit node creation */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v === null || v === undefined) return;
        if (k === "className") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "style") node.setAttribute("style", v);
        else node.setAttribute(k, String(v));
      });
    }
    if (Array.isArray(children)) {
      children.forEach((child) => {
        if (child === null || child === undefined) return;
        if (typeof child === "string") node.appendChild(document.createTextNode(child));
        else node.appendChild(child);
      });
    }
    return node;
  }

  function replaceChildren(target, nodes) {
    while (target.firstChild) target.removeChild(target.firstChild);
    nodes.forEach((n) => target.appendChild(n));
  }

  // Theme toggle
  const savedTheme = (() => {
    try { return localStorage.getItem("ak-theme"); } catch { return null; }
  })();
  if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
  }

  const themeBtn = $("themeBtn");
  const syncThemeIcon = () => {
    themeBtn.textContent = document.documentElement.classList.contains("light") ? "☾" : "☀";
  };
  syncThemeIcon();
  themeBtn.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("light");
    try { localStorage.setItem("ak-theme", isLight ? "light" : "dark"); } catch {}
    syncThemeIcon();
  });

  // Mobile menu
  const mobileBtn = $("mobileBtn");
  const mobileDrawer = $("mobileDrawer");
  mobileBtn.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Hero text & socials
  $("heroStatus").textContent = data.personal.availabilityStatus;
  $("heroEduBadge").textContent = data.personal.educationSummary;
  $("heroAvatar").src = safeUrl(data.personal.profileImage, true);
  $("heroAvatar").alt = data.personal.name;
  $("heroHeading").textContent = data.personal.heroHeading;
  $("heroSubheading").textContent = data.personal.heroSubheading;
  $("heroDescription").textContent = data.personal.heroDescription;
  $("heroResumeLink").href = safeUrl(data.personal.resumePath, true);
  $("heroResumeLink").setAttribute("download", data.personal.resumeDownloadName);
  $("navResumeLink").href = safeUrl(data.personal.resumePath, true);
  $("navResumeLink").setAttribute("download", data.personal.resumeDownloadName);

  replaceChildren($("heroSocials"), [
    el("a", {
      className: "social-pill",
      href: safeUrl(data.personal.githubUrl, false),
      target: "_blank",
      rel: "noopener noreferrer",
      text: `GitHub (${data.personal.githubHandle})`,
    }),
    el("a", {
      className: "social-pill",
      href: safeUrl(`mailto:${data.personal.email}`, false),
      text: data.personal.email,
    }),
  ]);

  // Interactive Hero System Focus
  let activeModeId = data.heroModes[0].id;
  function renderHeroMode() {
    const mode = data.heroModes.find((m) => m.id === activeModeId) || data.heroModes[0];
    $("modeTitle").textContent = mode.title;

    replaceChildren(
      $("modeTabs"),
      data.heroModes.map((m) => {
        const btn = el("button", {
          type: "button",
          className: `mode-tab ${m.id === mode.id ? "active" : ""}`,
          role: "tab",
          "aria-selected": String(m.id === mode.id),
          text: m.label,
        });
        btn.addEventListener("click", () => {
          activeModeId = m.id;
          renderHeroMode();
        });
        return btn;
      })
    );

    replaceChildren(
      $("modeArch"),
      mode.architecture.map((pt) => el("li", { text: pt }))
    );

    replaceChildren(
      $("modeStack"),
      mode.stack.map((t) => el("span", { className: "chip", text: t }))
    );
  }
  renderHeroMode();

  // About
  $("aboutHeadline").textContent = data.personal.aboutHeadline;
  $("aboutPhoto").src = safeUrl(data.personal.profileImage, true);
  $("aboutPhoto").alt = `${data.personal.name} portrait`;
  $("aboutName").textContent = data.personal.name;
  $("aboutRole").textContent = data.personal.role;
  $("aboutEdu").textContent = data.personal.educationSummary;

  replaceChildren(
    $("aboutParagraphs"),
    data.personal.aboutParagraphs.map((p) => el("p", { text: p }))
  );

  replaceChildren(
    $("aboutPhilosophy"),
    data.personal.philosophy.map((item) =>
      el("div", { style: "border-left:2px solid rgba(139,92,246,0.45);padding-left:12px;" }, [
        el("h4", { style: "font-size:14px;", text: item.title }),
        el("p", { style: "font-size:13px;color:var(--text-secondary);margin-top:4px;", text: item.description }),
      ])
    )
  );

  // Technical Domains
  const iconGlyph = { code: "</>", brain: "◎", sparkles: "✦", shield: "🛡", cloud: "☁", layers: "◫" };
  replaceChildren(
    $("skillsGrid"),
    data.skills.map((s) =>
      el("article", { className: "glass-panel card" }, [
        el("div", { style: "display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;" }, [
          el("span", {
            className: `badge ${s.accent === "violet" ? "badge-violet" : "badge-cyan"}`,
            style: "padding:6px 10px;font-family:monospace;",
            text: iconGlyph[s.icon] || "•",
          }),
          el("span", {
            className: "mono",
            style: "font-size:11px;color:var(--text-muted);",
            text: (s.badgeLabel || "DOMAIN").toUpperCase(),
          }),
        ]),
        el("h3", { style: "font-size:18px;", text: s.name }),
        el("p", { style: "margin-top:8px;font-size:14px;color:var(--text-secondary);", text: s.description }),
        el(
          "div",
          { className: "chip-list" },
          s.technologies.map((t) => el("span", { className: "chip", text: t }))
        ),
      ])
    )
  );

  // Projects + Filters + Modal
  const categories = ["All", "C / Core Logic", "Academic", "AI / ML", "Generative AI", "Web Development", "Cybersecurity", "Cloud"];
  let selectedCategory = "All";

  function openProjectModal(slug) {
    const project = data.projects.find((p) => p.slug === slug);
    if (!project) return;
    $("modalCategory").textContent = project.category;
    $("modalTitle").textContent = project.title;
    $("modalOverview").textContent = project.overview;
    $("modalArchImg").src = safeUrl(project.architectureImage, true);
    $("modalProblem").textContent = project.problemStatement;
    $("modalSolution").textContent = project.solution;

    replaceChildren(
      $("modalFeatures"),
      project.keyFeatures.map((f) => el("li", { text: f }))
    );

    const actions = [
      el("a", {
        href: safeUrl(project.githubUrl, false),
        target: "_blank",
        rel: "noopener noreferrer",
        className: "btn btn-primary btn-sm",
        text: "GitHub Repository",
      }),
    ];
    if (project.liveDemoUrl) {
      actions.push(
        el("a", {
          href: safeUrl(project.liveDemoUrl, false),
          target: "_blank",
          rel: "noopener noreferrer",
          className: "btn btn-secondary btn-sm",
          text: "Live Demo",
        })
      );
    } else {
      actions.push(el("span", { className: "badge", text: project.statusLabel || "Completed" }));
    }
    replaceChildren($("modalActions"), actions);

    $("projectModal").classList.add("open");
  }

  function renderProjects() {
    replaceChildren(
      $("projectFilters"),
      categories.map((c) => {
        const btn = el("button", {
          type: "button",
          className: `filter-btn ${c === selectedCategory ? "active" : ""}`,
          role: "tab",
          "aria-selected": String(c === selectedCategory),
          text: c,
        });
        btn.addEventListener("click", () => {
          selectedCategory = c;
          renderProjects();
        });
        return btn;
      })
    );

    const filtered = selectedCategory === "All"
      ? data.projects
      : data.projects.filter((p) => p.category === selectedCategory);

    if (filtered.length === 0) {
      replaceChildren($("projectsGrid"), [
        el("div", {
          className: "glass-panel card",
          style: "grid-column:1/-1;text-align:center;color:var(--text-secondary);",
          text: `No projects added in "${selectedCategory}" yet.`,
        }),
      ]);
      return;
    }

    replaceChildren(
      $("projectsGrid"),
      filtered.map((p) => {
        const badges = [el("span", { className: "badge badge-cyan", text: p.category })];
        if (p.featured) badges.push(el("span", { className: "badge badge-violet", text: "Featured" }));

        const detailsBtn = el("button", {
          type: "button",
          className: "btn btn-secondary btn-sm",
          text: "View Details →",
        });
        detailsBtn.addEventListener("click", () => openProjectModal(p.slug));

        return el("article", { className: "glass-panel card project-card" }, [
          el("div", { className: "project-thumb" }, [
            el("img", { src: safeUrl(p.thumbnail, true), alt: p.title, loading: "lazy" }),
            el("div", { className: "project-badges" }, badges),
          ]),
          el("div", { className: "project-body" }, [
            el("h3", { style: "font-size:18px;", text: p.title }),
            el("p", { style: "margin-top:8px;font-size:14px;color:var(--text-secondary);flex:1;", text: p.shortDescription }),
            el("div", { className: "chip-list" }, p.techStack.map((t) => el("span", { className: "chip", text: t }))),
            el("div", { className: "project-footer" }, [
              detailsBtn,
              el("a", {
                href: safeUrl(p.githubUrl, false),
                target: "_blank",
                rel: "noopener noreferrer",
                style: "color:var(--text-secondary);",
                text: "GitHub ↗",
              }),
            ]),
          ]),
        ]);
      })
    );
  }
  renderProjects();

  $("closeModalBtn").addEventListener("click", () => $("projectModal").classList.remove("open"));
  $("projectModal").addEventListener("click", (e) => {
    if (e.target === $("projectModal")) $("projectModal").classList.remove("open");
  });

  // Experience
  replaceChildren(
    $("experienceTimeline"),
    data.experiences.map((exp) =>
      el("article", { className: "glass-panel timeline-item" }, [
        el("span", { className: "timeline-dot", "aria-hidden": "true" }),
        el("div", { style: "display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;" }, [
          el("div", null, [
            el("div", { style: "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;" }, [
              el("span", { className: "badge badge-violet", text: exp.type }),
            ]),
            el("h3", { style: "font-size:18px;", text: exp.role }),
            el("p", { style: "font-size:14px;color:var(--accent-cyan);font-weight:600;margin-top:2px;", text: exp.company }),
          ]),
          el("div", { className: "mono", style: "font-size:12px;color:var(--text-muted);" }, [
            el("div", { text: `${exp.startDate} – ${exp.endDate}` }),
            el("div", { text: exp.location }),
          ]),
        ]),
        el("p", { style: "margin-top:12px;font-size:14px;color:var(--text-secondary);", text: exp.summary }),
        el("div", { className: "chip-list" }, exp.technologies.map((t) => el("span", { className: "chip", text: t }))),
      ])
    )
  );

  // Education
  replaceChildren(
    $("educationGrid"),
    data.education.map((edu) =>
      el("article", { className: "glass-panel card" }, [
        el("div", { style: "display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;" }, [
          el("span", {
            className: `badge ${edu.status === "Currently Pursuing" ? "badge-cyan" : "badge-success"}`,
            text: edu.status,
          }),
          el("span", { className: "badge badge-violet", text: edu.dates }),
        ]),
        el("h3", { style: "margin-top:14px;font-size:20px;", text: edu.degree }),
        el("p", { style: "margin-top:4px;font-size:14px;color:var(--accent-cyan);font-weight:600;", text: edu.institution }),
        el("p", { style: "margin-top:4px;font-size:13px;color:var(--text-secondary);", text: edu.specialization }),
        el(
          "ul",
          { style: "margin-top:14px;padding-left:18px;font-size:13px;color:var(--text-secondary);display:grid;gap:6px;" },
          edu.highlights.map((h) => el("li", { text: h }))
        ),
      ])
    )
  );

  // Certifications
  replaceChildren(
    $("certGrid"),
    data.certifications.map((cert) =>
      el("article", { className: "glass-panel card project-card" }, [
        el("div", { className: "project-thumb" }, [
          el("img", { src: safeUrl(cert.imagePath, true), alt: cert.title, loading: "lazy" }),
          el("div", { className: "project-badges" }, [
            el("span", { className: "badge badge-violet", text: cert.type }),
            el("span", { className: "badge badge-success", text: cert.issuer }),
          ]),
        ]),
        el("div", { className: "project-body" }, [
          el("h3", { style: "font-size:16px;", text: cert.title }),
          el("p", { style: "margin-top:6px;font-size:12px;color:var(--text-secondary);", text: `Issued by ${cert.issuer}` }),
          el("p", { className: "mono", style: "margin-top:2px;font-size:11px;color:var(--text-muted);", text: cert.issueDate }),
          el("p", { style: "margin-top:10px;font-size:12px;color:var(--text-secondary);flex:1;", text: cert.notes }),
        ]),
      ])
    )
  );

  // Contact Channels & Form validation
  replaceChildren($("contactChannels"), [
    el("span", { className: "badge badge-success", text: data.personal.availabilityStatus }),
    el("h3", { style: "margin-top:14px;font-size:18px;", text: "Direct Channels" }),
    el("p", { style: "margin-top:6px;font-size:13px;color:var(--text-secondary);", text: "Connect directly via email or GitHub." }),
    el("div", { style: "margin-top:16px;display:grid;gap:10px;" }, [
      el("a", {
        className: "social-pill",
        style: "justify-content:space-between;",
        href: safeUrl(`mailto:${data.personal.email}`, false),
      }, [
        el("span", { text: data.personal.email }),
        el("span", { className: "badge badge-cyan", text: "Email" }),
      ]),
      el("a", {
        className: "social-pill",
        style: "justify-content:space-between;",
        href: safeUrl(data.personal.githubUrl, false),
        target: "_blank",
        rel: "noopener noreferrer",
      }, [
        el("span", { text: data.personal.githubHandle }),
        el("span", { className: "badge badge-violet", text: "GitHub" }),
      ]),
    ]),
  ]);

  $("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("cName").value.trim();
    const email = $("cEmail").value.trim();
    const subject = $("cSubject").value.trim();
    const message = $("cMessage").value.trim();

    $("errName").textContent = name.length < 2 ? "Please enter your name (at least 2 characters)." : "";
    $("errEmail").textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "Please enter a valid email address." : "";
    $("errSubject").textContent = subject.length < 3 ? "Please enter a subject (at least 3 characters)." : "";
    $("errMessage").textContent = message.length < 15 ? "Please enter at least 15 characters." : "";

    if ($("errName").textContent || $("errEmail").textContent || $("errSubject").textContent || $("errMessage").textContent) {
      replaceChildren($("formFeedback"), [
        el("div", { className: "alert alert-error", text: "Please fix the highlighted fields above." }),
      ]);
      return;
    }

    const mailtoHref = safeUrl(
      `mailto:${data.personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`,
      false
    );

    replaceChildren($("formFeedback"), [
      el("div", { className: "alert alert-warn" }, [
        el("strong", { text: "Validation passed — Email backend not configured in static preview: " }),
        el("a", { href: mailtoHref, style: "text-decoration:underline;font-weight:600;", text: "Open in Email Client" }),
        " or configure RESEND_API_KEY in Vercel Environment Variables.",
      ]),
    ]);
  });

  // Footer Year
  $("yearNow").textContent = String(new Date().getFullYear());

  // Command Palette
  const sections = [
    { label: "Home", href: "#home" },
    { label: "About Me", href: "#about" },
    { label: "Technical Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience & Readiness", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" }
  ];

  function renderCmdList(query = "") {
    const q = query.trim().toLowerCase();
    const matches = sections.filter((s) => s.label.toLowerCase().includes(q));
    replaceChildren(
      $("cmdList"),
      matches.map((m) => {
        const link = el("a", {
          href: safeUrl(m.href, true),
          className: "social-pill",
          style: "justify-content:space-between;",
        }, [
          m.label,
          el("span", { text: "→" }),
        ]);
        link.addEventListener("click", () => $("cmdModal").classList.remove("open"));
        return link;
      })
    );
  }

  $("cmdBtn").addEventListener("click", () => {
    renderCmdList("");
    $("cmdModal").classList.add("open");
    $("cmdInput").value = "";
    $("cmdInput").focus();
  });
  $("closeCmdBtn").addEventListener("click", () => $("cmdModal").classList.remove("open"));
  $("cmdInput").addEventListener("input", (e) => renderCmdList(e.target.value));
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      renderCmdList("");
      $("cmdModal").classList.add("open");
      $("cmdInput").focus();
    } else if (e.key === "Escape") {
      $("cmdModal").classList.remove("open");
      $("projectModal").classList.remove("open");
    }
  });

  // Active nav highlight & section reveal
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("data-section") === entry.target.id));
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px" }
  );
  navLinks.forEach((l) => {
    const elTarget = document.getElementById(l.getAttribute("data-section"));
    if (elTarget) secObs.observe(elTarget);
  });

  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((node) => revObs.observe(node));

  // Lightweight desktop cursor aura
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  const ring = $("cursorRing");
  if (!reduced && fine && ring) {
    let tx = -100, ty = -100, cx = -100, cy = -100;
    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      ring.style.transform = `translate3d(${cx - 15}px, ${cy - 15}px, 0)`;
      requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      ring.style.opacity = "1";
    }, { passive: true });
    document.addEventListener("mouseleave", () => { ring.style.opacity = "0"; });
    requestAnimationFrame(tick);
  }
})();
