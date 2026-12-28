(function () {
  "use strict";

  const STORAGE_KEY = "c-learning-state-v1";
  const MODULE_ORDER = ["module3", "module4", "module5"];
  const moduleData = window.COURSE_DATA || {};
  const modules = MODULE_ORDER.map((id) => moduleData[id]).filter(Boolean);
  const codeRegistry = new Map();
  let codeId = 0;
  let toastTimer = null;
  let quizResults = {};

  const defaultState = {
    completedTopics: [],
    checkboxes: {},
    quizScores: {},
    revisions: {},
    revisionMode: {},
    theme: "",
    lastVisited: "#home"
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Object.assign({}, defaultState, saved || {});
    } catch (error) {
      console.warn("Could not read saved learning progress.", error);
      return Object.assign({}, defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Could not save learning progress.", error);
      showToast("Progress could not be saved in this browser.");
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightCode(code) {
    const keywordSet = new Set([
      "auto", "break", "case", "char", "const", "continue", "default", "do",
      "double", "else", "enum", "extern", "float", "for", "goto", "if",
      "inline", "int", "long", "register", "restrict", "return", "short",
      "signed", "sizeof", "static", "struct", "switch", "typedef", "union",
      "unsigned", "void", "volatile", "while", "_Bool", "_Complex", "_Imaginary"
    ]);
    const pattern = /(\/\/.*?$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b)/gm;
    let result = "";
    let cursor = 0;
    let match;

    while ((match = pattern.exec(code)) !== null) {
      result += escapeHtml(code.slice(cursor, match.index));
      const token = match[0];
      let className = "";

      if (token.startsWith("//") || token.startsWith("/*")) {
        className = "token-comment";
      } else if (token.startsWith("\"") || token.startsWith("'")) {
        className = "token-string";
      } else if (token.startsWith("#")) {
        className = "token-preprocessor";
      } else if (keywordSet.has(token)) {
        className = "token-keyword";
      } else if (/^\d/.test(token)) {
        className = "token-number";
      }

      result += className
        ? `<span class="${className}">${escapeHtml(token)}</span>`
        : escapeHtml(token);
      cursor = pattern.lastIndex;
    }

    result += escapeHtml(code.slice(cursor));
    return result;
  }

  function registerCode(code) {
    const id = "code-" + (++codeId);
    codeRegistry.set(id, code);
    return id;
  }

  function codeBlock(code, title, lineExplanations) {
    const id = registerCode(code);
    const body = lineExplanations
      ? renderCodeLines(code, lineExplanations)
      : highlightCode(code);
    return `
      <div class="code-shell">
        <div class="code-toolbar">
          <strong>${escapeHtml(title || "C code")}</strong>
          <button class="copy-button" type="button" data-copy-id="${id}" aria-label="Copy ${escapeHtml(title || "code")}">Copy</button>
        </div>
        <pre><code>${body}</code></pre>
      </div>
    `;
  }

  function renderCodeLines(code, explanations) {
    return code.split("\n").map((line, index) => {
      const explanation = explanations[index] || "";
      return `
        <button class="line-code" type="button" data-line-index="${index}" data-line-explanation="${escapeHtml(explanation)}" aria-label="Explain line ${index + 1}">
          <span class="line-number">${index + 1}</span>
          <span>${highlightCode(line) || " "}</span>
        </button>
      `;
    }).join("");
  }

  function copyCode(id) {
    const code = codeRegistry.get(id);
    if (code === undefined) {
      showToast("That code block is no longer available.");
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).then(
        () => showToast("Code copied."),
        () => fallbackCopy(code)
      );
    } else {
      fallbackCopy(code);
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast("Code copied.");
    } catch (error) {
      console.error("Could not copy code.", error);
      showToast("Copy failed. Select the code and copy it manually.");
    }
    textarea.remove();
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function getModule(id) {
    return modules.find((module) => module.id === id);
  }

  function getAllTopics(module) {
    return (module.chapters || []).flatMap((chapter) =>
      (chapter.topics || []).map((topic) => ({
        chapter,
        topic
      }))
    );
  }

  function getTopic(moduleId, topicId) {
    const module = getModule(moduleId);
    const found = getAllTopics(module || { chapters: [] }).find((item) => item.topic.id === topicId);
    return found || null;
  }

  function moduleProgress(module) {
    const topics = getAllTopics(module);
    if (!topics.length) return 0;
    const completed = topics.filter((item) => state.completedTopics.includes(item.topic.id)).length;
    return Math.round((completed / topics.length) * 100);
  }

  function moduleTabs(moduleId, active) {
    const tabs = [
      ["overview", "Overview"],
      ["topics", "Topics"],
      ["practice", "Practice Programs"],
      ["questions", "Question Bank"],
      ["quiz", "Quiz"],
      ["revision", "Quick Revision"]
    ];
    return `
      <nav class="tab-row" aria-label="Module sections">
        ${tabs.map(([key, label]) => `
          <a class="tab ${active === key ? "is-active" : ""}" href="#module/${moduleId}/${key}" ${active === key ? 'aria-current="page"' : ""}>${label}</a>
        `).join("")}
      </nav>
    `;
  }

  function renderHome() {
    const continueHash = state.lastVisited && state.lastVisited !== "#home"
      ? state.lastVisited
      : "#module/module4/overview";
    const cards = modules.map((module) => {
      const progress = moduleProgress(module);
      const coming = module.status === "coming-soon";
      return `
        <article class="card module-card ${coming ? "is-coming" : ""}">
          ${coming ? '<span class="status-pill">Coming soon</span>' : ""}
          <h3>${escapeHtml(module.title)}</h3>
          <p>${escapeHtml(module.description)}</p>
          <div class="progress-track" aria-label="${progress}% complete">
            <div class="progress-fill" style="width:${progress}%"></div>
          </div>
          <div class="progress-label">
            <span>${progress}% complete</span>
            <span>${getAllTopics(module).length} topics</span>
          </div>
          ${coming
            ? '<button class="button secondary" type="button" disabled>Available after approval</button>'
            : `<a class="button" href="#module/${module.id}/overview">Open module</a>`}
        </article>
      `;
    }).join("");

    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <section class="hero">
          <span class="hero-kicker">C Programming Learning Hub</span>
          <span class="hero-index" aria-hidden="true">01</span>
          <h1>C Programming, from first line to first program.</h1>
          <p>Learn C in small steps with clear explanations, worked examples, memory diagrams, practice programs, quizzes, and offline progress saving.</p>
          <a class="button light" href="${continueHash}">Continue Learning</a>
        </section>

        <div class="section-heading">
          <div>
            <h2>Choose a module</h2>
            <p>Module 4 is complete. Modules 3 and 5 will be added after the model is approved.</p>
          </div>
        </div>
        <div class="module-grid">${cards}</div>

        <div class="section-heading">
          <div>
            <h2>How to learn here</h2>
            <p>Read, try, check, and then mark a topic complete.</p>
          </div>
        </div>
        <div class="card-grid">
          <article class="card"><h3>1. Understand</h3><p>Start with an easy explanation and a real-life analogy.</p></article>
          <article class="card"><h3>2. Try</h3><p>Run the step visualiser or change values in a JavaScript simulation.</p></article>
          <article class="card"><h3>3. Check</h3><p>Use mini quizzes, the question bank, and the final module quiz.</p></article>
        </div>
      </div>
    `;
  }

  function renderModuleOverview(moduleId) {
    const module = getModule(moduleId);
    if (!module) return renderNotFound();
    const progress = moduleProgress(module);
    const topics = getAllTopics(module);

    if (module.status === "coming-soon") {
      document.getElementById("view").innerHTML = `
        <div class="view-container">
          <header class="page-header">
            <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)}</div>
            <h1>${escapeHtml(module.title)}</h1>
            <p>${escapeHtml(module.description)}</p>
          </header>
          ${moduleTabs(moduleId, "overview")}
          <div class="empty-state">
            <h2>Coming after Module 4 approval</h2>
            <p>This module is intentionally empty in the model phase.</p>
          </div>
        </div>
      `;
      return;
    }

    const chapterCards = module.chapters.map((chapter) => `
      <article class="card">
        <h3>${escapeHtml(chapter.title)}</h3>
        <p>${chapter.topics.length} topics</p>
        <a class="button secondary small" href="#module/${module.id}/topics">View topics</a>
      </article>
    `).join("");

    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <header class="page-header">
          <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)}</div>
          <h1>${escapeHtml(module.title)}</h1>
          <p>${escapeHtml(module.description)}</p>
        </header>
        ${moduleTabs(moduleId, "overview")}
        <section class="content-section">
          <h2>Module progress</h2>
          <div class="progress-track" aria-label="${progress}% complete">
            <div class="progress-fill" style="width:${progress}%"></div>
          </div>
          <div class="progress-label">
            <span>${progress}% complete</span>
            <span>${topics.length} topics</span>
          </div>
        </section>
        <div class="section-heading">
          <div><h2>Chapters</h2><p>Build the idea step by step.</p></div>
        </div>
        <div class="card-grid">${chapterCards}</div>
      </div>
    `;
  }

  function renderTopicsPage(moduleId) {
    const module = getModule(moduleId);
    if (!module) return renderNotFound();
    if (module.status === "coming-soon") return renderModuleOverview(moduleId);

    const chapters = module.chapters.map((chapter) => `
      <section class="content-section">
        <h2>${escapeHtml(chapter.title)}</h2>
        ${chapter.topics.map((topic) => {
          const complete = state.completedTopics.includes(topic.id);
          return `
            <a class="topic-link" href="#module/${module.id}/topic/${topic.id}">
              <span class="completion-tick ${complete ? "is-complete" : ""}" aria-hidden="true">✓</span>
              <span>${escapeHtml(topic.title)}</span>
            </a>
          `;
        }).join("")}
      </section>
    `).join("");

    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <header class="page-header">
          <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)} / Topics</div>
          <h1>Topics</h1>
          <p>Open one topic at a time and mark it complete when you can explain it in your own words.</p>
        </header>
        ${moduleTabs(moduleId, "topics")}
        ${chapters}
      </div>
    `;
  }

  function renderTopic(moduleId, topicId) {
    const module = getModule(moduleId);
    const found = getTopic(moduleId, topicId);
    if (!module || !found) return renderNotFound();

    const topic = found.topic;
    const allTopics = getAllTopics(module);
    const topicIndex = allTopics.findIndex((item) => item.topic.id === topicId);
    const previous = allTopics[topicIndex - 1];
    const next = allTopics[topicIndex + 1];
    const complete = state.completedTopics.includes(topic.id);
    const checkboxes = state.checkboxes[topic.id] || [];
    const visualizers = topic.visualizers || (topic.visualizer ? [topic.visualizer] : []);

    const goals = (topic.learningGoals || []).map((goal) => `<li>${escapeHtml(goal)}</li>`).join("");
    const explanation = (topic.explanation || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
    const keyPoints = (topic.keyPoints || []).map((point) => `<li>${escapeHtml(point)}</li>`).join("");
    const mistakes = (topic.mistakes || []).map((mistake) => `<li>${escapeHtml(mistake)}</li>`).join("");
    const understanding = (topic.understanding || []).map((item, index) => `
      <label>
        <input type="checkbox" data-understanding-topic="${topic.id}" data-understanding-index="${index}" ${checkboxes[index] ? "checked" : ""}>
        <span>${escapeHtml(item)}</span>
      </label>
    `).join("");

    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <header class="page-header">
          <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)} / ${escapeHtml(found.chapter.title)}</div>
          <h1>${escapeHtml(topic.title)}</h1>
          <p>${escapeHtml(topic.summary || "Learn the idea, inspect a worked example, and check your understanding.")}</p>
        </header>
        ${moduleTabs(moduleId, "topics")}

        <section class="content-section">
          <h2>Learning goals</h2>
          <ul>${goals}</ul>
        </section>

        <section class="content-section">
          <h2>Simple explanation</h2>
          ${explanation}
          ${topic.analogy ? `<div class="info-box"><span class="box-title">Real-life analogy</span>${escapeHtml(topic.analogy)}</div>` : ""}
        </section>

        <section class="content-section">
          <div class="key-box">
            <span class="box-title">Key points</span>
            <ul>${keyPoints}</ul>
          </div>
          ${renderSyntax(topic.syntax)}
        </section>

        <section class="content-section">
          <h2>Worked example</h2>
          ${codeBlock(topic.example.code, topic.example.title || "Worked C example", topic.example.lineExplanations)}
          <div class="line-explanation" data-line-explanation>Click a code line to see what it does.</div>
          ${topic.example.output ? `
            <h3>Sample output</h3>
            ${codeBlock(topic.example.output, "Sample output")}
          ` : ""}
        </section>

        ${topic.diagram ? `<section class="content-section"><h2>Memory or flow diagram</h2>${renderDiagram(topic.diagram)}</section>` : ""}

        ${mistakes.length ? `
          <section class="content-section">
            <div class="mistake-box">
              <span class="box-title">Common mistakes</span>
              <ul>${mistakes}</ul>
            </div>
          </section>
        ` : ""}

        ${visualizers.length ? `<section class="content-section"><h2>Step-by-step visualiser</h2>${visualizers.map(renderVisualizer).join("")}</section>` : ""}
        ${topic.tryIt ? `<section class="content-section"><h2>Try It</h2>${renderTryIt(topic.tryIt)}</section>` : ""}

        <section class="content-section">
          <h2>Check your understanding</h2>
          <div class="checklist">${understanding}</div>
          ${renderMiniQuiz(topic.id, topic.miniQuiz || [])}
        </section>

        <section class="content-section">
          <div class="tip-box">
            <span class="box-title">Online compiler tip</span>
            For real practice, paste the C code into a free online C compiler. A useful plain-text address is https://www.programiz.com/c-programming/online-compiler/
          </div>
        </section>

        <div class="topic-nav">
          ${previous ? `<a class="button secondary" href="#module/${module.id}/topic/${previous.topic.id}">← Previous: ${escapeHtml(previous.topic.title)}</a>` : '<span></span>'}
          ${next ? `<a class="button" href="#module/${module.id}/topic/${next.topic.id}">Next: ${escapeHtml(next.topic.title)} →</a>` : '<span></span>'}
        </div>
        <div style="margin-top:18px">
          <button class="button ${complete ? "secondary" : ""}" type="button" data-mark-complete="${topic.id}">
            ${complete ? "✓ Topic Completed" : "Mark as Completed"}
          </button>
        </div>
      </div>
    `;
  }

  function renderSyntax(syntax) {
    if (!syntax) return "";
    const parts = (syntax.parts || []).map((part) => `
      <div class="syntax-part">
        <dt>${escapeHtml(part.label)}</dt>
        <dd>${escapeHtml(part.description)}</dd>
      </div>
    `).join("");
    return `
      <div class="syntax-box">
        <h3>Syntax</h3>
        <code>${escapeHtml(syntax.format || "")}</code>
        <dl class="syntax-parts">${parts}</dl>
      </div>
    `;
  }

  function renderDiagram(diagram) {
    if (diagram.type === "memory") {
      return `
        <div class="diagram">
          <div class="memory-row">
            ${(diagram.cells || []).map((cell) => `
              <div class="memory-cell"><small>${escapeHtml(cell.index)}</small>${escapeHtml(cell.value)}</div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (diagram.type === "call-stack") {
      return `
        <div class="diagram">
          <div class="call-stack">
            ${(diagram.frames || []).map((frame) => `
              <div class="stack-frame"><strong>${escapeHtml(frame.title)}</strong><small>${escapeHtml(frame.detail)}</small></div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (diagram.type === "pointer") {
      return `
        <div class="diagram">
          <div class="pointer-diagram">
            <div class="address-box"><strong>${escapeHtml(diagram.variable)}</strong><small>${escapeHtml(diagram.value)}</small></div>
            <span class="pointer-arrow" aria-hidden="true">←</span>
            <div class="address-box"><strong>${escapeHtml(diagram.pointer)}</strong><small>${escapeHtml(diagram.address)}</small></div>
          </div>
        </div>
      `;
    }

    if (diagram.type === "call-value-ref") {
      return `
        <div class="diagram">
          <table class="comparison-table">
            <thead><tr><th>Call by value</th><th>Call by reference</th></tr></thead>
            <tbody><tr><td>${escapeHtml(diagram.value)}</td><td>${escapeHtml(diagram.reference)}</td></tr></tbody>
          </table>
        </div>
      `;
    }

    if (diagram.type === "grid") {
      return `
        <div class="diagram">
          <table class="comparison-table">
            ${(diagram.rows || []).map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
          </table>
        </div>
      `;
    }

    const nodes = diagram.nodes || [];
    return `
      <div class="diagram">
        <div class="function-flow">
          ${nodes.map((node, index) => `
            ${index ? '<span class="flow-arrow" aria-hidden="true">→</span>' : ""}
            <div class="flow-node">${escapeHtml(node)}</div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderMiniQuiz(topicId, questions) {
    if (!questions.length) return "";
    return `
      <div class="mini-quiz">
        <h3>Mini quiz</h3>
        ${questions.map((question, questionIndex) => `
          <div class="quiz-question">
            <h4>${questionIndex + 1}. ${escapeHtml(question.question)}</h4>
            ${question.options.map((option, optionIndex) => `
              <label class="quiz-option">
                <input type="radio" name="mini-${topicId}-${questionIndex}" data-mini-topic="${topicId}" data-mini-question="${questionIndex}" data-mini-answer="${optionIndex}">
                <span>${escapeHtml(option)}</span>
              </label>
            `).join("")}
            <div class="feedback" data-mini-feedback="${questionIndex}" data-mini-correct="${question.answer}" data-mini-explanation="${escapeHtml(question.explanation)}"></div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderVisualizer(visualizer) {
    const id = "viz-" + visualizer.id;
    return `
      <div class="visualizer" id="${id}" data-visualizer="${escapeHtml(visualizer.id)}" data-step="0">
        <h3>${escapeHtml(visualizer.title)}</h3>
        <div class="visualizer-controls">
          <button class="button small" type="button" data-viz-next="${escapeHtml(visualizer.id)}">Next Step</button>
          <button class="button ghost small" type="button" data-viz-reset="${escapeHtml(visualizer.id)}">Reset</button>
        </div>
        <div class="visualizer-code">${visualizer.code.split("\n").map((line, index) => `<div class="visualizer-line" data-viz-line="${index + 1}">${escapeHtml(line) || " "}</div>`).join("")}</div>
        <div class="viz-state" data-viz-state="${escapeHtml(visualizer.id)}"></div>
      </div>
    `;
  }

  function updateVisualizer(id, stepIndex) {
    const topic = modules.flatMap((module) => getAllTopics(module).map((item) => item.topic)).find((item) =>
      (item.visualizer && item.visualizer.id === id) ||
      (item.visualizers && item.visualizers.some((itemVisualizer) => itemVisualizer.id === id))
    );
    if (!topic) return;
    const visualizer = topic.visualizer && topic.visualizer.id === id
      ? topic.visualizer
      : topic.visualizers.find((itemVisualizer) => itemVisualizer.id === id);
    const container = document.getElementById("viz-" + id);
    if (!container) return;
    const safeIndex = Math.max(0, Math.min(stepIndex, visualizer.steps.length - 1));
    const step = visualizer.steps[safeIndex];
    container.dataset.step = safeIndex;

    container.querySelectorAll("[data-viz-line]").forEach((line) => {
      line.classList.toggle("is-current", Number(line.dataset.vizLine) === step.line);
    });

    const values = Object.entries(step.values || {}).map(([key, value]) =>
      `<div><strong>${escapeHtml(key)}</strong>: ${escapeHtml(value)}</div>`
    ).join("");
    const memory = (step.memory || []).map((item) =>
      `<div class="memory-cell"><small>${escapeHtml(item.label)}</small>${escapeHtml(item.value)}</div>`
    ).join("");
    const stack = (step.stack || []).map((frame) =>
      `<div class="stack-frame"><strong>${escapeHtml(frame.title)}</strong><small>${escapeHtml(frame.detail)}</small></div>`
    ).join("");

    container.querySelector("[data-viz-state]").innerHTML = `
      <div class="state-panel">
        <div class="state-card"><strong>Variable values</strong>${values || "No values yet."}</div>
        <div class="state-card"><strong>What is happening?</strong>${escapeHtml(step.explanation)}</div>
      </div>
      ${memory ? `<div class="diagram"><div class="memory-row">${memory}</div></div>` : ""}
      ${stack ? `<div class="diagram"><div class="call-stack">${stack}</div></div>` : ""}
    `;

    const nextButton = container.querySelector("[data-viz-next]");
    nextButton.textContent = safeIndex === visualizer.steps.length - 1 ? "Restart" : "Next Step";
  }

  function renderTryIt(tryIt) {
    const inputs = (tryIt.inputs || []).map((input) => `
      <label class="field">
        <span>${escapeHtml(input.label)}</span>
        <input type="${escapeHtml(input.type || "number")}" data-try-input="${escapeHtml(input.name)}" value="${escapeHtml(input.default)}" min="${escapeHtml(input.min ?? "")}" max="${escapeHtml(input.max ?? "")}">
      </label>
    `).join("");
    return `
      <div class="try-it" data-try-it="${escapeHtml(tryIt.type)}">
        <p>${escapeHtml(tryIt.description)}</p>
        <div class="try-it-controls">${inputs}<button class="button small" type="button" data-run-sim="${escapeHtml(tryIt.type)}">Run simulation</button></div>
        <div class="try-output" data-try-output>Output appears here.</div>
        <p><small>Simulation only — this is not a real C compiler.</small></p>
      </div>
    `;
  }

  function simulateTryIt(type, values) {
    if (type === "factorial") {
      const n = Number(values.n);
      if (!Number.isInteger(n) || n < 0) return "Enter a whole number of 0 or more.";
      let result = 1;
      for (let i = 2; i <= n; i += 1) result *= i;
      return `${n}! = ${result}`;
    }

    if (type === "fibonacci") {
      const count = Number(values.count);
      if (!Number.isInteger(count) || count < 1 || count > 20) return "Enter a whole number from 1 to 20.";
      const sequence = [];
      for (let i = 0; i < count; i += 1) {
        sequence.push(i < 2 ? i : sequence[i - 1] + sequence[i - 2]);
      }
      return sequence.join(", ");
    }

    if (type === "swap") {
      const a = Number(values.a);
      const b = Number(values.b);
      return `Call by value: original a=${a}, b=${b}\nCall by reference: after swap a=${b}, b=${a}`;
    }

    if (type === "function") {
      const a = Number(values.a);
      const b = Number(values.b);
      return `sum(${a}, ${b}) = ${a + b}`;
    }

    if (type === "string-reverse") {
      const text = String(values.text || "");
      return text.split("").reverse().join("");
    }

    if (type === "strlen") {
      const text = String(values.text || "");
      return `strlen("${text}") = ${text.length}`;
    }

    if (type === "pair-sum") {
      const numbers = String(values.numbers || "").split(/[,\s]+/).map(Number).filter(Number.isFinite);
      const target = Number(values.target);
      const pairs = [];
      for (let i = 0; i < numbers.length; i += 1) {
        for (let j = i + 1; j < numbers.length; j += 1) {
          if (numbers[i] + numbers[j] === target) pairs.push(`(${i}, ${j})`);
        }
      }
      return pairs.length ? `Pairs: ${pairs.join(", ")}` : "No pair found.";
    }

    return "No simulation is available for this example.";
  }

  function renderPractice(moduleId) {
    const module = getModule(moduleId);
    if (!module) return renderNotFound();
    const labs = module.labPrograms && module.labPrograms.length
      ? module.labPrograms
      : (getModule("module4").labPrograms || []);
    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <header class="page-header">
          <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)} / Practice Programs</div>
          <h1>Practice Programs</h1>
          <p>Read the aim, follow the algorithm, inspect the flowchart, and type the code yourself.</p>
        </header>
        ${moduleTabs(moduleId, "practice")}
        ${labs.length ? labs.map(renderLab).join("") : '<div class="empty-state">Practice programs are not included in this model phase.</div>'}
      </div>
    `;
  }

  function renderLab(lab) {
    const algorithm = (lab.algorithm || []).map((step) => `<li>${escapeHtml(step)}</li>`).join("");
    const viva = (lab.viva || []).map((item) => `
      <details>
        <summary>${escapeHtml(item.question)}</summary>
        <p>${escapeHtml(item.answer)}</p>
      </details>
    `).join("");
    return `
      <article class="lab-card">
        <h2>${escapeHtml(lab.title)}</h2>
        <p><strong>Aim:</strong> ${escapeHtml(lab.aim)}</p>
        <h3>Algorithm</h3>
        <ol>${algorithm}</ol>
        ${lab.flowchart ? `<h3>Flowchart</h3><div class="diagram">${lab.flowchart}</div>` : ""}
        ${codeBlock(lab.code, lab.title + " — C code")}
        <h3>Sample input</h3>
        ${codeBlock(lab.input || "No input.", "Sample input")}
        <h3>Sample output</h3>
        ${codeBlock(lab.output || "No output.", "Sample output")}
        <h3>Viva questions</h3>
        ${viva}
      </article>
    `;
  }

  function renderQuestionBank(moduleId) {
    const module = getModule(moduleId);
    if (!module) return renderNotFound();
    const questions = module.questionBank || [];
    const revisionOnly = Boolean(state.revisionMode[moduleId]);
    const visible = revisionOnly
      ? questions.filter((question) => !state.revisions[question.id])
      : questions;

    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <header class="page-header">
          <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)} / Question Bank</div>
          <h1>Question Bank</h1>
          <p>Try each answer before opening the model answer. Mark it revised only when you can explain it.</p>
        </header>
        ${moduleTabs(moduleId, "questions")}
        <div class="question-actions">
          <button class="button ${revisionOnly ? "secondary" : ""}" type="button" data-revision-mode="${moduleId}">
            ${revisionOnly ? "Show all questions" : "Revision mode: unrevised only"}
          </button>
        </div>
        ${visible.length ? visible.map(renderQuestion).join("") : '<div class="empty-state">No unrevised questions remain.</div>'}
      </div>
    `;
  }

  function renderQuestion(question) {
    const revised = Boolean(state.revisions[question.id]);
    const answer = question.answer || {};
    return `
      <article class="question-card">
        <h3>${escapeHtml(question.question)}</h3>
        <p><strong>${question.marks} marks</strong></p>
        <button class="button secondary" type="button" data-toggle-answer="${question.id}" aria-expanded="false">Show Answer</button>
        <div class="question-answer" data-answer="${question.id}">
          ${answer.definition ? `<h4>Definition / explanation</h4><p>${escapeHtml(answer.definition)}</p>` : ""}
          ${answer.syntax ? `<h4>Syntax</h4>${codeBlock(answer.syntax, "Syntax")}` : ""}
          ${answer.program ? `<h4>Program</h4>${codeBlock(answer.program, "Model C program")}` : ""}
          ${answer.output ? `<h4>Sample run</h4>${codeBlock(answer.output, "Sample output")}` : ""}
          ${answer.conclusion ? `<h4>Conclusion</h4><p>${escapeHtml(answer.conclusion)}</p>` : ""}
        </div>
        <label class="revision-toggle">
          <input type="checkbox" data-revision="${question.id}" ${revised ? "checked" : ""}>
          Mark as Revised
        </label>
      </article>
    `;
  }

  function renderQuiz(moduleId) {
    const module = getModule(moduleId);
    if (!module) return renderNotFound();
    const quiz = module.quiz || [];
    const best = state.quizScores[moduleId] ? state.quizScores[moduleId].best : null;
    const result = quizResults[moduleId];

    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <header class="page-header">
          <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)} / Quiz</div>
          <h1>Module Quiz</h1>
          <p>Answer all questions, submit, and read the explanation for every answer.</p>
        </header>
        ${moduleTabs(moduleId, "quiz")}
        ${best !== null ? `<div class="quiz-score">Best score: ${best}/${quiz.length}</div>` : ""}
        ${result ? renderQuizResult(module, result) : renderQuizForm(module, quiz)}
      </div>
    `;
  }

  function renderQuizForm(module, quiz) {
    return `
      <form class="quiz-panel" data-quiz-form="${module.id}">
        ${quiz.map((question, index) => `
          <fieldset class="quiz-question">
            <legend><strong>${index + 1}. ${escapeHtml(question.question)}</strong></legend>
            ${question.options.map((option, optionIndex) => `
              <label class="quiz-option">
                <input type="radio" name="quiz-${index}" value="${optionIndex}" required>
                <span>${escapeHtml(option)}</span>
              </label>
            `).join("")}
          </fieldset>
        `).join("")}
        <button class="button" type="submit">Submit Quiz</button>
      </form>
    `;
  }

  function renderQuizResult(module, result) {
    return `
      <div class="quiz-panel">
        <div class="quiz-score">Your score: ${result.score}/${module.quiz.length}</div>
        ${module.quiz.map((question, index) => {
          const selected = result.answers[index];
          const correct = selected === question.answer;
          return `
            <div class="quiz-result">
              <h3>${index + 1}. ${escapeHtml(question.question)}</h3>
              <p><strong>${correct ? "Correct" : "Not correct"}</strong></p>
              <p>Correct answer: ${escapeHtml(question.options[question.answer])}</p>
              <p>${escapeHtml(question.explanation)}</p>
            </div>
          `;
        }).join("")}
        <button class="button" type="button" data-quiz-retry="${module.id}">Retry Quiz</button>
      </div>
    `;
  }

  function renderRevision(moduleId) {
    const module = getModule(moduleId);
    if (!module) return renderNotFound();
    const cards = (module.quickRevision || []).map((item) => `
      <article class="revision-card">
        <h3>${escapeHtml(item.title)}</h3>
        ${item.items ? `<ul>${item.items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul>` : ""}
        ${item.code ? codeBlock(item.code, item.title) : ""}
      </article>
    `).join("");

    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <header class="page-header">
          <div class="breadcrumb">Course / ${escapeHtml(module.shortTitle)} / Quick Revision</div>
          <h1>Quick Revision</h1>
          <p>A printable one-screen summary of syntax and important functions.</p>
        </header>
        ${moduleTabs(moduleId, "revision")}
        <button class="button secondary" type="button" data-print>Print / Save PDF</button>
        <div class="quick-revision">${cards}</div>
      </div>
    `;
  }

  function renderNotFound() {
    document.getElementById("view").innerHTML = `
      <div class="view-container">
        <div class="empty-state">
          <h1>Page not found</h1>
          <p>That course page does not exist.</p>
          <a class="button" href="#home">Go Home</a>
        </div>
      </div>
    `;
  }

  function buildSidebar() {
    const nav = document.getElementById("course-nav");
    nav.innerHTML = modules.map((module) => {
      const chapters = (module.chapters || []).map((chapter) => `
        <details ${module.id === "module4" ? "open" : ""}>
          <summary>${escapeHtml(chapter.title)}</summary>
          <div class="chapter-list">
            ${chapter.topics.map((topic) => {
              const complete = state.completedTopics.includes(topic.id);
              return `
                <button class="topic-link" type="button" data-navigate="#module/${module.id}/topic/${topic.id}">
                  <span class="completion-tick ${complete ? "is-complete" : ""}" aria-hidden="true">✓</span>
                  <span>${escapeHtml(topic.title)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </details>
      `).join("");
      return `
        <details ${module.id === "module4" ? "open" : ""}>
          <summary>${escapeHtml(module.shortTitle)}</summary>
          <div class="chapter-list">
            <a class="chapter-link" href="#module/${module.id}/overview">Overview</a>
            ${chapters || '<span class="chapter-link">Coming soon</span>'}
          </div>
        </details>
      `;
    }).join("");
  }

  function searchTopics(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    const results = [];
    modules.forEach((module) => {
      getAllTopics(module).forEach((item) => {
        const haystack = `${module.title} ${item.chapter.title} ${item.topic.title} ${(item.topic.summary || "")}`.toLowerCase();
        if (haystack.includes(normalized)) {
          results.push({
            label: `${module.shortTitle} / ${item.topic.title}`,
            hash: `#module/${module.id}/topic/${item.topic.id}`
          });
        }
      });
    });
    return results.slice(0, 10);
  }

  function parseRoute() {
    const hash = location.hash || "#home";
    const parts = hash.replace(/^#/, "").split("/").filter(Boolean);
    if (parts[0] === "module" && parts.length >= 3) {
      return {
        moduleId: parts[1],
        section: parts[2],
        topicId: parts[3] || ""
      };
    }
    return { section: "home" };
  }

  function renderRoute() {
    const route = parseRoute();
    state.lastVisited = location.hash || "#home";
    saveState();
    document.getElementById("main-content").focus({ preventScroll: true });

    if (route.section === "home") {
      renderHome();
      return;
    }

    if (route.section === "topic") {
      renderTopic(route.moduleId, route.topicId);
      return;
    }

    const handlers = {
      overview: renderModuleOverview,
      topics: renderTopicsPage,
      practice: renderPractice,
      questions: renderQuestionBank,
      quiz: renderQuiz,
      revision: renderRevision
    };
    if (handlers[route.section]) {
      handlers[route.section](route.moduleId);
    } else {
      renderNotFound();
    }
  }

  function navigate(hash) {
    if (location.hash === hash) {
      renderRoute();
    } else {
      location.hash = hash;
    }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const toggle = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");
    if (toggle) toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function initTheme() {
    applyTheme(state.theme || "dark");
  }

  function handleClick(event) {
    const target = event.target.closest("[data-copy-id], [data-line-index], [data-viz-next], [data-viz-reset], [data-run-sim], [data-toggle-answer], [data-revision-mode], [data-mark-complete], [data-quiz-retry], [data-print], [data-navigate]");
    if (!target) return;

    if (target.dataset.copyId) copyCode(target.dataset.copyId);

    if (target.dataset.lineIndex !== undefined) {
      const explanation = target.dataset.lineExplanation;
      const panel = document.querySelector("[data-line-explanation]");
      document.querySelectorAll(".line-code").forEach((line) => line.classList.remove("is-selected"));
      target.classList.add("is-selected");
      if (panel) panel.textContent = explanation || "No extra explanation is available for this line.";
    }

    if (target.dataset.vizNext) {
      const container = document.getElementById("viz-" + target.dataset.vizNext);
      const current = Number(container.dataset.step);
      const visualizer = modules
        .flatMap((module) => getAllTopics(module).map((item) => item.topic))
        .flatMap((item) => item.visualizers || (item.visualizer ? [item.visualizer] : []))
        .find((item) => item.id === target.dataset.vizNext);
      const next = current >= visualizer.steps.length - 1 ? 0 : current + 1;
      updateVisualizer(target.dataset.vizNext, next);
    }

    if (target.dataset.vizReset) updateVisualizer(target.dataset.vizReset, 0);

    if (target.dataset.runSim) {
      const box = target.closest("[data-try-it]");
      const values = {};
      box.querySelectorAll("[data-try-input]").forEach((input) => {
        values[input.dataset.tryInput] = input.value;
      });
      box.querySelector("[data-try-output]").textContent = simulateTryIt(target.dataset.runSim, values);
    }

    if (target.dataset.toggleAnswer) {
      const answer = document.querySelector(`[data-answer="${target.dataset.toggleAnswer}"]`);
      const open = answer.classList.toggle("is-open");
      target.setAttribute("aria-expanded", String(open));
      target.textContent = open ? "Hide Answer" : "Show Answer";
    }

    if (target.dataset.revisionMode) {
      const moduleId = target.dataset.revisionMode;
      state.revisionMode[moduleId] = !state.revisionMode[moduleId];
      saveState();
      renderQuestionBank(moduleId);
    }

    if (target.dataset.markComplete) {
      const topicId = target.dataset.markComplete;
      if (state.completedTopics.includes(topicId)) {
        state.completedTopics = state.completedTopics.filter((id) => id !== topicId);
      } else {
        state.completedTopics.push(topicId);
      }
      saveState();
      buildSidebar();
      renderRoute();
      showToast(state.completedTopics.includes(topicId) ? "Topic marked complete." : "Topic marked incomplete.");
    }

    if (target.dataset.quizRetry) {
      delete quizResults[target.dataset.quizRetry];
      renderQuiz(target.dataset.quizRetry);
    }

    if (target.hasAttribute("data-print")) window.print();

    if (target.dataset.navigate) navigate(target.dataset.navigate);
  }

  function handleChange(event) {
    const target = event.target;

    if (target.dataset.miniAnswer !== undefined) {
      const questionIndex = Number(target.dataset.miniQuestion);
      const feedback = document.querySelector(`[data-mini-feedback="${questionIndex}"]`);
      if (!feedback) return;
      const selected = Number(target.dataset.miniAnswer);
      const correct = Number(feedback.dataset.miniCorrect);
      feedback.classList.add("is-visible");
      feedback.classList.toggle("is-correct", selected === correct);
      feedback.classList.toggle("is-wrong", selected !== correct);
      feedback.textContent = selected === correct
        ? `Correct. ${feedback.dataset.miniExplanation}`
        : `Not quite. ${feedback.dataset.miniExplanation}`;
    }

    if (target.dataset.understandingTopic) {
      const topicId = target.dataset.understandingTopic;
      const index = Number(target.dataset.understandingIndex);
      state.checkboxes[topicId] = state.checkboxes[topicId] || [];
      state.checkboxes[topicId][index] = target.checked;
      saveState();
    }

    if (target.dataset.revision) {
      state.revisions[target.dataset.revision] = target.checked;
      saveState();
    }
  }

  function handleSubmit(event) {
    const form = event.target.closest("[data-quiz-form]");
    if (!form) return;
    event.preventDefault();
    const moduleId = form.dataset.quizForm;
    const module = getModule(moduleId);
    const answers = [];
    let score = 0;

    module.quiz.forEach((question, index) => {
      const selected = form.querySelector(`input[name="quiz-${index}"]:checked`);
      const answer = selected ? Number(selected.value) : -1;
      answers.push(answer);
      if (answer === question.answer) score += 1;
    });

    const previous = state.quizScores[moduleId] || { best: 0, attempts: 0 };
    state.quizScores[moduleId] = {
      best: Math.max(previous.best, score),
      attempts: previous.attempts + 1
    };
    saveState();
    quizResults[moduleId] = { score, answers };
    renderQuiz(moduleId);
  }

  function handleSearch(event) {
    const results = searchTopics(event.target.value);
    const container = document.getElementById("search-results");
    container.classList.toggle("is-open", Boolean(event.target.value.trim()));
    container.innerHTML = results.length
      ? results.map((result) => `<button class="search-result" type="button" data-navigate="${result.hash}">${escapeHtml(result.label)}</button>`).join("")
      : '<span class="search-result">No matching topics.</span>';
  }

  function init() {
    initTheme();
    buildSidebar();
    renderRoute();

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      state.theme = theme;
      saveState();
      applyTheme(theme);
    });

    document.getElementById("menu-toggle").addEventListener("click", () => {
      const sidebar = document.getElementById("sidebar");
      const open = sidebar.classList.toggle("is-open");
      document.getElementById("menu-toggle").setAttribute("aria-expanded", String(open));
    });

    document.getElementById("site-search").addEventListener("input", handleSearch);
    document.addEventListener("click", handleClick);
    document.addEventListener("change", handleChange);
    document.addEventListener("submit", handleSubmit);
    window.addEventListener("hashchange", () => {
      renderRoute();
      buildSidebar();
      document.getElementById("sidebar").classList.remove("is-open");
    });
  }

  init();
})();
