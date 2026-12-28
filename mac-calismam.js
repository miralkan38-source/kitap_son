// Mac Pro — "Çalışmam" Modülü (Karne · Tekrar · Kelime Kumbarası)
// Yalnızca mac-studio.html tarafından yüklenir; diğer platform dosyalarına dokunmaz.

(() => {
  const DATA = window.FLIPBOOK_DATA;
  const PRO = window.MAC_PRO_DATA;
  if (!DATA || !PRO) return;

  const KEY_STATE = "kitap_mac_calismam_v1";

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY_STATE) || "{}");
      return {
        lastPage: Number(raw.lastPage) || DATA.firstBookPage || 10,
        visitedPages: Array.isArray(raw.visitedPages) ? raw.visitedPages : [DATA.firstBookPage || 10],
        unlockedWords: Array.isArray(raw.unlockedWords) ? raw.unlockedWords : [],
        activityResults: raw.activityResults && typeof raw.activityResults === "object" ? raw.activityResults : {},
        quizMistakes: Array.isArray(raw.quizMistakes) ? raw.quizMistakes : []
      };
    } catch (_) {
      return {
        lastPage: DATA.firstBookPage || 10,
        visitedPages: [DATA.firstBookPage || 10],
        unlockedWords: [],
        activityResults: {},
        quizMistakes: []
      };
    }
  }

  const st = loadState();
  let activeTab = "karne"; // "karne" | "tekrar" | "kumbara"
  let activeQuiz = null;
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(KEY_STATE, JSON.stringify(st));
    } catch (_) {}
  }

  // Türkçe yönelme eki yardımcısı ("Sayfa 12'ye dön", "Sayfa 14'e dön")
  function sayfaYonlendirmeMetni(page) {
    const str = String(page);
    const last = str[str.length - 1];
    const lastTwo = Number(str.slice(-2));
    const vowels = {
      "0": (lastTwo === 10 || lastTwo === 30) ? "'a" : "'e",
      "1": "'e",
      "2": "'ye",
      "3": "'e",
      "4": "'e",
      "5": "'e",
      "6": "'ya",
      "7": "'ye",
      "8": "'e",
      "9": "'a"
    };
    return `Sayfa ${page}${vowels[last] || "'e"} dön`;
  }

  function goToBookPage(pageNum) {
    const input = document.getElementById("pageInput");
    if (!input) return;
    input.value = String(pageNum);
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    closePanel();
  }

  function getVisiblePages() {
    const input = document.getElementById("pageInput");
    const raw = input ? input.value.trim() : String(DATA.firstBookPage || 10);
    const nums = (raw.match(/\d+/g) || [])
      .map(Number)
      .filter((n) => n >= (DATA.firstBookPage || 10) && n <= (DATA.lastBookPage || 53));
    return nums.length ? nums : [DATA.firstBookPage || 10];
  }

  // ==================== UI OLUŞTURMA ====================
  const fab = document.createElement("button");
  fab.id = "mcFabBtn";
  fab.type = "button";
  fab.className = "mc-fab-btn";
  fab.title = "Çalışmam — Karne, Tekrar ve Kelime Kumbarası";
  fab.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
    <span>Çalışmam</span>
    <span id="mcFabBadge" class="mc-fab-badge hidden">0</span>
  `;
  document.body.appendChild(fab);

  const toast = document.createElement("div");
  toast.id = "mcToast";
  toast.className = "mc-toast";
  document.body.appendChild(toast);

  const backdrop = document.createElement("div");
  backdrop.id = "mcBackdrop";
  backdrop.className = "mc-backdrop hidden";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-label", "Çalışmam Paneli");
  backdrop.innerHTML = `
    <div class="mc-panel">
      <div class="mc-header">
        <div class="mc-header-top">
          <button id="mcCloseBtn" type="button" class="mc-close-pill">Kapat</button>
          <span class="mc-header-title">Çalışmam</span>
        </div>
        <div class="mc-tabs" role="tablist">
          <button class="mc-tab active" data-tab="karne" type="button" role="tab">Karne</button>
          <button class="mc-tab" data-tab="tekrar" type="button" role="tab">Tekrar <span id="mcRetryCount" class="mc-tab-count">0</span></button>
          <button class="mc-tab" data-tab="kumbara" type="button" role="tab">Kelime Kumbarası <span id="mcKumbaraCount" class="mc-tab-count">0</span></button>
        </div>
      </div>
      <div id="mcBody" class="mc-body"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const elFabBadge = fab.querySelector("#mcFabBadge");
  const elRetryCount = backdrop.querySelector("#mcRetryCount");
  const elKumbaraCount = backdrop.querySelector("#mcKumbaraCount");
  const elBody = backdrop.querySelector("#mcBody");

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function openPanel() {
    backdrop.classList.remove("hidden");
    renderPanel();
  }

  function closePanel() {
    backdrop.classList.add("hidden");
    activeQuiz = null;
  }

  fab.addEventListener("click", openPanel);
  backdrop.querySelector("#mcCloseBtn").addEventListener("click", closePanel);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closePanel();
  });

  backdrop.querySelectorAll(".mc-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      activeTab = tabBtn.dataset.tab;
      activeQuiz = null;
      backdrop.querySelectorAll(".mc-tab").forEach((b) => b.classList.toggle("active", b === tabBtn));
      renderPanel();
    });
  });

  // ==================== SAYFA & KELİME KUMBARASI TAKİBİ ====================
  function unlockWordsForPages(pages, announce) {
    const newlyUnlocked = [];
    const unlockedSet = new Set(st.unlockedWords);
    const visitedSet = new Set(st.visitedPages);

    pages.forEach((p) => {
      visitedSet.add(p);
      PRO.vocab.forEach((w) => {
        if (w.pages && w.pages.includes(p) && !unlockedSet.has(w.id)) {
          unlockedSet.add(w.id);
          newlyUnlocked.push(w);
        }
      });
    });

    st.lastPage = pages[0] || st.lastPage;
    st.visitedPages = [...visitedSet].sort((a, b) => a - b);
    st.unlockedWords = [...unlockedSet];
    saveState();
    updateCounts();

    if (announce && newlyUnlocked.length > 0) {
      showToast(`🪙 +${newlyUnlocked.length} yeni kelime Kelime Kumbarası'na eklendi!`);
    }
  }

  // ==================== ETKİNLİK SONUÇ / YANLIŞ TAKİBİ ====================
  function captureActivityResult(actEl) {
    if (!actEl) return;
    const actId = actEl.dataset.actId;
    if (!actId) return;
    const actDef = (DATA.interactiveActivities || []).find((a) => a.id === actId);
    if (!actDef) return;

    const scorePill = actEl.querySelector(".ia-score-pill");
    const wrongNodes = actEl.querySelectorAll(".is-wrong");
    const scoreText = scorePill ? scorePill.textContent || "" : "";
    const match = scoreText.match(/(\d+)\s*\/\s*(\d+)/);
    if (!match) return;

    const correct = Number(match[1]);
    const total = Number(match[2]);
    const wrong = wrongNodes.length > 0 ? Math.max(1, total - correct) : Math.max(0, total - correct);

    st.activityResults[actId] = {
      actId,
      bookPage: actDef.bookPage,
      titleTr: actDef.titleTr || `Sayfa ${actDef.bookPage} Etkinliği`,
      correct,
      total,
      wrong,
      completed: total > 0 && correct >= total && wrong === 0,
      updatedAt: Date.now()
    };
    saveState();
    updateCounts();
    if (!backdrop.classList.contains("hidden")) renderPanel();
  }

  document.addEventListener(
    "click",
    (e) => {
      const checkBtn = e.target.closest(".ia-btn-check");
      if (checkBtn) {
        const actEl = checkBtn.closest(".ia-activity");
        if (actEl) setTimeout(() => captureActivityResult(actEl), 90);
      }
    },
    true
  );

  function getMistakeList() {
    const actMistakes = Object.values(st.activityResults)
      .filter((r) => r && r.total > 0 && (r.wrong > 0 || r.correct < r.total))
      .sort((a, b) => a.bookPage - b.bookPage);
    return actMistakes;
  }

  function updateCounts() {
    const mistakes = getMistakeList();
    const retryTotal = mistakes.length + st.quizMistakes.length;
    elRetryCount.textContent = String(retryTotal);
    elKumbaraCount.textContent = String(st.unlockedWords.length);
    elFabBadge.textContent = String(retryTotal);
    elFabBadge.classList.toggle("hidden", retryTotal === 0);
  }

  // ==================== SEKME RENDER FONKSİYONLARI ====================
  function renderKarne() {
    const sections = DATA.sections || [];
    const activities = DATA.interactiveActivities || [];
    const visitedSet = new Set(st.visitedPages);

    const rowsHtml = sections
      .map((sec) => {
        const secActs = activities.filter((a) => a.bookPage >= sec.startPage && a.bookPage <= sec.endPage);
        let done = 0;
        let total = secActs.length;
        let note = "";

        if (total > 0) {
          done = secActs.filter((a) => st.activityResults[a.id]?.completed).length;
          note = `${done} / ${total} etkileşimli etkinlik tamamlandı`;
        } else {
          // Etkileşimli etkinliği olmayan bölümlerde ziyaret edilen sayfa oranını göster
          const secPages = [];
          for (let p = sec.startPage; p <= sec.endPage; p++) secPages.push(p);
          total = secPages.length;
          done = secPages.filter((p) => visitedSet.has(p)).length;
          note = `${done} / ${total} sayfa incelendi`;
        }

        const pct = total > 0 ? Math.round((done / total) * 100) : 0;
        const barClass = pct >= 100 ? "done" : pct >= 50 ? "mid" : "";

        return `
          <div class="mc-section-row">
            <div class="mc-section-head">
              <div class="mc-section-title">${sec.titleTr}: <span class="mc-section-ratio">${done}/${total}</span></div>
            </div>
            <div class="mc-progress-track">
              <div class="mc-progress-fill ${barClass}" style="width:${Math.max(pct, done > 0 ? 8 : 0)}%"></div>
            </div>
            <div class="mc-section-foot">
              <button class="mc-action-btn" data-goto="${sec.startPage}" type="button">${sayfaYonlendirmeMetni(sec.startPage)}</button>
              <span class="mc-section-note">${note}</span>
            </div>
          </div>
        `;
      })
      .join("");

    elBody.innerHTML = `
      <div class="mc-resume-card">
        <div class="mc-resume-meta">
          <span class="mc-resume-label">En Son Kaldığın Yer</span>
          <span class="mc-resume-page">Sayfa ${st.lastPage}</span>
        </div>
        <button class="mc-action-btn primary" data-goto="${st.lastPage}" type="button">${sayfaYonlendirmeMetni(st.lastPage)}</button>
      </div>
      ${rowsHtml}
    `;
  }

  function renderTekrar() {
    const mistakes = getMistakeList();
    const quizWrongWords = PRO.vocab.filter((w) => st.quizMistakes.includes(w.id));

    if (!mistakes.length && !quizWrongWords.length) {
      elBody.innerHTML = `
        <div class="mc-empty-box">
          <div class="mc-empty-icon">🎉</div>
          <strong>Harika gidiyorsun!</strong><br/>
          Şu an tekrar etmen gereken yanlış bir soru ya da etkinlik bulunmuyor.
        </div>
      `;
      return;
    }

    const actCards = mistakes
      .map(
        (m) => `
        <div class="mc-retry-card">
          <div class="mc-retry-top">
            <div>
              <div class="mc-retry-title">${m.titleTr}</div>
              <div class="mc-retry-sub">Sayfa ${m.bookPage} · Skor: ${m.correct}/${m.total} — Tekrar çözerek tamamla!</div>
            </div>
            <span class="mc-retry-badge">${m.wrong} yanlış</span>
          </div>
          <div>
            <button class="mc-action-btn primary" data-goto="${m.bookPage}" type="button">Sayfa ${m.bookPage}'e Git ve Tekrar Çöz</button>
          </div>
        </div>
      `
      )
      .join("");

    const quizCards = quizWrongWords.length
      ? `
        <div class="mc-retry-card" style="background:#fffbeb;border-color:#fde68a;">
          <div class="mc-retry-top">
            <div>
              <div class="mc-retry-title" style="color:#92400e;">Kelime Quiz'inde Yanlış Yaptıkların</div>
              <div class="mc-retry-sub" style="color:#b45309;">${quizWrongWords.map((w) => `${w.ar} (${w.tr})`).join(" · ")}</div>
            </div>
            <span class="mc-retry-badge" style="background:#d97706;">${quizWrongWords.length} kelime</span>
          </div>
          <div>
            <button class="mc-action-btn primary" id="mcRetryQuizWords" type="button">Bu Kelimeleri Tekrar Çöz</button>
          </div>
        </div>
      `
      : "";

    elBody.innerHTML = actCards + quizCards;

    const retryQuizBtn = elBody.querySelector("#mcRetryQuizWords");
    if (retryQuizBtn) {
      retryQuizBtn.addEventListener("click", () => {
        activeTab = "kumbara";
        backdrop.querySelectorAll(".mc-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "kumbara"));
        startKumbaraQuiz(quizWrongWords.length, quizWrongWords);
      });
    }
  }

  function startKumbaraQuiz(count, customPool) {
    const unlockedList = PRO.vocab.filter((w) => st.unlockedWords.includes(w.id));
    const basePool = customPool && customPool.length ? customPool : unlockedList;
    if (!basePool.length) return;

    const shuffled = basePool.slice().sort(() => Math.random() - 0.5);
    const questions = shuffled.slice(0, Math.min(count, shuffled.length));

    activeQuiz = {
      questions,
      index: 0,
      score: 0,
      wrongIds: []
    };
    renderKumbara();
  }

  function renderKumbara() {
    const unlockedList = PRO.vocab.filter((w) => st.unlockedWords.includes(w.id));

    if (activeQuiz) {
      if (activeQuiz.index >= activeQuiz.questions.length) {
        // Yanlış yapılanları Tekrar listesine ekle, doğruları çıkar
        const mistakeSet = new Set(st.quizMistakes);
        activeQuiz.questions.forEach((q) => {
          if (activeQuiz.wrongIds.includes(q.id)) mistakeSet.add(q.id);
          else mistakeSet.delete(q.id);
        });
        st.quizMistakes = [...mistakeSet];
        saveState();
        updateCounts();

        elBody.innerHTML = `
          <div class="mc-quiz-box">
            <div style="font-size:40px;">🏆</div>
            <div style="font-size:21px;font-weight:800;color:#0f172a;">Quiz Tamamlandı!</div>
            <div style="font-size:16px;font-weight:700;color:#b81d69;">${activeQuiz.score} / ${activeQuiz.questions.length} Doğru</div>
            ${
              activeQuiz.wrongIds.length
                ? `<div style="font-size:12.5px;color:#b45309;">Yanlış yaptığın ${activeQuiz.wrongIds.length} kelime <strong>Tekrar</strong> sekmesine eklendi.</div>`
                : `<div style="font-size:12.5px;color:#047857;">Tebrikler, tüm soruları doğru bildin!</div>`
            }
            <div style="display:flex;gap:8px;justify-content:center;margin-top:6px;">
              <button id="mcQuizBack" class="mc-action-btn" type="button">Kumbaraya Dön</button>
              <button id="mcQuizAgain" class="mc-action-btn primary" type="button">Yeniden Çöz</button>
            </div>
          </div>
        `;
        elBody.querySelector("#mcQuizBack").addEventListener("click", () => {
          activeQuiz = null;
          renderKumbara();
        });
        elBody.querySelector("#mcQuizAgain").addEventListener("click", () => {
          startKumbaraQuiz(activeQuiz.questions.length);
        });
        return;
      }

      const q = activeQuiz.questions[activeQuiz.index];
      const distractors = PRO.vocab
        .filter((w) => w.id !== q.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const opts = [q, ...distractors].sort(() => Math.random() - 0.5);

      elBody.innerHTML = `
        <div class="mc-quiz-box">
          <div class="mc-quiz-meta">
            <span>Soru ${activeQuiz.index + 1} / ${activeQuiz.questions.length}</span>
            <button id="mcQuizExit" class="mc-action-btn" style="height:28px;font-size:12px;" type="button">Çık</button>
          </div>
          <div class="mc-quiz-word">${q.ar}</div>
          <div style="font-size:12.5px;color:#64748b;">Bu kelimenin Türkçe anlamı nedir?</div>
          <div class="mc-quiz-opts">
            ${opts.map((o) => `<button class="mc-quiz-opt" data-oid="${o.id}" type="button">${o.tr}</button>`).join("")}
          </div>
        </div>
      `;

      elBody.querySelector("#mcQuizExit").addEventListener("click", () => {
        activeQuiz = null;
        renderKumbara();
      });

      elBody.querySelectorAll(".mc-quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = btn.dataset.oid;
          elBody.querySelectorAll(".mc-quiz-opt").forEach((b) => {
            b.disabled = true;
            if (b.dataset.oid === q.id) b.classList.add("correct");
            else if (b === btn) b.classList.add("wrong");
          });
          if (picked === q.id) activeQuiz.score++;
          else activeQuiz.wrongIds.push(q.id);
          setTimeout(() => {
            activeQuiz.index++;
            renderKumbara();
          }, 700);
        });
      });
      return;
    }

    const totalVocab = PRO.vocab.length;
    const count = unlockedList.length;

    const listHtml = count
      ? unlockedList
          .map(
            (w) => `
          <div class="mc-kword-card">
            <div>
              <div class="mc-kword-ar">${w.ar}</div>
              <div class="mc-kword-tr">${w.tr}</div>
            </div>
            <span class="mc-kword-page">s. ${w.pages[0]}</span>
          </div>
        `
          )
          .join("")
      : `<div class="mc-empty-box"><div class="mc-empty-icon">🪙</div>Sayfalarda ilerledikçe yeni kelimeler otomatik olarak kumbarana eklenecek!</div>`;

    elBody.innerHTML = `
      <div class="mc-kumbara-banner">
        <div class="mc-kumbara-top">
          <span class="mc-kumbara-title">🪙 Kelime Kumbarası</span>
          <span class="mc-kumbara-count">${count} / ${totalVocab} kelime birikti</span>
        </div>
        <div class="mc-quiz-launch">
          <span class="mc-quiz-launch-label">Karışık Quiz Başlat:</span>
          <button class="mc-qcount-btn" data-qcount="3" type="button" ${count < 1 ? "disabled" : ""}>3 Soru</button>
          <button class="mc-qcount-btn" data-qcount="5" type="button" ${count < 1 ? "disabled" : ""}>5 Soru</button>
          <button class="mc-qcount-btn" data-qcount="10" type="button" ${count < 1 ? "disabled" : ""}>10 Soru</button>
        </div>
      </div>
      <div class="mc-kumbara-list">${listHtml}</div>
    `;

    elBody.querySelectorAll("[data-qcount]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startKumbaraQuiz(Number(btn.dataset.qcount));
      });
    });
  }

  function renderPanel() {
    updateCounts();
    if (activeTab === "karne") renderKarne();
    else if (activeTab === "tekrar") renderTekrar();
    else renderKumbara();
  }

  elBody.addEventListener("click", (e) => {
    const gotoBtn = e.target.closest("[data-goto]");
    if (gotoBtn) {
      goToBookPage(Number(gotoBtn.dataset.goto));
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.classList.contains("hidden")) {
      closePanel();
    }
  });

  // Başlangıçta mevcut sayfanın kelimelerini sessizce kumbaraya ekle ve sayfa değişimini izle
  unlockWordsForPages(getVisiblePages(), false);
  let prevPagesKey = getVisiblePages().join(",");
  setInterval(() => {
    const curPages = getVisiblePages();
    const key = curPages.join(",");
    if (key !== prevPagesKey) {
      prevPagesKey = key;
      unlockWordsForPages(curPages, true);
    }
  }, 450);
})();
