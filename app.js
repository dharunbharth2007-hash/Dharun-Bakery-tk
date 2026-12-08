(() => {
  "use strict";

  const STORAGE_KEY = "alderbrook_enrollments_v1";
  const DRAFT_KEY = "alderbrook_enrollment_draft_v1";

  const PROGRAMS = [
    {
      id: "cs-bs",
      name: "B.S. in Computer Science",
      level: "Undergraduate",
      department: "School of Engineering & Computing",
      duration: "4 Years (8 Semesters)",
      tuition: "$18,400 / semester",
      credits: "124 Credits",
      description: "Foundations in algorithms, distributed systems, software engineering, and applied machine intelligence."
    },
    {
      id: "ds-ms",
      name: "M.S. in Data Science & AI",
      level: "Graduate",
      department: "School of Engineering & Computing",
      duration: "2 Years (4 Semesters)",
      tuition: "$21,200 / semester",
      credits: "36 Credits",
      description: "Statistical learning, large-scale data pipelines, natural language systems, and ethical AI deployment."
    },
    {
      id: "bba-bs",
      name: "B.S. in Business & Analytics",
      level: "Undergraduate",
      department: "Alderbrook School of Management",
      duration: "4 Years (8 Semesters)",
      tuition: "$17,100 / semester",
      credits: "120 Credits",
      description: "Corporate finance, quantitative strategy, operations management, and sustainable entrepreneurship."
    },
    {
      id: "bio-bs",
      name: "B.S. in Biomedical Sciences",
      level: "Undergraduate",
      department: "College of Life Sciences",
      duration: "4 Years (8 Semesters)",
      tuition: "$18,900 / semester",
      credits: "126 Credits",
      description: "Cellular biology, genomics, clinical research methodology, and pre-health preparation."
    },
    {
      id: "arch-barch",
      name: "B.Arch. in Sustainable Architecture",
      level: "Undergraduate",
      department: "School of Design & Built Environment",
      duration: "5 Years (10 Semesters)",
      tuition: "$19,200 / semester",
      credits: "152 Credits",
      description: "Studio-intensive architectural design focused on resilient cities, timber engineering, and passive climate systems."
    },
    {
      id: "mech-bs",
      name: "B.S. in Mechanical & Robotics Engineering",
      level: "Undergraduate",
      department: "School of Engineering & Computing",
      duration: "4 Years (8 Semesters)",
      tuition: "$18,800 / semester",
      credits: "128 Credits",
      description: "Thermodynamics, mechatronics, autonomous robotics, and precision manufacturing."
    },
    {
      id: "econ-mpp",
      name: "M.P.P. in Economics & Public Policy",
      level: "Graduate",
      department: "School of Civic & Economic Affairs",
      duration: "2 Years (4 Semesters)",
      tuition: "$19,600 / semester",
      credits: "42 Credits",
      description: "Econometric policy evaluation, urban governance, energy transition economics, and fiscal strategy."
    },
    {
      id: "mba-ms",
      name: "M.B.A. in Technology Leadership",
      level: "Graduate",
      department: "Alderbrook School of Management",
      duration: "2 Years (4 Semesters)",
      tuition: "$22,500 / semester",
      credits: "48 Credits",
      description: "Product leadership, venture finance, organizational scaling, and global supply strategy."
    }
  ];

  const SEED_APPLICATIONS = [
    {
      id: "AU-2027-1042",
      submittedAt: "2026-12-01T14:22:00.000Z",
      status: "Admitted",
      reviewerNotes: "Strong STEM coursework and robotics leadership. Merit scholarship tier B recommended.",
      personal: {
        firstName: "Maya",
        lastName: "Lin",
        preferredName: "Maya",
        dob: "2008-05-14",
        email: "maya.lin@example.edu",
        phone: "+1 (555) 234-8910",
        residency: "Domestic",
        address: "412 Cedar Ridge Ave, Portland, OR 97205",
        emergencyName: "David Lin",
        emergencyPhone: "+1 (555) 234-8900"
      },
      academic: {
        previousSchool: "Lincoln High School",
        graduationYear: "2026",
        gpaValue: "3.92",
        gpaScale: "4.0",
        testType: "SAT",
        testScore: "1490",
        honors: "National Merit Commended Scholar, First Robotics Team Lead"
      },
      program: {
        term: "Fall 2027",
        degreeLevel: "Undergraduate",
        programId: "cs-bs",
        programName: "B.S. in Computer Science",
        studyMode: "Full-time On-Campus",
        minor: "Applied Mathematics",
        financialAid: true,
        housing: "On-Campus Residence Hall",
        statement: "I want to explore distributed systems and ethical machine learning at Alderbrook's Systems Lab while mentoring incoming first-year students."
      },
      documents: [
        { label: "Official Academic Transcript", fileName: "maya_lin_transcript.pdf", sizeKb: 420 },
        { label: "Government-Issued Photo ID", fileName: "state_id_scan.pdf", sizeKb: 215 }
      ],
      signature: "Maya Lin",
      seatConfirmed: false
    },
    {
      id: "AU-2027-1089",
      submittedAt: "2026-12-04T09:15:00.000Z",
      status: "Under Review",
      reviewerNotes: "Awaiting faculty committee review for portfolio evaluation.",
      personal: {
        firstName: "Mateo",
        lastName: "Alvarez",
        preferredName: "",
        dob: "2007-11-02",
        email: "m.alvarez@example.org",
        phone: "+1 (555) 891-3342",
        residency: "International",
        address: "780 Harbor View Blvd, San Diego, CA 92101",
        emergencyName: "Elena Alvarez",
        emergencyPhone: "+1 (555) 891-3300"
      },
      academic: {
        previousSchool: "Pacific Preparatory Academy",
        graduationYear: "2026",
        gpaValue: "9.4",
        gpaScale: "10.0",
        testType: "ACT",
        testScore: "32",
        honors: "Regional Architecture Design Finalist"
      },
      program: {
        term: "Fall 2027",
        degreeLevel: "Undergraduate",
        programId: "arch-barch",
        programName: "B.Arch. in Sustainable Architecture",
        studyMode: "Full-time On-Campus",
        minor: "Urban Studies",
        financialAid: false,
        housing: "Off-Campus / Commuter",
        statement: "My goal is to design low-carbon civic housing that adapts to coastal climate resilience."
      },
      documents: [
        { label: "Official Academic Transcript", fileName: "alvarez_academic_record.pdf", sizeKb: 510 },
        { label: "Government-Issued Photo ID", fileName: "passport_bio_page.pdf", sizeKb: 310 }
      ],
      signature: "Mateo Alvarez",
      seatConfirmed: false
    },
    {
      id: "AU-2027-1105",
      submittedAt: "2026-12-06T18:40:00.000Z",
      status: "Enrolled",
      reviewerNotes: "Deposit received and orientation packet scheduled.",
      personal: {
        firstName: "Priya",
        lastName: "Nair",
        preferredName: "Priya",
        dob: "2003-08-21",
        email: "priya.nair@example.com",
        phone: "+1 (555) 602-7741",
        residency: "Domestic",
        address: "195 Oakwood Terrace, Austin, TX 78704",
        emergencyName: "Ramesh Nair",
        emergencyPhone: "+1 (555) 602-7700"
      },
      academic: {
        previousSchool: "University of Texas at Dallas",
        graduationYear: "2025",
        gpaValue: "3.85",
        gpaScale: "4.0",
        testType: "GRE",
        testScore: "324",
        honors: "Summa Cum Laude Nominee, Data Analytics Capstone Award"
      },
      program: {
        term: "Spring 2027",
        degreeLevel: "Graduate",
        programId: "ds-ms",
        programName: "M.S. in Data Science & AI",
        studyMode: "Hybrid",
        minor: "None",
        financialAid: true,
        housing: "Off-Campus / Commuter",
        statement: "After two years in healthcare analytics, I aim to specialize in interpretable clinical forecasting models."
      },
      documents: [
        { label: "Official Academic Transcript", fileName: "priya_nair_ug_transcript.pdf", sizeKb: 640 },
        { label: "Government-Issued Photo ID", fileName: "tx_driver_license.pdf", sizeKb: 195 }
      ],
      signature: "Priya Nair",
      seatConfirmed: true
    }
  ];

  // ---------- Utilities ----------
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  function statusClass(status) {
    return "status-" + String(status || "Submitted").replace(/\s+/g, "");
  }

  function generateRefId(existingIds) {
    let candidate = "";
    let attempts = 0;
    do {
      const num = Math.floor(1200 + Math.random() * 8799);
      candidate = `AU-2027-${num}`;
      attempts++;
    } while (existingIds.includes(candidate) && attempts < 50);
    return candidate;
  }

  // ---------- Storage Layer (API with localStorage fallback) ----------
  const Store = {
    useApi: false,
    cache: [],

    async init() {
      if (window.location.protocol.startsWith("http")) {
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 1400);
          const res = await fetch("/api/health", { signal: ctrl.signal });
          clearTimeout(timer);
          if (res.ok) {
            this.useApi = true;
          }
        } catch {
          this.useApi = false;
        }
      }

      this.updateStorageBadge();
      await this.loadAll();
    },

    updateStorageBadge() {
      const badge = document.getElementById("storageModeBadge");
      const text = document.getElementById("storageModeText");
      if (!badge || !text) return;
      if (this.useApi) {
        badge.classList.remove("is-local");
        text.textContent = "Connected: Local Server API (data/enrollments.json)";
      } else {
        badge.classList.add("is-local");
        text.textContent = "Offline Mode: Browser localStorage";
      }
    },

    async loadAll() {
      if (this.useApi) {
        try {
          const res = await fetch("/api/enrollments");
          if (res.ok) {
            const data = await res.json();
            this.cache = Array.isArray(data) ? data : [];
            return this.cache;
          }
        } catch {
          this.useApi = false;
          this.updateStorageBadge();
        }
      }

      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        this.cache = structuredClone(SEED_APPLICATIONS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cache));
      } else {
        try {
          this.cache = JSON.parse(raw);
        } catch {
          this.cache = structuredClone(SEED_APPLICATIONS);
        }
      }
      return this.cache;
    },

    async create(record) {
      if (this.useApi) {
        const res = await fetch("/api/enrollments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        });
        if (!res.ok) {
          throw new Error("Server rejected enrollment submission.");
        }
        const saved = await res.json();
        this.cache.unshift(saved);
        return saved;
      }

      const existingIds = this.cache.map((r) => r.id);
      const saved = {
        ...record,
        id: record.id || generateRefId(existingIds),
        submittedAt: record.submittedAt || new Date().toISOString(),
        status: record.status || "Submitted",
        reviewerNotes: record.reviewerNotes || "Application received. Pending initial document verification.",
        seatConfirmed: false
      };
      this.cache.unshift(saved);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cache));
      return saved;
    },

    async update(id, patch) {
      if (this.useApi) {
        const res = await fetch(`/api/enrollments/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch)
        });
        if (!res.ok) {
          throw new Error("Failed to update record on server.");
        }
        const updated = await res.json();
        this.cache = this.cache.map((item) => (item.id === id ? updated : item));
        return updated;
      }

      let updated = null;
      this.cache = this.cache.map((item) => {
        if (item.id === id) {
          updated = { ...item, ...patch };
          return updated;
        }
        return item;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cache));
      return updated;
    }
  };

  // ---------- Application State ----------
  let currentStep = 1;
  let lastSubmittedRecord = null;
  let activeReviewId = null;
  let catalogLevel = "All";
  let attachedDocs = {
    transcript: null,
    id: null,
    rec: null
  };

  // ---------- Navigation ----------
  function switchView(viewName) {
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("is-active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("is-active");

    document.querySelectorAll(".main-nav .nav-link").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === viewName);
    });

    if (viewName === "reviewer") {
      renderReviewerDashboard();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initNavigation() {
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });
    document.querySelector(".brand")?.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("overview");
    });
  }

  // ---------- Program Catalog ----------
  function renderPrograms() {
    const grid = document.getElementById("programsGrid");
    const query = (document.getElementById("programSearch")?.value || "").trim().toLowerCase();

    const filtered = PROGRAMS.filter((p) => {
      const levelOk = catalogLevel === "All" || p.level === catalogLevel;
      const textOk =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.department.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      return levelOk && textOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card empty-state field-span-3"><h3>No matching programs</h3><p>Try clearing your search or switching degree level filters.</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="program-card">
        <div>
          <div class="program-meta">
            <span class="program-dept">${escapeHtml(p.department)}</span>
            <span class="badge ${p.level === "Graduate" ? "badge-gold" : "badge-success"}">${escapeHtml(p.level)}</span>
          </div>
          <h3>${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <div class="program-specs">
            <div><span>Duration</span><strong>${escapeHtml(p.duration)}</strong></div>
            <div><span>Tuition</span><strong>${escapeHtml(p.tuition)}</strong></div>
            <div><span>Requirement</span><strong>${escapeHtml(p.credits)}</strong></div>
            <div><span>Intake</span><strong>Spring &amp; Fall 2027</strong></div>
          </div>
        </div>
        <button type="button" class="btn btn-primary btn-full apply-program-btn" data-program-id="${escapeHtml(p.id)}">
          Apply for This Program &rarr;
        </button>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".apply-program-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prog = PROGRAMS.find((item) => item.id === btn.dataset.programId);
        if (prog) {
          document.getElementById("degreeLevel").value = prog.level;
          populateProgramOptions(prog.level, prog.id);
          saveDraft();
          showFormViewOnly();
          goToStep(3);
          switchView("apply");
        }
      });
    });
  }

  function populateProgramOptions(level, selectedId = "") {
    const select = document.getElementById("programId");
    const matching = PROGRAMS.filter((p) => !level || p.level === level);
    select.innerHTML =
      `<option value="">Select a degree program...</option>` +
      matching
        .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${escapeHtml(p.tuition)})</option>`)
        .join("");

    if (selectedId && matching.some((p) => p.id === selectedId)) {
      select.value = selectedId;
    }
  }

  // ---------- Form Wizard & Validation ----------
  function showFormViewOnly() {
    document.getElementById("enrollmentForm").classList.remove("hidden");
    document.getElementById("wizardStepper").classList.remove("hidden");
    document.getElementById("receiptCard").classList.add("hidden");
  }

  function goToStep(step) {
    currentStep = step;
    document.querySelectorAll(".form-step").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.step) === step);
    });
    document.querySelectorAll(".stepper-item").forEach((el) => {
      const s = Number(el.dataset.step);
      el.classList.toggle("is-active", s === step);
      el.classList.toggle("is-complete", s < step);
    });

    document.getElementById("prevStepBtn").classList.toggle("hidden", step === 1);
    document.getElementById("nextStepBtn").classList.toggle("hidden", step === 4);
    document.getElementById("submitAppBtn").classList.toggle("hidden", step !== 4);
    document.getElementById("formErrorBanner").classList.add("hidden");

    if (step === 4) {
      document.getElementById("signatureDate").value = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      renderReviewSummary();
    }
  }

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    const field = inputEl.closest(".field");
    const errEl = field ? field.querySelector(".field-error") : null;
    if (message) {
      inputEl.classList.add("is-invalid");
      if (errEl) errEl.textContent = message;
    } else {
      inputEl.classList.remove("is-invalid");
      if (errEl) errEl.textContent = "";
    }
  }

  function validateStep(step) {
    const errors = [];
    const form = document.getElementById("enrollmentForm");
    const banner = document.getElementById("formErrorBanner");

    // Clear previous step errors
    const activeStepEl = form.querySelector(`.form-step[data-step="${step}"]`);
    activeStepEl.querySelectorAll(".input").forEach((el) => setFieldError(el, ""));
    document.getElementById("transcriptError").textContent = "";
    document.getElementById("idError").textContent = "";
    document.getElementById("declarationError").textContent = "";

    const reqCheck = (id, label) => {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        setFieldError(el, `${label} is required.`);
        errors.push(`${label} is required.`);
      }
      return el;
    };

    if (step === 1) {
      reqCheck("firstName", "First Name");
      reqCheck("lastName", "Last Name");
      reqCheck("dob", "Date of Birth");
      const emailEl = reqCheck("email", "Email Address");
      if (emailEl.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        setFieldError(emailEl, "Please enter a valid email address.");
        errors.push("Invalid email address.");
      }
      const phoneEl = reqCheck("phone", "Phone Number");
      if (phoneEl.value.trim() && phoneEl.value.replace(/\D/g, "").length < 7) {
        setFieldError(phoneEl, "Enter a valid phone number (at least 7 digits).");
        errors.push("Invalid phone number.");
      }
      reqCheck("residency", "Citizenship / Residency");
      reqCheck("address", "Permanent Mailing Address");
      reqCheck("emergencyName", "Emergency Contact Name");
      reqCheck("emergencyPhone", "Emergency Contact Phone");
    }

    if (step === 2) {
      reqCheck("previousSchool", "Previous School / University");
      const gradEl = reqCheck("graduationYear", "Graduation Year");
      if (gradEl.value && (Number(gradEl.value) < 1980 || Number(gradEl.value) > 2030)) {
        setFieldError(gradEl, "Enter a year between 1980 and 2030.");
        errors.push("Invalid graduation year.");
      }
      const gpaEl = reqCheck("gpaValue", "Cumulative GPA / Score");
      const scale = Number(document.getElementById("gpaScale").value);
      const gpa = Number(gpaEl.value);
      if (gpaEl.value.trim() && (Number.isNaN(gpa) || gpa <= 0 || gpa > scale)) {
        setFieldError(gpaEl, `Score must be between 0.01 and ${scale}.`);
        errors.push("GPA outside selected scale.");
      }
      const testType = document.getElementById("testType").value;
      const testScoreEl = document.getElementById("testScore");
      if (testType !== "Test-Optional" && !testScoreEl.value.trim()) {
        setFieldError(testScoreEl, `Enter your ${testType} score or switch to Test-Optional.`);
        errors.push("Test score required when a test type is selected.");
      }
    }

    if (step === 3) {
      reqCheck("programId", "Primary Degree Program");
      const stmtEl = reqCheck("statement", "Statement of Purpose");
      if (stmtEl.value.trim() && stmtEl.value.trim().length < 50) {
        setFieldError(stmtEl, "Please write at least 50 characters describing your goals.");
        errors.push("Statement of Purpose is too short.");
      }
    }

    if (step === 4) {
      if (!attachedDocs.transcript) {
        document.getElementById("transcriptError").textContent = "Please attach your official transcript.";
        errors.push("Official transcript is required.");
      }
      if (!attachedDocs.id) {
        document.getElementById("idError").textContent = "Please attach your government-issued photo ID.";
        errors.push("Photo ID is required.");
      }
      const agree = document.getElementById("agreeDeclaration");
      if (!agree.checked) {
        document.getElementById("declarationError").textContent = "You must certify the academic integrity pledge.";
        errors.push("Certification checkbox must be checked.");
      }
      reqCheck("signature", "Digital Signature");
    }

    if (errors.length > 0) {
      banner.textContent = `Please fix ${errors.length} highlighted field${errors.length > 1 ? "s" : ""} before continuing.`;
      banner.classList.remove("hidden");
      return false;
    }

    banner.classList.add("hidden");
    return true;
  }

  function collectFormData() {
    const programId = document.getElementById("programId").value;
    const progObj = PROGRAMS.find((p) => p.id === programId);

    const docs = [];
    if (attachedDocs.transcript) docs.push({ label: "Official Academic Transcript", ...attachedDocs.transcript });
    if (attachedDocs.id) docs.push({ label: "Government-Issued Photo ID", ...attachedDocs.id });
    if (attachedDocs.rec) docs.push({ label: "Recommendation Letter", ...attachedDocs.rec });

    return {
      personal: {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        preferredName: document.getElementById("preferredName").value.trim(),
        dob: document.getElementById("dob").value,
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        residency: document.getElementById("residency").value,
        address: document.getElementById("address").value.trim(),
        emergencyName: document.getElementById("emergencyName").value.trim(),
        emergencyPhone: document.getElementById("emergencyPhone").value.trim()
      },
      academic: {
        previousSchool: document.getElementById("previousSchool").value.trim(),
        graduationYear: document.getElementById("graduationYear").value.trim(),
        gpaValue: document.getElementById("gpaValue").value.trim(),
        gpaScale: document.getElementById("gpaScale").value,
        testType: document.getElementById("testType").value,
        testScore: document.getElementById("testScore").value.trim(),
        honors: document.getElementById("honors").value.trim()
      },
      program: {
        term: document.getElementById("term").value,
        degreeLevel: document.getElementById("degreeLevel").value,
        programId,
        programName: progObj ? progObj.name : programId,
        studyMode: document.getElementById("studyMode").value,
        minor: document.getElementById("minor").value.trim() || "None",
        financialAid: document.getElementById("financialAid").checked,
        housing: document.getElementById("housing").value,
        statement: document.getElementById("statement").value.trim()
      },
      documents: docs,
      signature: document.getElementById("signature").value.trim()
    };
  }

  function renderReviewSummary() {
    const data = collectFormData();
    const container = document.getElementById("reviewSummary");
    container.innerHTML = `
      <div class="review-block">
        <div class="review-block__top">
          <strong>Personal Information</strong>
          <button type="button" class="text-link edit-step-btn" data-edit-step="1">Edit</button>
        </div>
        <dl class="review-dl">
          <dt>Full Name</dt><dd>${escapeHtml(data.personal.firstName)} ${escapeHtml(data.personal.lastName)}</dd>
          <dt>Email</dt><dd>${escapeHtml(data.personal.email)}</dd>
          <dt>Phone</dt><dd>${escapeHtml(data.personal.phone)}</dd>
          <dt>Residency</dt><dd>${escapeHtml(data.personal.residency)}</dd>
          <dt>Address</dt><dd>${escapeHtml(data.personal.address)}</dd>
        </dl>
      </div>
      <div class="review-block">
        <div class="review-block__top">
          <strong>Academic Background</strong>
          <button type="button" class="text-link edit-step-btn" data-edit-step="2">Edit</button>
        </div>
        <dl class="review-dl">
          <dt>School</dt><dd>${escapeHtml(data.academic.previousSchool)}</dd>
          <dt>Grad Year</dt><dd>${escapeHtml(data.academic.graduationYear)}</dd>
          <dt>GPA / Score</dt><dd>${escapeHtml(data.academic.gpaValue)} / ${escapeHtml(data.academic.gpaScale)}</dd>
          <dt>Test Score</dt><dd>${escapeHtml(data.academic.testType)} ${data.academic.testScore ? "(" + escapeHtml(data.academic.testScore) + ")" : ""}</dd>
        </dl>
      </div>
      <div class="review-block">
        <div class="review-block__top">
          <strong>Program &amp; Preferences</strong>
          <button type="button" class="text-link edit-step-btn" data-edit-step="3">Edit</button>
        </div>
        <dl class="review-dl">
          <dt>Entry Term</dt><dd>${escapeHtml(data.program.term)}</dd>
          <dt>Program</dt><dd>${escapeHtml(data.program.programName)}</dd>
          <dt>Study Mode</dt><dd>${escapeHtml(data.program.studyMode)}</dd>
          <dt>Housing</dt><dd>${escapeHtml(data.program.housing)}</dd>
          <dt>Financial Aid</dt><dd>${data.program.financialAid ? "Requested" : "Not Requested"}</dd>
        </dl>
      </div>
      <div class="review-block">
        <div class="review-block__top">
          <strong>Documents &amp; Statement</strong>
          <button type="button" class="text-link edit-step-btn" data-edit-step="4">Check</button>
        </div>
        <dl class="review-dl">
          <dt>Attachments</dt><dd>${data.documents.length} file(s) attached</dd>
          <dt>Statement</dt><dd>${escapeHtml(data.program.statement.slice(0, 140))}${data.program.statement.length > 140 ? "..." : ""}</dd>
        </dl>
      </div>`;

    container.querySelectorAll(".edit-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => goToStep(Number(btn.dataset.editStep)));
    });
  }

  function handleFileAttach(inputId, statusId, key, requiredLabel) {
    const input = document.getElementById(inputId);
    const chip = document.getElementById(statusId);
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) {
        attachedDocs[key] = null;
        chip.classList.remove("is-attached");
        chip.textContent = key === "rec" ? "Optional — not attached" : "No file selected";
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        alert(`${requiredLabel} exceeds the 10 MB limit.`);
        input.value = "";
        return;
      }
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      attachedDocs[key] = { fileName: file.name, sizeKb };
      chip.classList.add("is-attached");
      chip.textContent = `Attached: ${file.name} (${sizeKb} KB)`;
      saveDraft();
    });
  }

  // ---------- Draft Auto-Save & Sample Fill ----------
  function saveDraft() {
    const form = document.getElementById("enrollmentForm");
    const draft = { attachedDocs, fields: {} };
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (!el.id || el.type === "file") return;
      draft.fields[el.id] = el.type === "checkbox" ? el.checked : el.value;
    });
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    const label = document.getElementById("draftSavedLabel");
    if (label) {
      label.textContent = `Draft saved at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    }
  }

  function loadDraft() {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return;
    try {
      const draft = JSON.parse(raw);
      if (draft.fields?.degreeLevel) {
        document.getElementById("degreeLevel").value = draft.fields.degreeLevel;
        populateProgramOptions(draft.fields.degreeLevel, draft.fields.programId || "");
      }
      Object.entries(draft.fields || {}).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (!el || el.type === "file") return;
        if (el.type === "checkbox") el.checked = Boolean(val);
        else el.value = val;
      });
      if (draft.attachedDocs) {
        attachedDocs = draft.attachedDocs;
        ["transcript", "id", "rec"].forEach((key) => {
          const doc = attachedDocs[key];
          const chip = document.getElementById(`${key}Status`);
          if (doc && chip) {
            chip.classList.add("is-attached");
            chip.textContent = `Attached: ${doc.fileName} (${doc.sizeKb} KB)`;
          }
        });
      }
      updateStatementCounter();
    } catch {
      // Ignore corrupt draft
    }
  }

  function resetApplicationForm() {
    document.getElementById("enrollmentForm").reset();
    populateProgramOptions("Undergraduate");
    attachedDocs = { transcript: null, id: null, rec: null };
    document.getElementById("transcriptStatus").classList.remove("is-attached");
    document.getElementById("transcriptStatus").textContent = "No file selected";
    document.getElementById("idStatus").classList.remove("is-attached");
    document.getElementById("idStatus").textContent = "No file selected";
    document.getElementById("recStatus").classList.remove("is-attached");
    document.getElementById("recStatus").textContent = "Optional — not attached";
    localStorage.removeItem(DRAFT_KEY);
    document.getElementById("draftSavedLabel").textContent = "Draft cleared";
    updateStatementCounter();
    goToStep(1);
  }

  function fillSampleApplicant() {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };
    set("firstName", "Jordan");
    set("lastName", "Rivera");
    set("preferredName", "Jordan");
    set("dob", "2008-03-19");
    set("email", "jordan.rivera@example.edu");
    set("phone", "+1 (555) 390-4412");
    set("residency", "Domestic");
    set("address", "842 Maplewood Dr, Seattle, WA 98103");
    set("emergencyName", "Sofia Rivera");
    set("emergencyPhone", "+1 (555) 390-4401");

    set("previousSchool", "Roosevelt High School");
    set("graduationYear", "2026");
    set("gpaScale", "4.0");
    set("gpaValue", "3.88");
    set("testType", "SAT");
    set("testScore", "1440");
    set("honors", "AP Scholar with Distinction, Debate Club Captain, Math Olympiad State Qualifier");

    set("term", "Fall 2027");
    set("degreeLevel", "Undergraduate");
    populateProgramOptions("Undergraduate", "cs-bs");
    set("studyMode", "Full-time On-Campus");
    set("minor", "Economics");
    set("housing", "On-Campus Residence Hall");
    document.getElementById("financialAid").checked = true;
    set(
      "statement",
      "I am eager to combine software engineering with public-interest economics at Alderbrook University, contributing to undergraduate research labs and community coding workshops."
    );

    attachedDocs = {
      transcript: { fileName: "jordan_rivera_transcript.pdf", sizeKb: 384 },
      id: { fileName: "wa_state_id.pdf", sizeKb: 192 },
      rec: { fileName: "counselor_recommendation.pdf", sizeKb: 145 }
    };
    document.getElementById("transcriptStatus").classList.add("is-attached");
    document.getElementById("transcriptStatus").textContent = "Attached: jordan_rivera_transcript.pdf (384 KB)";
    document.getElementById("idStatus").classList.add("is-attached");
    document.getElementById("idStatus").textContent = "Attached: wa_state_id.pdf (192 KB)";
    document.getElementById("recStatus").classList.add("is-attached");
    document.getElementById("recStatus").textContent = "Attached: counselor_recommendation.pdf (145 KB)";

    document.getElementById("agreeDeclaration").checked = true;
    set("signature", "Jordan Rivera");
    updateStatementCounter();
    saveDraft();
    renderReviewSummary();
  }

  function updateStatementCounter() {
    const val = document.getElementById("statement").value.trim();
    const counter = document.getElementById("statementCount");
    counter.textContent = `${val.length} / 50 min characters`;
    counter.style.color = val.length >= 50 ? "var(--success)" : "var(--ink-muted)";
  }

  // ---------- Receipt Display ----------
  function showReceipt(record) {
    lastSubmittedRecord = record;
    document.getElementById("enrollmentForm").classList.add("hidden");
    document.getElementById("wizardStepper").classList.add("hidden");
    const receipt = document.getElementById("receiptCard");
    receipt.classList.remove("hidden");

    document.getElementById("receiptRefId").textContent = record.id;
    document.getElementById("receiptBody").innerHTML = `
      <div class="review-block">
        <div class="review-block__top"><strong>Applicant Details</strong></div>
        <dl class="review-dl">
          <dt>Applicant</dt><dd>${escapeHtml(record.personal.firstName)} ${escapeHtml(record.personal.lastName)}</dd>
          <dt>Email</dt><dd>${escapeHtml(record.personal.email)}</dd>
          <dt>Submitted</dt><dd>${escapeHtml(formatDate(record.submittedAt))}</dd>
          <dt>Status</dt><dd><span class="status-badge ${statusClass(record.status)}">${escapeHtml(record.status)}</span></dd>
        </dl>
      </div>
      <div class="review-block">
        <div class="review-block__top"><strong>Enrollment Selection</strong></div>
        <dl class="review-dl">
          <dt>Term</dt><dd>${escapeHtml(record.program.term)}</dd>
          <dt>Program</dt><dd>${escapeHtml(record.program.programName)}</dd>
          <dt>Study Mode</dt><dd>${escapeHtml(record.program.studyMode)}</dd>
          <dt>Signature</dt><dd>${escapeHtml(record.signature)}</dd>
        </dl>
      </div>`;
  }

  // ---------- Status Tracker ----------
  function renderStatusResult(record) {
    const area = document.getElementById("statusResultArea");
    if (!record) {
      area.innerHTML = `
        <div class="empty-state">
          <h3>No Matching Application Found</h3>
          <p>Check that your Reference ID (e.g., <code>AU-2027-1042</code>) and Email address match your submission.</p>
        </div>`;
      return;
    }

    const stepSubmitted = true;
    const stepReview = ["Under Review", "Admitted", "Waitlisted", "Enrolled", "Declined"].includes(record.status);
    const stepDecision = ["Admitted", "Waitlisted", "Enrolled", "Declined"].includes(record.status);
    const stepEnrolled = record.status === "Enrolled" || record.seatConfirmed;

    area.innerHTML = `
      <div class="receipt-banner">
        <div>
          <span class="status-badge ${statusClass(record.status)}">${escapeHtml(record.status)}</span>
          <h3>${escapeHtml(record.personal.firstName)} ${escapeHtml(record.personal.lastName)}</h3>
          <p>${escapeHtml(record.program.programName)} · ${escapeHtml(record.program.term)}</p>
        </div>
        <div class="receipt-ref-box">
          <small>Reference ID</small>
          <strong>${escapeHtml(record.id)}</strong>
        </div>
      </div>

      <div class="timeline">
        <div class="timeline-step ${stepSubmitted ? "is-done" : ""}">
          <strong>1. Submitted</strong>
          <span>${escapeHtml(formatDate(record.submittedAt))}</span>
        </div>
        <div class="timeline-step ${stepReview ? "is-done" : ""}">
          <strong>2. Committee Review</strong>
          <span>${stepReview ? "Academic records evaluated" : "Queued for review"}</span>
        </div>
        <div class="timeline-step ${stepDecision ? "is-done" : ""}">
          <strong>3. Decision Released</strong>
          <span>${stepDecision ? escapeHtml(record.status) : "Pending"}</span>
        </div>
        <div class="timeline-step ${stepEnrolled ? "is-done" : ""}">
          <strong>4. Seat Confirmed</strong>
          <span>${stepEnrolled ? "Enrolled for intake" : "Awaiting confirmation"}</span>
        </div>
      </div>

      <div class="decision-callout">
        <strong>Admissions Committee Notes:</strong>
        <p style="margin:0.35rem 0 0;">${escapeHtml(record.reviewerNotes || "Your application is in queue.")}</p>
      </div>

      ${
        record.status === "Admitted" && !record.seatConfirmed
          ? `<div style="margin-top:1.25rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap; background:var(--success-soft); padding:1rem; border-radius:8px; border:1px solid #A6F4C5;">
              <div>
                <strong style="color:var(--success);">Congratulations! You have been admitted.</strong>
                <p style="margin:0.2rem 0 0; font-size:0.88rem;">Confirm your enrollment seat now to lock in your program and campus housing.</p>
              </div>
              <button type="button" id="confirmSeatBtn" class="btn btn-primary">Accept Offer &amp; Confirm Seat</button>
            </div>`
          : ""
      }`;

    document.getElementById("confirmSeatBtn")?.addEventListener("click", async () => {
      const updated = await Store.update(record.id, {
        status: "Enrolled",
        seatConfirmed: true,
        reviewerNotes: `${record.reviewerNotes ? record.reviewerNotes + " · " : ""}Applicant confirmed enrollment seat online.`
      });
      renderStatusResult(updated);
    });
  }

  // ---------- Reviewer Portal ----------
  function renderReviewerDashboard() {
    const records = Store.cache;
    const statsEl = document.getElementById("reviewerStats");
    const tbody = document.getElementById("reviewerTableBody");
    const query = (document.getElementById("reviewerSearch").value || "").trim().toLowerCase();
    const statusFilter = document.getElementById("reviewerStatusFilter").value;

    const total = records.length;
    const pending = records.filter((r) => ["Submitted", "Under Review"].includes(r.status)).length;
    const admitted = records.filter((r) => r.status === "Admitted").length;
    const enrolled = records.filter((r) => r.status === "Enrolled").length;

    statsEl.innerHTML = `
      <div class="stat-card"><small>Total Applications</small><strong>${total}</strong></div>
      <div class="stat-card"><small>Pending Review</small><strong>${pending}</strong></div>
      <div class="stat-card"><small>Admitted</small><strong>${admitted}</strong></div>
      <div class="stat-card"><small>Confirmed Enrolled</small><strong>${enrolled}</strong></div>`;

    const filtered = records.filter((r) => {
      const statusOk = statusFilter === "All" || r.status === statusFilter;
      const fullName = `${r.personal.firstName} ${r.personal.lastName}`.toLowerCase();
      const textOk =
        !query ||
        r.id.toLowerCase().includes(query) ||
        fullName.includes(query) ||
        r.personal.email.toLowerCase().includes(query) ||
        r.program.programName.toLowerCase().includes(query);
      return statusOk && textOk;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:2rem; color:var(--ink-muted);">No applications match the current filters.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map(
        (r) => `
      <tr>
        <td><strong>${escapeHtml(r.id)}</strong></td>
        <td>
          <div><strong>${escapeHtml(r.personal.firstName)} ${escapeHtml(r.personal.lastName)}</strong></div>
          <small style="color:var(--ink-muted)">${escapeHtml(r.personal.email)}</small>
        </td>
        <td>${escapeHtml(r.program.programName)}</td>
        <td>${escapeHtml(r.program.term)}</td>
        <td>${escapeHtml(r.academic.gpaValue)} / ${escapeHtml(r.academic.gpaScale)}</td>
        <td>${escapeHtml(formatDate(r.submittedAt))}</td>
        <td><span class="status-badge ${statusClass(r.status)}">${escapeHtml(r.status)}</span></td>
        <td><button type="button" class="btn btn-secondary btn-sm inspect-btn" data-id="${escapeHtml(r.id)}">Inspect / Decide</button></td>
      </tr>`
      )
      .join("");

    tbody.querySelectorAll(".inspect-btn").forEach((btn) => {
      btn.addEventListener("click", () => openReviewModal(btn.dataset.id));
    });
  }

  function openReviewModal(id) {
    const rec = Store.cache.find((r) => r.id === id);
    if (!rec) return;
    activeReviewId = id;

    document.getElementById("modalRefId").textContent = `${rec.id} · Submitted ${formatDate(rec.submittedAt)}`;
    document.getElementById("modalTitle").textContent = `${rec.personal.firstName} ${rec.personal.lastName}`;
    document.getElementById("decisionStatus").value = rec.status;
    document.getElementById("decisionNotes").value = rec.reviewerNotes || "";

    document.getElementById("modalContent").innerHTML = `
      <div class="review-block">
        <div class="review-block__top"><strong>Personal &amp; Contact</strong></div>
        <dl class="review-dl">
          <dt>Email</dt><dd>${escapeHtml(rec.personal.email)}</dd>
          <dt>Phone</dt><dd>${escapeHtml(rec.personal.phone)}</dd>
          <dt>DOB</dt><dd>${escapeHtml(rec.personal.dob)}</dd>
          <dt>Residency</dt><dd>${escapeHtml(rec.personal.residency)}</dd>
          <dt>Address</dt><dd>${escapeHtml(rec.personal.address)}</dd>
        </dl>
      </div>
      <div class="review-block">
        <div class="review-block__top"><strong>Academics &amp; Program</strong></div>
        <dl class="review-dl">
          <dt>School</dt><dd>${escapeHtml(rec.academic.previousSchool)} (${escapeHtml(rec.academic.graduationYear)})</dd>
          <dt>GPA</dt><dd>${escapeHtml(rec.academic.gpaValue)} / ${escapeHtml(rec.academic.gpaScale)}</dd>
          <dt>Test</dt><dd>${escapeHtml(rec.academic.testType)} ${escapeHtml(rec.academic.testScore || "")}</dd>
          <dt>Program</dt><dd>${escapeHtml(rec.program.programName)}</dd>
          <dt>Term / Aid</dt><dd>${escapeHtml(rec.program.term)} · Aid: ${rec.program.financialAid ? "Yes" : "No"}</dd>
        </dl>
      </div>
      <div class="review-block" style="grid-column: 1 / -1;">
        <div class="review-block__top"><strong>Statement of Purpose &amp; Documents</strong></div>
        <p style="font-size:0.88rem; margin-bottom:0.65rem;">${escapeHtml(rec.program.statement)}</p>
        <p style="font-size:0.82rem; margin:0; color:var(--ink-muted);">
          <strong>Honors:</strong> ${escapeHtml(rec.academic.honors || "None listed")} ·
          <strong>Documents:</strong> ${(rec.documents || []).map((d) => escapeHtml(d.fileName)).join(", ")}
        </p>
      </div>`;

    document.getElementById("reviewModal").classList.remove("hidden");
  }

  function closeReviewModal() {
    document.getElementById("reviewModal").classList.add("hidden");
    activeReviewId = null;
  }

  function exportCsv() {
    const headers = ["RefID", "FirstName", "LastName", "Email", "Term", "Program", "GPA", "Scale", "Status", "SubmittedAt"];
    const rows = Store.cache.map((r) => [
      r.id,
      r.personal.firstName,
      r.personal.lastName,
      r.personal.email,
      r.program.term,
      r.program.programName,
      r.academic.gpaValue,
      r.academic.gpaScale,
      r.status,
      r.submittedAt
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\r\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alderbrook_enrollments.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  // ---------- Bootstrap ----------
  async function init() {
    initNavigation();
    await Store.init();

    // Programs catalog
    renderPrograms();
    document.getElementById("programSearch")?.addEventListener("input", renderPrograms);
    document.querySelectorAll(".filter-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        catalogLevel = pill.dataset.level;
        document.querySelectorAll(".filter-pills .pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        renderPrograms();
      });
    });

    // Program dropdown sync
    populateProgramOptions("Undergraduate");
    document.getElementById("degreeLevel").addEventListener("change", (e) => {
      populateProgramOptions(e.target.value);
      saveDraft();
    });

    // Attachments
    handleFileAttach("transcriptFile", "transcriptStatus", "transcript", "Official Transcript");
    handleFileAttach("idFile", "idStatus", "id", "Government-Issued Photo ID");
    handleFileAttach("recFile", "recStatus", "rec", "Recommendation Letter");

    // Load draft
    loadDraft();

    // Auto-save listeners
    const form = document.getElementById("enrollmentForm");
    form.addEventListener("input", () => {
      updateStatementCounter();
      saveDraft();
    });
    form.addEventListener("change", saveDraft);

    // Stepper & navigation buttons
    document.getElementById("nextStepBtn").addEventListener("click", () => {
      if (validateStep(currentStep)) {
        goToStep(Math.min(4, currentStep + 1));
      }
    });
    document.getElementById("prevStepBtn").addEventListener("click", () => {
      goToStep(Math.max(1, currentStep - 1));
    });
    document.querySelectorAll(".stepper-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetStep = Number(btn.dataset.step);
        if (targetStep <= currentStep || validateStep(currentStep)) {
          goToStep(targetStep);
        }
      });
    });

    document.getElementById("fillSampleBtn").addEventListener("click", fillSampleApplicant);
    document.getElementById("resetFormBtn").addEventListener("click", resetApplicationForm);

    // Form submit
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateStep(4)) return;

      const submitBtn = document.getElementById("submitAppBtn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";

      try {
        const payload = collectFormData();
        const saved = await Store.create(payload);
        localStorage.removeItem(DRAFT_KEY);
        showReceipt(saved);
      } catch (err) {
        const banner = document.getElementById("formErrorBanner");
        banner.textContent = err.message || "Unable to submit application. Please try again.";
        banner.classList.remove("hidden");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Enrollment Application";
      }
    });

    // Receipt actions
    document.getElementById("printReceiptBtn").addEventListener("click", () => window.print());
    document.getElementById("downloadJsonBtn").addEventListener("click", () => {
      if (!lastSubmittedRecord) return;
      const blob = new Blob([JSON.stringify(lastSubmittedRecord, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${lastSubmittedRecord.id}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById("trackNewAppBtn").addEventListener("click", () => {
      if (!lastSubmittedRecord) return;
      document.getElementById("lookupId").value = lastSubmittedRecord.id;
      document.getElementById("lookupEmail").value = lastSubmittedRecord.personal.email;
      renderStatusResult(lastSubmittedRecord);
      switchView("status");
    });
    document.getElementById("startAnotherBtn").addEventListener("click", () => {
      resetApplicationForm();
      showFormViewOnly();
    });

    // Status lookup
    document.getElementById("statusLookupForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      await Store.loadAll();
      const refId = document.getElementById("lookupId").value.trim().toUpperCase();
      const email = document.getElementById("lookupEmail").value.trim().toLowerCase();
      const found = Store.cache.find(
        (r) => r.id.toUpperCase() === refId && r.personal.email.toLowerCase() === email
      );
      renderStatusResult(found || null);
    });

    document.querySelectorAll(".sample-chip").forEach((chip) => {
      chip.addEventListener("click", async () => {
        await Store.loadAll();
        document.getElementById("lookupId").value = chip.dataset.id;
        document.getElementById("lookupEmail").value = chip.dataset.email;
        const found = Store.cache.find((r) => r.id === chip.dataset.id);
        renderStatusResult(found || null);
      });
    });

    // Reviewer filters & modal
    document.getElementById("reviewerSearch").addEventListener("input", renderReviewerDashboard);
    document.getElementById("reviewerStatusFilter").addEventListener("change", renderReviewerDashboard);
    document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);

    document.querySelectorAll("[data-close-modal='true']").forEach((el) => {
      el.addEventListener("click", closeReviewModal);
    });

    document.getElementById("decisionForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!activeReviewId) return;
      const status = document.getElementById("decisionStatus").value;
      const reviewerNotes = document.getElementById("decisionNotes").value.trim();
      await Store.update(activeReviewId, {
        status,
        reviewerNotes,
        seatConfirmed: status === "Enrolled"
      });
      closeReviewModal();
      renderReviewerDashboard();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
