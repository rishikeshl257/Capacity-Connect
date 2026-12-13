/* =========================================================
   CAPACITY CONNECT - MAIN JAVASCRIPT
   Beginner-friendly vanilla JS with clear functions
   ========================================================= */

// Sample demonstration data for the 6 core competency areas
var competencies = {
  ai: {
    id: "ai",
    name: "AI / ML",
    shortName: "AI / ML",
    category: "Intelligence & Automation",
    proficiency: 78,
    learners: 48,
    description: "Designing intelligent models, automating workflows, and applying machine learning responsibly across teams.",
    skills: [
      { name: "Python for Data & AI", level: 84 },
      { name: "Supervised Machine Learning", level: 76 },
      { name: "Prompt & Model Evaluation", level: 74 }
    ],
    recommendations: [
      { title: "Foundations of Machine Learning", level: "Beginner • 6 hrs (Demo)" },
      { title: "Practical Prompt Engineering Lab", level: "Intermediate • 4 hrs (Demo)" }
    ]
  },
  cyber: {
    id: "cyber",
    name: "Cybersecurity",
    shortName: "Cyber",
    category: "Security & Governance",
    proficiency: 71,
    learners: 36,
    description: "Protecting digital systems, identifying vulnerabilities, and maintaining secure access across applications.",
    skills: [
      { name: "Network & Web Security", level: 75 },
      { name: "Identity & Access Control", level: 70 },
      { name: "Threat Monitoring Basics", level: 68 }
    ],
    recommendations: [
      { title: "Web Application Security Essentials", level: "Beginner • 5 hrs (Demo)" },
      { title: "Zero-Trust Principles Workshop", level: "Intermediate • 4 hrs (Demo)" }
    ]
  },
  cloud: {
    id: "cloud",
    name: "Cloud Computing",
    shortName: "Cloud",
    category: "Infrastructure & Platforms",
    proficiency: 82,
    learners: 52,
    description: "Building scalable applications using cloud servers, storage, containers, and automated deployment pipelines.",
    skills: [
      { name: "Cloud Architecture Basics", level: 85 },
      { name: "Containers & Deployment", level: 80 },
      { name: "Cloud Cost Awareness", level: 81 }
    ],
    recommendations: [
      { title: "Cloud Infrastructure Fundamentals", level: "Beginner • 5 hrs (Demo)" },
      { title: "Container Deployment Walkthrough", level: "Intermediate • 6 hrs (Demo)" }
    ]
  },
  data: {
    id: "data",
    name: "Data Analytics",
    shortName: "Data",
    category: "Insights & Reporting",
    proficiency: 73,
    learners: 40,
    description: "Transforming raw operational data into clear dashboards, metrics, and actionable insights for decision-making.",
    skills: [
      { name: "SQL & Data Querying", level: 79 },
      { name: "Data Cleaning & Modeling", level: 72 },
      { name: "Visual Storytelling", level: 68 }
    ],
    recommendations: [
      { title: "SQL Analytics for Beginners", level: "Beginner • 4 hrs (Demo)" },
      { title: "Interactive KPI Dashboard Design", level: "Intermediate • 5 hrs (Demo)" }
    ]
  },
  software: {
    id: "software",
    name: "Software Development",
    shortName: "Software",
    category: "Engineering & Delivery",
    proficiency: 79,
    learners: 44,
    description: "Writing clean, maintainable code, collaborating with version control, and delivering reliable web applications.",
    skills: [
      { name: "HTML, CSS & JavaScript", level: 86 },
      { name: "API Design & Testing", level: 76 },
      { name: "Git Collaboration Workflows", level: 75 }
    ],
    recommendations: [
      { title: "Clean Frontend Architecture", level: "Beginner • 5 hrs (Demo)" },
      { title: "Automated Testing Fundamentals", level: "Intermediate • 4 hrs (Demo)" }
    ]
  },
  comm: {
    id: "comm",
    name: "Communication",
    shortName: "Comm",
    category: "Collaboration & Leadership",
    proficiency: 85,
    learners: 60,
    description: "Communicating technical concepts clearly across stakeholders, writing structured documentation, and leading teams.",
    skills: [
      { name: "Technical Presentation Skills", level: 88 },
      { name: "Cross-Team Collaboration", level: 84 },
      { name: "Clear Documentation Writing", level: 83 }
    ],
    recommendations: [
      { title: "Presenting Technical Projects Clearly", level: "Beginner • 3 hrs (Demo)" },
      { title: "Structured Stakeholder Updates", level: "All Levels • 2 hrs (Demo)" }
    ]
  }
};

// Keep track of current state
var selectedCompetencyId = "ai";
var currentChartMetric = "proficiency";
var activeDashboardView = "view-overview";

/* ---------------------------------------------------------
   1. PAGE NAVIGATION
   Switches between the 5 main sections inside index.html
   --------------------------------------------------------- */
function showPage(pageId) {
  // Hide every page section
  var pages = document.querySelectorAll(".app-page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.add("d-none");
  }

  // Show the requested page
  var targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.remove("d-none");
  }

  // Highlight active link in the top navbar
  var navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  for (var j = 0; j < navLinks.length; j++) {
    if (navLinks[j].getAttribute("data-page") === pageId) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }

  // Close mobile navbar menu after clicking a link
  var navbarCollapse = document.getElementById("mainNavbar");
  if (navbarCollapse && navbarCollapse.classList.contains("show")) {
    var bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
    if (bsCollapse) {
      bsCollapse.hide();
    }
  }

  // Hide search dropdown when switching pages
  var searchBox = document.getElementById("searchResults");
  if (searchBox) {
    searchBox.classList.add("d-none");
  }

  // Refresh dashboard hub counters whenever user opens dashboard
  if (pageId === "page-dashboard") {
    updateDashboardHubSummary();
  }

  window.scrollTo(0, 0);
}

/* ---------------------------------------------------------
   2. PERSONA SELECTION
   Updates Dashboard text based on Trainee, Trainer, or Admin
   --------------------------------------------------------- */
function selectPersona(personaName) {
  var badge = document.getElementById("dashboardPersonaBadge");
  var welcome = document.getElementById("dashboardWelcome");
  var subtitle = document.getElementById("dashboardSubtitle");
  var sidebarRole = document.getElementById("sidebarRoleName");

  badge.textContent = personaName + " Workspace";
  sidebarRole.textContent = personaName;

  if (personaName === "Trainee") {
    welcome.textContent = "Welcome, Trainee Learner";
    subtitle.textContent = "Explore your learning pathways, inspect skill benchmarks, and track personal development (sample data).";
  } else if (personaName === "Trainer") {
    welcome.textContent = "Welcome, Capability Trainer";
    subtitle.textContent = "Support learners, review skill category readiness, and guide competency growth (sample data).";
  } else {
    welcome.textContent = "Welcome back, Capability Admin";
    subtitle.textContent = "Review sample organizational capability indicators, skill categories, and recent demo activity.";
  }

  switchDashboardView("view-overview");
  showPage("page-dashboard");
}

/* ---------------------------------------------------------
   3. DASHBOARD SIDEBAR TOGGLE & INTERACTIVE CHART
   --------------------------------------------------------- */
function toggleSidebar() {
  var sidebar = document.getElementById("dashboardSidebar");
  var icon = document.getElementById("sidebarToggleIcon");
  sidebar.classList.toggle("collapsed");

  if (sidebar.classList.contains("collapsed")) {
    icon.className = "bi bi-layout-sidebar";
  } else {
    icon.className = "bi bi-layout-sidebar-inset";
  }
}

function switchChartMetric(metric) {
  currentChartMetric = metric;

  var btnProf = document.getElementById("btnMetricProficiency");
  var btnLearn = document.getElementById("btnMetricLearners");

  if (metric === "proficiency") {
    btnProf.className = "btn btn-primary-glow";
    btnLearn.className = "btn btn-outline-glass";
  } else {
    btnProf.className = "btn btn-outline-glass";
    btnLearn.className = "btn btn-primary-glow";
  }

  renderDashboardChart(metric);
}

function renderDashboardChart(metric) {
  var chartContainer = document.getElementById("dashboardChart");
  chartContainer.innerHTML = "";

  var keys = Object.keys(competencies);
  for (var i = 0; i < keys.length; i++) {
    var comp = competencies[keys[i]];
    var valueText = "";
    var barPercent = 0;

    if (metric === "proficiency") {
      valueText = comp.proficiency + "%";
      barPercent = comp.proficiency;
    } else {
      valueText = comp.learners;
      // Scale learners relative to max 70 for clean bar height
      barPercent = Math.round((comp.learners / 70) * 100);
    }

    var col = document.createElement("div");
    col.className = "chart-col";
    col.title = "Click to open " + comp.name + " details";
    col.setAttribute("data-id", comp.id);
    col.onclick = function () {
      openSkillDetails(this.getAttribute("data-id"));
    };

    col.innerHTML =
      '<span class="chart-value">' + valueText + '</span>' +
      '<div class="chart-bar-track">' +
      '  <div class="chart-bar-fill" style="height: ' + barPercent + '%;"></div>' +
      '</div>' +
      '<span class="chart-label">' + comp.shortName + '</span>';

    chartContainer.appendChild(col);
  }
}

