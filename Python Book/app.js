(function () {
  const modules = window.HANDBOOK_MODULES || [];
  const topicLinks = window.HANDBOOK_TOPIC_LINKS || {};
  const interviews = window.HANDBOOK_INTERVIEWS || [];
  const coding = window.HANDBOOK_CODING || [];

  const mainEl = document.getElementById("main-content");
  const moduleNavEl = document.getElementById("module-nav");
  const searchInput = document.getElementById("search-input");
  const sidebarEl = document.getElementById("sidebar");

  let state = {
    view: "roadmap", // 'roadmap' | 'day-1'..'day-9' | 'interviews' | 'coding' | 'search'
    companyFilter: "All",
    qtypeFilter: "All",
    dayFilter: "All",
    levelFilter: "All",
    statusFilter: "All",
    completed: JSON.parse(localStorage.getItem("py100_completed") || "{}"),
    codingDone: JSON.parse(localStorage.getItem("py100_coding_done") || "{}")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function getTotalTopics() {
    return modules.reduce((sum, m) => sum + m.topics.length, 0);
  }

  function updateProgress() {
    const total = getTotalTopics();
    const done = Object.values(state.completed).filter(Boolean).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("progress-pct").textContent = `${pct}%`;
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("progress-count").textContent = `${done} / ${total} topics completed`;
  }

  function buildSidebar() {
    moduleNavEl.innerHTML = modules
      .map(
        (m, idx) => `
      <button class="nav-item" data-view="${m.id}">
        <span>Day ${idx + 1}: ${escapeHtml(m.playlistRange)}</span>
        <span class="nav-badge">${m.studyDay.split("·")[1]?.trim() || ""}</span>
      </button>`
      )
      .join("");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        sidebarEl.classList.remove("open");
        render();
      });
    });
  }

  function setActiveNav() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });
  }

  function renderCodeBlock(code) {
    return `
      <div class="code-wrap">
        <button class="copy-btn" type="button">Copy</button>
        <pre><code>${escapeHtml(code)}</code></pre>
      </div>`;
  }

  function renderRoadmap() {
    const totalTopics = getTotalTopics();
    return `
      <div class="hero-card">
        <h2>9-Day Python Mastery Sprint (Dec 23 – Dec 31, 2026)</h2>
        <p class="hero-meta">
          Complete all <strong>100 Days of Python</strong> before the new year: ${totalTopics} core documentation modules,
          ${interviews.length} company-based interview Q&amp;As, and ${coding.length} coding problems (Beginner → Hard).
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="window.__goView('day-1')">Start Study Day 1</button>
          <button class="btn btn-outline" onclick="window.__goView('interviews')">Browse Company Questions</button>
          <button class="btn btn-outline" onclick="window.__goView('coding')">Open Coding Arena</button>
        </div>
      </div>
      <div class="roadmap-grid">
        ${modules
          .map(
            (m) => `
          <div class="roadmap-card" onclick="window.__goView('${m.id}')">
            <span class="tag">${escapeHtml(m.studyDay)} · ${escapeHtml(m.playlistRange)}</span>
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.summary)}</p>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderModule(modId) {
    const idx = modules.findIndex((m) => m.id === modId);
    const mod = modules[idx];
    if (!mod) return renderRoadmap();

    const prevBtn = idx > 0 ? `<button class="btn btn-outline" onclick="window.__goView('${modules[idx - 1].id}')">&larr; Previous Day</button>` : "";
    const nextBtn = idx < modules.length - 1 ? `<button class="btn btn-primary" onclick="window.__goView('${modules[idx + 1].id}')">Next Day &rarr;</button>` : `<button class="btn btn-primary" onclick="window.__goView('interviews')">Go to Interview Prep &rarr;</button>`;

    const topicsHtml = mod.topics
      .map((t, tIdx) => {
        const key = `${mod.id}-${tIdx}`;
        const checked = state.completed[key] ? "checked" : "";
        const links = topicLinks[t.day] || { videos: [], gfg: [] };
        const videoPills = (links.videos || [])
          .map((v) => `<a class="link-pill link-yt" href="${v.url}" target="_blank" rel="noopener">&#9654; ${escapeHtml(v.label)}</a>`)
          .join("");
        const gfgPills = (links.gfg || [])
          .map((g) => `<a class="link-pill link-gfg" href="${g.url}" target="_blank" rel="noopener">&#128214; ${escapeHtml(g.label)}</a>`)
          .join("");
        const linksBar = videoPills || gfgPills ? `<div class="topic-links">${videoPills}${gfgPills}</div>` : "";
        return `
        <article class="card">
          <div class="topic-header">
            <div>
              <div class="topic-day">${escapeHtml(t.day)}</div>
              <h3 class="topic-title">${escapeHtml(t.title)}</h3>
            </div>
            <label class="check-label">
              <input type="checkbox" data-topic-key="${key}" ${checked} />
              Completed
            </label>
          </div>
          ${linksBar}
          <ul class="doc-list">
            ${t.docs.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
          </ul>
          ${t.syntax ? `<div class="syntax-box"><strong>Syntax:</strong> <code>${escapeHtml(t.syntax)}</code></div>` : ""}
          ${t.reference ? `<div class="ref-box"><strong>Quick Reference:</strong> ${escapeHtml(t.reference)}</div>` : ""}
          ${renderCodeBlock(t.code)}
          ${t.output ? `<div class="output-box"><strong>Expected Output:</strong><pre>${escapeHtml(t.output)}</pre></div>` : ""}
          <div class="gotcha"><strong>Interview Gotcha:</strong> ${escapeHtml(t.gotcha)}</div>
        </article>`;
      })
      .join("");

    const dayCodingCount = coding.filter((c) => c.dayId === mod.id).length;
    const practiceBtn = dayCodingCount
      ? `<button class="btn btn-primary" onclick="window.__goDayPractice('${mod.id}')">Practice ${dayCodingCount} Coding Questions for ${escapeHtml(mod.playlistRange)} &rarr;</button>`
      : "";

    return `
      <div class="hero-card">
        <div class="topic-day">${escapeHtml(mod.studyDay)} · Playlist ${escapeHtml(mod.playlistRange)}</div>
        <h2>${escapeHtml(mod.title)}</h2>
        <p class="hero-meta">${escapeHtml(mod.summary)}</p>
        ${practiceBtn}
      </div>
      ${topicsHtml}
      <div style="display:flex; justify-content:space-between; margin-top:16px;">
        <div>${prevBtn}</div>
        <div>${nextBtn}</div>
      </div>`;
  }

  function renderInterviews() {
    const companies = ["All", ...Array.from(new Set(interviews.map((q) => q.company)))];
    const qtypes = ["All", ...Array.from(new Set(interviews.map((q) => q.qtype).filter(Boolean)))];
    const filtered = interviews.filter((q) => {
      const okCompany = state.companyFilter === "All" || q.company === state.companyFilter;
      const okType = state.qtypeFilter === "All" || q.qtype === state.qtypeFilter;
      return okCompany && okType;
    });

    return `
      <div class="hero-card">
        <h2>Company-Based Python Interview Questions (${filtered.length})</h2>
        <p class="hero-meta">All interview formats: Conceptual Internals, Output Prediction, Debugging, System Design &amp; Real-World Scenarios.</p>
      </div>
      <div class="filter-bar">
        ${qtypes
          .map(
            (qt) => `<button class="pill ${state.qtypeFilter === qt ? "active" : ""}" data-qtype="${escapeHtml(qt)}">${escapeHtml(qt)}</button>`
          )
          .join("")}
      </div>
      <div class="filter-bar">
        ${companies
          .map(
            (c) => `<button class="pill ${state.companyFilter === c ? "active" : ""}" data-company="${escapeHtml(c)}">${escapeHtml(c)}</button>`
          )
          .join("")}
      </div>
      ${filtered
        .map(
          (q) => `
        <article class="card">
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <span class="badge badge-company">${escapeHtml(q.company)}</span>
            ${q.qtype ? `<span class="badge badge-qtype">${escapeHtml(q.qtype)}</span>` : ""}
            <span class="badge badge-topic">${escapeHtml(q.topic)}</span>
          </div>
          <h3 style="font-size:1.03rem;">${escapeHtml(q.question)}</h3>
          <button class="answer-toggle" type="button">Show Answer</button>
          <div class="answer-box">
            <p>${escapeHtml(q.answer)}</p>
          </div>
        </article>`
        )
        .join("")}`;
  }

  function explainPythonLine(rawLine) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) return null;
    if (line.startsWith("import ") || line.startsWith("from ")) {
      return "Loads built-in Python helper tools so we can use them below.";
    }
    if (line.startsWith("class ")) {
      return "Defines a new blueprint (class) to group related data and actions together.";
    }
    if (line.startsWith("async def ")) {
      return "Defines an async function that can pause on `await` while other tasks run.";
    }
    if (line.startsWith("def ")) {
      return "Creates a reusable function with input parameters.";
    }
    if (line.startsWith("for ")) {
      return "Loops through each item one by one.";
    }
    if (line.startsWith("while ")) {
      return "Keeps repeating the block as long as this condition stays True.";
    }
    if (line.startsWith("match ")) {
      return "Checks the value against multiple possible cases cleanly.";
    }
    if (line.startsWith("case ")) {
      return "Handles this specific case/pattern and runs its action.";
    }
    if (line.startsWith("if ")) {
      return "Checks a condition: only runs the indented code if this is True.";
    }
    if (line.startsWith("elif ")) {
      return "Otherwise, checks this backup condition if earlier ones were False.";
    }
    if (line.startsWith("else:")) {
      return "Runs when none of the above conditions matched.";
    }
    if (line.startsWith("try:")) {
      return "Safely tries running code that might raise an error.";
    }
    if (line.startsWith("except ")) {
      return "Catches the error if something went wrong in `try` so the program doesn't crash.";
    }
    if (line.startsWith("finally:")) {
      return "Always runs at the end for cleanup, whether an error happened or not.";
    }
    if (line.startsWith("with ")) {
      return "Opens a resource safely and closes/cleans it up automatically when done.";
    }
    if (line.startsWith("yield")) {
      return "Pauses and hands back the next value one at a time (saves memory).";
    }
    if (line.startsWith("return ")) {
      return "Sends the final computed answer back out of the function.";
    }
    if (line.startsWith("raise ")) {
      return "Stops and signals a clear error message because input/state is invalid.";
    }
    if (line.startsWith("print(")) {
      return "Displays the result on screen so we can verify our answer.";
    }
    if (line.includes("//") || line.includes("%")) {
      return "Uses integer division (`//`) or remainder (`%`) to split/extract numbers.";
    }
    if (line.includes("**")) {
      return "Raises a number to a power (`**`).";
    }
    if (line.includes("=")) {
      return "Stores or updates a value in a variable for the next step.";
    }
    return "Runs this step to process the data.";
  }

  function renderStepByStep(p) {
    const lines = String(p.solution || "").split("\n");
    const walkthroughItems = lines
      .map((ln) => {
        const note = explainPythonLine(ln);
        if (!note) return "";
        return `<li><code>${escapeHtml(ln.trim())}</code> <span>&rarr; ${note}</span></li>`;
      })
      .filter(Boolean)
      .slice(0, 8)
      .join("");

    return `
      <div class="step-discussion">
        <h4>Beginner-Friendly Step-by-Step Guide</h4>
        <ol class="step-list">
          <li><strong>What is the goal?</strong> ${escapeHtml(p.prompt)}${p.edge_cases ? ` <br/><small style="color:var(--muted);">Watch out for: ${escapeHtml(p.edge_cases)}</small>` : ""}</li>
          <li><strong>Think of the idea first:</strong> ${escapeHtml(p.intuition || p.explanation)}</li>
          <li><strong>Line-by-Line Walkthrough:</strong>
            <ul class="line-walkthrough">${walkthroughItems}</ul>
          </li>
          <li><strong>Check with Example:</strong> Test with <code>${escapeHtml(p.example)}</code> to see the output match step by step.</li>
          <li><strong>Speed &amp; Memory (${escapeHtml(p.complexity)}):</strong> ${escapeHtml(p.explanation)}</li>
        </ol>
      </div>`;
  }

  function renderCoding() {
    const dayOptions = [
      { id: "All", label: "All Days (1–100)" },
      ...modules.filter((m) => m.id.startsWith("day-")).map((m) => ({
        id: m.id,
        label: `Day ${m.id.split("-")[1]} (${m.playlistRange.replace("Days ", "")})`
      }))
    ];
    const levels = ["All", "Beginner", "Easy", "Medium", "Hard"];
    const statuses = ["All", "Unsolved", "Solved"];
    const totalSolved = coding.filter((c) => state.codingDone[c.id]).length;
    const filtered = coding.filter((c) => {
      const okDay = state.dayFilter === "All" || c.dayId === state.dayFilter;
      const okLevel = state.levelFilter === "All" || c.level === state.levelFilter;
      const isDone = Boolean(state.codingDone[c.id]);
      const okStatus =
        state.statusFilter === "All" ||
        (state.statusFilter === "Solved" && isDone) ||
        (state.statusFilter === "Unsolved" && !isDone);
      return okDay && okLevel && okStatus;
    });

    return `
      <div class="hero-card">
        <h2>Day-Wise Coding Practice Arena (${filtered.length} / ${coding.length} Problems)</h2>
        <p class="hero-meta">Solved: <strong id="coding-solved-count">${totalSolved}</strong> / ${coding.length} · Filter by Study Day, Difficulty, or Completion Status.</p>
      </div>
      <div class="filter-bar">
        ${dayOptions
          .map(
            (d) => `<button class="pill ${state.dayFilter === d.id ? "active" : ""}" data-day="${d.id}">${escapeHtml(d.label)}</button>`
          )
          .join("")}
      </div>
      <div class="filter-bar">
        ${levels
          .map(
            (lv) => `<button class="pill ${state.levelFilter === lv ? "active" : ""}" data-level="${lv}">${lv}</button>`
          )
          .join("")}
        <span style="width:1px; background:var(--border); margin:0 4px;"></span>
        ${statuses
          .map(
            (st) => `<button class="pill ${state.statusFilter === st ? "active" : ""}" data-status="${st}">${st}</button>`
          )
          .join("")}
      </div>
      ${filtered
        .map((p) => {
          const isDone = Boolean(state.codingDone[p.id]);
          return `
        <article class="card ${isDone ? "card-solved" : ""}">
          <div class="topic-header">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${p.dayLabel ? `<span class="badge badge-company">${escapeHtml(p.dayLabel)}</span>` : ""}
              <span class="badge badge-${p.level}">${p.level}</span>
              <span class="badge badge-topic">${escapeHtml(p.topic)}</span>
            </div>
            <label class="check-label">
              <input type="checkbox" data-coding-id="${escapeHtml(p.id)}" ${isDone ? "checked" : ""} />
              Solved
            </label>
          </div>
          <h3 style="font-size:1.06rem; margin-bottom:6px;">${escapeHtml(p.title)}</h3>
          <p style="margin-bottom:6px;">${escapeHtml(p.prompt)}</p>
          <p style="font-size:0.86rem; color:var(--muted);"><strong>Example:</strong> ${escapeHtml(p.example)}</p>
          ${p.edge_cases ? `<p style="font-size:0.84rem; color:var(--muted); margin-top:4px;"><strong>Edge Cases:</strong> ${escapeHtml(p.edge_cases)}</p>` : ""}
          <button class="answer-toggle" type="button">Show Step-by-Step Solution</button>
          <div class="answer-box">
            ${renderStepByStep(p)}
            ${renderCodeBlock(p.solution)}
          </div>
        </article>`;
        })
        .join("")}`;
  }

  function renderCheatSheet() {
    return `
      <div class="hero-card">
        <h2>GeeksforGeeks &amp; CodeWithHarry Quick Reference</h2>
        <p class="hero-meta">Side-by-side comparison tables, Big-O complexities, and essential Python cheat sheets.</p>
      </div>
      <article class="card">
        <h3>List vs Tuple vs Set vs Dictionary (GeeksforGeeks Style)</h3>
        <div class="table-wrap">
          <table class="ref-table">
            <thead>
              <tr><th>Feature</th><th>List <code>[]</code></th><th>Tuple <code>()</code></th><th>Set <code>{}</code></th><th>Dictionary <code>{K:V}</code></th></tr>
            </thead>
            <tbody>
              <tr><td>Ordered</td><td>Yes</td><td>Yes</td><td>No</td><td>Yes (3.7+ insertion order)</td></tr>
              <tr><td>Mutable</td><td>Yes</td><td>No (Immutable)</td><td>Yes</td><td>Yes (Keys immutable)</td></tr>
              <tr><td>Duplicates</td><td>Allowed</td><td>Allowed</td><td>Not Allowed</td><td>Keys: Unique, Values: Allowed</td></tr>
              <tr><td>Indexing</td><td>Yes (0-based)</td><td>Yes (0-based)</td><td>No</td><td>No (Accessed via keys)</td></tr>
              <tr><td>Lookup Time</td><td>O(N)</td><td>O(N)</td><td>O(1) avg</td><td>O(1) avg</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card">
        <h3>AsyncIO vs Multithreading vs Multiprocessing</h3>
        <div class="table-wrap">
          <table class="ref-table">
            <thead>
              <tr><th>Model</th><th>Best For</th><th>GIL Impact</th><th>Memory</th></tr>
            </thead>
            <tbody>
              <tr><td><code>asyncio</code></td><td>High-concurrency I/O (1000+ sockets/APIs)</td><td>Single-threaded event loop</td><td>Lowest (coroutines)</td></tr>
              <tr><td><code>threading</code></td><td>Blocking I/O (requests, file I/O, sqlite3)</td><td>Released during I/O; blocks CPU</td><td>Shared heap</td></tr>
              <tr><td><code>multiprocessing</code></td><td>CPU-bound (math, ML, images, heavy regex)</td><td>Bypasses GIL (1 per process)</td><td>Separate per process</td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <article class="card">
        <h3>GeeksforGeeks Python Curriculum Map</h3>
        <ul class="doc-list">
          <li><strong>Basics &amp; Flow:</strong> <a href="https://www.geeksforgeeks.org/python/python-programming-language-tutorial/" target="_blank" rel="noopener">Python Tutorial</a> · <a href="https://www.geeksforgeeks.org/python/python-variables/" target="_blank" rel="noopener">Variables</a> · <a href="https://www.geeksforgeeks.org/python/python-data-types/" target="_blank" rel="noopener">Data Types</a> · <a href="https://www.geeksforgeeks.org/python/loops-in-python/" target="_blank" rel="noopener">Loops</a></li>
          <li><strong>Functions &amp; Functional:</strong> <a href="https://www.geeksforgeeks.org/python/python-functions/" target="_blank" rel="noopener">Functions</a> · <a href="https://www.geeksforgeeks.org/python/args-kwargs-python/" target="_blank" rel="noopener">*args &amp; **kwargs</a> · <a href="https://www.geeksforgeeks.org/python/decorators-in-python/" target="_blank" rel="noopener">Decorators</a> · <a href="https://www.geeksforgeeks.org/python/python-lambda-anonymous-functions-filter-map-reduce/" target="_blank" rel="noopener">Lambda / Map / Filter</a></li>
          <li><strong>Data Structures &amp; Collections:</strong> <a href="https://www.geeksforgeeks.org/python/python-lists/" target="_blank" rel="noopener">Lists</a> · <a href="https://www.geeksforgeeks.org/python/python-dictionary/" target="_blank" rel="noopener">Dictionary</a> · <a href="https://www.geeksforgeeks.org/python/counters-in-python-set-1/" target="_blank" rel="noopener">Counters</a> · <a href="https://www.geeksforgeeks.org/python/heap-queue-or-heapq-in-python/" target="_blank" rel="noopener">Heapq</a> · <a href="https://www.geeksforgeeks.org/python/deque-in-python/" target="_blank" rel="noopener">Deque</a></li>
          <li><strong>OOP, Files &amp; Exceptions:</strong> <a href="https://www.geeksforgeeks.org/python/python-classes-and-objects/" target="_blank" rel="noopener">Classes</a> · <a href="https://www.geeksforgeeks.org/python/inheritance-in-python/" target="_blank" rel="noopener">Inheritance</a> · <a href="https://www.geeksforgeeks.org/python/data-abstraction-in-python/" target="_blank" rel="noopener">Abstraction</a> · <a href="https://www.geeksforgeeks.org/python/python-exception-handling/" target="_blank" rel="noopener">Exceptions</a> · <a href="https://www.geeksforgeeks.org/python/file-handling-python/" target="_blank" rel="noopener">File Handling</a></li>
          <li><strong>Databases, Data Science &amp; Web:</strong> <a href="https://www.geeksforgeeks.org/python/python-sqlite-connecting-to-database/" target="_blank" rel="noopener">SQLite</a> · <a href="https://www.geeksforgeeks.org/data-science/data-science-with-python-tutorial/" target="_blank" rel="noopener">Data Science</a> · <a href="https://www.geeksforgeeks.org/python/python-web-development/" target="_blank" rel="noopener">Flask / Django</a> · <a href="https://www.geeksforgeeks.org/python/python-interview-questions/" target="_blank" rel="noopener">GFG Interview Qs</a></li>
        </ul>
      </article>`;
  }

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) return renderRoadmap();

    const matchedTopics = [];
    modules.forEach((m) => {
      m.topics.forEach((t) => {
        const hay = `${t.title} ${t.day} ${t.docs.join(" ")} ${t.gotcha}`.toLowerCase();
        if (hay.includes(q)) matchedTopics.push({ mod: m, topic: t });
      });
    });

    const matchedInterviews = interviews.filter((i) =>
      `${i.company} ${i.topic} ${i.question} ${i.answer}`.toLowerCase().includes(q)
    );

    const matchedCoding = coding.filter((c) =>
      `${c.level} ${c.topic} ${c.title} ${c.prompt} ${c.solution}`.toLowerCase().includes(q)
    );

    return `
      <div class="hero-card">
        <h2>Search Results for "${escapeHtml(query)}"</h2>
        <p class="hero-meta">${matchedTopics.length} doc topics · ${matchedInterviews.length} interview Qs · ${matchedCoding.length} coding problems</p>
      </div>
      ${matchedTopics
        .map(
          ({ mod, topic }) => `
        <article class="card">
          <div class="topic-day">${escapeHtml(mod.studyDay)} · ${escapeHtml(topic.day)}</div>
          <h3>${escapeHtml(topic.title)}</h3>
          <ul class="doc-list">${topic.docs.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
          ${renderCodeBlock(topic.code)}
        </article>`
        )
        .join("")}
      ${matchedInterviews
        .map(
          (iq) => `
        <article class="card">
          <span class="badge badge-company">${escapeHtml(iq.company)}</span>
          <h3 style="margin-top:6px;">${escapeHtml(iq.question)}</h3>
          <p style="margin-top:6px; color:var(--muted);">${escapeHtml(iq.answer)}</p>
        </article>`
        )
        .join("")}
      ${matchedCoding
        .map(
          (c) => `
        <article class="card">
          <span class="badge badge-${c.level}">${c.level}</span>
          <h3 style="margin-top:6px;">${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.prompt)}</p>
          ${renderCodeBlock(c.solution)}
        </article>`
        )
        .join("")}`;
  }

  function wireInteractions() {
    document.querySelectorAll("input[data-topic-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.completed[cb.dataset.topicKey] = cb.checked;
        localStorage.setItem("py100_completed", JSON.stringify(state.completed));
        updateProgress();
      });
    });

    document.querySelectorAll("input[data-coding-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.codingDone[cb.dataset.codingId] = cb.checked;
        localStorage.setItem("py100_coding_done", JSON.stringify(state.codingDone));
        cb.closest(".card")?.classList.toggle("card-solved", cb.checked);
        const cntEl = document.getElementById("coding-solved-count");
        if (cntEl) cntEl.textContent = coding.filter((c) => state.codingDone[c.id]).length;
      });
    });

    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.nextElementSibling.innerText;
        navigator.clipboard?.writeText(code);
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1200);
      });
    });

    document.querySelectorAll(".answer-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = btn.nextElementSibling;
        const open = box.classList.toggle("open");
        btn.textContent = open ? "Hide Answer" : "Show Answer";
      });
    });

    document.querySelectorAll("button[data-company]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.companyFilter = btn.dataset.company;
        render();
      });
    });

    document.querySelectorAll("button[data-qtype]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.qtypeFilter = btn.dataset.qtype;
        render();
      });
    });

    document.querySelectorAll("button[data-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dayFilter = btn.dataset.day;
        render();
      });
    });

    document.querySelectorAll("button[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.levelFilter = btn.dataset.level;
        render();
      });
    });

    document.querySelectorAll("button[data-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.statusFilter = btn.dataset.status;
        render();
      });
    });
  }

  function render() {
    setActiveNav();
    const query = searchInput.value;
    if (query.trim()) {
      mainEl.innerHTML = renderSearch(query);
    } else if (state.view === "roadmap") {
      mainEl.innerHTML = renderRoadmap();
    } else if (state.view === "interviews") {
      mainEl.innerHTML = renderInterviews();
    } else if (state.view === "coding") {
      mainEl.innerHTML = renderCoding();
    } else if (state.view === "cheatsheet") {
      mainEl.innerHTML = renderCheatSheet();
    } else {
      mainEl.innerHTML = renderModule(state.view);
    }
    wireInteractions();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.__goView = function (viewId) {
    searchInput.value = "";
    state.view = viewId;
    render();
  };

  window.__goDayPractice = function (dayId) {
    searchInput.value = "";
    state.dayFilter = dayId;
    state.levelFilter = "All";
    state.view = "coding";
    render();
  };

  searchInput.addEventListener("input", () => render());

  const themeSelect = document.getElementById("theme-select");
  function applyTheme(name) {
    document.body.classList.remove("dark", "theme-tokyo", "theme-emerald");
    if (name === "dark") document.body.classList.add("dark");
    else if (name === "tokyo") document.body.classList.add("theme-tokyo");
    else if (name === "emerald") document.body.classList.add("theme-emerald");
    if (themeSelect) themeSelect.value = name;
    localStorage.setItem("py100_theme", name);
  }

  const savedTheme = localStorage.getItem("py100_theme") || "dark";
  applyTheme(savedTheme === "light" ? "light" : savedTheme);

  if (themeSelect) {
    themeSelect.addEventListener("change", (e) => applyTheme(e.target.value));
  }

  document.getElementById("print-btn").addEventListener("click", () => window.print());
  document.getElementById("menu-toggle").addEventListener("click", () => {
    sidebarEl.classList.toggle("open");
  });

  buildSidebar();
  updateProgress();
  render();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById("install-btn");

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.hidden = false;
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installBtn.hidden = true;
    });
  }

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.hidden = true;
  });
})();

