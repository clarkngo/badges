/* ╔══════════════════════════════════════════════╗
   ║  Digital Badges Portfolio – Application JS   ║
   ╚══════════════════════════════════════════════╝ */

// ── Badge Data ──
// Replace these with your real badges. Each entry populates a card.
const badges = [
  // ─── Certifications (proctored exams) ───
  {
    tier: "certification",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    credentialId: "XXXXX",
    description:
      "Validates foundational understanding of AWS Cloud concepts, services, security, architecture, pricing, and support.",
    skills: ["AWS", "Cloud Concepts", "Security", "Billing & Pricing"],
    verifyUrl: "https://www.credly.com/badges/d7526a0e-5699-488a-8913-752706f5689b/public_url",
    image: "badges/aws-cloud-practitioner-certification.png",
  },
  {
    tier: "certification",
    title: "CompTIA Linux+",
    issuer: "CompTIA",
    credentialId: "XXXXX",
    description:
      "Validates competencies in system administration, security, scripting, containers, troubleshooting, and automation on Linux systems.",
    skills: ["Linux", "System Administration", "Security", "Shell Scripting", "Troubleshooting"],
    verifyUrl: "https://www.credly.com/badges/5e7d6f78-bdd4-4066-9df0-958cbaa524b2/public_url",
    image: "badges/comptia-linux-plus-certification.png",
  },

  // ─── Courses (online learning completions) ───
  {
    tier: "course",
    title: "AWS Academy Accredited Educator",
    issuer: "Amazon Web Services",
    credentialId: "XXXXX",
    description:
      "Recognizes educators who have completed AWS Academy training and are accredited to deliver AWS curriculum.",
    skills: ["AWS", "Cloud Education", "Curriculum Delivery"],
    verifyUrl: "https://www.credly.com/badges/39bbb210-3a77-497b-9dee-cbb47991a584/public_url",
    image: "badges/aws-academy-accredited-educator.png",
  },
  {
    tier: "course",
    title: "Google Project Management Certificate",
    issuer: "Google",
    credentialId: "XXXXX",
    description:
      "Covers the foundations of project management including Agile methodologies, strategic communication, and stakeholder management. Recognized by National University with 24 Continuing Education Units (CEUs).",
    skills: ["Project Management", "Agile", "Scrum", "Stakeholder Management"],
    certificateUrl: "certificates/google-pm-national-university-ceu.pdf",
    image: "badges/google-project-management-certificate-of-completion.png",
  },
  {
    tier: "course",
    title: "Google AI Professional Certificate",
    issuer: "Google",
    credentialId: "8H22KKMPKW33",
    description:
      "Demonstrates fluency in applying AI across brainstorming, research, communication, content creation, data analysis, and coding, including building a portfolio of AI-assisted artifacts and a vibe-coded AI solution.",
    skills: ["Brainstorming & Planning", "Research & Insights", "Writing & Communicating", "Content Creation", "Data Analysis", "App Building & Deployment"],
    verifyUrl: "https://coursera.org/share/aaeb3b012428f3c43e1ad9f2b0421b58",
    certificateUrl: "certificates/google-ai-professional-certificate.jpeg",
    image: "badges/google-ai-professional-certificate.png",
  },
  {
    tier: "course",
    title: "Claude 101",
    issuer: "Anthropic – Claude Academy",
    credentialId: "3a5a9bcab26b628d43b1674259168aa9",
    description:
      "Covers using Claude in everyday work: effective prompting with the AI Fluency framework, Chat, Cowork and Code in the desktop app, Projects, artifacts and Skills, plus Connectors, Enterprise Search and Research. Issued December 18, 2026.",
    skills: ["Prompting", "AI Fluency", "Claude Projects & Artifacts", "Skills & Connectors", "Research"],
    verifyUrl: "https://academy.claude.com/verify/3a5a9bcab26b628d43b1674259168aa9",
    certificateUrl: "certificates/claude-academy-claude-101-badge.pdf",
    image: "badges/claude-academy-claude-101.png",
  },
  {
    tier: "course",
    title: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic – Claude Academy",
    credentialId: "00ba68b3d00a19d7a89c535b7fc3f88f",
    description:
      "Covers collaborating with AI effectively, efficiently, ethically and safely using the 4D framework: Delegation, Description, Discernment and Diligence. Includes how generative AI and LLMs work, their capabilities and limits, and Automation vs. Augmentation vs. Agency. Issued December 18, 2026.",
    skills: ["AI Fluency", "4D Framework", "Prompting", "Evaluating AI Output", "Responsible AI"],
    verifyUrl: "https://academy.claude.com/verify/00ba68b3d00a19d7a89c535b7fc3f88f",
    certificateUrl: "certificates/claude-academy-ai-fluency-framework-foundations-badge.pdf",
    image: "badges/claude-academy-ai-fluency-framework-foundations.png",
  },
  {
    tier: "course",
    title: "AI Fluency for Nonprofits",
    issuer: "Anthropic – Claude Academy",
    credentialId: "2c0747a707264f56b426f37de8d034db",
    description:
      "Applies the 4D AI Fluency framework to nonprofit work, including funder and policy research, grant writing in an organization's own voice, validating AI-assisted data analysis, protecting sensitive data, and drafting an organizational AI policy. Made in partnership with GivingTuesday. Issued December 18, 2026.",
    skills: ["AI Fluency", "Grant Writing", "Data Privacy", "Data Analysis", "AI Policy"],
    verifyUrl: "https://academy.claude.com/verify/2c0747a707264f56b426f37de8d034db",
    certificateUrl: "certificates/claude-academy-ai-fluency-for-nonprofits-badge.pdf",
    image: "badges/claude-academy-ai-fluency-for-nonprofits.png",
  },
  {
    tier: "course",
    title: "AI Capabilities and Limitations",
    issuer: "Anthropic – Claude Academy",
    credentialId: "dfdedd1a10d30b9633725ffc41210426",
    description:
      "Covers why generative AI gets some things right and others wrong, built around four properties: next token prediction, knowledge and its cutoff, working memory (the context window), and steerability. Includes how pretraining and fine-tuning shape behavior, where fabrication happens, context placement strategies, and diagnosing and fixing bad answers. Issued December 22, 2026.",
    skills: ["AI Fluency", "Generative AI Concepts", "Context Window", "Hallucination & Fabrication", "Diagnosing AI Output"],
    verifyUrl: "https://academy.claude.com/verify/dfdedd1a10d30b9633725ffc41210426",
    certificateUrl: "certificates/claude-academy-ai-capabilities-and-limitations-badge.pdf",
    image: "badges/claude-academy-ai-capabilities-and-limitations.png",
  },
  {
    tier: "course",
    title: "Claude Code 101",
    issuer: "Anthropic – Claude Academy",
    credentialId: "01e8d379decafd9f8e0197fe5a2d3706",
    description:
      "Covers using Claude Code on real codebases: the agentic loop, context window, tools and permissions; setup across the terminal, IDEs, desktop and web; the Explore → Plan → Code → Commit workflow; and customizing with CLAUDE.md, subagents, skills, MCP servers and hooks. Issued December 19, 2026.",
    skills: ["Claude Code", "Agentic Coding", "Context Management", "CLAUDE.md & Subagents", "MCP Servers"],
    verifyUrl: "https://academy.claude.com/verify/01e8d379decafd9f8e0197fe5a2d3706",
    certificateUrl: "certificates/claude-academy-claude-code-101-badge.pdf",
    image: "badges/claude-academy-claude-code-101.png",
  },
  {
    tier: "course",
    title: "Claude Code in Action",
    issuer: "Anthropic – Claude Academy",
    credentialId: "5bc9b97d755d2c1ded0a2da33e51f288",
    description:
      "Covers running Claude Code on long, unattended work and checking the results: steering long sessions with plan mode, compaction and rewind; writing a lean CLAUDE.md; skills, permission modes and hooks; scheduled tasks, headless mode, GitHub Actions and code review; verifying unsupervised runs; and sharing setups as plugins. Issued December 22, 2026.",
    skills: ["Claude Code", "Hooks & Permissions", "Headless & Scheduled Runs", "GitHub Actions", "Plugins"],
    verifyUrl: "https://academy.claude.com/verify/5bc9b97d755d2c1ded0a2da33e51f288",
    certificateUrl: "certificates/claude-academy-claude-code-in-action-badge.pdf",
    image: "badges/claude-academy-claude-code-in-action.png",
  },
  {
    tier: "course",
    title: "Claude Platform 101",
    issuer: "Anthropic – Claude Academy",
    credentialId: "6506333f08bddb0abcc6c2c32bd1cd35",
    description:
      "Covers building Claude into products, from a first API request to an autonomous agent: model selection, the agent loop and SDK Tool Runner, tool use, extended thinking, built-in tools, Skills, MCP servers, context management, and Claude Managed Agents. Issued December 21, 2026.",
    skills: ["Claude API", "Tool Use", "Agent Loops", "Extended Thinking", "Managed Agents"],
    verifyUrl: "https://academy.claude.com/verify/6506333f08bddb0abcc6c2c32bd1cd35",
    certificateUrl: "certificates/claude-academy-claude-platform-101-badge.pdf",
    image: "badges/claude-academy-claude-platform-101.png",
  },
  {
    tier: "course",
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic – Claude Academy",
    credentialId: "c66acbf31efc08d16650eefc5338b200",
    description:
      "Covers working with Claude Cowork on real files, folders and apps: setting up folders, connectors and permissions, delegating and steering multi-step tasks, scheduled tasks, standing context through instructions and projects, and building, evaluating and sharing skills and plugins. Issued December 21, 2026.",
    skills: ["Claude Cowork", "Task Delegation", "Scheduled Tasks", "Skills & Plugins", "Connectors"],
    verifyUrl: "https://academy.claude.com/verify/c66acbf31efc08d16650eefc5338b200",
    certificateUrl: "certificates/claude-academy-introduction-to-claude-cowork-badge.pdf",
    image: "badges/claude-academy-introduction-to-claude-cowork.png",
  },
  {
    tier: "course",
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic – Claude Academy",
    credentialId: "6b0fb67cd047c29ee53b908116068fa0",
    description:
      "Covers building MCP servers and clients from scratch with the Python SDK: MCP architecture and request flow, the tools, resources and prompts primitives, and building and debugging a document-management server with the MCP Server Inspector. Issued December 19, 2026.",
    skills: ["Model Context Protocol", "MCP Servers", "Python SDK", "Tools, Resources & Prompts", "MCP Inspector"],
    verifyUrl: "https://academy.claude.com/verify/6b0fb67cd047c29ee53b908116068fa0",
    certificateUrl: "certificates/claude-academy-introduction-to-model-context-protocol-badge.pdf",
    image: "badges/claude-academy-introduction-to-model-context-protocol.png",
  },
  {
    tier: "course",
    title: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic – Claude Academy",
    credentialId: "f1fb66e3e2ac16dbe26ac2ef5f66b399",
    description:
      "Covers advanced MCP for production servers: sampling, progress and log notifications, and roots; STDIO and StreamableHTTP transports, SSE, the initialization handshake, session management, and stateful vs. stateless HTTP for scaling. Issued December 19, 2026.",
    skills: ["Model Context Protocol", "Sampling", "Notifications & Roots", "MCP Transports", "StreamableHTTP"],
    verifyUrl: "https://academy.claude.com/verify/f1fb66e3e2ac16dbe26ac2ef5f66b399",
    certificateUrl: "certificates/claude-academy-model-context-protocol-advanced-topics-badge.pdf",
    image: "badges/claude-academy-model-context-protocol-advanced-topics.png",
  },
  {
    tier: "course",
    title: "Introduction to Claude Tag",
    issuer: "Anthropic – Claude Academy",
    credentialId: "825d3fadf148764ef81a3b733512081b",
    description:
      "Covers working with Claude Tag in a team's Slack workspace: tagging Claude in channels to use the organization's existing context, choosing between DMs and public or private channels, handing off whole tasks and checking results, correcting Claude for everyone in a channel, and running scheduled or proactive ongoing work. Issued December 22, 2026.",
    skills: ["Claude Tag", "Slack", "Task Delegation", "Team Workflows", "Scheduled Work"],
    verifyUrl: "https://academy.claude.com/verify/825d3fadf148764ef81a3b733512081b",
    certificateUrl: "certificates/claude-academy-introduction-to-claude-tag-badge.pdf",
    image: "badges/claude-academy-introduction-to-claude-tag.png",
  },
  {
    tier: "course",
    title: "Develop Natural Language Solutions in Azure",
    issuer: "Microsoft – Microsoft Learn",
    credentialId: "32XVLFKH",
    description:
      "Microsoft Learn learning path on building language and speech solutions with Azure AI in Microsoft Foundry, with all 7 module assessments passed: Analyze text with Azure Language; Develop a text analysis agent with the Azure Language MCP server; Create speech-enabled apps with Azure Speech; Develop a speech agent with the Azure Speech MCP server; Develop an Azure Speech Voice Live agent; Translate text and speech; Develop a speech-capable generative AI application. Completed December 18, 2026.",
    skills: ["Azure Language", "Azure Speech", "Translation", "Microsoft Foundry", "MCP Agents", "Generative AI"],
    verifyUrl: "https://learn.microsoft.com/api/achievements/share/en-us/ClarkNgo-6337/32XVLFKH?sharingId=8AAA6E46447CDB6F",
    certificateUrl: "certificates/microsoft-learn-develop-natural-language-solutions-azure.png",
    image: "badges/microsoft-learn-develop-natural-language-solutions-azure.png",
  },
  {
    tier: "course",
    title: "Microsoft Elevate Educator – Explorer",
    issuer: "Microsoft – Microsoft Elevate",
    credentialId: "79360027-4dcf-40f9-b517-fbbb48dfa60b",
    description:
      "Recognizes educators selected as Microsoft Elevate Educator Explorers, committed to professional development with Microsoft tools and AI literacy. Earned by joining the Microsoft Elevate for Educators community, completing the Elevate for Educators Explorer courses, and submitting the Explorer application. Issued December 18, 2026.",
    skills: ["AI in Education", "Education Technology", "Teaching & Learning", "Professional Development", "Microsoft Tools"],
    verifyUrl: "https://www.credly.com/badges/79360027-4dcf-40f9-b517-fbbb48dfa60b/public_url",
    image: "badges/microsoft-elevate-educator-explorer.png",
  },
  {
    tier: "course",
    title: "AI Concepts for Developers and Technology Professionals",
    issuer: "Microsoft – Microsoft Learn",
    credentialId: "97N2HYAU",
    description:
      "Microsoft Learn learning path (7 modules, about 4 hours) on core AI concepts and terminology: generative AI and agents, natural language processing, speech, computer vision, AI-powered information extraction, and retrieval-augmented generation (RAG). Helps prepare for Exam AI-901: Microsoft Azure AI Fundamentals. All module assessments passed; completed December 18, 2026.",
    skills: ["Generative AI & Agents", "Natural Language Processing", "Computer Vision", "Speech", "Information Extraction", "RAG"],
    verifyUrl: "https://learn.microsoft.com/api/achievements/share/en-us/ClarkNgo-6337/97N2HYAU?sharingId=8AAA6E46447CDB6F",
    certificateUrl: "certificates/microsoft-learn-ai-concepts-developers-technology-professionals.png",
    image: "badges/microsoft-learn-ai-concepts-developers-technology-professionals.png",
  },
];

