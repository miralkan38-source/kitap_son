// 8. Sınıf Arapça — Mac Pro Dil Öğretim Eklentisi (Yalnızca mac-studio.html)
// Sözlük + Mazi Fiil Çekim Kartı + Kelime Defterim + Dinleme Metni + Ses Kaydı + Kalem + Mini Quiz

(() => {
  const PRO = window.MAC_PRO_DATA;
  if (!PRO) return;

  const STORAGE_STARS = "kitap_mac_pro_stars_v1";
  const STORAGE_QUIZ = "kitap_mac_pro_quiz_best_v1";

  const state = {
    dictOpen: false,
    dictTab: "page", // "page" | "all" | "stars"
    search: "",
    maskMeanings: false,
    stripHarakat: false,
    expandedConj: new Set(),
    stars: new Set(JSON.parse(localStorage.getItem(STORAGE_STARS) || "[]")),
    transcriptOpen: false,
    drawActive: false,
    drawMode: "highlighter", // "highlighter" | "pen"
    drawColor: "#facc15",
    strokes: [],
    currentStroke: null,
    isDrawing: false,
    recorder: null,
    recChunks: [],
    recUrl: null
  };

  const HARAKAT_RE = /[\u064B-\u065F\u0670]/g;
  const formatAr = (str) => (state.stripHarakat ? String(str || "").replace(HARAKAT_RE, "") : String(str || ""));

  function saveStars() {
    try {
      localStorage.setItem(STORAGE_STARS, JSON.stringify([...state.stars]));
    } catch (_) {}
  }

  function getVisibleBookPages() {
    const input = document.getElementById("pageInput");
    const raw = input ? input.value.trim() : "10";
    const nums = (raw.match(/\d+/g) || []).map(Number).filter((n) => n >= 10 && n <= 53);
    return nums.length ? nums : [10];
  }

  // ==================== 1. ÜST ÇUBUK DÜĞMELERİ ====================
  const topbarRight = document.querySelector(".topbar-right");
  if (!topbarRight) return;

  const btnDict = document.createElement("button");
  btnDict.id = "mpBtnDict";
  btnDict.type = "button";
  btnDict.className = "mp-topbar-btn";
  btnDict.title = "Sayfa Sözlüğü, Fiil Çekimleri ve Kelime Defterim";
  btnDict.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
    <span>Sözlük</span>
  `;

  const btnDraw = document.createElement("button");
  btnDraw.id = "mpBtnDraw";
  btnDraw.type = "button";
  btnDraw.className = "mp-topbar-btn";
  btnDraw.title = "Sayfa Üzeri Kalem / Fosforlu Vurgulayıcı";
  btnDraw.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20h9"/>
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
    <span>Kalem</span>
  `;

  topbarRight.insertBefore(btnDraw, topbarRight.firstChild);
  topbarRight.insertBefore(btnDict, topbarRight.firstChild);

  // ==================== 2. SAĞDAN KAYAN SÖZLÜK PANELİ ====================
  const dictPanel = document.createElement("aside");
  dictPanel.id = "mpDictPanel";
  dictPanel.className = "mp-dict-panel";
  dictPanel.setAttribute("aria-hidden", "true");
  dictPanel.innerHTML = `
    <div class="mp-dict-header">
      <div>
        <h2>📖 Ünite Sözlüğü</h2>
        <div id="mpDictSub" class="mp-dict-sub">Sayfa 10–11 kelimeleri</div>
      </div>
      <button id="mpDictClose" class="icon-btn sm" type="button" aria-label="Sözlüğü kapat">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="mp-dict-tabs">
      <button class="mp-tab-btn active" data-tab="page" type="button">Bu Sayfa</button>
      <button class="mp-tab-btn" data-tab="all" type="button">Tüm Ünite</button>
      <button class="mp-tab-btn" data-tab="stars" type="button">⭐ Defterim (<span id="mpStarCount">0</span>)</button>
    </div>
    <div class="mp-dict-controls">
      <input id="mpSearchInput" class="mp-search-input" type="search" placeholder="Arapça veya Türkçe kelime ara..." />
      <div class="mp-toggles-row">
        <button id="mpToggleMask" class="mp-chip-toggle" type="button" title="Anlamları gizleyerek kendini test et">👁 Anlamı Gizle</button>
        <button id="mpToggleHarakat" class="mp-chip-toggle" type="button" title="Harekesiz okuma pratiği">ا Harekesiz</button>
        <button id="mpStartQuiz" class="mp-chip-toggle quiz-cta" type="button">🎯 Hızlı Tekrar</button>
      </div>
    </div>
    <div id="mpDictList" class="mp-dict-list"></div>
  `;
  document.body.appendChild(dictPanel);

  const elDictSub = dictPanel.querySelector("#mpDictSub");
  const elStarCount = dictPanel.querySelector("#mpStarCount");
  const elSearch = dictPanel.querySelector("#mpSearchInput");
  const elDictList = dictPanel.querySelector("#mpDictList");
  const elToggleMask = dictPanel.querySelector("#mpToggleMask");
  const elToggleHarakat = dictPanel.querySelector("#mpToggleHarakat");

  function toggleDict(force) {
    state.dictOpen = typeof force === "boolean" ? force : !state.dictOpen;
    if (state.dictOpen && typeof speechState !== "undefined" && speechState.open) toggleSpeech(false);
    dictPanel.classList.toggle("open", state.dictOpen);
    dictPanel.setAttribute("aria-hidden", String(!state.dictOpen));
    btnDict.classList.toggle("active", state.dictOpen);
    if (state.dictOpen) renderDict();
  }

  btnDict.addEventListener("click", () => toggleDict());
  dictPanel.querySelector("#mpDictClose").addEventListener("click", () => toggleDict(false));

  dictPanel.querySelectorAll(".mp-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.dictTab = btn.dataset.tab;
      dictPanel.querySelectorAll(".mp-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderDict();
    });
  });

  elSearch.addEventListener("input", () => {
    state.search = elSearch.value.trim().toLowerCase();
    if (state.search && state.dictTab === "page") {
      state.dictTab = "all";
      dictPanel.querySelectorAll(".mp-tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === "all"));
    }
    renderDict();
  });

  elToggleMask.addEventListener("click", () => {
    state.maskMeanings = !state.maskMeanings;
    elToggleMask.classList.toggle("active", state.maskMeanings);
    renderDict();
  });

  elToggleHarakat.addEventListener("click", () => {
    state.stripHarakat = !state.stripHarakat;
    elToggleHarakat.classList.toggle("active", state.stripHarakat);
    renderDict();
  });

  function renderDict() {
    const pages = getVisibleBookPages();
    elStarCount.textContent = String(state.stars.size);
    elDictSub.textContent =
      state.dictTab === "page"
        ? `Sayfa ${pages.join("–")} için öne çıkan kelimeler`
        : state.dictTab === "stars"
        ? `Yıldızladığınız kelimeler (${state.stars.size})`
        : `1. Ünite tüm kelimeler (${PRO.vocab.length})`;

    let items = PRO.vocab.slice();
    if (state.dictTab === "page") {
      items = items.filter((w) => w.pages.some((p) => pages.includes(p)));
    } else if (state.dictTab === "stars") {
      items = items.filter((w) => state.stars.has(w.id));
    }

    if (state.search) {
      const qPlain = state.search.replace(HARAKAT_RE, "");
      items = items.filter((w) => {
        const arPlain = w.ar.replace(HARAKAT_RE, "").toLowerCase();
        return arPlain.includes(qPlain) || w.tr.toLowerCase().includes(state.search);
      });
    }

    if (!items.length) {
      elDictList.innerHTML = `<div class="mp-empty-state">${
        state.dictTab === "stars"
          ? "Henüz yıldızlı kelimeniz yok.<br/>Kelime kartlarındaki ☆ simgesine tıklayarak kendi tekrar defterinizi oluşturabilirsiniz."
          : state.dictTab === "page"
          ? "Bu sayfa için özel kelime kaydı bulunmuyor.<br/><strong>Tüm Ünite</strong> sekmesinden tüm kelimelere ulaşabilirsiniz."
          : "Aramanızla eşleşen kelime bulunamadı."
      }</div>`;
      return;
    }

    elDictList.innerHTML = items
      .map((w) => {
        const starred = state.stars.has(w.id);
        const conjOpen = state.expandedConj.has(w.id);
        const conjHtml =
          w.conj && conjOpen
            ? `<div class="mp-conj-grid">${w.conj
                .map(
                  (c) => `
                <div class="mp-conj-cell">
                  <span class="mp-conj-pron">${formatAr(c.p)}</span>
                  <span class="mp-conj-form">${formatAr(c.stem)}<span class="mp-conj-suf">${formatAr(c.suf)}</span></span>
                  <span class="mp-conj-tr">${c.tr}</span>
                </div>`
                )
                .join("")}</div>`
            : "";

        return `
          <article class="mp-word-card" data-id="${w.id}">
            <div class="mp-word-top">
              <div>
                <div class="mp-word-ar">${formatAr(w.ar)}</div>
                <div class="mp-word-tr ${state.maskMeanings ? "masked" : ""}" data-reveal="1">${w.tr}</div>
              </div>
              <div class="mp-word-actions">
                <span class="mp-type-tag ${w.type}">${w.type}</span>
                <button class="mp-star-btn ${starred ? "starred" : ""}" data-star="${w.id}" type="button" title="Kelime Defterime ekle/çıkar">${starred ? "★" : "☆"}</button>
              </div>
            </div>
            ${
              w.exampleAr
                ? `<div class="mp-word-example">
                    <div class="mp-ex-ar">${formatAr(w.exampleAr)}</div>
                    <div class="mp-ex-tr">${state.maskMeanings ? "•••" : w.exampleTr}</div>
                  </div>`
                : ""
            }
            ${
              w.conj
                ? `<button class="mp-conj-toggle" data-conj="${w.id}" type="button">${conjOpen ? "▾ Mazi Çekimini Gizle" : "▸ Mazi Fiil Çekimi (6 Zamir)"}</button>${conjHtml}`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  elDictList.addEventListener("click", (e) => {
    const starBtn = e.target.closest("[data-star]");
    if (starBtn) {
      const id = starBtn.dataset.star;
      if (state.stars.has(id)) state.stars.delete(id);
      else state.stars.add(id);
      saveStars();
      renderDict();
      return;
    }

    const conjBtn = e.target.closest("[data-conj]");
    if (conjBtn) {
      const id = conjBtn.dataset.conj;
      if (state.expandedConj.has(id)) state.expandedConj.delete(id);
      else state.expandedConj.add(id);
      renderDict();
      return;
    }

    const maskedEl = e.target.closest("[data-reveal]");
    if (maskedEl && maskedEl.classList.contains("masked")) {
      maskedEl.classList.remove("masked");
    }
  });

  // Sayfa değiştiğinde sözlük açıksa "Bu Sayfa" sekmesini otomatik güncelle
  const pageInputEl = document.getElementById("pageInput");
  if (pageInputEl) {
    let lastPageVal = pageInputEl.value;
    setInterval(() => {
      if (pageInputEl.value !== lastPageVal) {
        lastPageVal = pageInputEl.value;
        if (state.dictOpen && state.dictTab === "page") renderDict();
      }
    }, 350);
  }

  // ==================== 3. SES OYNATICI METİN (AR/TR) + SES KAYDI ====================
  const audioDock = document.getElementById("audioDock");
  const audioActions = audioDock ? audioDock.querySelector(".audio-dock-actions") : null;
  const audioPlayer = document.getElementById("audioPlayer");

  if (audioDock && audioActions && audioPlayer) {
    const btnTranscript = document.createElement("button");
    btnTranscript.id = "mpBtnTranscript";
    btnTranscript.type = "button";
    btnTranscript.className = "mini-action-btn";
    btnTranscript.title = "Dinleme metnini (Arapça/Türkçe) göster veya gizle";
    btnTranscript.textContent = "Metin";

    const btnRec = document.createElement("button");
    btnRec.id = "mpBtnRec";
    btnRec.type = "button";
    btnRec.className = "mini-action-btn mp-rec-btn";
    btnRec.title = "Kendi sesini kaydet ve orijinal sesle karşılaştır";
    btnRec.textContent = "🎙 Kaydet";

    const closeBtn = document.getElementById("btnAudioClose");
    audioActions.insertBefore(btnTranscript, closeBtn);
    audioActions.insertBefore(btnRec, closeBtn);

    const transcriptBox = document.createElement("div");
    transcriptBox.id = "mpTranscriptBox";
    transcriptBox.className = "mp-transcript-box hidden";
    audioDock.insertBefore(transcriptBox, audioDock.querySelector(".audio-dock-player"));

    const recPlayback = document.createElement("div");
    recPlayback.id = "mpRecPlayback";
    recPlayback.className = "mp-rec-playback hidden";
    recPlayback.innerHTML = `
      <span>🎙 Kaydın:</span>
      <audio id="mpRecAudio" controls></audio>
      <button id="mpRecClear" class="mini-action-btn" type="button">Sil</button>
    `;
    audioDock.appendChild(recPlayback);

    function getAudioRelPath() {
      const src = audioPlayer.getAttribute("src") || "";
      const m = src.match(/(media\/hs_\d+\.mp3)/);
      return m ? m[1] : "";
    }

    function renderTranscript() {
      const rel = getAudioRelPath();
      const entry = PRO.transcripts[rel];
      if (!entry) {
        transcriptBox.innerHTML = `<div style="font-size:12px;color:#64748b;text-align:center;">Bu ses kaydı için ek dinleme metni henüz eklenmemiş.</div>`;
        return;
      }
      transcriptBox.innerHTML = entry.lines
        .map(
          (l) => `
          <div class="mp-tr-line">
            <div class="mp-tr-ar">${formatAr(l.ar)}</div>
            <div class="mp-tr-tr">${l.tr}</div>
          </div>`
        )
        .join("");
    }

    btnTranscript.addEventListener("click", () => {
      state.transcriptOpen = !state.transcriptOpen;
      transcriptBox.classList.toggle("hidden", !state.transcriptOpen);
      if (state.transcriptOpen) renderTranscript();
    });

    new MutationObserver(() => {
      if (state.transcriptOpen) renderTranscript();
    }).observe(audioPlayer, { attributes: true, attributeFilter: ["src"] });

    // Offline Ses Kaydı (Shadowing)
    btnRec.addEventListener("click", async () => {
      if (state.recorder && state.recorder.state === "recording") {
        state.recorder.stop();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("Bu ortamda mikrofon kaydı desteklenmiyor.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        state.recChunks = [];
        let mimeType = "";
        if (typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported) {
          for (const candidate of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]) {
            if (MediaRecorder.isTypeSupported(candidate)) {
              mimeType = candidate;
              break;
            }
          }
        }
        const mr = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
        state.recorder = mr;
        mr.ondataavailable = (ev) => {
          if (ev.data.size > 0) state.recChunks.push(ev.data);
        };
        mr.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          btnRec.classList.remove("recording");
          btnRec.textContent = "🎙 Kaydet";
          if (state.recUrl) URL.revokeObjectURL(state.recUrl);
          const blob = new Blob(state.recChunks, { type: mr.mimeType || mimeType || "audio/webm" });
          state.recUrl = URL.createObjectURL(blob);
          const recAudio = document.getElementById("mpRecAudio");
          recAudio.src = state.recUrl;
          recPlayback.classList.remove("hidden");
        };
        mr.start();
        btnRec.classList.add("recording");
        btnRec.textContent = "⏹ Durdur";
      } catch (_) {
        alert("Mikrofon izni verilmedi. Cihaz Ayarları → Uygulama İzinleri → Mikrofon üzerinden izin verebilirsiniz.");
      }
    });

    recPlayback.querySelector("#mpRecClear").addEventListener("click", () => {
      const recAudio = document.getElementById("mpRecAudio");
      recAudio.pause();
      recAudio.removeAttribute("src");
      recPlayback.classList.add("hidden");
    });
  }

  // ==================== 4. SAYFA ÜZERİ KALEM / FOSFORLU VURGULAYICI ====================
  const stage = document.getElementById("stage");
  if (stage) {
    const canvas = document.createElement("canvas");
    canvas.id = "mpDrawCanvas";
    canvas.className = "mp-draw-canvas";
    stage.appendChild(canvas);

    const drawBar = document.createElement("div");
    drawBar.id = "mpDrawToolbar";
    drawBar.className = "mp-draw-toolbar hidden";
    drawBar.innerHTML = `
      <button class="mp-draw-btn active" data-mode="highlighter" type="button">Fosforlu</button>
      <button class="mp-draw-btn" data-mode="pen" type="button">Kalem</button>
      <span class="mp-draw-sep"></span>
      <button class="mp-color-dot active" data-color="#facc15" style="background:#facc15" title="Sarı"></button>
      <button class="mp-color-dot" data-color="#34d399" style="background:#34d399" title="Yeşil"></button>
      <button class="mp-color-dot" data-color="#fb7185" style="background:#fb7185" title="Pembe"></button>
      <button class="mp-color-dot" data-color="#3b82f6" style="background:#3b82f6" title="Mavi"></button>
      <button class="mp-color-dot" data-color="#0f172a" style="background:#0f172a" title="Siyah"></button>
      <span class="mp-draw-sep"></span>
      <button class="mp-draw-btn" id="mpDrawUndo" type="button">Geri Al</button>
      <button class="mp-draw-btn" id="mpDrawClear" type="button">Temizle</button>
      <button class="mp-draw-btn" id="mpDrawDone" type="button">Kapat</button>
    `;
    stage.appendChild(drawBar);

    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      const r = stage.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redrawAll();
    }

    function redrawAll() {
      const r = stage.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      for (const s of state.strokes) {
        if (s.points.length < 2) continue;
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = s.mode === "highlighter" ? 0.34 : 0.92;
        ctx.lineWidth = s.mode === "highlighter" ? 18 : 3.2;
        ctx.beginPath();
        ctx.moveTo(s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length; i++) {
          ctx.lineTo(s.points[i].x, s.points[i].y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    function toggleDraw(force) {
      state.drawActive = typeof force === "boolean" ? force : !state.drawActive;
      canvas.classList.toggle("active", state.drawActive);
      drawBar.classList.toggle("hidden", !state.drawActive);
      btnDraw.classList.toggle("pen-active", state.drawActive);
      if (state.drawActive) resizeCanvas();
    }

    btnDraw.addEventListener("click", () => toggleDraw());
    drawBar.querySelector("#mpDrawDone").addEventListener("click", () => toggleDraw(false));
    drawBar.querySelector("#mpDrawUndo").addEventListener("click", () => {
      state.strokes.pop();
      redrawAll();
    });
    drawBar.querySelector("#mpDrawClear").addEventListener("click", () => {
      state.strokes = [];
      redrawAll();
    });

    drawBar.querySelectorAll("[data-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        state.drawMode = b.dataset.mode;
        drawBar.querySelectorAll("[data-mode]").forEach((x) => x.classList.toggle("active", x === b));
      });
    });

    drawBar.querySelectorAll("[data-color]").forEach((b) => {
      b.addEventListener("click", () => {
        state.drawColor = b.dataset.color;
        drawBar.querySelectorAll("[data-color]").forEach((x) => x.classList.toggle("active", x === b));
      });
    });

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    canvas.addEventListener("pointerdown", (e) => {
      if (!state.drawActive) return;
      canvas.setPointerCapture(e.pointerId);
      state.isDrawing = true;
      state.currentStroke = { mode: state.drawMode, color: state.drawColor, points: [getPos(e)] };
      state.strokes.push(state.currentStroke);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!state.isDrawing || !state.currentStroke) return;
      state.currentStroke.points.push(getPos(e));
      redrawAll();
    });

    const endDraw = () => {
      state.isDrawing = false;
      state.currentStroke = null;
    };
    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);
    window.addEventListener("resize", resizeCanvas);
  }

  // ==================== 5. HIZLI TEKRAR / MİNİ QUİZ ====================
  const quizModal = document.createElement("div");
  quizModal.id = "mpQuizModal";
  quizModal.className = "mp-quiz-backdrop hidden";
  quizModal.innerHTML = `
    <div class="mp-quiz-card">
      <div class="mp-quiz-header">
        <strong id="mpQuizTitle">🎯 Hızlı Tekrar (8 Soru)</strong>
        <button id="mpQuizClose" class="icon-btn sm" type="button" aria-label="Kapat">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div id="mpQuizBody" class="mp-quiz-body"></div>
    </div>
  `;
  document.body.appendChild(quizModal);

  const elQuizTitle = quizModal.querySelector("#mpQuizTitle");
  const elQuizBody = quizModal.querySelector("#mpQuizBody");
  let quizQuestions = [];
  let quizIdx = 0;
  let quizScore = 0;

  function startQuiz() {
    const pool = state.dictTab === "stars" && state.stars.size >= 4
      ? PRO.vocab.filter((w) => state.stars.has(w.id))
      : PRO.vocab.slice();
    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    quizQuestions = shuffled.slice(0, Math.min(8, shuffled.length));
    quizIdx = 0;
    quizScore = 0;
    quizModal.classList.remove("hidden");
    renderQuizStep();
  }

  function renderQuizStep() {
    if (quizIdx >= quizQuestions.length) {
      const prevBest = Number(localStorage.getItem(STORAGE_QUIZ) || "0");
      if (quizScore > prevBest) localStorage.setItem(STORAGE_QUIZ, String(quizScore));
      elQuizTitle.textContent = "🎉 Tekrar Tamamlandı";
      elQuizBody.innerHTML = `
        <div style="font-size:44px;margin-bottom:8px;">🏆</div>
        <div style="font-size:22px;font-weight:800;color:#0f172a;">${quizScore} / ${quizQuestions.length} Doğru</div>
        <p style="font-size:13px;color:#64748b;margin:8px 0 20px;">En yüksek skorun: ${Math.max(quizScore, prevBest)} / ${quizQuestions.length}</p>
        <button id="mpQuizRetry" class="mp-topbar-btn active" type="button">Tekrar Çöz</button>
      `;
      elQuizBody.querySelector("#mpQuizRetry").addEventListener("click", startQuiz);
      return;
    }

    const q = quizQuestions[quizIdx];
    elQuizTitle.textContent = `🎯 Hızlı Tekrar · Soru ${quizIdx + 1} / ${quizQuestions.length}`;
    const distractors = PRO.vocab
      .filter((w) => w.id !== q.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [q, ...distractors].sort(() => Math.random() - 0.5);

    elQuizBody.innerHTML = `
      <div class="mp-quiz-prompt">${formatAr(q.ar)}</div>
      <div class="mp-quiz-hint">Bu ifadenin Türkçe anlamı nedir?</div>
      <div class="mp-quiz-options">
        ${options.map((o) => `<button class="mp-quiz-opt" data-oid="${o.id}" type="button">${o.tr}</button>`).join("")}
      </div>
    `;

    elQuizBody.querySelectorAll(".mp-quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.oid;
        elQuizBody.querySelectorAll(".mp-quiz-opt").forEach((b) => {
          b.disabled = true;
          if (b.dataset.oid === q.id) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });
        if (chosen === q.id) quizScore++;
        setTimeout(() => {
          quizIdx++;
          renderQuizStep();
        }, 700);
      });
    });
  }

  dictPanel.querySelector("#mpStartQuiz").addEventListener("click", startQuiz);
  quizModal.querySelector("#mpQuizClose").addEventListener("click", () => quizModal.classList.add("hidden"));
  quizModal.addEventListener("click", (e) => {
    if (e.target === quizModal) quizModal.classList.add("hidden");
  });

  // Escape kısayolu ile Pro panelleri kapat
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!quizModal.classList.contains("hidden")) quizModal.classList.add("hidden");
      else if (speechState.open) toggleSpeech(false);
      else if (state.dictOpen) toggleDict(false);
      else if (state.drawActive) toggleDraw(false);
    }
  });

  // ==================== 6. KONUŞMA STÜDYOSU (TELAFUZ & DOĞRULUK KONTROLÜ) ====================
  const speechExercises = Array.isArray(PRO.speakingExercises) ? PRO.speakingExercises : [];
  const speechState = {
    open: false,
    tab: "page", // "page" | "all" | "custom"
    activeId: null,
    mode: null, // "native" | "mac" | "webspeech" | "audio-only"
    liveHeard: "",
    recorder: null,
    webRec: null,
    stream: null,
    chunks: [],
    busyId: null,
    results: new Map(), // id -> { score, heard, words, audioUrl, error, audioOnly }
    customText: "اِسْتَيْقَظْتُ في السّاعَةِ السّادِسَةِ صَباحًا."
  };

  function getNativeArabicSpeech() {
    const cap = window.Capacitor;
    if (cap && cap.Plugins && cap.Plugins.ArabicSpeech) {
      return cap.Plugins.ArabicSpeech;
    }
    return null;
  }

  // Native mobil konuşma eklentisi için canlı kısmi sonuç dinleyicisi
  const nativeSpeechBoot = getNativeArabicSpeech();
  if (nativeSpeechBoot && typeof nativeSpeechBoot.addListener === "function") {
    nativeSpeechBoot.addListener("partialResult", (ev) => {
      if (speechState.activeId && ev && ev.text) {
        speechState.liveHeard = ev.text;
        renderSpeechPanel();
      }
    });
  }

  const btnSpeech = document.createElement("button");
  btnSpeech.id = "mpBtnSpeech";
  btnSpeech.type = "button";
  btnSpeech.className = "mp-topbar-btn";
  btnSpeech.title = "Konuşma Bölümü: Ses Kaydı ve Telaffuz Doğruluk Kontrolü (Sayfa 40–45)";
  btnSpeech.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
      <line x1="12" y1="19" x2="12" y2="23"/>
      <line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
    <span>Konuşma</span>
  `;
  topbarRight.insertBefore(btnSpeech, btnDraw);

  const speechPanel = document.createElement("aside");
  speechPanel.id = "mpSpeechPanel";
  speechPanel.className = "mp-dict-panel mp-speech-panel";
  speechPanel.setAttribute("aria-hidden", "true");
  speechPanel.innerHTML = `
    <div class="mp-dict-header">
      <div>
        <h2>🎙 Konuşma Stüdyosu</h2>
        <div id="mpSpeechSub" class="mp-dict-sub">Sesini kaydet ve doğruluğunu anında kontrol et</div>
      </div>
      <button id="mpSpeechClose" class="icon-btn sm" type="button" aria-label="Konuşma stüdyosunu kapat">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="mp-dict-tabs">
      <button class="mp-tab-btn active" data-stab="page" type="button">Bu Sayfa</button>
      <button class="mp-tab-btn" data-stab="all" type="button">Tüm Konuşma (40–45)</button>
      <button class="mp-tab-btn" data-stab="custom" type="button">Serbest Pratik</button>
    </div>
    <div id="mpSpeechList" class="mp-dict-list"></div>
  `;
  document.body.appendChild(speechPanel);

  const elSpeechSub = speechPanel.querySelector("#mpSpeechSub");
  const elSpeechList = speechPanel.querySelector("#mpSpeechList");

  function normalizeArabic(str) {
    return String(str || "")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/[.,،؛؟!?:«»"'()\-–—\u060C\u061B\u061F]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function wordSimilarity(a, b) {
    if (!a && !b) return 1;
    if (!a || !b) return 0;
    if (a === b) return 1;
    const dist = levenshtein(a, b);
    return Math.max(0, 1 - dist / Math.max(a.length, b.length));
  }

  function evaluateArabicSpeech(targetAr, spokenAr) {
    const rawWords = String(targetAr || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const spokenNorm = normalizeArabic(spokenAr);
    const spokenWords = spokenNorm ? spokenNorm.split(" ") : [];

    if (!spokenWords.length) {
      return {
        score: 0,
        heard: "",
        words: rawWords.map((w) => ({ raw: w, status: "miss" }))
      };
    }

    const usedSpoken = new Set();
    let totalSim = 0;
    const evaluated = rawWords.map((raw) => {
      const normTarget = normalizeArabic(raw);
      if (!normTarget) return { raw, status: "ok" };
      let bestSim = 0;
      let bestIdx = -1;
      for (let i = 0; i < spokenWords.length; i++) {
        if (usedSpoken.has(i)) continue;
        const sim = wordSimilarity(normTarget, spokenWords[i]);
        if (sim > bestSim) {
          bestSim = sim;
          bestIdx = i;
        }
      }
      if (bestIdx !== -1 && bestSim >= 0.45) {
        usedSpoken.add(bestIdx);
      }
      totalSim += bestSim;
      const status = bestSim >= 0.78 ? "ok" : bestSim >= 0.5 ? "near" : "miss";
      return { raw, status };
    });

    const score = Math.round((totalSim / Math.max(1, evaluated.length)) * 100);
    return {
      score: Math.min(100, Math.max(0, score)),
      heard: spokenAr || "",
      words: evaluated
    };
  }

  async function blobTo16kPcmBase64(blob) {
    const arrBuf = await blob.arrayBuffer();
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    try {
      const decoded = await audioCtx.decodeAudioData(arrBuf);
      const targetRate = 16000;
      const frameCount = Math.max(1, Math.ceil(decoded.duration * targetRate));
      const offline = new OfflineAudioContext(1, frameCount, targetRate);
      const src = offline.createBufferSource();
      src.buffer = decoded;
      src.connect(offline.destination);
      src.start(0);
      const rendered = await offline.startRendering();
      const float32 = rendered.getChannelData(0);
      const bytes = new Uint8Array(float32.buffer, float32.byteOffset, float32.byteLength);
      let bin = "";
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      }
      return btoa(bin);
    } finally {
      await audioCtx.close().catch(() => {});
    }
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderResultBox(res) {
    if (!res) return "";
    if (res.error) {
      return `<div class="mp-speech-result"><div style="font-size:12px;color:#b91c1c;">⚠️ ${escapeHtml(res.error)}</div></div>`;
    }
    if (res.audioOnly) {
      return `
        <div class="mp-speech-result">
          <div style="font-size:12px;color:#334155;font-weight:600;margin-bottom:6px;">🎙 Ses kaydın hazır — dinleyip telaffuzunu kontrol edebilirsin:</div>
          ${res.audioUrl ? `<audio class="mp-speech-audio" controls src="${res.audioUrl}"></audio>` : ""}
        </div>
      `;
    }
    const level = res.score >= 80 ? "high" : res.score >= 55 ? "mid" : "low";
    const label =
      res.score >= 85
        ? "Harika!"
        : res.score >= 70
        ? "Çok İyi!"
        : res.score >= 50
        ? "İyi, biraz daha net oku"
        : "Tekrar dene";

    const wordsHtml = res.words
      .map((w) => `<span class="mp-diff-word ${w.status}">${escapeHtml(formatAr(w.raw))}</span>`)
      .join("");

    return `
      <div class="mp-speech-result">
        <div class="mp-score-row">
          <span class="mp-score-pill ${level}">Doğruluk: %${res.score} · ${label}</span>
        </div>
        <div class="mp-words-diff">${wordsHtml}</div>
        <div class="mp-heard-text">
          <span class="mp-heard-label">Duyulan:</span>
          ${res.heard ? escapeHtml(res.heard) : "Ses algılanamadı"}
        </div>
        ${res.audioUrl ? `<audio class="mp-speech-audio" controls src="${res.audioUrl}"></audio>` : ""}
      </div>
    `;
  }

  function isCardListening(id) {
    if (speechState.activeId !== id) return false;
    if (speechState.mode === "native" || speechState.mode === "webspeech") return true;
    return !!(speechState.recorder && speechState.recorder.state === "recording");
  }

  function renderLiveBox(id) {
    if (!isCardListening(id)) return "";
    return `
      <div class="mp-speech-result" style="border-color:#fca5a5;background:#fef2f2;">
        <div style="font-size:12px;font-weight:700;color:#b91c1c;">🎙 Dinleniyor... Cümleyi sesli oku</div>
        ${speechState.liveHeard ? `<div class="mp-heard-text" style="margin-top:6px;"><span class="mp-heard-label">Algılanan:</span> ${escapeHtml(speechState.liveHeard)}</div>` : ""}
      </div>
    `;
  }

  function renderSpeechCard(ex) {
    const isRec = isCardListening(ex.id);
    const isBusy = speechState.busyId === ex.id;
    const res = speechState.results.get(ex.id);
    const btnText = isRec ? "⏹ Durdur & Kontrol Et" : isBusy ? "⏳ Analiz ediliyor..." : "🎙 Kaydet ve Kontrol Et";

    return `
      <article class="mp-speech-card" data-sid="${ex.id}">
        <div class="mp-speech-meta">
          <span>${escapeHtml(ex.group)}</span>
          <span class="mp-speaker-badge">${escapeHtml(ex.speaker)} · s.${ex.page}</span>
        </div>
        <div class="mp-speech-ar">${escapeHtml(formatAr(ex.ar))}</div>
        <div class="mp-speech-tr">${escapeHtml(ex.tr)}</div>
        <div class="mp-speech-actions">
          <button class="mp-speech-rec-btn ${isRec ? "recording" : ""}" data-srec="${ex.id}" type="button" ${isBusy ? "disabled" : ""}>
            ${btnText}
          </button>
        </div>
        ${isRec ? renderLiveBox(ex.id) : renderResultBox(res)}
      </article>
    `;
  }

  function renderSpeechPanel() {
    const pages = getVisibleBookPages();
    const isSpeakingSpread = pages.some((p) => p >= 40 && p <= 45);
    btnSpeech.classList.toggle("speech-highlight", isSpeakingSpread && !speechState.open);

    if (speechState.tab === "custom") {
      elSpeechSub.textContent = "İstediğin Arapça cümleyi yaz ve telaffuzunu test et";
      const isRec = isCardListening("__custom__");
      const isBusy = speechState.busyId === "__custom__";
      const res = speechState.results.get("__custom__");
      const btnText = isRec ? "⏹ Durdur & Kontrol Et" : isBusy ? "⏳ Analiz ediliyor..." : "🎙 Kaydet ve Kontrol Et";

      elSpeechList.innerHTML = `
        <div class="mp-custom-box">
          <label style="font-size:12px;font-weight:700;color:#334155;">Hedef Arapça Cümle:</label>
          <textarea id="mpCustomTarget" class="mp-custom-input" placeholder="Arapça cümle yazın...">${escapeHtml(speechState.customText)}</textarea>
          <div class="mp-speech-actions">
            <button class="mp-speech-rec-btn ${isRec ? "recording" : ""}" data-srec="__custom__" type="button" ${isBusy ? "disabled" : ""}>
              ${btnText}
            </button>
          </div>
          ${isRec ? renderLiveBox("__custom__") : renderResultBox(res)}
        </div>
      `;
      const ta = elSpeechList.querySelector("#mpCustomTarget");
      if (ta) {
        ta.addEventListener("input", () => {
          speechState.customText = ta.value;
        });
      }
      return;
    }

    let list = speechExercises;
    if (speechState.tab === "page") {
      list = speechExercises.filter((ex) => pages.includes(ex.page));
      elSpeechSub.textContent = `Sayfa ${pages.join("–")} konuşma cümleleri`;
    } else {
      elSpeechSub.textContent = `Konuşma bölümü tüm cümleler (Sayfa 40–45 · ${list.length} cümle)`;
    }

    if (!list.length) {
      elSpeechList.innerHTML = `
        <div class="mp-empty-state">
          Bu sayfada (s. ${pages.join("–")}) konuşma alıştırması bulunmuyor.<br/>
          Konuşma bölümü <strong>Sayfa 40–45</strong> arasındadır.
          <div><button id="mpGotoSpeak" class="mp-goto-btn" type="button">Sayfa 40'a Git (Konuşma)</button></div>
        </div>
      `;
      const goBtn = elSpeechList.querySelector("#mpGotoSpeak");
      if (goBtn && pageInputEl) {
        goBtn.addEventListener("click", () => {
          pageInputEl.value = "40";
          pageInputEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
          pageInputEl.dispatchEvent(new Event("change", { bubbles: true }));
        });
      }
      return;
    }

    elSpeechList.innerHTML = list.map(renderSpeechCard).join("");
  }

  function toggleSpeech(force) {
    speechState.open = typeof force === "boolean" ? force : !speechState.open;
    if (speechState.open && state.dictOpen) toggleDict(false);
    speechPanel.classList.toggle("open", speechState.open);
    speechPanel.setAttribute("aria-hidden", String(!speechState.open));
    btnSpeech.classList.toggle("speech-active", speechState.open);
    if (speechState.open) {
      renderSpeechPanel();
      if (window.MAC_PRO_SPEECH && window.MAC_PRO_SPEECH.init) {
        window.MAC_PRO_SPEECH.init().catch(() => {});
      }
    }
  }

  btnSpeech.addEventListener("click", () => toggleSpeech());
  speechPanel.querySelector("#mpSpeechClose").addEventListener("click", () => toggleSpeech(false));

  speechPanel.querySelectorAll("[data-stab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      speechState.tab = btn.dataset.stab;
      speechPanel.querySelectorAll("[data-stab]").forEach((b) => b.classList.toggle("active", b === btn));
      renderSpeechPanel();
    });
  });

  function getTargetArabicText(id) {
    return id === "__custom__"
      ? speechState.customText
      : (speechExercises.find((x) => x.id === id)?.ar || "");
  }

  elSpeechList.addEventListener("click", async (e) => {
    const recBtn = e.target.closest("[data-srec]");
    if (!recBtn) return;
    const id = recBtn.dataset.srec;

    // 0. Halihazırda aktif bir kayıt/dinleme varsa durdur
    if (speechState.activeId) {
      if (speechState.mode === "native") {
        const nativeSpeech = getNativeArabicSpeech();
        if (nativeSpeech && nativeSpeech.stopListening) {
          speechState.busyId = speechState.activeId;
          renderSpeechPanel();
          nativeSpeech.stopListening().catch(() => {});
        }
        return;
      }
      if (speechState.mode === "webspeech" && speechState.webRec) {
        try { speechState.webRec.stop(); } catch (_) {}
        return;
      }
      if (speechState.recorder && speechState.recorder.state === "recording") {
        speechState.recorder.stop();
        return;
      }
    }

    // 1. Android / iOS Native Konuşma Tanıma (Capacitor ArabicSpeech Eklentisi)
    const nativeSpeech = getNativeArabicSpeech();
    if (nativeSpeech && typeof nativeSpeech.startListening === "function") {
      speechState.activeId = id;
      speechState.mode = "native";
      speechState.liveHeard = "";
      speechState.results.delete(id);
      renderSpeechPanel();

      try {
        const resp = await nativeSpeech.startListening({ language: "ar-SA" });
        const heardText = (resp && resp.text ? resp.text : speechState.liveHeard || "").trim();
        const evaluated = evaluateArabicSpeech(getTargetArabicText(id), heardText);
        speechState.results.set(id, evaluated);
      } catch (err) {
        const msg = (err && err.message) ? err.message : "Konuşma tanıma tamamlanamadı.";
        speechState.results.set(id, { error: msg });
      } finally {
        speechState.activeId = null;
        speechState.mode = null;
        speechState.busyId = null;
        speechState.liveHeard = "";
        renderSpeechPanel();
      }
      return;
    }

    // 2. Mac Pro Yerel Whisper Motoru
    if (window.MAC_PRO_SPEECH && window.MAC_PRO_SPEECH.transcribe) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        speechState.results.set(id, { error: "Bu ortamda mikrofon erişimi desteklenmiyor." });
        renderSpeechPanel();
        return;
      }
      try {
        if (window.MAC_PRO_SPEECH.askMicAccess) {
          await window.MAC_PRO_SPEECH.askMicAccess();
        }
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        speechState.stream = stream;
        speechState.chunks = [];
        speechState.activeId = id;
        speechState.mode = "mac";

        const mr = new MediaRecorder(stream);
        speechState.recorder = mr;
        mr.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) speechState.chunks.push(ev.data);
        };
        mr.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          speechState.recorder = null;
          speechState.stream = null;
          speechState.activeId = null;
          speechState.mode = null;
          speechState.busyId = id;
          renderSpeechPanel();

          try {
            const blob = new Blob(speechState.chunks, { type: mr.mimeType || "audio/webm" });
            const prev = speechState.results.get(id);
            if (prev && prev.audioUrl) URL.revokeObjectURL(prev.audioUrl);
            const audioUrl = URL.createObjectURL(blob);

            const pcmBase64 = await blobTo16kPcmBase64(blob);
            const resp = await window.MAC_PRO_SPEECH.transcribe(pcmBase64);
            const evaluated = evaluateArabicSpeech(getTargetArabicText(id), resp.text || "");
            speechState.results.set(id, { ...evaluated, audioUrl });
          } catch (err) {
            speechState.results.set(id, { error: err?.message || "Ses analizi sırasında hata oluştu." });
          } finally {
            speechState.busyId = null;
            renderSpeechPanel();
          }
        };

        mr.start();
        renderSpeechPanel();
      } catch (_) {
        speechState.activeId = null;
        speechState.mode = null;
        speechState.results.set(id, {
          error: "Mikrofon izni verilmedi. Sistem Ayarları → Gizlilik ve Güvenlik → Mikrofon üzerinden izin verebilirsiniz."
        });
        renderSpeechPanel();
      }
      return;
    }

    // 3. Tarayıcı / WebView Yerleşik Web Speech API (ar-SA)
    const SpeechRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecCtor) {
      try {
        const rec = new SpeechRecCtor();
        rec.lang = "ar-SA";
        rec.interimResults = true;
        rec.maxAlternatives = 3;
        speechState.webRec = rec;
        speechState.activeId = id;
        speechState.mode = "webspeech";
        speechState.liveHeard = "";
        speechState.results.delete(id);
        renderSpeechPanel();

        let finalTranscript = "";
        rec.onresult = (ev) => {
          let interim = "";
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const t = ev.results[i][0].transcript;
            if (ev.results[i].isFinal) finalTranscript += t + " ";
            else interim += t;
          }
          speechState.liveHeard = (finalTranscript + interim).trim();
          renderSpeechPanel();
        };
        rec.onerror = (ev) => {
          const code = ev && ev.error ? ev.error : "";
          const msg =
            code === "not-allowed" || code === "service-not-allowed"
              ? "Mikrofon izni verilmedi."
              : code === "no-speech"
              ? "Ses algılanmadı, lütfen mikrofona yakın konuşup tekrar deneyin."
              : code === "network"
              ? "Konuşma tanıma için internet bağlantısı gerekiyor."
              : "Ses tanıma sırasında bir hata oluştu (" + code + ").";
          if (!finalTranscript.trim() && !speechState.liveHeard.trim()) {
            speechState.results.set(id, { error: msg });
          }
        };
        rec.onend = () => {
          const heard = (finalTranscript || speechState.liveHeard || "").trim();
          if (heard) {
            speechState.results.set(id, evaluateArabicSpeech(getTargetArabicText(id), heard));
          } else if (!speechState.results.has(id)) {
            speechState.results.set(id, { error: "Ses algılanamadı, lütfen tekrar deneyin." });
          }
          speechState.webRec = null;
          speechState.activeId = null;
          speechState.mode = null;
          speechState.liveHeard = "";
          renderSpeechPanel();
        };
        rec.start();
      } catch (_) {
        speechState.webRec = null;
        speechState.activeId = null;
        speechState.mode = null;
        speechState.results.set(id, { error: "Konuşma tanıma başlatılamadı." });
        renderSpeechPanel();
      }
      return;
    }

    // 4. Yedek: Sadece Ses Kaydet ve Dinle (Çevrimdışı Masaüstü)
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      speechState.results.set(id, { error: "Bu ortamda mikrofon erişimi desteklenmiyor." });
      renderSpeechPanel();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      speechState.stream = stream;
      speechState.chunks = [];
      speechState.activeId = id;
      speechState.mode = "audio-only";

      const mr = new MediaRecorder(stream);
      speechState.recorder = mr;
      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) speechState.chunks.push(ev.data);
      };
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        speechState.recorder = null;
        speechState.stream = null;
        speechState.activeId = null;
        speechState.mode = null;
        const blob = new Blob(speechState.chunks, { type: mr.mimeType || "audio/webm" });
        const prev = speechState.results.get(id);
        if (prev && prev.audioUrl) URL.revokeObjectURL(prev.audioUrl);
        const audioUrl = URL.createObjectURL(blob);
        speechState.results.set(id, { audioOnly: true, audioUrl });
        renderSpeechPanel();
      };
      mr.start();
      renderSpeechPanel();
    } catch (_) {
      speechState.activeId = null;
      speechState.mode = null;
      speechState.results.set(id, {
        error: "Mikrofon izni verilmedi. Cihaz Ayarları üzerinden Mikrofon iznini açabilirsiniz."
      });
      renderSpeechPanel();
    }
  });

  // Sayfa değiştiğinde Konuşma düğmesi vurgusunu ve paneli güncelle
  if (pageInputEl) {
    let lastSpeechPage = pageInputEl.value;
    const syncSpeechPage = () => {
      const pages = getVisibleBookPages();
      const isSpeakingSpread = pages.some((p) => p >= 40 && p <= 45);
      btnSpeech.classList.toggle("speech-highlight", isSpeakingSpread && !speechState.open);
      if (pageInputEl.value !== lastSpeechPage) {
        lastSpeechPage = pageInputEl.value;
        if (speechState.open && speechState.tab === "page") renderSpeechPanel();
      }
    };
    syncSpeechPage();
    setInterval(syncSpeechPage, 400);
  }
})();