/* ---------------------------------------------------------
   4. COMPETENCY MAP SELECTION
   Highlights the clicked node, connector line & preview card
   --------------------------------------------------------- */
function selectCompetency(compId) {
  var data = competencies[compId];
  if (!data) {
    return;
  }

  selectedCompetencyId = compId;

  // Update active class on map nodes
  var nodes = document.querySelectorAll(".map-node");
  for (var i = 0; i < nodes.length; i++) {
    if (nodes[i].getAttribute("data-id") === compId) {
      nodes[i].classList.add("active");
    } else {
      nodes[i].classList.remove("active");
    }
  }

  // Highlight matching SVG connector line
  var lines = document.querySelectorAll(".connector-line");
  for (var j = 0; j < lines.length; j++) {
    lines[j].classList.remove("active-line");
  }
  var activeLine = document.getElementById("line-" + compId);
  if (activeLine) {
    activeLine.classList.add("active-line");
  }

  // Update live preview panel beside the map
  document.getElementById("mapPreviewCategory").textContent = data.category;
  document.getElementById("mapPreviewTitle").textContent = data.name;
  document.getElementById("mapPreviewDesc").textContent = data.description;
  document.getElementById("mapPreviewPercent").textContent = data.proficiency + "%";
  document.getElementById("mapPreviewBar").style.width = data.proficiency + "%";

  // Populate quick skill tags
  var tagsBox = document.getElementById("mapPreviewTags");
  tagsBox.innerHTML = "";
  for (var k = 0; k < data.skills.length; k++) {
    var tag = document.createElement("span");
    tag.className = "demo-tag";
    tag.textContent = data.skills[k].name;
    tagsBox.appendChild(tag);
  }
}

function openSelectedSkillDetails() {
  openSkillDetails(selectedCompetencyId);
}

/* ---------------------------------------------------------
   5. SKILL DETAILS PAGE
   Populates competency details, proficiency bars & pathways
   --------------------------------------------------------- */
function loadSkillDetails(compId) {
  var data = competencies[compId];
  if (!data) {
    return;
  }

  // Keep map selection in sync
  selectCompetency(compId);

  // Fill header details
  document.getElementById("skillCategoryBadge").textContent = data.category;
  document.getElementById("skillTitle").textContent = data.name;
  document.getElementById("skillDescription").textContent = data.description;
  document.getElementById("skillMainScore").textContent = data.proficiency + "%";
  document.getElementById("skillLearnersCount").textContent = data.learners + " Demo Learners";

  // Fill skill proficiency indicators
  var profList = document.getElementById("skillProficiencyList");
  profList.innerHTML = "";
  for (var i = 0; i < data.skills.length; i++) {
    var item = data.skills[i];
    var row = document.createElement("div");
    row.innerHTML =
      '<div class="d-flex justify-content-between small mb-1">' +
      '  <span class="fw-semibold">' + item.name + '</span>' +
      '  <span class="text-accent fw-bold">' + item.level + '% (Sample)</span>' +
      '</div>' +
      '<div class="progress custom-progress">' +
      '  <div class="progress-bar" style="width: ' + item.level + '%;"></div>' +
      '</div>';
    profList.appendChild(row);
  }

  // Fill learning recommendations
  var recList = document.getElementById("skillRecommendations");
  recList.innerHTML = "";
  for (var j = 0; j < data.recommendations.length; j++) {
    var rec = data.recommendations[j];
    var card = document.createElement("div");
    card.className = "p-3 rounded role-mini-card d-flex justify-content-between align-items-center gap-2";
    card.innerHTML =
      '<div>' +
      '  <div class="fw-semibold">' + rec.title + '</div>' +
      '  <div class="small text-muted-custom">' + rec.level + '</div>' +
      '</div>' +
      '<button type="button" class="btn btn-outline-glass btn-sm flex-shrink-0" onclick="startLearningPathway(\'' + rec.title + '\')">Start</button>';
    recList.appendChild(card);
  }

  // Hide previous pathway notification
  document.getElementById("pathwayFeedback").classList.add("d-none");

  // Highlight active quick tab
  var tabs = document.querySelectorAll(".skill-tab-btn");
  for (var t = 0; t < tabs.length; t++) {
    if (tabs[t].getAttribute("data-id") === compId) {
      tabs[t].classList.add("active");
    } else {
      tabs[t].classList.remove("active");
    }
  }
}

function openSkillDetails(compId) {
  loadSkillDetails(compId);
  showPage("page-skills");
}

function startLearningPathway(pathwayTitle) {
  var feedback = document.getElementById("pathwayFeedback");
  feedback.textContent = 'Demo pathway selected: "' + pathwayTitle + '". Ready for guided learning!';
  feedback.classList.remove("d-none");
}

/* ---------------------------------------------------------
   6. SEARCH FUNCTIONALITY FOR COMPETENCIES
   --------------------------------------------------------- */
function handleSearch() {
  var input = document.getElementById("competencySearch");
  var dropdown = document.getElementById("searchResults");
  var query = input.value.trim().toLowerCase();

  if (query === "") {
    dropdown.classList.add("d-none");
    dropdown.innerHTML = "";
    return;
  }

  dropdown.innerHTML = "";
  var keys = Object.keys(competencies);
  var matchCount = 0;

  for (var i = 0; i < keys.length; i++) {
    var comp = competencies[keys[i]];
    var textToMatch = (comp.name + " " + comp.category + " " + comp.description).toLowerCase();

    // Also include individual skill names in search
    for (var s = 0; s < comp.skills.length; s++) {
      textToMatch += " " + comp.skills[s].name.toLowerCase();
    }

    if (textToMatch.indexOf(query) !== -1) {
      matchCount++;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.textContent = comp.name + " — " + comp.category;
      btn.setAttribute("data-id", comp.id);
      btn.onclick = function () {
        input.value = "";
        dropdown.classList.add("d-none");
        openSkillDetails(this.getAttribute("data-id"));
      };
      dropdown.appendChild(btn);
    }
  }

  if (matchCount === 0) {
    var empty = document.createElement("div");
    empty.className = "p-2 small text-muted-custom";
    empty.textContent = "No matching competency found.";
    dropdown.appendChild(empty);
  }

  dropdown.classList.remove("d-none");
}

/* ---------------------------------------------------------
   7. LIGHT / DARK THEME TOGGLE
   --------------------------------------------------------- */
function toggleTheme() {
  var htmlTag = document.documentElement;
  var icon = document.getElementById("themeIcon");
  var currentTheme = htmlTag.getAttribute("data-theme");

  if (currentTheme === "dark") {
    htmlTag.setAttribute("data-theme", "light");
    icon.className = "bi bi-moon-stars-fill";
  } else {
    htmlTag.setAttribute("data-theme", "dark");
    icon.className = "bi bi-sun-fill";
  }
}

/* ---------------------------------------------------------
   8. STUDENT PROGRESS DATA & LOCALSTORAGE HELPERS
   Stores points, solved challenges, skills, achievements & tasks
   --------------------------------------------------------- */
var STORAGE_KEY = "capacityConnectStudentProgress_v1";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTodayDateString() {
  var today = new Date();
  var year = today.getFullYear();
  var month = String(today.getMonth() + 1).padStart(2, "0");
  var day = String(today.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function createDefaultStudentData() {
  var todayStr = getTodayDateString();
  return {
    displayName: "You (Student)",
    points: 0,
    solvedMistakes: [],
    completedArena: [],
    skills: {
      html: 30,
      css: 25,
      javascript: 20,
      logic: 25
    },
    unlockedAchievements: [],
    studyTasks: [
      {
        id: "task-starter-1",
        subject: "HTML",
        topic: "Review semantic HTML tags and form accessibility",
        date: todayStr,
        frequency: "Daily",
        priority: "High",
        completed: false,
        rewarded: false
      },
      {
        id: "task-starter-2",
        subject: "CSS",
        topic: "Practice Flexbox alignment & responsive cards",
        date: todayStr,
        frequency: "Daily",
        priority: "Medium",
        completed: false,
        rewarded: false
      },
      {
        id: "task-starter-3",
        subject: "JavaScript",
        topic: "Solve 2 beginner Mistake Hunter debugging tasks",
        date: todayStr,
        frequency: "Weekly",
        priority: "High",
        completed: false,
        rewarded: false
      }
    ]
  };
}

var studentData = createDefaultStudentData();

function loadStudentData() {
  var defaults = createDefaultStudentData();
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      studentData = defaults;
      saveStudentData();
      return;
    }
    var parsed = JSON.parse(saved);
    studentData = {
      displayName: parsed.displayName || defaults.displayName,
      points: typeof parsed.points === "number" ? parsed.points : 0,
      solvedMistakes: Array.isArray(parsed.solvedMistakes) ? parsed.solvedMistakes : [],
      completedArena: Array.isArray(parsed.completedArena) ? parsed.completedArena : [],
      skills: parsed.skills ? {
        html: typeof parsed.skills.html === "number" ? parsed.skills.html : 30,
        css: typeof parsed.skills.css === "number" ? parsed.skills.css : 25,
        javascript: typeof parsed.skills.javascript === "number" ? parsed.skills.javascript : 20,
        logic: typeof parsed.skills.logic === "number" ? parsed.skills.logic : 25
      } : defaults.skills,
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      studyTasks: Array.isArray(parsed.studyTasks) ? parsed.studyTasks : defaults.studyTasks
    };
  } catch (err) {
    studentData = defaults;
  }
}