// ── Render ──
function createBadgeCard(badge, index) {
  const isCert = badge.tier === "certification";
  const card = document.createElement("div");
  card.className = "badge-card";
  card.dataset.tier = badge.tier;
  card.dataset.index = index;
  card.style.transitionDelay = `${(index % 8) * 60}ms`;

  const skillsHtml = badge.skills
    .slice(0, 4)
    .map((s) => `<span class="badge-card__skill">${s}</span>`)
    .join("");

  card.innerHTML = `
    <div class="badge-card__top">
      <img class="badge-card__image" src="${badge.image}" alt="${badge.title}" loading="lazy"
           onerror="this.onerror=null;this.src='data:image/svg+xml,${encodeURIComponent(generatePlaceholderSvg(badge.title, isCert))}';" />
      <div class="badge-card__info">
        <div class="badge-card__title">${badge.title}</div>
        <div class="badge-card__issuer">${badge.issuer}</div>
      </div>
    </div>
    <div class="badge-card__skills">${skillsHtml}</div>
    <div class="badge-card__bottom">
      <span class="badge-card__tag ${isCert ? "badge-card__tag--cert" : "badge-card__tag--course"}">
        ${isCert ? "Certification" : "Course"}
      </span>
    </div>
  `;

  card.addEventListener("click", () => openModal(badge));
  return card;
}

