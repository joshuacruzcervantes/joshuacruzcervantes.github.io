/**
 * quiz-common.js
 * --------------
 * Runs all three quizzes (course, pathways, IT path). Each quiz page only holds
 * its own words and scores, and calls startQuiz({...}) at the bottom.
 *
 * Languages: every text is a list of three: [English, Tagalog, Taglish].
 * A text that is the same in all three can be written once, without a list.
 * The choice is remembered, also between quizzes and the /quiz page. A link can
 * force one: course-quiz.html?lang=en (or tl, or tg).
 */
(() => {
  const LANGS = [["en", "English"], ["tl", "Tagalog"], ["tg", "Taglish"]];
  const STORE = "sv-quiz-lang"; // same name in components/QuizHub.tsx

  const icon = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const FOLLOW = [
    ["Facebook", "https://www.facebook.com/sirvantes.fb", icon("M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 22 12z")],
    ["TikTok", "https://www.tiktok.com/@sirvantes.tt", icon("M16.5 3c.3 2.1 1.5 3.5 3.5 3.7v2.6c-1.2.1-2.4-.2-3.5-.8v5.9c0 3.2-2.4 5.6-5.5 5.6a5.4 5.4 0 0 1 0-10.8c.3 0 .6 0 .9.1v2.8a2.7 2.7 0 1 0 1.9 2.6V3h2.7z")],
    ["YouTube", "https://www.youtube.com/@ytsirvantes?sub_confirmation=1", icon("M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.7-1.7C19.4 5.2 12 5.2 12 5.2s-7.4 0-8.9.4A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.7 1.7c1.5.4 8.9.4 8.9.4s7.4 0 8.9-.4a2.5 2.5 0 0 0 1.7-1.7C23 15.2 23 12 23 12zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z")],
    ["Instagram", "https://www.instagram.com/sirvantes.ig", icon("M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.6 4.8-4.9 4.9-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zm0 2c-3.1 0-3.5 0-4.7.1-2.2.1-3 .9-3.1 3.1C4.1 8.6 4.1 9 4.1 12s0 3.4.1 4.6c.1 2.2.9 3 3.1 3.1 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c2.2-.1 3-.9 3.1-3.1.1-1.2.1-1.6.1-4.6s0-3.4-.1-4.6c-.1-2.2-.9-3-3.1-3.1-1.2-.1-1.6-.1-4.7-.1zM12 6.9a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2zm0 2a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.3-3.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z")],
  ];

  const UI = {
    language: ["Language", "Wika", "Language"],
    question: ["Question", "Tanong", "Tanong"],
    back: ["back", "bumalik", "balik"],
    close: ["Also a close match: ", "Malapit din sa'yo: ", "Close din sa'yo: "],
    both: ["Consider both.", "Pag-isipan mo ang dalawa.", "Pwede mong i-consider pareho."],
    note: ["Remember:", "Tandaan:", "Tandaan:"],
    restart: ["Take the quiz again", "Ulitin ang pagsusulit", "Ulitin ang quiz"],
    more: ["See the other quizzes", "Tingnan ang iba pang pagsusulit", "Tingnan ang ibang quiz"],
    follow: ["Follow Sir Vantes", "Sundan si Sir Vantes", "I-follow si Sir Vantes"],
  };

  window.startQuiz = (quiz) => {
    const app = document.getElementById("app");
    const answers = []; // chosen option number for each question
    let current = 0;    // equals the number of questions when finished
    let lang = 2;

    const known = (code) => LANGS.findIndex(([c]) => c === code);
    try {
      const wanted = known(new URLSearchParams(location.search).get("lang"));
      const saved = known(localStorage.getItem(STORE));
      lang = wanted >= 0 ? wanted : saved >= 0 ? saved : 2;
    } catch { /* storage blocked: Taglish */ }

    const t = (text) => (Array.isArray(text) ? text[lang] : text);
    const pad = (n) => String(n).padStart(2, "0");
    const chips = (list) => `<div class="chips">${list.map((c) => `<span class="chip">${t(c)}</span>`).join("")}</div>`;

    const top = () => `
      <div class="top">
        <div class="term-line">sirvantes@studio ~ % <span class="g">./${quiz.command}</span></div>
        <div class="lang" role="group" aria-label="${t(UI.language)}">
          ${LANGS.map(([, name], i) => `<button type="button" data-lang="${i}" aria-pressed="${i === lang}">${name}</button>`).join("")}
        </div>
      </div>`;

    const follow = () => `
      <div class="follow">
        <p>${t(UI.follow)}</p>
        <ul>${FOLLOW.map(([name, href, svg]) => `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${svg}${name}</a></li>`).join("")}</ul>
      </div>
      <div class="footer">Sir Vantes · <a href="/">joshuacervantes.online</a></div>`;

    const questionView = () => {
      const total = quiz.questions.length;
      const item = quiz.questions[current];
      return `
        <p class="kicker">${t(quiz.kicker)}</p>
        <h1>${t(quiz.title)}</h1>
        <p class="sub">${t(quiz.intro)}</p>
        <div class="card">
          <div class="progress"><span>${pad(current + 1)} / ${pad(total)}</span><span class="bar"><i style="width:${(current / total) * 100}%"></i></span></div>
          <div class="qlabel">&gt; ${t(UI.question)} ${current + 1}</div>
          <h2 class="qtext" tabindex="-1">${t(item.q)}</h2>
          <div class="opts">${item.a.map(([text], i) => `<button type="button" class="opt" data-pick="${i}"><span class="k">${"ABCDE"[i]}</span><span>${t(text)}</span></button>`).join("")}</div>
          <div class="nav"><button type="button" class="back" data-back ${current ? "" : "disabled"}>&larr; ${t(UI.back)}</button></div>
        </div>`;
    };

    const ranking = () => {
      const keys = Object.keys(quiz.results); // this order also breaks ties
      const score = Object.fromEntries(keys.map((k) => [k, 0]));
      answers.forEach((pick, q) => {
        for (const [k, points] of Object.entries(quiz.questions[q].a[pick][1])) score[k] += points;
      });
      const [first, second] = [...keys].sort((a, b) => score[b] - score[a]);
      return { first, second: score[second] > 0 && score[first] - score[second] <= quiz.closeGap ? second : null };
    };

    const resultView = () => {
      const { first, second } = ranking();
      const r = quiz.results[first];
      const block = (b) => {
        const v = r[b.key];
        if (b.style === "stat") return `<div class="stat"><span class="lbl">${t(b.label)}</span><span class="val">${t(v)}</span></div>`;
        const links = b.links && r[b.links]
          ? `<ul class="linklist">${r[b.links].map(([label, href]) => `<li><a href="${href}" ${href.endsWith(".pdf") ? "download" : 'target="_blank" rel="noopener noreferrer"'}><span class="arrow">&rarr;</span><span>${t(label)}</span></a></li>`).join("")}</ul>` : "";
        return `<div class="block"><h3>${t(b.label)}</h3>${b.style === "chips" ? chips(v) : `<p>${t(v)}</p>`}${links}</div>`;
      };
      return `
        <div class="result">
          <p class="rlabel">${t(quiz.resultLabel)}</p>
          <h2 tabindex="-1">${t(r.name)}</h2>
          <p class="role">${t(r.role)}</p>
          ${second ? `<p class="runner-up">${t(UI.close)}<b>${t(quiz.results[second].name)}</b>. ${t(UI.both)}</p>` : ""}
          ${quiz.blocks.filter((b) => r[b.key]).map(block).join("")}
          <p class="disclaimer"><b>${t(UI.note)}</b> ${t(quiz.note)}</p>
          <div class="cta">
            <button type="button" class="btn primary" data-restart>↻ ${t(UI.restart)}</button>
            <a class="btn ghost" href="/quiz/">${t(UI.more)}</a>
          </div>
        </div>`;
    };

    const render = (moved) => {
      const done = current === quiz.questions.length;
      document.documentElement.lang = lang === 0 ? "en" : "tl";
      document.title = `${t(quiz.pageTitle)} | Sir Vantes`;
      app.innerHTML = top() + (done ? resultView() : questionView()) + follow();
      if (moved) {
        app.querySelector(done ? ".result h2" : ".qtext").focus({ preventScroll: true });
        if (done || moved === "restart") window.scrollTo(0, 0);
      }
    };

    app.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.lang) {
        // Keeps your place, even on the result page.
        lang = Number(b.dataset.lang);
        try { localStorage.setItem(STORE, LANGS[lang][0]); } catch { /* fine */ }
        render();
        app.querySelector(`[data-lang="${lang}"]`).focus({ preventScroll: true });
      } else if (b.dataset.pick) {
        answers[current++] = Number(b.dataset.pick);
        render("next");
      } else if ("back" in b.dataset) {
        current--;
        render("back");
      } else if ("restart" in b.dataset) {
        current = answers.length = 0;
        render("restart");
      }
    });

    render();
  };
})();