function saveStudentData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(studentData));
  } catch (err) {
    // Ignore storage quota errors in restricted environments
  }
  updateDashboardHubSummary();
}

function resetStudentProgress() {
  if (!confirm("Reset all saved Mistake Hunter, Skill Tracker, Achievement, Study Planner, and Arena progress?")) {
    return;
  }
  studentData = createDefaultStudentData();
  saveStudentData();
  refreshAllLearningViews();
  showGlobalToast("Demo progress has been reset to starter values.");
}

function showGlobalToast(message) {
  var banner = document.getElementById("globalToastBanner");
  var msgEl = document.getElementById("globalToastMessage");
  if (!banner || !msgEl) {
    return;
  }
  msgEl.textContent = message;
  banner.classList.remove("d-none");
  banner.classList.add("d-flex");
}

function hideGlobalToast() {
  var banner = document.getElementById("globalToastBanner");
  if (banner) {
    banner.classList.add("d-none");
    banner.classList.remove("d-flex");
  }
}

/* ---------------------------------------------------------
   9. DASHBOARD VIEW SWITCHER & OVERVIEW HUB SUMMARY
   Switches sub-views inside #page-dashboard without leaving sidebar
   --------------------------------------------------------- */
function switchDashboardView(viewId) {
  activeDashboardView = viewId;

  var views = document.querySelectorAll(".dashboard-view");
  for (var i = 0; i < views.length; i++) {
    views[i].classList.add("d-none");
  }

  var target = document.getElementById(viewId);
  if (target) {
    target.classList.remove("d-none");
  }

  // Highlight active sidebar link
  var sideLinks = document.querySelectorAll("#dashboardSidebar .sidebar-link[data-view]");
  for (var j = 0; j < sideLinks.length; j++) {
    if (sideLinks[j].getAttribute("data-view") === viewId) {
      sideLinks[j].classList.add("active");
    } else {
      sideLinks[j].classList.remove("active");
    }
  }

  // Render fresh data for the opened section
  if (viewId === "view-mistake-hunter") {
    renderMistakeChallengeList();
  } else if (viewId === "view-skill-tracker") {
    renderSkillTracker();
  } else if (viewId === "view-achievements") {
    renderAchievementPalace();
  } else if (viewId === "view-study-planner") {
    renderStudyPlanner();
  } else if (viewId === "view-compete") {
    renderCompeteArena();
  } else {
    updateDashboardHubSummary();
  }

  window.scrollTo(0, 0);
}

function updateDashboardHubSummary() {
  var totalPtsEl = document.getElementById("hubTotalPoints");
  var rankEl = document.getElementById("hubUserRank");
  var mhBadge = document.getElementById("hubMistakeBadge");
  var skillBadge = document.getElementById("hubSkillBadge");
  var achBadge = document.getElementById("hubAchievementBadge");
  var plannerBadge = document.getElementById("hubPlannerBadge");
  var competeBadge = document.getElementById("hubCompeteBadge");

  if (!totalPtsEl) {
    return;
  }

  var overallAvg = getOverallSkillAverage();
  var pendingCount = 0;
  for (var i = 0; i < studentData.studyTasks.length; i++) {
    if (!studentData.studyTasks[i].completed) {
      pendingCount++;
    }
  }

  totalPtsEl.textContent = studentData.points;
  rankEl.textContent = "#" + getUserLeaderboardRank();
  mhBadge.textContent = studentData.solvedMistakes.length + "/" + mistakeChallenges.length + " Solved";
  skillBadge.textContent = getSkillLevelLabel(overallAvg) + " (" + overallAvg + "%)";
  achBadge.textContent = studentData.unlockedAchievements.length + "/" + achievementsCatalog.length;
  plannerBadge.textContent = pendingCount + " Pending";
  competeBadge.textContent = studentData.completedArena.length + "/" + arenaChallenges.length + " Done";
}

function refreshAllLearningViews() {
  updateDashboardHubSummary();
  renderMistakeChallengeList();
  selectMistakeChallenge(selectedMistakeId);
  renderSkillTracker();
  renderAchievementPalace();
  renderStudyPlanner();
  renderCompeteArena();
}

/* ---------------------------------------------------------
   10. FEATURE 1: MISTAKE HUNTER
   Interactive code debugging challenges in JS, HTML, and CSS
   --------------------------------------------------------- */
var mistakeChallenges = [
  {
    id: "mh-js-1",
    language: "JavaScript",
    level: "Beginner",
    points: 20,
    skillKey: "javascript",
    skillBoost: 12,
    title: "Constant Reassignment Error",
    description: "Update the variable declaration so score can be reassigned from 10 to 20 and logged.",
    buggyCode: "const score = 10;\nscore = 20;\nconsole.log(score);",
    acceptedAnswers: [
      "let score = 10;\nscore = 20;\nconsole.log(score);",
      "var score = 10;\nscore = 20;\nconsole.log(score);"
    ],
    hint: "Variables declared with const cannot be reassigned. Replace const with let."
  },
  {
    id: "mh-js-2",
    language: "JavaScript",
    level: "Intermediate",
    points: 35,
    skillKey: "javascript",
    skillBoost: 15,
    title: "Array Loop Off-By-One Bug",
    description: "The loop runs one step past the last array index and adds undefined. Fix the loop condition.",
    buggyCode: "let total = 0;\nfor (let i = 0; i <= nums.length; i++) {\n  total += nums[i];\n}",
    acceptedAnswers: [
      "let total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total += nums[i];\n}"
    ],
    hint: "Array indices run from 0 to nums.length - 1. Change <= to <."
  },
  {
    id: "mh-js-3",
    language: "JavaScript",
    level: "Advanced",
    points: 50,
    skillKey: "javascript",
    skillBoost: 18,
    title: "Missing Return in Filter Callback",
    description: "The filter callback evaluates the condition but forgets to return it. Fix it to keep even numbers.",
    buggyCode: "function getEvens(nums) {\n  return nums.filter(function(n) {\n    n % 2 === 0;\n  });\n}",
    acceptedAnswers: [
      "function getEvens(nums) {\n  return nums.filter(function(n) {\n    return n % 2 === 0;\n  });\n}"
    ],
    hint: "Inside the filter callback block { ... }, add the return keyword before n % 2 === 0;."
  },
  {
    id: "mh-html-1",
    language: "HTML",
    level: "Beginner",
    points: 20,
    skillKey: "html",
    skillBoost: 12,
    title: "Broken Link Attribute & Closing Tag",
    description: "Fix the anchor tag so it uses href instead of src and closes properly with </a>.",
    buggyCode: '<a src="https://example.com">Visit Site<a>',
    acceptedAnswers: [
      '<a href="https://example.com">Visit Site</a>'
    ],
    hint: "Links use the href attribute, and the closing tag needs a slash: </a>."
  },
  {
    id: "mh-html-2",
    language: "HTML",
    level: "Intermediate",
    points: 35,
    skillKey: "html",
    skillBoost: 15,
    title: "Form Label Match & Required Typo",
    description: "Match the input id with the label's for attribute (userEmail) and fix the misspelled required attribute.",
    buggyCode: '<label for="userEmail">Email</label>\n<input type="email" id="emailBox" requred>',
    acceptedAnswers: [
      '<label for="userEmail">Email</label>\n<input type="email" id="userEmail" required>'
    ],
    hint: "Change id=\"emailBox\" to id=\"userEmail\" and fix requred to required."
  },
  {
    id: "mh-html-3",
    language: "HTML",
    level: "Advanced",
    points: 50,
    skillKey: "html",
    skillBoost: 18,
    title: "Invalid Table Header Tag",
    description: "Replace the invalid <theader> tags with <thead> and use <th> instead of <td> for the Score header.",
    buggyCode: "<table>\n  <theader>\n    <tr><th>Name</th><td>Score</td></tr>\n  </theader>\n</table>",
    acceptedAnswers: [
      "<table>\n  <thead>\n    <tr><th>Name</th><th>Score</th></tr>\n  </thead>\n</table>"
    ],
    hint: "HTML tables use <thead> ... </thead> and <th>...</th> for header cells."
  },
  {
    id: "mh-css-1",
    language: "CSS",
    level: "Beginner",
    points: 20,
    skillKey: "css",
    skillBoost: 12,
    title: "Missing Semicolon & Wrong Color Property",
    description: "Add the missing semicolon after #3b82f6 and replace text-color with the valid CSS property.",
    buggyCode: ".card {\n  background-color: #3b82f6\n  text-color: #ffffff;\n}",
    acceptedAnswers: [
      ".card {\n  background-color: #3b82f6;\n  color: #ffffff;\n}"
    ],
    hint: "End background-color: #3b82f6; with a semicolon, and use color instead of text-color."
  },
  {
    id: "mh-css-2",
    language: "CSS",
    level: "Intermediate",
    points: 35,
    skillKey: "css",
    skillBoost: 15,
    title: "Flexbox Centering Typos",
    description: "Fix the invalid justify-content value (middle) and property name (align-item) to center items.",
    buggyCode: ".box {\n  display: flex;\n  justify-content: middle;\n  align-item: center;\n}",
    acceptedAnswers: [
      ".box {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}"
    ],
    hint: "Use justify-content: center; and align-items: center; (plural items)."
  },
  {
    id: "mh-css-3",
    language: "CSS",
    level: "Advanced",
    points: 50,
    skillKey: "css",
    skillBoost: 18,
    title: "Media Query Unit & Padding Space",
    description: "Add the missing px unit in max-width: 600 and remove the space inside 20 px.",
    buggyCode: "@media (max-width: 600) {\n  .btn {\n    padding: 10px 20 px;\n  }\n}",
    acceptedAnswers: [
      "@media (max-width: 600px) {\n  .btn {\n    padding: 10px 20px;\n  }\n}"
    ],
    hint: "Write (max-width: 600px) with px attached, and 20px without a space."
  }
];

