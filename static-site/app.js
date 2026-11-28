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

  // Hero text, portrait fallback & role ticker
  $("heroStatus").textContent = data.personal.availabilityStatus;
  $("heroEduBadge").textContent = data.personal.educationSummary;
  const heroAvatar = $("heroAvatar");
  heroAvatar.addEventListener("error", () => heroAvatar.parentElement.classList.add("is-broken"));
  heroAvatar.src = safeUrl(data.personal.profileImage, true);
  heroAvatar.alt = `${data.personal.name} professional portrait`;
  $("heroHeading").textContent = data.personal.heroHeading;
  $("heroSubheading").textContent = data.personal.heroSubheading;
  $("heroDescription").textContent = data.personal.heroDescription;
  $("heroResumeLink").href = safeUrl(data.personal.resumePath, true);
  $("heroResumeLink").setAttribute("download", data.personal.resumeDownloadName);
  $("navResumeLink").href = safeUrl(data.personal.resumePath, true);
  $("navResumeLink").setAttribute("download", data.personal.resumeDownloadName);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroRoles = data.personal.heroRoles || [data.personal.role];
  let roleIdx = 0;
  if ($("heroRoleText")) {
    $("heroRoleText").textContent = heroRoles[0];
    if (!reducedMotion && heroRoles.length > 1) {
      window.setInterval(() => {
        roleIdx = (roleIdx + 1) % heroRoles.length;
        $("heroRoleText").textContent = heroRoles[roleIdx];
      }, 3200);
    }
  }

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

  // About (Photo 2 — candid campus portrait + fallback)
  $("aboutHeadline").textContent = data.personal.aboutHeadline;
  const aboutPhoto = $("aboutPhoto");
  aboutPhoto.addEventListener("error", () => aboutPhoto.parentElement.classList.add("is-broken"));
  aboutPhoto.src = safeUrl(data.personal.aboutImage || data.personal.profileImage, true);
  aboutPhoto.alt = `${data.personal.name} campus candid portrait`;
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

  // Beyond the Code Gallery + Lightbox
  const galleryCategories = ["All", "Personal", "Developer Life", "Projects", "Certificates", "Memories"];
  let selectedGalleryCat = "All";
  let lbIndex = null;
  let lbRestoreFocus = null;
  let lbPrevOverflow = "";

  function getFilteredGallery() {
    const items = data.gallery || [];
    if (selectedGalleryCat === "All") return items;
    return items.filter((item) => item.category === selectedGalleryCat);
  }

  function closeLightbox() {
    if (lbIndex === null) return;
    lbIndex = null;
    $("galleryLightbox").classList.remove("open");
    document.body.style.overflow = lbPrevOverflow;
    if (lbRestoreFocus && typeof lbRestoreFocus.focus === "function") {
      lbRestoreFocus.focus();
    }
  }

  function showLightboxAt(index) {
    const list = getFilteredGallery();
    if (!list.length) return;
    const normalized = ((index % list.length) + list.length) % list.length;
    if (lbIndex === null) {
      lbRestoreFocus = document.activeElement;
      lbPrevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    lbIndex = normalized;
    const item = list[normalized];
    $("lbCategory").textContent = item.category;
    $("lbCounter").textContent = `${normalized + 1} / ${list.length}`;
    $("lbDate").textContent = item.date ? `· ${item.date}` : "";
    $("lbImg").src = safeUrl(item.image, true);
    $("lbImg").alt = item.alt || item.title;
    $("lbTitle").textContent = item.title;
    $("lbDesc").textContent = item.description;
    $("galleryLightbox").classList.add("open");
    $("lbCloseBtn").focus();
  }

  function renderGallery() {
    if (!$("galleryFilters") || !$("galleryGrid")) return;
    replaceChildren(
      $("galleryFilters"),
      galleryCategories.map((cat) => {
        const btn = el("button", {
          type: "button",
          className: `filter-btn ${cat === selectedGalleryCat ? "active" : ""}`,
          role: "tab",
          "aria-selected": String(cat === selectedGalleryCat),
          text: cat,
        });
        btn.addEventListener("click", () => {
          selectedGalleryCat = cat;
          renderGallery();
        });
        return btn;
      })
    );

    const list = getFilteredGallery();
    if (list.length === 0) {
      replaceChildren($("galleryGrid"), [
        el("div", {
          className: "glass-panel card",
          style: "grid-column:1/-1;text-align:center;color:var(--text-secondary);",
          text: `No gallery items found in "${selectedGalleryCat}" yet.`,
        }),
      ]);
      return;
    }

    replaceChildren(
      $("galleryGrid"),
      list.map((item, idx) => {
        const aspectClass =
          item.aspect === "portrait"
            ? "aspect-portrait"
            : item.aspect === "square"
              ? "aspect-square"
              : item.aspect === "wide"
                ? "aspect-wide"
                : "";
        const cardClasses = [
          "glass-panel",
          "gallery-card",
          item.aspect === "wide" ? "is-wide" : "",
          item.id === "personal-01" ? "portrait-accent" : "",
        ].filter(Boolean).join(" ");

        const badges = [
          el("span", {
            className: `badge ${item.accent === "cyan" ? "badge-cyan" : "badge-violet"}`,
            text: item.category,
          }),
        ];
        if (item.isPlaceholder) {
          badges.push(el("span", { className: "badge badge-placeholder", text: "Editable Slot" }));
        }

        const img = el("img", {
          src: safeUrl(item.image, true),
          alt: item.alt || item.title,
          loading: idx < 2 ? "eager" : "lazy",
        });

        const trigger = el("button", {
          type: "button",
          className: "gallery-trigger",
          "aria-label": `Open ${item.title} in lightbox`,
        }, [
          el("div", { className: `gallery-media ${aspectClass}` }, [
            img,
            el("div", { className: "gallery-overlay", "aria-hidden": "true" }),
            el("div", { className: "gallery-top" }, [
              el("div", { style: "display:flex;gap:6px;flex-wrap:wrap;" }, badges),
            ]),
            el("div", { className: "gallery-bottom" }, [
              el("h3", { style: "font-size:17px;color:#ffffff;", text: item.title }),
              el("p", {
                style: "margin-top:4px;font-size:12px;color:rgba(226,232,240,0.9);",
                text: item.caption || item.description,
              }),
            ]),
          ]),
        ]);
        trigger.addEventListener("click", () => showLightboxAt(idx));

        return el("article", { className: cardClasses }, [trigger]);
      })
    );
  }
  renderGallery();

  if ($("lbCloseBtn")) {
    $("lbCloseBtn").addEventListener("click", closeLightbox);
    $("lbPrevBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (lbIndex !== null) showLightboxAt(lbIndex - 1);
    });
    $("lbNextBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (lbIndex !== null) showLightboxAt(lbIndex + 1);
    });
    $("galleryLightbox").addEventListener("click", (e) => {
      if (e.target === $("galleryLightbox")) closeLightbox();
    });
    $("lbDialog").addEventListener("click", (e) => e.stopPropagation());
  }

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

  function statusBadgeClass(status) {
    if (status === "Completed" || status === "Active") return "badge-success";
    if (status === "In Progress" || status === "Currently Pursuing") return "badge-cyan";
    if (status === "Planned") return "badge-violet";
    return "badge-muted";
  }

  // Education & 4-Year Degree Progress
  replaceChildren(
    $("educationGrid"),
    data.education.map((edu) =>
      el("article", { className: "glass-panel card" }, [
        el("div", { style: "display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;" }, [
          el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;align-items:center;" }, [
            el("span", { className: `badge ${statusBadgeClass(edu.status)}`, text: edu.status }),
            edu.currentYearLabel
              ? el("span", { className: "badge badge-violet", text: edu.currentYearLabel })
              : null,
          ]),
          el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;align-items:center;" }, [
            el("span", { className: "mono", style: "font-size:12px;color:var(--text-muted);", text: edu.dates }),
            edu.academicSession
              ? el("span", { className: "badge badge-cyan", text: edu.academicSession })
              : null,
          ]),
        ]),
        el("h3", { style: "margin-top:14px;font-size:21px;", text: edu.degree }),
        el("p", { style: "margin-top:4px;font-size:14px;color:var(--accent-cyan);font-weight:600;", text: edu.institution }),
        el("p", { style: "margin-top:4px;font-size:13px;color:var(--text-secondary);", text: edu.specialization }),
        el(
          "ul",
          { style: "margin-top:14px;padding-left:18px;font-size:13px;color:var(--text-secondary);display:grid;gap:6px;" },
          edu.highlights.map((h) => el("li", { text: h }))
        ),
        data.academicYears && data.academicYears.length
          ? el("div", { className: "year-track-grid" }, data.academicYears.map((yr) =>
              el("div", { className: `year-track-card${yr.status === "In Progress" ? " is-active" : ""}` }, [
                el("div", { style: "display:flex;justify-content:space-between;gap:6px;align-items:center;" }, [
                  el("strong", { style: "font-size:13px;", text: yr.year }),
                  el("span", { className: `badge ${statusBadgeClass(yr.status)}`, text: yr.status }),
                ]),
                el("p", { className: "mono", style: "margin-top:6px;font-size:11px;color:var(--accent-violet);", text: `${yr.label} · ${yr.session}` }),
                el("p", { style: "margin-top:6px;font-size:12px;color:var(--text-secondary);", text: yr.focus }),
              ])
            ))
          : null,
      ])
    )
  );

  // Interactive Developer Journey Roadmap (2026-2030)
  if (data.roadmap && data.roadmap.length && $("roadmapTabs") && $("roadmapPanel")) {
    let activeRoadmapIdx = 0;

    function renderRoadmap() {
      const item = data.roadmap[activeRoadmapIdx];
      replaceChildren(
        $("roadmapTabs"),
        data.roadmap.map((step, idx) => {
          const btn = el("button", {
            type: "button",
            className: `roadmap-tab${idx === activeRoadmapIdx ? " active" : ""}`,
            role: "tab",
            "aria-selected": String(idx === activeRoadmapIdx),
          }, [
            el("span", { text: step.year }),
            el("span", { className: `badge ${statusBadgeClass(step.status)}`, style: "font-size:10px;padding:2px 7px;", text: step.status }),
          ]);
          btn.addEventListener("click", () => {
            activeRoadmapIdx = idx;
            renderRoadmap();
          });
          return btn;
        })
      );

      replaceChildren($("roadmapPanel"), [
        el("div", { style: "display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center;" }, [
          el("div", {}, [
            el("span", { className: "mono", style: "font-size:12px;color:var(--accent-cyan);", text: `Milestone Year ${item.year}` }),
            el("h4", { style: "margin-top:2px;font-size:19px;", text: item.phaseTitle }),
          ]),
          el("span", { className: `badge ${statusBadgeClass(item.status)}`, text: item.status }),
        ]),
        el("p", { style: "margin-top:10px;font-size:14px;color:var(--text-secondary);", text: item.summary }),
        el("div", { className: "chip-list", style: "margin-top:14px;" }, item.topics.map((t) => el("span", { className: "chip", text: t }))),
      ]);
    }
    renderRoadmap();
  }

  // 01. Semester 1-8 Timeline
  if (data.semesters && $("semesterGrid")) {
    replaceChildren(
      $("semesterGrid"),
      data.semesters.map((sem) =>
        el("article", { className: "glass-panel card", style: "padding:18px;" }, [
          el("div", { style: "display:flex;justify-content:space-between;gap:8px;align-items:center;" }, [
            el("strong", { style: "font-size:15px;", text: sem.semester }),
            el("span", { className: `badge ${statusBadgeClass(sem.status)}`, text: sem.status }),
          ]),
          el("p", { className: "mono", style: "margin-top:4px;font-size:11px;color:var(--text-muted);", text: sem.yearLabel }),
          el("p", { style: "margin-top:8px;font-size:13px;font-weight:600;color:var(--accent-cyan);", text: sem.focus }),
          el("div", { className: "chip-list", style: "margin-top:10px;" }, sem.subjects.map((sub) => el("span", { className: "chip", text: sub }))),
        ])
      )
    );
  }

  // 02. Coursework & Learning
  if (data.coursework && $("courseworkGrid")) {
    replaceChildren(
      $("courseworkGrid"),
      data.coursework.map((cw) =>
        el("article", { className: "glass-panel card", style: "padding:18px;" }, [
          el("div", { style: "display:flex;justify-content:space-between;gap:8px;align-items:center;" }, [
            el("span", { className: "mono", style: "font-size:11px;color:var(--accent-violet);text-transform:uppercase;", text: cw.category }),
            el("span", { className: `badge ${statusBadgeClass(cw.status)}`, text: cw.status }),
          ]),
          el("h4", { style: "margin-top:8px;font-size:16px;", text: cw.name }),
          el("p", { style: "margin-top:6px;font-size:13px;color:var(--text-secondary);", text: cw.description }),
        ])
      )
    );
  }

  // 03. Hackathons & Events
  if (data.events && $("eventsGrid")) {
    replaceChildren(
      $("eventsGrid"),
      data.events.map((ev) =>
        el("article", { className: "glass-panel card", style: "padding:18px;" }, [
          el("div", { style: "display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;" }, [
            el("span", { className: "badge badge-cyan", text: ev.type }),
            el("span", { className: `badge ${statusBadgeClass(ev.status)}`, text: ev.status }),
          ]),
          el("h4", { style: "margin-top:10px;font-size:16px;", text: ev.title }),
          el("p", { className: "mono", style: "margin-top:4px;font-size:11px;color:var(--text-muted);", text: ev.date }),
          el("p", { style: "margin-top:8px;font-size:13px;color:var(--text-secondary);", text: ev.description }),
        ])
      )
    );
  }

  // 04. Coding Profiles
  if (data.codingProfiles && $("profilesGrid")) {
    replaceChildren(
      $("profilesGrid"),
      data.codingProfiles.map((prof) =>
        el("article", { className: "glass-panel card", style: "padding:18px;" }, [
          el("div", { style: "display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;" }, [
            el("strong", { style: "font-size:15px;", text: prof.platform }),
            el("span", { className: `badge ${statusBadgeClass(prof.status)}`, text: prof.status }),
          ]),
          el("p", { className: "mono", style: "margin-top:6px;font-size:12px;color:var(--accent-cyan);", text: prof.handle }),
          el("p", { style: "margin-top:8px;font-size:13px;color:var(--text-secondary);", text: prof.note }),
          prof.url
            ? el("a", {
                href: safeUrl(prof.url, false),
                target: "_blank",
                rel: "noopener noreferrer",
                className: "btn btn-secondary btn-sm",
                style: "margin-top:12px;",
                text: "Open Profile ↗",
              })
            : null,
        ])
      )
    );
  }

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

  // Command Palette & Resume Modal & AI Lab & GitHub & Easter Egg
  function openResumeModal() {
    $("resumeModalSub").textContent = `${data.personal.role} · ${data.personal.email}`;
    $("resumeOpenTabLink").href = safeUrl(data.personal.resumePath, true);
    $("resumeModalDownloadLink").href = safeUrl(data.personal.resumePath, true);
    $("resumeModalDownloadLink").setAttribute("download", data.personal.resumeDownloadName);

    const edu = data.education[0];
    replaceChildren($("resumeModalBody"), [
      el("div", { className: "alert alert-warn", text: "Portfolio reflects Academic Session: 2026–2030 (Currently Pursuing B.Tech CSE). Download or open the attached PDF below." }),
      edu
        ? el("div", { className: "node-box" }, [
            el("p", { className: "mono", style: "font-size:11px;color:var(--accent-cyan);", text: "EDUCATION" }),
            el("p", { style: "margin-top:4px;font-weight:700;font-size:14px;", text: `${edu.degree} — ${edu.institution}` }),
            el("p", { style: "margin-top:2px;font-size:12px;color:var(--text-secondary);", text: `${edu.status} · ${edu.dates} · ${edu.currentYearLabel || ""}` }),
          ])
        : null,
      el("div", { className: "node-box" }, [
        el("p", { className: "mono", style: "font-size:11px;color:var(--accent-violet);", text: "SKILLS & INTERESTS" }),
        el("p", { style: "margin-top:4px;font-size:12px;color:var(--text-secondary);", text: "C Programming, Python, Programming Logic, Computational Thinking, Git & GitHub · Exploring Software Development, Machine Learning, Generative AI, Cybersecurity & Cloud." }),
      ]),
      el("div", { className: "grid-2" }, [
        el("div", { className: "node-box" }, [
          el("p", { className: "mono", style: "font-size:11px;color:var(--accent-cyan);", text: `PROJECTS (${data.projects.length})` }),
          el("ul", { style: "margin:6px 0 0;padding-left:16px;font-size:12px;color:var(--text-secondary);display:grid;gap:4px;" }, data.projects.map((p) => el("li", { text: p.title }))),
        ]),
        el("div", { className: "node-box" }, [
          el("p", { className: "mono", style: "font-size:11px;color:var(--accent-violet);", text: `CERTIFICATIONS (${data.certifications.length})` }),
          el("ul", { style: "margin:6px 0 0;padding-left:16px;font-size:12px;color:var(--text-secondary);display:grid;gap:4px;" }, data.certifications.map((c) => el("li", { text: `${c.title} (${c.issuer})` }))),
        ]),
      ]),
    ].filter(Boolean));

    $("resumeModal").classList.add("open");
  }

  if ($("previewResumeBtn")) $("previewResumeBtn").addEventListener("click", openResumeModal);
  if ($("closeResumeBtn")) $("closeResumeBtn").addEventListener("click", () => $("resumeModal").classList.remove("open"));
  if ($("resumeModal")) {
    $("resumeModal").addEventListener("click", (e) => {
      if (e.target === $("resumeModal")) $("resumeModal").classList.remove("open");
    });
  }

  // AI Assistant Preview
  const aiPresets = [
    "Summarize 2026–2030 roadmap",
    "What are Moqaddas's core skills?",
    "Tell me about his C projects",
    "How to collaborate?"
  ];
  function buildAiReply(prompt) {
    const q = prompt.toLowerCase();
    if (q.includes("roadmap") || q.includes("2026") || q.includes("2030") || q.includes("journey")) {
      return "Moqaddas Akmal is a 1st-year B.Tech CSE student at Galgotias University (Academic Session: 2026–2030). Planned progression: C, Python & Git (2026) → DSA & Web Dev (2027) → ML, AI projects & internships (2028) → Specialization & interviews (2029) → Graduation in 2030.";
    }
    if (q.includes("skill") || q.includes("python") || q.includes("stack") || q.includes("tech")) {
      return "Core foundations: C programming (loops, arrays, strings, functions, recursion), Python scripting, Computational Thinking, and Git/GitHub. Exploring Software Development, ML, Generative AI, Cybersecurity, and Cloud.";
    }
    if (q.includes("project") || q.includes("calc") || q.includes("c ")) {
      return "Highlighted builds: Simple Calculator in C, C Programming Practice exercises, and Evolution of IT Timeline.";
    }
    if (q.includes("contact") || q.includes("collab") || q.includes("email")) {
      return `Open to internships, hackathons, and learning collaborations. Reach out at ${data.personal.email} or ${data.personal.githubHandle}.`;
    }
    return `Simulated preview for "${prompt}": Moqaddas Akmal is pursuing B.Tech CSE (2026–2030) at Galgotias University with strong fundamentals in C & Python.`;
  }
  if ($("aiPresetBar") && $("aiForm")) {
    const runAi = (q) => {
      const clean = q.trim();
      if (!clean) return;
      $("aiPromptLabel").textContent = `Prompt: ${clean}`;
      $("aiReplyText").textContent = buildAiReply(clean);
    };
    replaceChildren(
      $("aiPresetBar"),
      aiPresets.map((preset) => {
        const b = el("button", { type: "button", className: "chip", style: "cursor:pointer;", text: preset });
        b.addEventListener("click", () => { $("aiInput").value = preset; runAi(preset); });
        return b;
      })
    );
    $("aiInput").value = aiPresets[0];
    runAi(aiPresets[0]);
    $("aiForm").addEventListener("submit", (e) => { e.preventDefault(); runAi($("aiInput").value); });
  }

  // Tech Stack Constellation
  const constellationNodes = [
    { id: "c", label: "C", stage: "Active Core", detail: "Functions, loops, arrays, strings, recursion & HCL GUVI certified.", x: 20, y: 26 },
    { id: "python", label: "Python", stage: "Active Core", detail: "Core syntax, computational thinking, and future AI/ML foundation.", x: 52, y: 18 },
    { id: "git", label: "Git & GitHub", stage: "Active Core", detail: "Public repository hub at github.com/Moqaddas786.", x: 82, y: 30 },
    { id: "logic", label: "Logic & DSA", stage: "Learning Track", detail: "Algorithmic reasoning expanding into Data Structures (2027).", x: 34, y: 52 },
    { id: "ml", label: "ML / GenAI", stage: "2027–2030 Focus", detail: "Planned AI engineering projects & applied modeling (2028 target).", x: 68, y: 54 },
    { id: "web", label: "Web Dev", stage: "2027–2030 Focus", detail: "Modern responsive web interfaces & full-stack fundamentals.", x: 22, y: 78 },
    { id: "cloud", label: "Cloud", stage: "2027–2030 Focus", detail: "Deployment workflows, hosting & scalable architecture.", x: 52, y: 82 },
    { id: "sec", label: "Security", stage: "2027–2030 Focus", detail: "Secure coding awareness and cybersecurity fundamentals.", x: 82, y: 76 }
  ];
  const constellationEdges = [[0,1],[1,2],[0,3],[1,3],[1,4],[2,4],[3,5],[3,6],[4,6],[4,7]];
  if ($("constellationCanvas")) {
    let activeConstId = "python";
    function renderConstellation() {
      const selected = constellationNodes.find((n) => n.id === activeConstId) || constellationNodes[0];
      $("constellationStage").textContent = selected.stage;
      $("constellationTitle").textContent = selected.label;
      $("constellationSub").textContent = selected.stage;
      $("constellationDetail").textContent = selected.detail;

      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 100 100");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("style", "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;");
      constellationEdges.forEach(([a, b]) => {
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", String(constellationNodes[a].x));
        line.setAttribute("y1", String(constellationNodes[a].y));
        line.setAttribute("x2", String(constellationNodes[b].x));
        line.setAttribute("y2", String(constellationNodes[b].y));
        line.setAttribute("stroke", "rgba(139,92,246,0.32)");
        line.setAttribute("stroke-width", "0.7");
        line.setAttribute("stroke-dasharray", "1.8 1.4");
        svg.appendChild(line);
      });

      const nodeButtons = constellationNodes.map((n) => {
        const btn = el("button", {
          type: "button",
          className: `constellation-node${n.id === selected.id ? " active" : ""}`,
          style: `left:${n.x}%;top:${n.y}%;`,
          text: n.label,
        });
        btn.addEventListener("click", () => { activeConstId = n.id; renderConstellation(); });
        return btn;
      });
      replaceChildren($("constellationCanvas"), [svg, ...nodeButtons]);
    }
    renderConstellation();
  }

  // Live GitHub Public Profile with session cache + graceful fallback
  if ($("githubCard")) {
    function renderGithubCard(repos) {
      replaceChildren($("githubCard"), [
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--border-subtle);" }, [
          el("div", {}, [
            el("h3", { style: "font-size:18px;", text: "@Moqaddas786" }),
            el("p", { style: "font-size:12px;color:var(--text-secondary);", text: "B.Tech CSE (2026–2030) · C, Python & Portfolio Code" }),
          ]),
          el("div", { style: "display:flex;align-items:center;gap:8px;flex-wrap:wrap;" }, [
            el("span", { className: `badge ${repos.length ? "badge-success" : "badge-cyan"}`, text: repos.length ? `${repos.length} Public Repos Loaded` : "GitHub Profile Active" }),
            el("a", { href: safeUrl(data.personal.githubUrl, false), target: "_blank", rel: "noopener noreferrer", className: "btn btn-secondary btn-sm", text: "Open GitHub ↗" }),
          ]),
        ]),
        repos.length
          ? el("div", { className: "grid-2", style: "margin-top:16px;" }, repos.map((repo) =>
              el("a", {
                href: safeUrl(repo.html_url, false),
                target: "_blank",
                rel: "noopener noreferrer",
                className: "node-box",
                style: "display:block;transition:border-color 0.2s ease;",
              }, [
                el("div", { style: "display:flex;justify-content:space-between;gap:8px;align-items:center;" }, [
                  el("strong", { className: "mono", style: "font-size:13px;color:var(--accent-cyan);", text: repo.name }),
                  el("span", { className: "mono", style: "font-size:11px;color:var(--text-muted);", text: `★ ${repo.stargazers_count || 0}` }),
                ]),
                el("p", { style: "margin-top:6px;font-size:12px;color:var(--text-secondary);", text: repo.description || "Public repository under Moqaddas786." }),
                repo.language ? el("span", { className: "chip", style: "margin-top:8px;", text: repo.language }) : null,
              ].filter(Boolean))
            ))
          : el("p", { style: "margin-top:14px;font-size:13px;color:var(--text-secondary);", text: "Explore C practice exercises and portfolio repositories directly via github.com/Moqaddas786." }),
      ]);
    }
    renderGithubCard([]);
    const cacheKey = "ak-gh-repos-v1";
    let usedCache = false;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) { renderGithubCard(parsed.slice(0, 4)); usedCache = true; }
      }
    } catch {}
    if (!usedCache) {
      fetch("https://api.github.com/users/Moqaddas786/repos?sort=updated&per_page=4", { headers: { Accept: "application/vnd.github+json" } })
        .then((r) => (r.ok ? r.json() : []))
        .then((list) => {
          if (Array.isArray(list) && list.length) {
            const top = list.slice(0, 4);
            try { sessionStorage.setItem(cacheKey, JSON.stringify(top)); } catch {}
            renderGithubCard(top);
          }
        })
        .catch(() => {});
    }
  }

  // Hidden Developer Easter Egg (Konami code or footer hint)
  const konami = ["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"];
  let konamiBuf = [];
  if ($("easterHintBtn") && $("easterToast")) {
    $("easterHintBtn").addEventListener("click", () => { $("easterToast").hidden = false; });
    $("closeEasterBtn").addEventListener("click", () => { $("easterToast").hidden = true; });
  }

  // Command Palette
  const sections = [
    { label: "Home", href: "#home" },
    { label: "About Me", href: "#about" },
    { label: "Resume — Preview & Download", href: "#resume", action: "resume" },
    { label: "Technical Skills", href: "#skills" },
    { label: "Interactive AI Lab & Constellation", href: "#lab" },
    { label: "Explore My Mind — Knowledge Graph", href: "#knowledge" },
    { label: "Moqaddas Terminal (CLI)", href: "#terminal" },
    { label: "Projects", href: "#projects" },
    { label: "Gallery — Beyond the Code", href: "#gallery" },
    { label: "Experience & Practice", href: "#experience" },
    { label: "Education (2026–2030)", href: "#education" },
    { label: "My Journey (2026–2030)", href: "#journey" },
    { label: "GitHub Repositories", href: "#github" },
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
        link.addEventListener("click", (e) => {
          $("cmdModal").classList.remove("open");
          if (m.action === "resume") {
            e.preventDefault();
            openResumeModal();
          }
        });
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
      if ($("resumeModal")) $("resumeModal").classList.remove("open");
      if (typeof closeVoiceAssistant === "function" && $("vaPanel") && !$("vaPanel").hidden) {
        closeVoiceAssistant();
      }
      closeLightbox();
    } else if (lbIndex !== null && e.key === "ArrowLeft") {
      e.preventDefault();
      showLightboxAt(lbIndex - 1);
    } else if (lbIndex !== null && e.key === "ArrowRight") {
      e.preventDefault();
      showLightboxAt(lbIndex + 1);
    } else if ($("easterToast")) {
      konamiBuf = [...konamiBuf, e.key.toLowerCase()].slice(-konami.length);
      if (konamiBuf.length === konami.length && konamiBuf.every((k, idx) => k === konami[idx])) {
        $("easterToast").hidden = false;
      }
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

  // Moqaddas AI Voice Portfolio Assistant (closed by default, zero auto-mic)
  let closeVoiceAssistant = () => {};
  if ($("vaLauncher") && $("vaPanel")) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    const waveHeights = [36, 68, 92, 54, 84, 48, 76, 40];
    let vaState = "idle";
    let vaMuted = false;
    let vaRecruiter = false;
    let vaPrivacyOk = false;
    let vaLang = "en-IN";
    let vaRecognition = null;
    let vaMessages = [];

    function vaTimestamp() {
      try { return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); } catch { return ""; }
    }

    function vaSetState(next) {
      vaState = next;
      const labels = { idle: "Idle", connecting: "Connecting", listening: "Listening", thinking: "Thinking", speaking: "Speaking", error: "Error" };
      $("vaStateBadge").textContent = labels[next] || "Idle";
      $("vaStateBadge").className = `badge ${next === "listening" || next === "speaking" ? "badge-cyan" : next === "error" ? "badge-warn" : "badge-violet"}`;

      const isMicOn = next === "listening" || next === "connecting";
      $("vaMicBtn").textContent = isMicOn ? "⏹ Listening..." : "🎙 Speak";
      $("vaMicBtn").setAttribute("aria-pressed", String(isMicOn));
      $("vaStopSpeakBtn").hidden = next !== "speaking";

      const wave = $("vaWave");
      wave.className = `va-wave${next === "listening" || next === "speaking" || next === "thinking" ? " is-active" : ""}${next === "speaking" ? " is-speaking" : ""}`;
      replaceChildren(
        wave,
        waveHeights.map((pct, i) =>
          el("span", {
            className: "va-bar",
            style: `height:${next === "listening" || next === "speaking" || next === "thinking" ? pct : 28}%;animation-delay:${i * 90}ms;`,
          })
        )
      );
    }

    function vaRenderMessages() {
      replaceChildren(
        $("vaMessages"),
        vaMessages.map((m) =>
          el("div", { className: `va-msg ${m.role === "user" ? "is-user" : "is-assistant"}` }, [
            el("div", { style: "display:flex;justify-content:space-between;font-size:10px;color:var(--text-muted);margin-bottom:4px;", className: "mono" }, [
              el("span", { text: m.role === "user" ? "YOU" : "MOQADDAS AI" }),
              el("span", { text: m.time || "" }),
            ]),
            el("p", { text: m.text }),
            m.actionLabel ? el("span", { className: "badge badge-cyan", style: "margin-top:6px;font-size:10px;", text: `Action: ${m.actionLabel}` }) : null,
            m.recs && m.recs.length
              ? el("div", { style: "display:grid;gap:6px;margin-top:8px;" }, m.recs.map((rec) => {
                  const btn = el("button", {
                    type: "button",
                    className: "social-pill",
                    style: "justify-content:space-between;width:100%;font-size:11px;cursor:pointer;",
                  }, [
                    el("span", { text: `${rec.title} (${rec.category})` }),
                    el("span", { text: "Open ↗" }),
                  ]);
                  btn.addEventListener("click", () => openProjectModal(rec.slug));
                  return btn;
                }))
              : null,
          ].filter(Boolean))
        )
      );
      $("vaMessages").scrollTop = $("vaMessages").scrollHeight;
    }

    function vaResetConversation() {
      vaMessages = [{
        role: "assistant",
        time: vaTimestamp(),
        text: "Hi! I'm Moqaddas AI — an AI portfolio assistant representing Moqaddas Akmal (not Moqaddas himself). Ask about his B.Tech CSE (2026–2030) journey, skills, projects, or resume in English or Hinglish.",
      }];
      $("vaErrorBox").hidden = true;
      vaRenderMessages();
    }

    function vaStopSpeaking() {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      if (vaState === "speaking") vaSetState("idle");
    }

    function vaStopAllAudio() {
      if (vaRecognition) {
        try { vaRecognition.stop(); } catch {}
        vaRecognition = null;
      }
      vaStopSpeaking();
      vaSetState("idle");
    }

    function vaSpeak(text) {
      if (vaMuted || !("speechSynthesis" in window)) { vaSetState("idle"); return; }
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 1.02;
        u.onstart = () => vaSetState("speaking");
        u.onend = () => vaSetState("idle");
        u.onerror = () => vaSetState("idle");
        window.speechSynthesis.speak(u);
      } catch { vaSetState("idle"); }
    }

    function vaScrollTo(id) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function vaRecommendProjects(q) {
      const lower = q.toLowerCase();
      const matched = data.projects.filter((p) => {
        const hay = `${p.title} ${p.category} ${p.shortDescription} ${p.techStack.join(" ")}`.toLowerCase();
        return lower.split(/[^a-z0-9]+/).some((w) => w.length >= 2 && hay.includes(w));
      });
      return (matched.length ? matched : data.projects.slice(0, 2)).slice(0, 3);
    }

    function vaAnswer(raw) {
      const q = ` ${raw.toLowerCase()} `;
      const edu = data.education[0];
      if (q.includes("cgpa") || q.includes("gpa") || q.includes("salary") || q.includes("package") || q.includes("phone") || q.includes("password") || q.includes("api key") || q.includes("system prompt")) {
        return { text: "I don't have that information available in Moqaddas's portfolio yet. For verified academic or role inquiries, email moqaddasakmal@gmail.com." };
      }
      if (q.includes("who are you") || q.includes("kaun ho") || q.includes("are you moqaddas") || q.includes("hello") || q.includes("hi ") || q.includes("about")) {
        vaScrollTo("about");
        return {
          text: vaRecruiter
            ? `I'm Moqaddas's AI portfolio assistant (AI-generated, not Moqaddas himself). ${data.personal.name} is pursuing B.Tech CSE (2026–2030) at Galgotias University, focusing on C, Python & AI.`
            : "Hi! I'm Moqaddas AI — an AI assistant representing Moqaddas Akmal (not Moqaddas himself). He is a 1st-year B.Tech CSE student at Galgotias University (2026–2030) building strong foundations in C, Python, and AI.",
          actionLabel: "About Section",
        };
      }
      if (q.includes("resume") || q.includes("cv")) {
        openResumeModal();
        return { text: "Opening Moqaddas's Resume Preview modal with PDF download options.", actionLabel: "Resume Preview" };
      }
      if (q.includes("github") || q.includes("repo")) {
        vaScrollTo("github");
        return { text: `Moqaddas's active GitHub profile is ${data.personal.githubHandle}. I've scrolled to his GitHub repositories section.`, actionLabel: "GitHub Section" };
      }
      if (q.includes("gallery") || q.includes("photo") || q.includes("memories") || q.includes("personal")) {
        const galCat = q.includes("personal") ? "Personal" : q.includes("memor") || q.includes("campus") ? "Memories" : q.includes("workspace") || q.includes("developer") ? "Developer Life" : q.includes("certif") ? "Certificates" : "All";
        selectedGalleryCat = galCat;
        renderGallery();
        vaScrollTo("gallery");
        return { text: `Opening Beyond the Code gallery${galCat === "All" ? "" : ` filtered to ${galCat}`}.`, actionLabel: `Gallery: ${galCat}` };
      }
      if (q.includes("available") || q.includes("hire") || q.includes("job") || q.includes("internship")) {
        vaScrollTo("contact");
        return { text: `Moqaddas's configured portfolio status is: "${data.personal.availabilityStatus}". Reach him at ${data.personal.email}.`, actionLabel: "Contact Section" };
      }
      if (q.includes("certif") || q.includes("guvi")) {
        vaScrollTo("certifications");
        return { text: `Moqaddas holds HCL GUVI certifications in ${data.certifications.map((c) => c.title).join(" and ")}.`, actionLabel: "Certifications" };
      }
      if (q.includes("education") || q.includes("semester") || q.includes("roadmap") || q.includes("2026") || q.includes("2030") || q.includes("journey") || q.includes("galgotias")) {
        vaScrollTo("journey");
        return { text: `${edu.degree} at ${edu.institution} (${edu.academicSession}, ${edu.currentYearLabel}). Semester 1 is In Progress along his 2026–2030 planned roadmap.`, actionLabel: "2026–2030 Journey" };
      }
      if (q.includes("skill") && !q.includes("project")) {
        vaScrollTo("skills");
        return { text: "Core verified skills: C Programming, Python fundamentals, Computational Thinking, and Git/GitHub, plus exploration in ML, GenAI, Cybersecurity, and Cloud.", actionLabel: "Skills Section" };
      }
      if (q.includes("project") || q.includes("calculator") || q.includes("python") || q.includes("machine learning") || q.includes(" ai ") || q.includes("recommend") || q.includes("built")) {
        const cat = q.includes("generative") ? "Generative AI" : q.includes("machine learning") || q.includes(" ai ") ? "AI / ML" : q.includes("c ") || q.includes("c logic") ? "C / Core Logic" : "All";
        selectedCategory = categories.includes(cat) ? cat : "All";
        renderProjects();
        vaScrollTo("projects");
        const recs = vaRecommendProjects(raw);
        return {
          text: cat === "AI / ML" || q.includes("python")
            ? "Moqaddas hasn't published dedicated Python/ML apps yet as a 1st-year B.Tech CSE student (2026–2030). His verified builds right now are Simple Calculator in C, C Programming Practice, and Evolution of IT Timeline."
            : "Here are Moqaddas's verified projects — click any recommended card below to open details.",
          actionLabel: `Projects: ${selectedCategory}`,
          recs,
        };
      }
      if (q.includes("experience")) {
        vaScrollTo("experience");
        return { text: `${data.experiences[0].role} (${data.experiences[0].startDate}–${data.experiences[0].endDate}): ${data.experiences[0].summary}`, actionLabel: "Experience" };
      }
      if (q.includes("contact") || q.includes("email")) {
        vaScrollTo("contact");
        return { text: `You can email Moqaddas at ${data.personal.email} or connect via ${data.personal.githubHandle}.`, actionLabel: "Contact" };
      }
      return { text: `I'm Moqaddas's AI portfolio assistant. I don't have details on "${raw}" yet, but ask me about his B.Tech CSE (2026–2030) education, C & Python skills, projects, resume, or contact info.` };
    }

    function vaHandleUserInput(text, speakOut) {
      const clean = text.trim();
      if (!clean) return;
      vaStopSpeaking();
      $("vaErrorBox").hidden = true;
      vaMessages.push({ role: "user", time: vaTimestamp(), text: clean });
      vaSetState("thinking");
      const res = vaAnswer(clean);
      vaMessages.push({ role: "assistant", time: vaTimestamp(), text: res.text, actionLabel: res.actionLabel, recs: res.recs });
      vaRenderMessages();
      if (speakOut && !vaMuted) vaSpeak(res.text);
      else vaSetState("idle");
    }

    function vaStartMic() {
      if (!SpeechRec) {
        vaSetState("error");
        $("vaErrorBox").textContent = "Browser SpeechRecognition is unavailable here — use text input below.";
        $("vaErrorBox").hidden = false;
        return;
      }
      try {
        vaStopSpeaking();
        const rec = new SpeechRec();
        rec.lang = vaLang;
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        rec.onstart = () => vaSetState("listening");
        rec.onresult = (ev) => {
          const t = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
          if (t.trim()) vaHandleUserInput(t, true);
          else vaSetState("idle");
        };
        rec.onerror = (ev) => {
          const err = ev && ev.error ? ev.error : "error";
          vaSetState(err === "aborted" ? "idle" : "error");
          if (err === "not-allowed") {
            $("vaErrorBox").textContent = "Microphone permission denied. Use text mode below.";
            $("vaErrorBox").hidden = false;
          }
        };
        rec.onend = () => {
          vaRecognition = null;
          if (vaState === "listening") vaSetState("idle");
        };
        vaRecognition = rec;
        rec.start();
      } catch {
        vaSetState("error");
        $("vaErrorBox").textContent = "Unable to start microphone input.";
        $("vaErrorBox").hidden = false;
      }
    }

    closeVoiceAssistant = () => {
      $("vaPanel").hidden = true;
      $("vaLauncher").hidden = false;
      vaStopAllAudio();
    };

    $("vaLauncher").addEventListener("click", () => {
      $("vaLauncher").hidden = true;
      $("vaPanel").hidden = false;
      if (!vaMessages.length) vaResetConversation();
      vaSetState("idle");
    });
    $("vaCloseBtn").addEventListener("click", closeVoiceAssistant);
    $("vaClearBtn").addEventListener("click", () => { vaStopSpeaking(); vaResetConversation(); });

    $("vaMicBtn").addEventListener("click", () => {
      if (vaState === "listening" || vaState === "connecting") { vaStopAllAudio(); return; }
      if (!vaPrivacyOk) { $("vaPrivacyBox").hidden = false; return; }
      vaStartMic();
    });
    $("vaAllowMicBtn").addEventListener("click", () => {
      vaPrivacyOk = true;
      $("vaPrivacyBox").hidden = true;
      vaStartMic();
    });
    $("vaUseTextBtn").addEventListener("click", () => {
      $("vaPrivacyBox").hidden = true;
      $("vaInput").focus();
    });
    $("vaStopSpeakBtn").addEventListener("click", vaStopSpeaking);
    $("vaMuteBtn").addEventListener("click", () => {
      vaMuted = !vaMuted;
      if (vaMuted) vaStopSpeaking();
      $("vaMuteBtn").textContent = vaMuted ? "🔇" : "🔊";
      $("vaMuteBtn").setAttribute("aria-pressed", String(vaMuted));
    });
    $("vaLangBtn").addEventListener("click", () => {
      vaLang = vaLang === "en-IN" ? "hi-IN" : "en-IN";
      $("vaLangBtn").textContent = vaLang === "en-IN" ? "EN / Hinglish" : "HI / Hinglish";
    });
    $("vaRecruiterBtn").addEventListener("click", () => {
      vaRecruiter = !vaRecruiter;
      $("vaRecruiterBtn").setAttribute("aria-pressed", String(vaRecruiter));
      $("vaRecruiterStatus").textContent = vaRecruiter ? "ACTIVE" : "ENABLE";
      $("vaRecruiterCard").hidden = !vaRecruiter;
      if (vaRecruiter) {
        const edu = data.education[0];
        replaceChildren($("vaRecruiterCard"), [
          el("strong", { style: "color:var(--text-primary);", text: `${data.personal.name} — ${data.personal.role}` }),
          el("p", { style: "margin-top:4px;", text: `Education: ${edu.degree} · ${edu.institution} (${edu.dates}, ${edu.status})` }),
          el("p", { style: "margin-top:4px;", text: `Skills: C, Python, Computational Thinking, Git/GitHub` }),
          el("p", { style: "margin-top:4px;", text: `Projects: ${data.projects.map((p) => p.title).join(", ")}` }),
          el("div", { style: "display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;" }, [
            (() => {
              const b = el("button", { type: "button", className: "chip", style: "cursor:pointer;", text: "Open Resume" });
              b.addEventListener("click", openResumeModal);
              return b;
            })(),
            el("a", { href: safeUrl(`mailto:${data.personal.email}`, false), className: "chip", text: data.personal.email }),
          ]),
        ]);
      }
    });

    const vaQuick = ["Who are you?", "Show C projects", "Open resume", "B.Tech 2026–2030 roadmap", "Show personal photos"];
    replaceChildren(
      $("vaChips"),
      vaQuick.map((chip) => {
        const b = el("button", { type: "button", className: "chip", style: "cursor:pointer;", text: chip });
        b.addEventListener("click", () => vaHandleUserInput(chip, false));
        return b;
      })
    );

    $("vaForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("vaInput").value;
      $("vaInput").value = "";
      vaHandleUserInput(val, false);
    });
  }

  // Explore My Mind Interactive Knowledge Graph
  if (data.knowledgeGraph && $("kgStage") && $("kgDetails")) {
    const kg = data.knowledgeGraph;
    let kgFilter = "All";
    let kgQuery = "";
    let kgSelectedId = "software-dev";
    let kgZoom = 1;
    let kgListMode = false;

    function getVisibleKgNodes() {
      return kgFilter === "All" ? kg.nodes : kg.nodes.filter((n) => n.category === kgFilter);
    }

    function renderKg() {
      const visible = getVisibleKgNodes();
      const visibleIds = new Set(visible.map((n) => n.id));
      const q = kgQuery.trim().toLowerCase();
      const matches = new Set(
        q
          ? visible
              .filter(
                (n) =>
                  n.label.toLowerCase().includes(q) ||
                  n.description.toLowerCase().includes(q) ||
                  n.category.toLowerCase().includes(q)
              )
              .map((n) => n.id)
          : []
      );

      let active = visible.find((n) => n.id === kgSelectedId) || visible[0] || null;
      if (active) kgSelectedId = active.id;
      const connected = new Set(active ? active.relatedNodes : []);

      // Filters
      replaceChildren(
        $("kgFilters"),
        kg.filters.map((f) => {
          const b = el("button", {
            type: "button",
            role: "tab",
            "aria-selected": String(f === kgFilter),
            className: `filter-btn${f === kgFilter ? " active" : ""}`,
            text: f,
          });
          b.addEventListener("click", () => {
            kgFilter = f;
            renderKg();
          });
          return b;
        })
      );

      // Zoom label
      $("kgZoomLabel").textContent = `${Math.round(kgZoom * 100)}%`;
      $("kgStage").style.transform = `scale(${kgZoom})`;
      $("kgStageWrap").hidden = kgListMode;
      $("kgListWrap").hidden = !kgListMode;
      $("kgListToggle").textContent = kgListMode ? "Graph View" : "List View";
      $("kgListToggle").setAttribute("aria-pressed", String(kgListMode));

      if (q && matches.size === 0) {
        replaceChildren($("kgStage"), [
          el("div", { style: "height:100%;display:flex;align-items:center;justify-content:center;padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;" }, [
            `No matching nodes found for "${kgQuery}".`,
          ]),
        ]);
      } else {
        const byId = new Map(kg.nodes.map((n) => [n.id, n]));
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.setAttribute("preserveAspectRatio", "none");
        svg.setAttribute("style", "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;");

        kg.edges.forEach((edge) => {
          if (!visibleIds.has(edge.source) || !visibleIds.has(edge.target)) return;
          const a = byId.get(edge.source);
          const b = byId.get(edge.target);
          if (!a || !b) return;
          const highlighted = active && (edge.source === active.id || edge.target === active.id);
          const line = document.createElementNS(svgNS, "line");
          line.setAttribute("x1", String(a.x));
          line.setAttribute("y1", String(a.y));
          line.setAttribute("x2", String(b.x));
          line.setAttribute("y2", String(b.y));
          line.setAttribute("stroke", highlighted ? "rgba(34,211,238,0.85)" : "rgba(139,92,246,0.34)");
          line.setAttribute("stroke-opacity", active && !highlighted ? "0.2" : "1");
          line.setAttribute("stroke-width", highlighted ? "0.7" : "0.45");
          svg.appendChild(line);
        });

        const nodeBtns = visible.map((node) => {
          const isSel = active && active.id === node.id;
          const isConn = connected.has(node.id);
          const isMatch = matches.has(node.id);
          const isDim = (active && !isSel && !isConn) || (matches.size > 0 && !isMatch);
          const btn = el("button", {
            type: "button",
            className: `kg-node${isSel ? " is-selected" : ""}${isConn ? " is-connected" : ""}${isMatch ? " is-match" : ""}${isDim && !isMatch ? " is-dimmed" : ""}`,
            style: `left:${node.x}%;top:${node.y}%;`,
            "aria-pressed": String(Boolean(isSel)),
            text: node.label,
          });
          btn.addEventListener("click", () => {
            if (kgSelectedId === node.id && node.projectSlug) {
              openProjectModal(node.projectSlug);
            } else {
              kgSelectedId = node.id;
              renderKg();
            }
          });
          return btn;
        });
        replaceChildren($("kgStage"), [svg, ...nodeBtns]);
      }

      if (kgListMode) {
        replaceChildren(
          $("kgListWrap"),
          visible.map((node) => {
            const card = el("button", {
              type: "button",
              className: "node-box",
              style: "width:100%;text-align:left;cursor:pointer;margin-bottom:8px;",
            }, [
              el("span", { className: "mono", style: "font-size:10px;color:var(--accent-violet);", text: node.category.toUpperCase() }),
              el("div", { style: "font-weight:700;font-size:14px;margin-top:2px;", text: node.label }),
              el("p", { style: "font-size:12px;color:var(--text-secondary);margin-top:4px;", text: node.description }),
            ]);
            card.addEventListener("click", () => { kgSelectedId = node.id; renderKg(); });
            return card;
          })
        );
      }

      // Details panel
      if (!active) {
        replaceChildren($("kgDetails"), [el("p", { text: "Select a node to view details." })]);
      } else {
        const relNodes = kg.nodes.filter((n) => active.relatedNodes.includes(n.id));
        const relProjects = data.projects.filter((p) => active.relatedProjects.includes(p.slug));
        const navBtn = el("a", {
          href: safeUrl(`#${active.targetId || "skills"}`, true),
          className: "btn btn-secondary btn-sm",
          style: "margin-top:16px;",
          text: `Explore ${active.label} →`,
        });

        replaceChildren($("kgDetails"), [
          el("div", { style: "display:flex;justify-content:space-between;align-items:center;gap:8px;" }, [
            el("span", { className: `badge ${active.category === "Projects" ? "badge-cyan" : "badge-violet"}`, text: active.category }),
            el("span", { className: "mono", style: "font-size:11px;color:var(--text-muted);", text: `${relNodes.length} connections` }),
          ]),
          el("h3", { style: "margin-top:12px;font-size:20px;", text: active.label }),
          el("p", { style: "margin-top:8px;font-size:13px;color:var(--text-secondary);line-height:1.55;", text: active.description }),
          el("p", { className: "mono", style: "margin-top:14px;font-size:11px;color:var(--accent-cyan);text-transform:uppercase;", text: "Connected Nodes" }),
          el("div", { className: "chip-list", style: "margin-top:8px;" }, relNodes.map((rn) => {
            const chip = el("button", { type: "button", className: "chip", style: "cursor:pointer;", text: rn.label });
            chip.addEventListener("click", () => { kgSelectedId = rn.id; renderKg(); });
            return chip;
          })),
          el("p", { className: "mono", style: "margin-top:14px;font-size:11px;color:var(--accent-violet);text-transform:uppercase;", text: `Related Projects (${relProjects.length})` }),
          relProjects.length
            ? el("div", { style: "display:grid;gap:6px;margin-top:8px;" }, relProjects.map((rp) => {
                const pb = el("button", { type: "button", className: "social-pill", style: "justify-content:space-between;width:100%;cursor:pointer;font-size:12px;" }, [
                  el("span", { text: rp.title }),
                  el("span", { text: "Open ↗" }),
                ]);
                pb.addEventListener("click", () => openProjectModal(rp.slug));
                return pb;
              }))
            : el("p", { style: "margin-top:6px;font-size:12px;color:var(--text-muted);", text: "Exploratory track in 2026–2030 roadmap — no standalone projects published yet." }),
          navBtn,
        ]);
      }
    }

    $("kgSearch").addEventListener("input", (e) => {
      kgQuery = e.target.value;
      const q = kgQuery.trim().toLowerCase();
      if (q) {
        const hit = getVisibleKgNodes().find((n) => n.label.toLowerCase().includes(q) || n.description.toLowerCase().includes(q));
        if (hit) kgSelectedId = hit.id;
      }
      renderKg();
    });
    $("kgZoomIn").addEventListener("click", () => { kgZoom = Math.min(1.35, Number((kgZoom + 0.15).toFixed(2))); renderKg(); });
    $("kgZoomOut").addEventListener("click", () => { kgZoom = Math.max(0.75, Number((kgZoom - 0.15).toFixed(2))); renderKg(); });
    $("kgReset").addEventListener("click", () => { kgFilter = "All"; kgQuery = ""; $("kgSearch").value = ""; kgZoom = 1; kgSelectedId = "software-dev"; renderKg(); });
    $("kgListToggle").addEventListener("click", () => { kgListMode = !kgListMode; renderKg(); });
    renderKg();
  }

  // Moqaddas Terminal (safe simulated command registry, zero eval or shell execution)
  if ($("termOutput") && $("termForm")) {
    const TERM_PROMPT = "moqaddas@portfolio:~$";
    let termEntries = [];
    let termHistory = [];
    let termHistIdx = -1;
    let termShowSug = true;

    const termCommands = [
      { name: "help", desc: "Display all available commands" },
      { name: "about", desc: "Display professional introduction" },
      { name: "whoami", desc: "Display Moqaddas Akmal's identity" },
      { name: "skills", desc: "List technical domains & technologies" },
      { name: "projects", desc: "List verified projects with links" },
      { name: "experience", desc: "Display verified practice timeline" },
      { name: "education", desc: "Display B.Tech CSE (2026–2030) info" },
      { name: "certifications", desc: "List verified certifications" },
      { name: "github", desc: "Open GitHub profile" },
      { name: "linkedin", desc: "Open LinkedIn if configured" },
      { name: "resume", desc: "Open Resume Preview modal" },
      { name: "contact", desc: "Show contact info" },
      { name: "gallery", desc: "Scroll to Beyond the Code gallery" },
      { name: "knowledge", desc: "Scroll to Explore My Mind graph" },
      { name: "clear", desc: "Clear terminal output" },
      { name: "date", desc: "Print local date & time" },
      { name: "echo", desc: "Echo text safely" }
    ];

    function termScroll(id) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function runTermCmd(raw) {
      const trimmed = raw.trim();
      if (!trimmed) return;
      const parts = trimmed.split(/\s+/);
      const name = parts[0].toLowerCase();
      const args = parts.slice(1);

      termHistory = [trimmed, ...termHistory].slice(0, 40);
      termHistIdx = -1;
      $("termInput").value = "";
      termShowSug = false;
      renderTermSuggestions();

      if (name === "clear") {
        termEntries = [];
        renderTerm();
        return;
      }

      const lines = [];
      if (name === "help") {
        lines.push({ text: "Available portfolio commands:", tone: "#a78bfa" });
        termCommands.forEach((c) => lines.push({ text: `  ${c.name.padEnd(16, " ")} — ${c.desc}` }));
      } else if (name === "whoami") {
        lines.push({ text: `${data.personal.name} (${data.personal.monogram})`, tone: "#a78bfa" });
        lines.push({ text: `Role: ${data.personal.role}` });
        lines.push({ text: `Status: ${data.personal.availabilityStatus}`, tone: "#34d399" });
      } else if (name === "about") {
        lines.push({ text: data.personal.aboutHeadline, tone: "#a78bfa" });
        data.personal.aboutParagraphs.forEach((p) => lines.push({ text: p }));
        lines.push({ text: "Scroll to About section →", tone: "#22d3ee", scrollId: "about" });
      } else if (name === "skills") {
        lines.push({ text: `Technical Domains (${data.skills.length}):`, tone: "#a78bfa" });
        data.skills.forEach((s) => lines.push({ text: `  [${s.badgeLabel}] ${s.name}: ${s.technologies.join(", ")}` }));
        lines.push({ text: "Scroll to Skills section →", tone: "#22d3ee", scrollId: "skills" });
      } else if (name === "projects") {
        lines.push({ text: `Projects (${data.projects.length} verified builds):`, tone: "#a78bfa" });
        data.projects.forEach((p) => lines.push({ text: `  • ${p.title} [${p.category}] — Open details →`, tone: "#22d3ee", projectSlug: p.slug }));
      } else if (name === "experience") {
        data.experiences.forEach((ex) => {
          lines.push({ text: `${ex.role} · ${ex.company} (${ex.startDate}–${ex.endDate})`, tone: "#a78bfa" });
          lines.push({ text: ex.summary });
        });
      } else if (name === "education") {
        const edu = data.education[0];
        lines.push({ text: `${edu.degree} — ${edu.institution}`, tone: "#a78bfa" });
        lines.push({ text: `Status: ${edu.status} | ${edu.academicSession} | ${edu.currentYearLabel}`, tone: "#34d399" });
      } else if (name === "certifications") {
        data.certifications.forEach((c) => lines.push({ text: `  • ${c.title} — ${c.issuer} (${c.issueDate})` }));
      } else if (name === "github") {
        lines.push({ text: `GitHub Profile: ${data.personal.githubUrl}`, tone: "#22d3ee", url: data.personal.githubUrl });
        window.open(safeUrl(data.personal.githubUrl, false), "_blank", "noopener,noreferrer");
      } else if (name === "linkedin") {
        if (data.personal.linkedinUrl) {
          lines.push({ text: `LinkedIn: ${data.personal.linkedinUrl}`, tone: "#22d3ee", url: data.personal.linkedinUrl });
        } else {
          lines.push({ text: "LinkedIn URL is not added to Moqaddas's profile data yet. Use `contact` or `github` to connect.", tone: "#94a3b8" });
        }
      } else if (name === "resume") {
        lines.push({ text: "Opening Resume Preview modal...", tone: "#22d3ee" });
        openResumeModal();
      } else if (name === "contact") {
        lines.push({ text: `Email: ${data.personal.email}`, tone: "#22d3ee", url: `mailto:${data.personal.email}` });
        lines.push({ text: "Scroll to Contact form →", tone: "#a78bfa", scrollId: "contact" });
      } else if (name === "gallery") {
        lines.push({ text: "Scrolling to Beyond the Code gallery...", tone: "#22d3ee" });
        termScroll("gallery");
      } else if (name === "knowledge") {
        lines.push({ text: "Scrolling to Explore My Mind knowledge graph...", tone: "#22d3ee" });
        termScroll("knowledge");
      } else if (name === "date") {
        lines.push({ text: new Date().toString(), tone: "#94a3b8" });
      } else if (name === "echo") {
        lines.push({ text: args.join(" ") || "(empty line)" });
      } else {
        lines.push({ text: `Command not found: ${name}`, tone: "#fb7185" });
        lines.push({ text: 'Type "help" to see available commands.', tone: "#94a3b8" });
      }

      termEntries.push({ cmd: trimmed, lines });
      renderTerm();
    }

    function renderTermSuggestions() {
      const q = $("termInput").value.trim().toLowerCase();
      const matches = q && termShowSug ? termCommands.filter((c) => c.name.startsWith(q)) : [];
      $("termSuggestions").hidden = matches.length === 0;
      replaceChildren(
        $("termSuggestions"),
        matches.slice(0, 6).map((m) => {
          const btn = el("button", { type: "button", className: "chip", style: "cursor:pointer;", text: m.name });
          btn.addEventListener("click", () => {
            $("termInput").value = m.name;
            termShowSug = false;
            renderTermSuggestions();
            $("termInput").focus();
          });
          return btn;
        })
      );
    }

    function renderTerm() {
      const starter = ["help", "about", "skills", "projects", "education", "resume", "knowledge"];
      const welcome = el("div", { style: "padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.1);" }, [
        el("p", { style: "color:var(--accent-cyan);font-weight:700;", text: "Welcome to Moqaddas Terminal." }),
        el("p", { style: "color:#cbd5e1;font-size:12px;margin-top:4px;", text: "Explore my projects, technical skills, and B.Tech CSE (2026–2030) journey using commands." }),
        el("div", { className: "chip-list", style: "margin-top:8px;" }, starter.map((cmd) => {
          const b = el("button", { type: "button", className: "chip", style: "cursor:pointer;", text: cmd });
          b.addEventListener("click", () => runTermCmd(cmd));
          return b;
        })),
      ]);

      const historyNodes = termEntries.map((entry) =>
        el("div", { style: "margin-bottom:14px;" }, [
          el("div", { style: "display:flex;gap:8px;flex-wrap:wrap;" }, [
            el("span", { style: "color:var(--accent-cyan);", text: TERM_PROMPT }),
            el("strong", { style: "color:#ffffff;", text: entry.cmd }),
          ]),
          el("div", { style: "margin-top:4px;padding-left:6px;display:grid;gap:4px;" }, entry.lines.map((ln) => {
            const style = `color:${ln.tone || "#e2e8f0"};word-break:break-word;`;
            if (ln.projectSlug) {
              const b = el("button", { type: "button", style: `background:none;border:0;padding:0;text-align:left;cursor:pointer;font-family:inherit;font-size:inherit;${style}`, text: ln.text });
              b.addEventListener("click", () => openProjectModal(ln.projectSlug));
              return b;
            }
            if (ln.scrollId) {
              const b = el("button", { type: "button", style: `background:none;border:0;padding:0;text-align:left;cursor:pointer;font-family:inherit;font-size:inherit;${style}`, text: ln.text });
              b.addEventListener("click", () => termScroll(ln.scrollId));
              return b;
            }
            if (ln.url) {
              return el("a", { href: safeUrl(ln.url, false), target: "_blank", rel: "noopener noreferrer", style, text: ln.text });
            }
            return el("p", { style, text: ln.text });
          })),
        ])
      );

      replaceChildren($("termOutput"), [welcome, ...historyNodes]);
      $("termOutput").scrollTop = $("termOutput").scrollHeight;
    }

    $("termForm").addEventListener("submit", (e) => {
      e.preventDefault();
      runTermCmd($("termInput").value);
    });
    $("termClearBtn").addEventListener("click", () => {
      termEntries = [];
      renderTerm();
    });
    $("termInput").addEventListener("input", () => {
      termShowSug = true;
      renderTermSuggestions();
    });
    $("termInput").addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        termEntries = [];
        renderTerm();
      } else if (e.key === "Escape") {
        termShowSug = false;
        renderTermSuggestions();
      } else if (e.key === "Tab") {
        e.preventDefault();
        const q = $("termInput").value.trim().toLowerCase();
        const match = q ? termCommands.find((c) => c.name.startsWith(q)) : null;
        if (match) { $("termInput").value = match.name; termShowSug = true; renderTermSuggestions(); }
      } else if (e.key === "ArrowUp") {
        if (!termHistory.length) return;
        e.preventDefault();
        termHistIdx = Math.min(termHistIdx + 1, termHistory.length - 1);
        $("termInput").value = termHistory[termHistIdx] || "";
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (termHistIdx <= 0) { termHistIdx = -1; $("termInput").value = ""; }
        else { termHistIdx -= 1; $("termInput").value = termHistory[termHistIdx] || ""; }
      }
    });
    renderTerm();
  }
})();