function generatePlaceholderSvg(title, isCert) {
  const initials = title
    .split(/[\s\-–]+/)
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  const color = isCert ? "#6c5ce7" : "#00cec9";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="16" fill="${color}20"/>
    <text x="60" y="66" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="32" fill="${color}">${initials}</text>
  </svg>`;
}


function populateGrid() {
  const certGrid = document.getElementById("cert-grid");
  const courseGrid = document.getElementById("course-grid");
  certGrid.innerHTML = "";
  courseGrid.innerHTML = "";

  badges.forEach((badge, i) => {
    const card = createBadgeCard(badge, i);
    if (badge.tier === "certification") certGrid.appendChild(card);
    else courseGrid.appendChild(card);
  });

  requestAnimationFrame(() => {
    document.querySelectorAll(".badge-card").forEach((c) => c.classList.add("visible"));
  });
}

// ── Hero Stats Counter ──
function animateStats() {
  const certs = badges.filter((b) => b.tier === "certification").length;
  const courses = badges.filter((b) => b.tier === "course").length;
  const providers = new Set(badges.map((b) => b.issuer.split("–")[0].trim())).size;

  const map = { certifications: certs, courses: courses, providers: providers };

  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = map[el.dataset.count] || 0;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 30));
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(interval);
    }, 35);
  });
}

// ── Filtering + Search ──
function applyFilters() {
  const activeFilter = document.querySelector(".filter-btn.active").dataset.filter;
  const query = document.querySelector(".filters__search-input").value.toLowerCase();

  const certSection = document.getElementById("certifications");
  const courseSection = document.getElementById("courses");

  certSection.classList.toggle("hidden", activeFilter === "course");
  courseSection.classList.toggle("hidden", activeFilter === "certification");

  document.querySelectorAll(".badge-card").forEach((card) => {
    const idx = parseInt(card.dataset.index);
    const badge = badges[idx];
    const matchesFilter =
      activeFilter === "all" || badge.tier === activeFilter;
    const matchesSearch =
      !query ||
      badge.title.toLowerCase().includes(query) ||
      badge.issuer.toLowerCase().includes(query) ||
      badge.skills.some((s) => s.toLowerCase().includes(query));

    card.classList.toggle("hidden", !(matchesFilter && matchesSearch));
  });

  [certSection, courseSection].forEach((section) => {
    if (section.classList.contains("hidden")) return;
    const grid = section.querySelector(".badge-grid");
    const visible = grid.querySelectorAll(".badge-card:not(.hidden)");
    const existing = grid.querySelector(".no-results");
    if (visible.length === 0 && !existing) {
      const msg = document.createElement("div");
      msg.className = "no-results";
      msg.textContent = "No badges match your search.";
      grid.appendChild(msg);
    } else if (visible.length > 0 && existing) {
      existing.remove();
    }
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilters();
  });
});

document.querySelector(".filters__search-input").addEventListener("input", applyFilters);

// ── Modal ──
function openModal(badge) {
  const isCert = badge.tier === "certification";
  const modal = document.getElementById("modal");

  const imgContainer = document.getElementById("modal-image");
  imgContainer.className = `modal__badge-image ${isCert ? "cert-glow" : "course-glow"}`;
  imgContainer.innerHTML = `<img src="${badge.image}" alt="${badge.title}"
    onerror="this.onerror=null;this.src='data:image/svg+xml,${encodeURIComponent(generatePlaceholderSvg(badge.title, isCert))}';" />`;

  const tierEl = document.getElementById("modal-tier");
  tierEl.textContent = isCert ? "Professional Certification" : "Course Completion";
  tierEl.className = `modal__tier ${isCert ? "cert" : "course"}`;

  document.getElementById("modal-title").textContent = badge.title;
  document.getElementById("modal-issuer").textContent = badge.issuer;
  document.getElementById("modal-desc").textContent = badge.description;
  document.getElementById("modal-cred").textContent = badge.credentialId;
  document.getElementById("modal-skills").textContent = badge.skills.join(", ");
  const verifyLink = document.getElementById("modal-link");
  if (badge.verifyUrl) {
    verifyLink.href = badge.verifyUrl;
    verifyLink.hidden = false;
  } else {
    verifyLink.hidden = true;
  }

  const certLink = document.getElementById("modal-cert-link");
  if (badge.certificateUrl) {
    certLink.href = badge.certificateUrl;
    certLink.hidden = false;
  } else {
    certLink.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelector(".modal__close").addEventListener("click", closeModal);
document.getElementById("modal").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ── Scroll-reveal (Intersection Observer) ──
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".badge-card").forEach((card) => {
    card.classList.remove("visible");
    observer.observe(card);
  });
}

// ── Init ──
document.addEventListener("DOMContentLoaded", () => {
  populateGrid();
  animateStats();
  setupScrollReveal();
});