var selectedMistakeId = "mh-js-1";
var mhFilterLang = "all";
var mhFilterLevel = "all";

function normalizeCode(codeText) {
  return codeText
    .replace(/'/g, '"')
    .replace(/\s+/g, " ")
    .replace(/\s*([{};:()])\s*/g, "$1")
    .trim();
}

function filterMistakeChallenges(lang, level) {
  if (lang !== null) {
    mhFilterLang = lang;
    var langBtns = document.querySelectorAll(".mh-lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].className = langBtns[i].getAttribute("data-lang") === lang
        ? "btn btn-sm btn-primary-glow mh-lang-btn"
        : "btn btn-sm btn-outline-glass mh-lang-btn";
    }
  }
  if (level !== null) {
    mhFilterLevel = level;
    var lvlBtns = document.querySelectorAll(".mh-level-btn");
    for (var j = 0; j < lvlBtns.length; j++) {
      lvlBtns[j].className = lvlBtns[j].getAttribute("data-level") === level
        ? "btn btn-sm btn-primary-glow mh-level-btn"
        : "btn btn-sm btn-outline-glass mh-level-btn";
    }
  }
  renderMistakeChallengeList();
}

function renderMistakeChallengeList() {
  var listEl = document.getElementById("mistakeChallengeList");
  var solvedCountEl = document.getElementById("mhSolvedCount");
  var totalPointsEl = document.getElementById("mhTotalPoints");
  if (!listEl) {
    return;
  }

  solvedCountEl.textContent = studentData.solvedMistakes.length;
  totalPointsEl.textContent = studentData.points;
  listEl.innerHTML = "";

  var firstVisibleId = null;
  var activeStillVisible = false;

  for (var i = 0; i < mistakeChallenges.length; i++) {
    var ch = mistakeChallenges[i];
    if (mhFilterLang !== "all" && ch.language !== mhFilterLang) {
      continue;
    }
    if (mhFilterLevel !== "all" && ch.level !== mhFilterLevel) {
      continue;
    }

    if (!firstVisibleId) {
      firstVisibleId = ch.id;
    }
    if (ch.id === selectedMistakeId) {
      activeStillVisible = true;
    }

    var isSolved = studentData.solvedMistakes.indexOf(ch.id) !== -1;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mh-challenge-item" + (ch.id === selectedMistakeId ? " active" : "");
    btn.setAttribute("data-id", ch.id);
    btn.onclick = function () {
      selectMistakeChallenge(this.getAttribute("data-id"));
    };

    var statusIcon = isSolved
      ? '<i class="bi bi-check-circle-fill text-success"></i>'
      : '<i class="bi bi-circle text-muted-custom"></i>';

    btn.innerHTML =
      '<div class="d-flex justify-content-between align-items-center mb-1">' +
      '  <span class="small fw-bold">' + ch.title + '</span>' +
      '  ' + statusIcon +
      '</div>' +
      '<div class="d-flex gap-1 align-items-center">' +
      '  <span class="badge bg-primary-subtle text-primary-emphasis">' + ch.language + '</span>' +
      '  <span class="badge bg-secondary">' + ch.level + '</span>' +
      '  <span class="small text-accent ms-auto fw-semibold">+' + ch.points + ' pts</span>' +
      '</div>';

    listEl.appendChild(btn);
  }

  if (!firstVisibleId) {
    listEl.innerHTML = '<div class="small text-muted-custom p-2">No challenges match this filter.</div>';
    return;
  }

  if (!activeStillVisible) {
    selectMistakeChallenge(firstVisibleId);
  }
}

function getMistakeChallengeById(id) {
  for (var i = 0; i < mistakeChallenges.length; i++) {
    if (mistakeChallenges[i].id === id) {
      return mistakeChallenges[i];
    }
  }
  return mistakeChallenges[0];
}

function selectMistakeChallenge(id) {
  selectedMistakeId = id;
  var ch = getMistakeChallengeById(id);
  var isSolved = studentData.solvedMistakes.indexOf(ch.id) !== -1;

  document.getElementById("mhActiveLangBadge").textContent = ch.language;
  document.getElementById("mhActiveLevelBadge").textContent = ch.level;
  document.getElementById("mhActivePointsBadge").textContent = "+" + ch.points + " pts";

  var statusBadge = document.getElementById("mhActiveStatusBadge");
  if (isSolved) {
    statusBadge.className = "badge bg-success";
    statusBadge.textContent = "Solved";
  } else {
    statusBadge.className = "badge bg-secondary";
    statusBadge.textContent = "Unsolved";
  }

  document.getElementById("mhChallengeTitle").textContent = ch.title;
  document.getElementById("mhChallengeDesc").textContent = ch.description;
  document.getElementById("mhBuggyCodePreview").textContent = ch.buggyCode;
  document.getElementById("mhCodeEditor").value = isSolved ? ch.acceptedAnswers[0] : ch.buggyCode;
  document.getElementById("mhHintText").textContent = ch.hint;
  document.getElementById("mhHintBox").classList.add("d-none");
  document.getElementById("mhFeedbackBox").classList.add("d-none");

  // Update active state in list
  var items = document.querySelectorAll(".mh-challenge-item");
  for (var i = 0; i < items.length; i++) {
    if (items[i].getAttribute("data-id") === id) {
      items[i].classList.add("active");
    } else {
      items[i].classList.remove("active");
    }
  }
}

function toggleMistakeHint() {
  var hintBox = document.getElementById("mhHintBox");
  hintBox.classList.toggle("d-none");
}

function resetMistakeCode() {
  var ch = getMistakeChallengeById(selectedMistakeId);
  document.getElementById("mhCodeEditor").value = ch.buggyCode;
  document.getElementById("mhFeedbackBox").classList.add("d-none");
}

function submitMistakeAnswer() {
  var ch = getMistakeChallengeById(selectedMistakeId);
  var userCode = document.getElementById("mhCodeEditor").value;
  var feedback = document.getElementById("mhFeedbackBox");
  var normalizedUser = normalizeCode(userCode);

  var isCorrect = false;
  for (var i = 0; i < ch.acceptedAnswers.length; i++) {
    if (normalizedUser === normalizeCode(ch.acceptedAnswers[i])) {
      isCorrect = true;
      break;
    }
  }

  feedback.classList.remove("d-none", "alert-success", "alert-danger");

  if (isCorrect) {
    var alreadySolved = studentData.solvedMistakes.indexOf(ch.id) !== -1;
    if (!alreadySolved) {
      studentData.solvedMistakes.push(ch.id);
      studentData.points += ch.points;
      addSkillProgress(ch.skillKey, ch.skillBoost);
      addSkillProgress("logic", 6);
      checkAndUnlockAchievements();
      saveStudentData();
      feedback.classList.add("alert-success");
      feedback.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i> <strong>Correct!</strong> You earned <strong>+' + ch.points + ' points</strong> and boosted ' + ch.language + ' &amp; Logical Thinking!';
    } else {
      feedback.classList.add("alert-success");
      feedback.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i> <strong>Correct!</strong> You already earned points for this challenge.';
    }
    renderMistakeChallengeList();
    document.getElementById("mhActiveStatusBadge").className = "badge bg-success";
    document.getElementById("mhActiveStatusBadge").textContent = "Solved";
  } else {
    feedback.classList.add("alert-danger");
    feedback.innerHTML = '<i class="bi bi-x-circle-fill me-1"></i> <strong>Incorrect.</strong> Check the syntax carefully or click <em>Show Hint</em> for a clue.';
  }
}

/* ---------------------------------------------------------
   11. FEATURE 2: SKILL LEVEL TRACKER
   Tracks HTML, CSS, JavaScript & Logical Thinking levels
   --------------------------------------------------------- */
function getSkillLevelLabel(percent) {
  if (percent >= 75) {
    return "Advanced";
  }
  if (percent >= 40) {
    return "Intermediate";
  }
  return "Beginner";
}

function getSkillLevelBadgeClass(levelLabel) {
  if (levelLabel === "Advanced") {
    return "badge bg-purple";
  }
  if (levelLabel === "Intermediate") {
    return "badge bg-info text-dark";
  }
  return "badge bg-secondary";
}

function getOverallSkillAverage() {
  var s = studentData.skills;
  return Math.round((s.html + s.css + s.javascript + s.logic) / 4);
}

function addSkillProgress(skillKey, amount) {
  if (typeof studentData.skills[skillKey] !== "number") {
    return;
  }
  studentData.skills[skillKey] = Math.min(100, studentData.skills[skillKey] + amount);
}

function renderSkillTracker() {
  var cardsContainer = document.getElementById("skillTrackerCards");
  var chartContainer = document.getElementById("skillVisualChart");
  if (!cardsContainer || !chartContainer) {
    return;
  }

  var overallAvg = getOverallSkillAverage();
  var overallLevel = getSkillLevelLabel(overallAvg);

  document.getElementById("stOverallLevel").textContent = overallLevel;
  document.getElementById("stOverallPercentBadge").textContent = overallAvg + "%";
  document.getElementById("stOverallPercentText").textContent = overallAvg + "%";
  document.getElementById("stOverallProgressBar").style.width = overallAvg + "%";

  var skillDefs = [
    { key: "html", name: "HTML", icon: "bi-filetype-html", desc: "Semantic tags, forms, tables & page structure", actionLabel: "Practice HTML", actionView: "view-mistake-hunter", lang: "HTML" },
    { key: "css", name: "CSS", icon: "bi-filetype-css", desc: "Layouts, Flexbox, responsive styling & gradients", actionLabel: "Practice CSS", actionView: "view-mistake-hunter", lang: "CSS" },
    { key: "javascript", name: "JavaScript", icon: "bi-filetype-js", desc: "Variables, loops, functions & DOM interactions", actionLabel: "Practice JS", actionView: "view-mistake-hunter", lang: "JavaScript" },
    { key: "logic", name: "Logical Thinking", icon: "bi-cpu-fill", desc: "Problem solving, debugging & structured planning", actionLabel: "Try Arena Quiz", actionView: "view-compete", lang: null }
  ];

  cardsContainer.innerHTML = "";
  chartContainer.innerHTML = "";

  for (var i = 0; i < skillDefs.length; i++) {
    var def = skillDefs[i];
    var score = studentData.skills[def.key];
    var lvl = getSkillLevelLabel(score);
    var badgeClass = getSkillLevelBadgeClass(lvl);

    // Build Skill Card
    var col = document.createElement("div");
    col.className = "col-md-6";
    col.innerHTML =
      '<div class="glass-card p-4 h-100 hover-lift">' +
      '  <div class="d-flex justify-content-between align-items-center mb-2">' +
      '    <div class="d-flex align-items-center gap-2">' +
      '      <span class="hub-icon hub-icon-purple"><i class="bi ' + def.icon + '"></i></span>' +
      '      <div>' +
      '        <h5 class="fw-bold mb-0">' + def.name + '</h5>' +
      '        <span class="small text-muted-custom">' + def.desc + '</span>' +
      '      </div>' +
      '    </div>' +
      '    <span class="' + badgeClass + '">' + lvl + '</span>' +
      '  </div>' +
      '  <div class="d-flex justify-content-between small mt-3 mb-1">' +
      '    <span>Skill Proficiency</span>' +
      '    <strong class="text-accent">' + score + '%</strong>' +
      '  </div>' +
      '  <div class="progress custom-progress mb-3">' +
      '    <div class="progress-bar gradient-purple-blue" style="width: ' + score + '%;"></div>' +
      '  </div>' +
      '  <div class="d-flex justify-content-between align-items-center">' +
      '    <span class="small text-muted-custom">Next tier: ' + (score < 40 ? "40% (Intermediate)" : score < 75 ? "75% (Advanced)" : "Max Tier Reached!") + '</span>' +
      '    <button type="button" class="btn btn-outline-glass btn-sm" data-view="' + def.actionView + '" data-lang="' + (def.lang || "") + '" onclick="openSkillPractice(this)">' + def.actionLabel + '</button>' +
      '  </div>' +
      '</div>';
    cardsContainer.appendChild(col);

    // Build Visual Progress Chart Row
    var row = document.createElement("div");
    row.className = "skill-chart-row";
    row.innerHTML =
      '<div class="d-flex justify-content-between align-items-center small mb-2">' +
      '  <span class="fw-bold"><i class="bi ' + def.icon + ' text-accent me-1"></i>' + def.name + '</span>' +
      '  <span><span class="' + badgeClass + ' me-2">' + lvl + '</span><strong>' + score + '%</strong></span>' +
      '</div>' +
      '<div class="skill-chart-track">' +
      '  <div class="skill-chart-fill" style="width: ' + Math.max(score, 8) + '%;">' + score + '%</div>' +
      '  <span class="milestone-marker" style="left: 40%;" title="Intermediate (40%)"></span>' +
      '  <span class="milestone-marker" style="left: 75%;" title="Advanced (75%)"></span>' +
      '</div>';
    chartContainer.appendChild(row);
  }
}

function openSkillPractice(btn) {
  var viewId = btn.getAttribute("data-view");
  var lang = btn.getAttribute("data-lang");
  switchDashboardView(viewId);
  if (viewId === "view-mistake-hunter" && lang) {
    filterMistakeChallenges(lang, "all");
  }
}

/* ---------------------------------------------------------
   12. FEATURE 3: MY ACHIEVEMENT PALACE
   Badges, Stars, Trophies & Certificates with Categories
   --------------------------------------------------------- */
var achievementsCatalog = [
  {
    id: "ach-first-bug",
    title: "First Bug Squashed",
    type: "Badge",
    category: "Mistake Hunter",
    icon: "bi-bug-fill",
    description: "Solve your very first Mistake Hunter coding challenge.",
    requirementText: "Solve 1 Mistake Hunter challenge"
  },
  {
    id: "ach-bug-star",
    title: "Code Detective Star",
    type: "Star",
    category: "Mistake Hunter",
    icon: "bi-star-fill",
    description: "Demonstrate sharp debugging eyes across 3 coding challenges.",
    requirementText: "Solve 3 Mistake Hunter challenges"
  },
  {
    id: "ach-syntax-trophy",
    title: "Tri-Language Trophy",
    type: "Trophy",
    category: "Mistake Hunter",
    icon: "bi-trophy-fill",
    description: "Solve at least 1 JavaScript, 1 HTML, and 1 CSS debugging challenge.",
    requirementText: "Solve 1 JS + 1 HTML + 1 CSS challenge"
  },
  {
    id: "ach-rising-star",
    title: "Rising Skill Star",
    type: "Star",
    category: "Skill Mastery",
    icon: "bi-stars",
    description: "Reach Intermediate level (40%+) in any core skill.",
    requirementText: "Reach 40% in any skill"
  },
  {
    id: "ach-fullstack-badge",
    title: "Web Trio Badge",
    type: "Badge",
    category: "Skill Mastery",
    icon: "bi-layers-fill",
    description: "Reach Intermediate level (40%+) in HTML, CSS, and JavaScript.",
    requirementText: "HTML, CSS & JS all at 40%+"
  },
  {
    id: "ach-planner-badge",
    title: "Consistent Planner",
    type: "Badge",
    category: "Study Habits",
    icon: "bi-calendar-check-fill",
    description: "Complete 3 planned tasks in your Smart Study Planner.",
    requirementText: "Complete 3 study tasks"
  },
  {
    id: "ach-arena-star",
    title: "Arena Challenger",
    type: "Star",
    category: "Competition",
    icon: "bi-lightning-charge-fill",
    description: "Complete your first coding quiz in Compete With Friends.",
    requirementText: "Complete 1 Arena quiz"
  },
  {
    id: "ach-points-trophy",
    title: "Century Scorer Trophy",
    type: "Trophy",
    category: "Competition",
    icon: "bi-award-fill",
    description: "Accumulate 100 or more total points across challenges.",
    requirementText: "Earn 100+ total points"
  },
  {
    id: "ach-frontend-cert",
    title: "Frontend Foundations Certificate",
    type: "Certificate",
    category: "Milestone",
    icon: "bi-patch-check-fill",
    description: "Awarded for earning 150+ points and solving at least 3 Mistake Hunter bugs.",
    requirementText: "150+ points & 3 solved bugs"
  },
  {
    id: "ach-grand-trophy",
    title: "Capacity Connect Grand Trophy",
    type: "Trophy",
    category: "Milestone",
    icon: "bi-gem",
    description: "Achieve 60%+ overall skill mastery and unlock 6 or more rewards.",
    requirementText: "60%+ overall skill & 6+ rewards"
  }
];

var activeAchievementFilter = "all";

function hasSolvedLanguage(lang) {
  for (var i = 0; i < studentData.solvedMistakes.length; i++) {
    var ch = getMistakeChallengeById(studentData.solvedMistakes[i]);
    if (ch && ch.language === lang) {
      return true;
    }
  }
  return false;
}

function getCompletedStudyTaskCount() {
  var count = 0;
  for (var i = 0; i < studentData.studyTasks.length; i++) {
    if (studentData.studyTasks[i].completed) {
      count++;
    }
  }
  return count;
}

function isAchievementConditionMet(achId) {
  var s = studentData.skills;
  var completedTasks = getCompletedStudyTaskCount();

  if (achId === "ach-first-bug") {
    return studentData.solvedMistakes.length >= 1;
  }
  if (achId === "ach-bug-star") {
    return studentData.solvedMistakes.length >= 3;
  }
  if (achId === "ach-syntax-trophy") {
    return hasSolvedLanguage("JavaScript") && hasSolvedLanguage("HTML") && hasSolvedLanguage("CSS");
  }
  if (achId === "ach-rising-star") {
    return s.html >= 40 || s.css >= 40 || s.javascript >= 40 || s.logic >= 40;
  }
  if (achId === "ach-fullstack-badge") {
    return s.html >= 40 && s.css >= 40 && s.javascript >= 40;
  }
  if (achId === "ach-planner-badge") {
    return completedTasks >= 3;
  }
  if (achId === "ach-arena-star") {
    return studentData.completedArena.length >= 1;
  }
  if (achId === "ach-points-trophy") {
    return studentData.points >= 100;
  }
  if (achId === "ach-frontend-cert") {
    return studentData.points >= 150 && studentData.solvedMistakes.length >= 3;
  }
  if (achId === "ach-grand-trophy") {
    return getOverallSkillAverage() >= 60 && studentData.unlockedAchievements.length >= 6;
  }
  return false;
}

function checkAndUnlockAchievements() {
  var newlyUnlocked = [];
  for (var i = 0; i < achievementsCatalog.length; i++) {
    var ach = achievementsCatalog[i];
    if (studentData.unlockedAchievements.indexOf(ach.id) === -1 && isAchievementConditionMet(ach.id)) {
      studentData.unlockedAchievements.push(ach.id);
      newlyUnlocked.push(ach.title);
    }
  }

  if (newlyUnlocked.length > 0) {
    showGlobalToast("Achievement Unlocked: " + newlyUnlocked.join(", ") + "!");
  }
}

function filterAchievements(type) {
  activeAchievementFilter = type;
  var btns = document.querySelectorAll(".ach-filter-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].className = btns[i].getAttribute("data-type") === type
      ? "btn btn-sm btn-primary-glow ach-filter-btn"
      : "btn btn-sm btn-outline-glass ach-filter-btn";
  }
  renderAchievementPalace();
}

function renderAchievementPalace() {
  var grid = document.getElementById("achievementGrid");
  if (!grid) {
    return;
  }

  var totalCompleted = studentData.solvedMistakes.length + studentData.completedArena.length;
  var unlockedCount = studentData.unlockedAchievements.length;

  document.getElementById("palaceTotalPoints").textContent = studentData.points;
  document.getElementById("palaceCompletedCount").textContent = totalCompleted;
  document.getElementById("palaceUnlockedCount").textContent = unlockedCount + " / " + achievementsCatalog.length;

  var rankTitle = "Bronze Explorer";
  if (unlockedCount >= 7) {
    rankTitle = "Platinum Master";
  } else if (unlockedCount >= 4) {
    rankTitle = "Gold Achiever";
  } else if (unlockedCount >= 2) {
    rankTitle = "Silver Builder";
  }
  document.getElementById("palaceRankTitle").textContent = rankTitle;

  grid.innerHTML = "";

  for (var i = 0; i < achievementsCatalog.length; i++) {
    var ach = achievementsCatalog[i];
    if (activeAchievementFilter !== "all" && ach.type !== activeAchievementFilter) {
      continue;
    }

    var isUnlocked = studentData.unlockedAchievements.indexOf(ach.id) !== -1;
    var col = document.createElement("div");
    col.className = "col-sm-6 col-lg-4";

    var actionHtml = "";
    if (isUnlocked && ach.type === "Certificate") {
      actionHtml = '<button type="button" class="btn btn-primary-glow btn-sm mt-2 w-100" onclick="openCertificateModal(\'' + ach.id + '\')"><i class="bi bi-eye me-1"></i>View Certificate</button>';
    } else if (isUnlocked) {
      actionHtml = '<span class="badge bg-success mt-2"><i class="bi bi-unlock-fill me-1"></i>Unlocked!</span>';
    } else {
      actionHtml = '<span class="badge bg-secondary mt-2"><i class="bi bi-lock-fill me-1"></i>Locked &bull; ' + ach.requirementText + '</span>';
    }

    col.innerHTML =
      '<div class="trophy-card p-4 h-100 text-center d-flex flex-column ' + (isUnlocked ? "unlocked" : "locked") + '">' +
      '  <div class="d-flex justify-content-between align-items-center mb-3">' +
      '    <span class="badge bg-primary-subtle text-primary-emphasis">' + ach.type + '</span>' +
      '    <span class="small text-muted-custom">' + ach.category + '</span>' +
      '  </div>' +
      '  <div class="trophy-pedestal-icon mb-3">' +
      '    <i class="bi ' + (isUnlocked ? ach.icon : "bi-lock-fill") + '"></i>' +
      '  </div>' +
      '  <h6 class="fw-bold mb-1">' + ach.title + '</h6>' +
      '  <p class="small text-muted-custom mb-3">' + ach.description + '</p>' +
      '  <div class="mt-auto">' + actionHtml + '</div>' +
      '</div>';

    grid.appendChild(col);
  }
}

function openCertificateModal(achId) {
  var ach = null;
  for (var i = 0; i < achievementsCatalog.length; i++) {
    if (achievementsCatalog[i].id === achId) {
      ach = achievementsCatalog[i];
      break;
    }
  }
  if (!ach) {
    return;
  }

  document.getElementById("certTitle").textContent = ach.title;
  document.getElementById("certRecipient").textContent = studentData.displayName;
  document.getElementById("certDescription").textContent = ach.description;
  document.getElementById("certDate").textContent = "Issued: " + getTodayDateString();

  var modalEl = document.getElementById("certificateModal");
  var modal = new bootstrap.Modal(modalEl);
  modal.show();
}

/* ---------------------------------------------------------
   13. FEATURE 4: SMART STUDY PLANNER
   Add/complete study tasks, save in localStorage & give smart tips
   --------------------------------------------------------- */
var activeStudyFilter = "all";

function addStudyTask(event) {
  event.preventDefault();
  var subject = document.getElementById("spSubject").value;
  var topicInput = document.getElementById("spTopic");
  var topic = topicInput.value.trim();
  var date = document.getElementById("spDate").value;
  var frequency = document.getElementById("spFrequency").value;
  var priority = document.getElementById("spPriority").value;

  if (!topic || !date) {
    return;
  }

  var newTask = {
    id: "task-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    subject: subject,
    topic: topic,
    date: date,
    frequency: frequency,
    priority: priority,
    completed: false,
    rewarded: false
  };

  studentData.studyTasks.unshift(newTask);
  saveStudentData();
  topicInput.value = "";
  renderStudyPlanner();
}

function toggleStudyTask(taskId) {
  for (var i = 0; i < studentData.studyTasks.length; i++) {
    var task = studentData.studyTasks[i];
    if (task.id === taskId) {
      task.completed = !task.completed;
      if (task.completed && !task.rewarded) {
        task.rewarded = true;
        studentData.points += 10;
        var mapKey = "logic";
        if (task.subject === "HTML") mapKey = "html";
        else if (task.subject === "CSS") mapKey = "css";
        else if (task.subject === "JavaScript") mapKey = "javascript";
        addSkillProgress(mapKey, 5);
        addSkillProgress("logic", 4);
        checkAndUnlockAchievements();
      }
      break;
    }
  }
  saveStudentData();
  renderStudyPlanner();
}

function deleteStudyTask(taskId) {
  var updated = [];
  for (var i = 0; i < studentData.studyTasks.length; i++) {
    if (studentData.studyTasks[i].id !== taskId) {
      updated.push(studentData.studyTasks[i]);
    }
  }
  studentData.studyTasks = updated;
  saveStudentData();
  renderStudyPlanner();
}

function filterStudyTasks(filterType) {
  activeStudyFilter = filterType;
  var btns = document.querySelectorAll(".sp-filter-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].className = btns[i].getAttribute("data-filter") === filterType
      ? "btn btn-sm btn-primary-glow sp-filter-btn"
      : "btn btn-sm btn-outline-glass sp-filter-btn";
  }
  renderStudyPlanner();
}

function getPriorityBadgeClass(priority) {
  if (priority === "High") return "badge bg-danger";
  if (priority === "Medium") return "badge bg-warning text-dark";
  return "badge bg-info text-dark";
}

function renderStudyPlanner() {
  var listEl = document.getElementById("studyTaskList");
  if (!listEl) {
    return;
  }

  var dateInput = document.getElementById("spDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = getTodayDateString();
  }

  var total = studentData.studyTasks.length;
  var completedCount = getCompletedStudyTaskCount();
  var pendingCount = total - completedCount;

  document.getElementById("spTotalCount").textContent = total;
  document.getElementById("spPendingCount").textContent = pendingCount;
  document.getElementById("spDoneCount").textContent = completedCount;

  listEl.innerHTML = "";
  var shownCount = 0;

  for (var i = 0; i < studentData.studyTasks.length; i++) {
    var task = studentData.studyTasks[i];
    if (activeStudyFilter === "Daily" && task.frequency !== "Daily") continue;
    if (activeStudyFilter === "Weekly" && task.frequency !== "Weekly") continue;
    if (activeStudyFilter === "pending" && task.completed) continue;
    if (activeStudyFilter === "completed" && !task.completed) continue;

    shownCount++;
    var item = document.createElement("div");
    item.className = "study-task-item d-flex align-items-start justify-content-between gap-3" + (task.completed ? " task-completed" : "");

    item.innerHTML =
      '<div class="d-flex align-items-start gap-2 flex-grow-1">' +
      '  <input class="form-check-input mt-1" type="checkbox" ' + (task.completed ? "checked" : "") + ' onchange="toggleStudyTask(\'' + task.id + '\')">' +
      '  <div>' +
      '    <div class="fw-semibold task-topic-text">' + escapeHtml(task.topic) + '</div>' +
      '    <div class="d-flex flex-wrap gap-1 mt-1 small">' +
      '      <span class="badge bg-primary-subtle text-primary-emphasis">' + escapeHtml(task.subject) + '</span>' +
      '      <span class="badge bg-secondary">' + escapeHtml(task.frequency) + '</span>' +
      '      <span class="' + getPriorityBadgeClass(task.priority) + '">' + escapeHtml(task.priority) + '</span>' +
      '      <span class="text-muted-custom ms-1"><i class="bi bi-calendar3 me-1"></i>' + escapeHtml(task.date) + '</span>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<button type="button" class="btn btn-icon btn-sm flex-shrink-0" onclick="deleteStudyTask(\'' + task.id + '\')" title="Delete Task">' +
      '  <i class="bi bi-trash"></i>' +
      '</button>';

    listEl.appendChild(item);
  }

  if (shownCount === 0) {
    listEl.innerHTML = '<div class="p-3 text-center small text-muted-custom">No study tasks found in this view. Add a new topic on the left!</div>';
  }

  renderStudyRecommendations();
}

function renderStudyRecommendations() {
  var recBox = document.getElementById("studyRecommendationsList");
  if (!recBox) {
    return;
  }

  var recs = [];
  var skills = studentData.skills;

  // 1. Find weakest skill
  var skillEntries = [
    { key: "html", label: "HTML", val: skills.html },
    { key: "css", label: "CSS", val: skills.css },
    { key: "javascript", label: "JavaScript", val: skills.javascript },
    { key: "logic", label: "Logical Thinking", val: skills.logic }
  ];
  skillEntries.sort(function (a, b) { return a.val - b.val; });
  var weakest = skillEntries[0];

  recs.push({
    icon: "bi-graph-up",
    text: "Focus on <strong>" + weakest.label + "</strong> (" + weakest.val + "% — " + getSkillLevelLabel(weakest.val) + "). Solve a challenge in Mistake Hunter to boost it!"
  });

  // 2. Check incomplete high priority tasks
  var highPending = 0;
  var totalPending = 0;
  for (var i = 0; i < studentData.studyTasks.length; i++) {
    if (!studentData.studyTasks[i].completed) {
      totalPending++;
      if (studentData.studyTasks[i].priority === "High") {
        highPending++;
      }
    }
  }

  if (highPending > 0) {
    recs.push({
      icon: "bi-exclamation-circle",
      text: "You have <strong>" + highPending + " High-Priority</strong> pending task(s). Finish those first to earn +10 pts each!"
    });
  } else if (totalPending > 0) {
    recs.push({
      icon: "bi-check2-circle",
      text: "You have " + totalPending + " pending study task(s). Check off 3 tasks total to unlock the <strong>Consistent Planner</strong> badge."
    });
  } else {
    recs.push({
      icon: "bi-emoji-smile",
      text: "All current study tasks are completed! Try a Weekly challenge in <strong>Compete Arena</strong> or add a new topic."
    });
  }

  recBox.innerHTML = "";
  for (var j = 0; j < recs.length; j++) {
    var card = document.createElement("div");
    card.className = "p-3 rounded role-mini-card small";
    card.innerHTML = '<i class="bi ' + recs[j].icon + ' text-accent me-2"></i>' + recs[j].text;
    recBox.appendChild(card);
  }
}

/* ---------------------------------------------------------
   14. FEATURE 5: COMPETE WITH FRIENDS (ARENA & LEADERBOARD)
   Daily & weekly quizzes, points, ranks & sample peer leaderboard
   --------------------------------------------------------- */
var arenaChallenges = [
  {
    id: "arena-d1",
    title: "HTML Semantic Quiz",
    schedule: "Daily",
    difficulty: "Beginner",
    points: 25,
    skillKey: "html",
    question: "Which HTML element is best used to represent the main navigation links of a page?",
    code: "",
    options: ["<div class='links'>", "<nav>", "<section>", "<aside>"],
    correctIndex: 1,
    explanation: "<nav> is the semantic HTML5 tag designed specifically for major navigation links."
  },
  {
    id: "arena-d2",
    title: "CSS Box Model Sprint",
    schedule: "Daily",
    difficulty: "Intermediate",
    points: 40,
    skillKey: "css",
    question: "What does `box-sizing: border-box;` do in CSS?",
    code: ".card {\n  width: 300px;\n  padding: 20px;\n  box-sizing: border-box;\n}",
    options: [
      "Excludes padding and border from width",
      "Includes padding and border inside the 300px width",
      "Centers the card automatically",
      "Doubles the border thickness"
    ],
    correctIndex: 1,
    explanation: "With border-box, padding and border stay inside the specified width and height."
  },
  {
    id: "arena-d3",
    title: "JavaScript Output Puzzle",
    schedule: "Daily",
    difficulty: "Advanced",
    points: 60,
    skillKey: "javascript",
    question: "What will this JavaScript snippet log to the console?",
    code: "let nums = [2, 4, 6];\nlet out = nums.map(n => n / 2);\nconsole.log(out[1]);",
    options: ["1", "2", "3", "4"],
    correctIndex: 1,
    explanation: "nums.map(n => n / 2) produces [1, 2, 3], so out[1] is 2."
  },
  {
    id: "arena-w1",
    title: "Weekly Logic Warmup",
    schedule: "Weekly",
    difficulty: "Beginner",
    points: 30,
    skillKey: "logic",
    question: "Which comparison operator checks BOTH value and data type in JavaScript?",
    code: "",
    options: ["=", "==", "===", "!="],
    correctIndex: 2,
    explanation: "Strict equality (===) checks both value and type without automatic type conversion."
  },
  {
    id: "arena-w2",
    title: "Weekly Responsive Grid Quiz",
    schedule: "Weekly",
    difficulty: "Intermediate",
    points: 45,
    skillKey: "css",
    question: "In Bootstrap 5, which class creates 2 equal columns per row on medium screens and larger?",
    code: "",
    options: ["col-2", "col-md-6", "col-sm-12", "row-cols-6"],
    correctIndex: 1,
    explanation: "Bootstrap uses a 12-column grid, so col-md-6 takes 6 of 12 columns (50% width = 2 columns)."
  },
  {
    id: "arena-w3",
    title: "Weekly DOM & Storage Boss",
    schedule: "Weekly",
    difficulty: "Advanced",
    points: 65,
    skillKey: "javascript",
    question: "Before saving a JavaScript array into localStorage, which method converts it into a string?",
    code: "",
    options: ["JSON.parse()", "JSON.stringify()", "Array.toText()", "localStorage.encode()"],
    correctIndex: 1,
    explanation: "localStorage only stores strings, so JSON.stringify() converts objects/arrays to JSON text."
  }
];

var sampleFriends = [
  { name: "Aarav Sharma", points: 210, completed: 9 },
  { name: "Priya Nair", points: 165, completed: 7 },
  { name: "Rohan Verma", points: 120, completed: 5 },
  { name: "Sneha Patel", points: 85, completed: 4 },
  { name: "Kabir Mehta", points: 55, completed: 2 },
  { name: "Ananya Rao", points: 30, completed: 1 }
];

var activeArenaSchedule = "all";
var activeQuizChallengeId = null;

function getCombinedLeaderboard() {
  var userCompleted = studentData.solvedMistakes.length + studentData.completedArena.length;
  var board = [];
  for (var i = 0; i < sampleFriends.length; i++) {
    board.push({
      name: sampleFriends[i].name,
      points: sampleFriends[i].points,
      completed: sampleFriends[i].completed,
      isUser: false
    });
  }
  board.push({
    name: studentData.displayName,
    points: studentData.points,
    completed: userCompleted,
    isUser: true
  });

  board.sort(function (a, b) {
    if (b.points !== a.points) {
      return b.points - a.points;
    }
    return a.isUser ? -1 : 1;
  });

  return board;
}

function getUserLeaderboardRank() {
  var board = getCombinedLeaderboard();
  for (var i = 0; i < board.length; i++) {
    if (board[i].isUser) {
      return i + 1;
    }
  }
  return board.length;
}

function updateStudentDisplayName() {
  var input = document.getElementById("studentDisplayName");
  var name = input.value.trim();
  if (!name) {
    return;
  }
  studentData.displayName = name;
  saveStudentData();
  renderCompeteArena();
}

function filterArenaChallenges(schedule) {
  activeArenaSchedule = schedule;
  var btns = document.querySelectorAll(".arena-filter-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].className = btns[i].getAttribute("data-schedule") === schedule
      ? "btn btn-sm btn-primary-glow arena-filter-btn"
      : "btn btn-sm btn-outline-glass arena-filter-btn";
  }
  renderCompeteArena();
}

function renderCompeteArena() {
  var listEl = document.getElementById("arenaChallengeList");
  if (!listEl) {
    return;
  }

  document.getElementById("studentDisplayName").value = studentData.displayName;
  document.getElementById("arenaUserRank").textContent = "#" + getUserLeaderboardRank();
  document.getElementById("arenaUserPoints").textContent = studentData.points + " pts";
  document.getElementById("arenaCompletedCount").textContent = studentData.completedArena.length + "/" + arenaChallenges.length;

  listEl.innerHTML = "";
  for (var i = 0; i < arenaChallenges.length; i++) {
    var ch = arenaChallenges[i];
    if (activeArenaSchedule !== "all" && ch.schedule !== activeArenaSchedule) {
      continue;
    }

    var isDone = studentData.completedArena.indexOf(ch.id) !== -1;
    var card = document.createElement("div");
    card.className = "arena-challenge-card d-flex flex-wrap justify-content-between align-items-center gap-2";

    card.innerHTML =
      '<div>' +
      '  <div class="d-flex flex-wrap align-items-center gap-1 mb-1">' +
      '    <span class="badge bg-purple">' + ch.schedule + '</span>' +
      '    <span class="badge bg-secondary">' + ch.difficulty + '</span>' +
      '    <span class="badge ' + (isDone ? "bg-success" : "bg-warning text-dark") + '">' + (isDone ? "Completed" : "Pending") + '</span>' +
      '  </div>' +
      '  <div class="fw-bold">' + ch.title + '</div>' +
      '  <div class="small text-accent fw-semibold">Reward: +' + ch.points + ' pts</div>' +
      '</div>' +
      '<button type="button" class="btn ' + (isDone ? "btn-outline-glass" : "btn-primary-glow") + ' btn-sm" onclick="openArenaQuiz(\'' + ch.id + '\')">' +
      (isDone ? "Review Quiz" : "Attempt Challenge") +
      '</button>';

    listEl.appendChild(card);
  }

  renderLeaderboard();
}

function openArenaQuiz(challengeId) {
  activeQuizChallengeId = challengeId;
  var ch = null;
  for (var i = 0; i < arenaChallenges.length; i++) {
    if (arenaChallenges[i].id === challengeId) {
      ch = arenaChallenges[i];
      break;
    }
  }
  if (!ch) {
    return;
  }

  var panel = document.getElementById("arenaQuizPanel");
  panel.classList.remove("d-none");

  document.getElementById("quizMetaBadge").textContent = ch.schedule + " \u2022 " + ch.difficulty;
  document.getElementById("quizPointsBadge").textContent = "+" + ch.points + " pts";
  document.getElementById("quizQuestionTitle").textContent = ch.question;

  var codeBox = document.getElementById("quizCodeSnippet");
  if (ch.code) {
    codeBox.textContent = ch.code;
    codeBox.classList.remove("d-none");
  } else {
    codeBox.classList.add("d-none");
  }

  var optionsList = document.getElementById("quizOptionsList");
  optionsList.innerHTML = "";
  for (var o = 0; o < ch.options.length; o++) {
    var optBtn = document.createElement("button");
    optBtn.type = "button";
    optBtn.className = "quiz-option-btn";
    optBtn.textContent = String.fromCharCode(65 + o) + ") " + ch.options[o];
    optBtn.setAttribute("data-index", o);
    optBtn.onclick = function () {
      submitArenaQuiz(ch.id, parseInt(this.getAttribute("data-index"), 10));
    };
    optionsList.appendChild(optBtn);
  }

  var feedback = document.getElementById("quizFeedbackBox");
  feedback.classList.add("d-none");
}

function submitArenaQuiz(challengeId, chosenIndex) {
  var ch = null;
  for (var i = 0; i < arenaChallenges.length; i++) {
    if (arenaChallenges[i].id === challengeId) {
      ch = arenaChallenges[i];
      break;
    }
  }
  if (!ch) {
    return;
  }

  var feedback = document.getElementById("quizFeedbackBox");
  feedback.classList.remove("d-none", "alert-success", "alert-danger");

  if (chosenIndex === ch.correctIndex) {
    var alreadyDone = studentData.completedArena.indexOf(ch.id) !== -1;
    if (!alreadyDone) {
      studentData.completedArena.push(ch.id);
      studentData.points += ch.points;
      addSkillProgress(ch.skillKey, 10);
      addSkillProgress("logic", 8);
      checkAndUnlockAchievements();
      saveStudentData();
      feedback.classList.add("alert-success");
      feedback.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i> <strong>Great job!</strong> +' + ch.points + ' pts added. ' + ch.explanation;
    } else {
      feedback.classList.add("alert-success");
      feedback.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i> <strong>Correct!</strong> ' + ch.explanation;
    }
    renderCompeteArena();
  } else {
    feedback.classList.add("alert-danger");
    feedback.innerHTML = '<i class="bi bi-x-circle-fill me-1"></i> <strong>Not quite!</strong> Try another option.';
  }
}

function renderLeaderboard() {
  var boardEl = document.getElementById("arenaLeaderboardList");
  if (!boardEl) {
    return;
  }

  var board = getCombinedLeaderboard();
  boardEl.innerHTML = "";

  for (var i = 0; i < board.length; i++) {
    var entry = board[i];
    var rank = i + 1;
    var rankClass = rank <= 3 ? " rank-" + rank : "";

    var row = document.createElement("div");
    row.className = "leaderboard-row d-flex align-items-center justify-content-between gap-2" + (entry.isUser ? " is-user" : "");
    row.innerHTML =
      '<div class="d-flex align-items-center gap-2">' +
      '  <span class="rank-pill' + rankClass + '">' + rank + '</span>' +
      '  <div>' +
      '    <div class="fw-bold small">' + escapeHtml(entry.name) + (entry.isUser ? ' <span class="badge bg-purple ms-1">You</span>' : '') + '</div>' +
      '    <div class="small text-muted-custom">' + entry.completed + ' challenges done</div>' +
      '  </div>' +
      '</div>' +
      '<div class="fw-bold text-accent">' + entry.points + ' pts</div>';

    boardEl.appendChild(row);
  }
}

/* ---------------------------------------------------------
   15. INITIALIZE APPLICATION ON PAGE LOAD
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  loadStudentData();
  renderDashboardChart("proficiency");
  loadSkillDetails("ai");
  refreshAllLearningViews();

  var searchInput = document.getElementById("competencySearch");
  searchInput.addEventListener("input", handleSearch);

  // Close search dropdown when clicking outside
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".search-box")) {
      document.getElementById("searchResults").classList.add("d-none");
    }
  });
});
