// 主遊戲引擎：60fps 溫暖像素探索 + 劇情對話抉擇 + 聖體奇蹟網站 / 告解熱氣球小遊戲 + 自動存檔
(function () {
  const SAVE_KEY = 'carlo_acutis_highway_save_v1';

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  // DOM 元素快取
  const el = {
    titleScreen: document.getElementById('titleScreen'),
    titleCarloCanvas: document.getElementById('titleCarloCanvas'),
    btnStartGame: document.getElementById('btnStartGame'),
    btnContinueGame: document.getElementById('btnContinueGame'),
    btnWatchDemo: document.getElementById('btnWatchDemo'),
    attractBar: document.getElementById('attractBar'),
    attractText: document.getElementById('attractText'),
    btnCancelAttract: document.getElementById('btnCancelAttract'),
    demoBanner: document.getElementById('demoBanner'),
    demoStatusText: document.getElementById('demoStatusText'),
    btnPauseDemo: document.getElementById('btnPauseDemo'),
    btnTakeoverDemo: document.getElementById('btnTakeoverDemo'),
    btnExitDemo: document.getElementById('btnExitDemo'),
    hud: document.getElementById('hud'),
    hudChapterNum: document.getElementById('hudChapterNum'),
    hudChapterTitle: document.getElementById('hudChapterTitle'),
    hudQuestText: document.getElementById('hudQuestText'),
    hudGoodDeeds: document.getElementById('hudGoodDeeds'),
    btnDiary: document.getElementById('btnDiary'),
    btnLaptop: document.getElementById('btnLaptop'),
    btnChapters: document.getElementById('btnChapters'),
    btnAudio: document.getElementById('btnAudio'),
    badgeDiary: document.getElementById('badgeDiary'),
    badgeLaptop: document.getElementById('badgeLaptop'),
    controlsHint: document.getElementById('controlsHint'),
    interactPrompt: document.getElementById('interactPrompt'),
    interactLabel: document.getElementById('interactLabel'),
    toastContainer: document.getElementById('toastContainer'),
    dialogueOverlay: document.getElementById('dialogueOverlay'),
    portraitCanvas: document.getElementById('portraitCanvas'),
    speakerRole: document.getElementById('speakerRole'),
    speakerName: document.getElementById('speakerName'),
    dialogueTag: document.getElementById('dialogueTag'),
    dialogueText: document.getElementById('dialogueText'),
    choicesContainer: document.getElementById('choicesContainer'),
    dialogueFooter: document.getElementById('dialogueFooter'),
    jesusMomentModal: document.getElementById('jesusMomentModal'),
    jesusTitle: document.getElementById('jesusTitle'),
    jesusVerse: document.getElementById('jesusVerse'),
    jesusReflection: document.getElementById('jesusReflection'),
    jesusCarloQuote: document.getElementById('jesusCarloQuote'),
    btnCloseJesusMoment: document.getElementById('btnCloseJesusMoment'),
    diaryModal: document.getElementById('diaryModal'),
    countJesusNotes: document.getElementById('countJesusNotes'),
    countGoodDeeds: document.getElementById('countGoodDeeds'),
    laptopModal: document.getElementById('laptopModal'),
    miracleCatalogList: document.getElementById('miracleCatalogList'),
    chaptersModal: document.getElementById('chaptersModal'),
    chapterList: document.getElementById('chapterList'),
    btnReturnTitle: document.getElementById('btnReturnTitle'),
    btnResetProgress: document.getElementById('btnResetProgress'),
    chapterIntro: document.getElementById('chapterIntro'),
    introNum: document.getElementById('introNum'),
    introTitle: document.getElementById('introTitle'),
    introSub: document.getElementById('introSub'),
    balloonModal: document.getElementById('balloonModal'),
    balloonAlt: document.getElementById('balloonAlt'),
    balloonSprite: document.getElementById('balloonSprite'),
    balloonFlame: document.getElementById('balloonFlame'),
    sandbagsRow: document.getElementById('sandbagsRow'),
    balloonMsg: document.getElementById('balloonMsg'),
    btnIgniteFlame: document.getElementById('btnIgniteFlame'),
    btnBalloonDone: document.getElementById('btnBalloonDone'),
    websiteModal: document.getElementById('websiteModal'),
    publishCount: document.getElementById('publishCount'),
    miracleTasks: document.getElementById('miracleTasks'),
    btnWebsiteDone: document.getElementById('btnWebsiteDone'),
    endingModal: document.getElementById('endingModal'),
    endingStats: document.getElementById('endingStats'),
    btnContinueExplore: document.getElementById('btnContinueExplore'),
    btnEndingChapters: document.getElementById('btnEndingChapters')
  };

  // 遊戲狀態
  const state = {
    mode: 'title', // title | play | dialogue | modal
    chapterIdx: 0,
    unlockedChapter: 0,
    flags: {},
    goodDeeds: [],
    totalPoints: 0,
    jesusNotes: [],
    unlockedMiracles: [],
    player: { x: 240, y: 450, dir: 'down', moving: false, walkFrame: 0, target: null, pendingInteract: null },
    camera: { x: 0, y: 0 },
    keys: {},
    tick: 0,
    stepSoundCooldown: 0,
    clickRipple: null,
    particles: [],
    nearestEntity: null,
    dialogue: {
      queue: [],
      index: 0,
      fullText: '',
      shownChars: 0,
      typing: false,
      activeChoices: null,
      onLineComplete: null
    },
    jesusCallback: null,
    demo: {
      active: false,
      paused: false,
      stage: 0,
      waypoints: [],
      pendingTargetEntityId: null,
      timerId: null,
      attractTimerId: null,
      attractSeconds: 8,
      attractPaused: false
    }
  };

  // 初始化標題畫面的卡洛像素頭像
  Sprites.drawPortrait(el.titleCarloCanvas, 'carlo');

  // 檢查存檔
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function persistSave() {
    if (state.demo && state.demo.active) return; // 示範模式不覆蓋玩家正式存檔
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        chapterIdx: state.chapterIdx,
        unlockedChapter: state.unlockedChapter,
        flags: state.flags,
        goodDeeds: state.goodDeeds,
        totalPoints: state.totalPoints,
        jesusNotes: state.jesusNotes,
        unlockedMiracles: state.unlockedMiracles
      }));
    } catch {
      // 忽略無痕模式或檔案權限限制
    }
  }

  const existingSave = loadSave();
  if (existingSave && (existingSave.totalPoints > 0 || existingSave.unlockedChapter > 0 || Object.keys(existingSave.flags || {}).length > 0)) {
    el.btnContinueGame.classList.remove('hidden');
  }

  // 生成溫暖飄浮光點粒子
  function initParticles(w, h) {
    state.particles = [];
    for (let i = 0; i < 34; i++) {
      state.particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.5 + Math.random() * 2.5,
        vy: -0.15 - Math.random() * 0.25,
        vx: (Math.random() - 0.5) * 0.2,
        alpha: 0.2 + Math.random() * 0.5
      });
    }
  }

  // Toast 通知
  function showToast(msg) {
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    el.toastContainer.appendChild(div);
    setTimeout(() => {
      div.style.transition = 'opacity 0.4s ease';
      div.style.opacity = '0';
      setTimeout(() => div.remove(), 420);
    }, 3000);
  }

  // 給各章節腳本呼叫的 API
  const gameApi = {
    get flags() { return state.flags; },
    setFlag(key, val) {
      state.flags[key] = val;
      updateHUD();
      persistSave();
    },
    addGoodDeed(text, points = 10) {
      if (state.goodDeeds.some((d) => d.text === text)) return;
      state.goodDeeds.push({ text, points, chapter: state.chapterIdx + 1 });
      state.totalPoints += points;
      window.soundEngine.playGoodDeed();
      el.badgeDiary.classList.remove('hidden');
      showToast(`💛 善行加分 +${points}：${text}`);
      updateHUD();
      persistSave();
    },
    unlockMiracle(id) {
      if (!state.unlockedMiracles.includes(id)) {
        state.unlockedMiracles.push(id);
        el.badgeLaptop.classList.remove('hidden');
        showToast('💻 聖體奇蹟圖鑑已收錄新條目！');
        persistSave();
      }
    },
    showJesusMoment(moment, onDone) {
      if (!state.jesusNotes.some((n) => n.id === moment.id)) {
        state.jesusNotes.push(moment);
        el.badgeDiary.classList.remove('hidden');
        persistSave();
      }
      el.jesusTitle.textContent = moment.title;
      el.jesusVerse.textContent = moment.verse;
      el.jesusReflection.textContent = moment.reflection;
      el.jesusCarloQuote.textContent = moment.carloQuote;
      state.jesusCallback = onDone || null;
      state.mode = 'modal';
      el.jesusMomentModal.classList.remove('hidden');
      window.soundEngine.playJesusMoment();
      if (state.demo.active) {
        updateDemoStatus('🎬 示範高潮：透過卡洛認識耶穌基督（停留閱讀中）');
        scheduleDemoJesusCardAutoClose();
      }
    },
    openDialogue(lines) {
      startDialogue(lines);
    },
    openWebsiteMinigame() {
      startWebsiteMinigame();
    },
    openBalloonMinigame() {
      startBalloonMinigame();
    },
    openEndingModal() {
      showEndingModal();
    }
  };

  function currentChapter() {
    return window.GameData.CHAPTERS[state.chapterIdx];
  }

  function updateHUD() {
    const ch = currentChapter();
    el.hudChapterNum.textContent = ch.numLabel;
    el.hudChapterTitle.textContent = ch.title;
    el.hudQuestText.textContent = ch.getQuestText(state.flags);
    el.hudGoodDeeds.textContent = state.totalPoints;
  }

  // 載入指定章節
  function loadChapter(idx, playIntroDialogue = true) {
    state.chapterIdx = idx;
    if (idx > state.unlockedChapter) state.unlockedChapter = idx;
    const ch = currentChapter();
    state.player.x = ch.spawn.x;
    state.player.y = ch.spawn.y;
    state.player.dir = 'down';
    state.player.target = null;
    state.player.pendingInteract = null;
    initParticles(ch.worldW, ch.worldH);
    updateHUD();
    persistSave();

    // 切換柔和配樂
    window.soundEngine.playBGM(ch.theme);

    // 過場章節標題
    el.introNum.textContent = ch.numLabel;
    el.introTitle.textContent = ch.title;
    el.introSub.textContent = ch.subtitle;
    el.chapterIntro.classList.remove('hidden');
    // 重播動畫
    el.chapterIntro.style.animation = 'none';
    void el.chapterIntro.offsetWidth;
    el.chapterIntro.style.animation = '';

    state.mode = 'play';
    setTimeout(() => {
      el.chapterIntro.classList.add('hidden');
      const introFlag = 'intro_seen_' + idx;
      if (playIntroDialogue && !state.flags[introFlag] && ch.introLines) {
        state.flags[introFlag] = true;
        persistSave();
        startDialogue(ch.introLines);
      } else if (state.demo.active) {
        scheduleDemoNextAction(1600);
      }
    }, state.demo.active ? 3000 : 2200);
  }

  // ==================== 劇情對話系統 ====================
  function startDialogue(lines) {
    if (!lines || !lines.length) return;
    state.mode = 'dialogue';
    state.player.target = null;
    state.player.moving = false;
    state.dialogue.queue = lines.slice();
    state.dialogue.index = 0;
    el.dialogueOverlay.classList.remove('hidden');
    el.interactPrompt.classList.add('hidden');
    renderCurrentDialogueLine();
  }

  function renderCurrentDialogueLine() {
    const line = state.dialogue.queue[state.dialogue.index];
    if (!line) {
      closeDialogue();
      return;
    }
    Sprites.drawPortrait(el.portraitCanvas, line.speaker || 'carlo');
    el.speakerName.textContent = line.name || '卡洛';
    el.speakerRole.textContent = Sprites.getRole(line.speaker || 'carlo');
    if (line.tag) {
      el.dialogueTag.textContent = line.tag;
      el.dialogueTag.classList.remove('hidden');
    } else {
      el.dialogueTag.classList.add('hidden');
    }

    state.dialogue.fullText = line.text || '';
    state.dialogue.shownChars = 0;
    state.dialogue.typing = true;
    state.dialogue.activeChoices = line.choices || null;
    state.dialogue.onLineComplete = line.onComplete || null;

    el.dialogueText.textContent = '';
    el.choicesContainer.innerHTML = '';
    el.choicesContainer.classList.add('hidden');
    el.dialogueFooter.classList.remove('hidden');

    if (state.demo.active) {
      clearDemoTimer();
    }
  }

  function finishTypingImmediately() {
    state.dialogue.shownChars = state.dialogue.fullText.length;
    state.dialogue.typing = false;
    el.dialogueText.textContent = state.dialogue.fullText;
    showChoicesIfAny();
    if (state.demo.active) {
      scheduleDemoDialogueStep();
    }
  }

  function showChoicesIfAny() {
    const choices = state.dialogue.activeChoices;
    if (!choices || !choices.length) return;
    el.dialogueFooter.classList.add('hidden');
    el.choicesContainer.innerHTML = '';
    choices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-num">${i + 1}</span><span>${choice.text}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        pickChoice(choice);
      });
      el.choicesContainer.appendChild(btn);
    });
    el.choicesContainer.classList.remove('hidden');
  }

  function pickChoice(choice) {
    window.soundEngine.playSelect();
    if (choice.onSelectDemoAction) {
      closeDialogue();
      if (choice.onSelectDemoAction === 'takeover') {
        takeoverFromDemo();
      } else if (choice.onSelectDemoAction === 'restart') {
        takeoverFromDemo();
        state.flags = {};
        state.goodDeeds = [];
        state.totalPoints = 0;
        state.jesusNotes = [];
        state.unlockedMiracles = [];
        loadChapter(0, true);
      } else if (choice.onSelectDemoAction === 'replay') {
        startDemoMode();
      }
      return;
    }
    if (choice.flag) gameApi.setFlag(choice.flag, true);
    if (choice.goodDeed) gameApi.addGoodDeed(choice.goodDeed, choice.points || 10);
    if (choice.unlockMiracle) gameApi.unlockMiracle(choice.unlockMiracle);

    // 準備後續回應台詞
    const followLine = {
      speaker: 'carlo',
      name: '卡洛',
      text: choice.reply || '',
      onComplete: (api) => {
        if (choice.triggerJesusMoment) {
          api.showJesusMoment(choice.triggerJesusMoment, () => {
            if (typeof choice.nextChapter === 'number') {
              loadChapter(choice.nextChapter, true);
            }
          });
        } else if (typeof choice.nextChapter === 'number') {
          loadChapter(choice.nextChapter, true);
        }
      }
    };

    if (choice.reply) {
      state.dialogue.queue.splice(state.dialogue.index + 1, 0, followLine);
      state.dialogue.index++;
      renderCurrentDialogueLine();
    } else {
      closeDialogue();
      followLine.onComplete(gameApi);
    }
  }

  function advanceDialogue() {
    if (state.mode !== 'dialogue') return;
    if (state.dialogue.typing) {
      finishTypingImmediately();
      return;
    }
    if (state.dialogue.activeChoices && state.dialogue.activeChoices.length) {
      // 等待玩家選擇選項
      return;
    }
    window.soundEngine.playSelect();
    const cb = state.dialogue.onLineComplete;
    state.dialogue.onLineComplete = null;
    state.dialogue.index++;
    if (state.dialogue.index < state.dialogue.queue.length) {
      if (cb) cb(gameApi);
      renderCurrentDialogueLine();
    } else {
      closeDialogue();
      if (cb) cb(gameApi);
    }
  }

  function closeDialogue() {
    el.dialogueOverlay.classList.add('hidden');
    if (state.mode === 'dialogue') state.mode = 'play';
    if (state.demo.active) {
      scheduleDemoNextAction(1800);
    }
  }

  // ==================== 小遊戲 1：建立聖體奇蹟網站 ====================
  function startWebsiteMinigame() {
    state.mode = 'modal';
    el.websiteModal.classList.remove('hidden');
    el.btnWebsiteDone.classList.add('hidden');

    const tasks = [
      {
        id: 'lanciano',
        title: '① 義大利・蘭恰諾奇蹟（8世紀）',
        prompt: '1973年科學化驗發現，轉化為血肉的聖體實為人類哪個部位的組織？',
        options: ['心肌組織（AB型血）', '骨骼組織（O型血）'],
        answer: 0
      },
      {
        id: 'florence',
        title: '② 義大利・佛羅倫斯聖安博聖堂',
        prompt: '卡洛說「聖體奇蹟」雖然不是信仰核心，但它有什麼重要意義？',
        options: ['幫助人們深刻體會耶穌真實臨在於聖體聖血中', '只是古老的傳說故事'],
        answer: 0
      },
      {
        id: 'worldwide',
        title: '③ 全球 17 國 150+ 個聖體奇蹟目錄',
        prompt: '卡洛強調，比歷史奇蹟更偉大、每天都在發生的「日常奇蹟」是什麼？',
        options: ['每一次彌撒聖祭（聖體聖事）', '拿到最新的遊戲主機'],
        answer: 0
      }
    ];

    let published = 0;
    el.publishCount.textContent = '已發佈 0 / 3';
    el.miracleTasks.innerHTML = '';

    tasks.forEach((t) => {
      const row = document.createElement('div');
      row.className = 'task-row';
      row.innerHTML = `<h4>${t.title}</h4><p>${t.prompt}</p><div class="task-opts"></div>`;
      const optsDiv = row.querySelector('.task-opts');
      t.options.forEach((optText, oi) => {
        const b = document.createElement('button');
        b.className = 'task-opt-btn';
        b.textContent = optText;
        b.addEventListener('click', () => {
          if (row.classList.contains('done')) return;
          if (oi === t.answer) {
            row.classList.add('done');
            optsDiv.innerHTML = `<span style="color:#2e7d32;font-weight:800;">✅ 已發佈上線！收錄至「聖體奇蹟圖鑑」</span>`;
            published++;
            el.publishCount.textContent = `已發佈 ${published} / 3`;
            gameApi.unlockMiracle(t.id);
            window.soundEngine.playGoodDeed();
            if (published === tasks.length) {
              el.btnWebsiteDone.classList.remove('hidden');
            }
          } else {
            window.soundEngine.playBlip(220);
            b.style.borderColor = '#d45d3f';
            b.textContent = optText + '（再想想看卡洛說的話喔！）';
          }
        });
        optsDiv.appendChild(b);
      });
      el.miracleTasks.appendChild(row);
    });
  }

  el.btnWebsiteDone.addEventListener('click', () => {
    el.websiteModal.classList.add('hidden');
    state.mode = 'play';
    gameApi.setFlag('c4_website', true);
    gameApi.addGoodDeed('善用電腦才華，建立全球聖體奇蹟網站傳福音', 25);
    startDialogue([
      { speaker: 'carlo', name: '卡洛', text: '太讚了！我們的聖體奇蹟網站（miracolieucaristici.org）正式上線！如今已經成為全球許多堂區的教材呢！' },
      { speaker: 'carlo', name: '卡洛', text: '現在往右邊走進堂區聖堂吧，先到告解亭卸下心靈重擔，再去朝拜耶穌聖體！' }
    ]);
  });

  // ==================== 小遊戲 2：熱氣球與告解 ====================
  function startBalloonMinigame() {
    state.mode = 'modal';
    el.balloonModal.classList.remove('hidden');
    el.balloonFlame.classList.add('hidden');
    el.btnIgniteFlame.classList.add('hidden');
    el.btnBalloonDone.classList.add('hidden');
    el.balloonSprite.style.transform = 'translateY(0px)';
    el.balloonAlt.textContent = '0';
    el.balloonMsg.textContent = '「若要飛得更高，熱氣球必須卸下重物，正如靈魂必須擺脫小罪才能升上天堂。」';

    const bags = ['愛抱怨與批評他人', '沉迷螢幕虛度時間', '對身邊人冷漠自私', '驕傲不肯承認過失'];
    let dropped = 0;
    el.sandbagsRow.innerHTML = '';

    bags.forEach((label) => {
      const btn = document.createElement('button');
      btn.className = 'sandbag-btn';
      btn.textContent = `🎒 卸下：${label}`;
      btn.addEventListener('click', () => {
        if (btn.classList.contains('dropped')) return;
        btn.classList.add('dropped');
        dropped++;
        window.soundEngine.playSelect();
        const alt = dropped * 250;
        el.balloonAlt.textContent = String(alt);
        el.balloonSprite.style.transform = `translateY(${-dropped * 20}px)`;
        if (dropped === bags.length) {
          el.balloonMsg.textContent = '重物都卸下了！現在點燃耶穌慈悲的火焰，讓聖神的風帶靈魂飛翔！';
          el.btnIgniteFlame.classList.remove('hidden');
        }
      });
      el.sandbagsRow.appendChild(btn);
    });
  }

  el.btnIgniteFlame.addEventListener('click', () => {
    el.btnIgniteFlame.classList.add('hidden');
    el.balloonFlame.classList.remove('hidden');
    el.balloonAlt.textContent = '1500';
    el.balloonSprite.style.transform = 'translateY(-112px)';
    el.balloonMsg.textContent = '🔥「告解就像重新燃點的火焰，使氣球再度膨脹，得以重返天鄉！天主的慈悲帶來真正的內心平安。」';
    window.soundEngine.playJesusMoment();
    el.btnBalloonDone.classList.remove('hidden');
  });

  el.btnBalloonDone.addEventListener('click', () => {
    el.balloonModal.classList.add('hidden');
    state.mode = 'play';
    gameApi.setFlag('c4_confession', true);
    gameApi.addGoodDeed('透過修和聖事卸下心靈重物，重新對準人生指南針', 20);
  });

  // ==================== 日記 / 奇蹟圖鑑 / 章節面板 ====================
  function openDiaryModal() {
    el.badgeDiary.classList.add('hidden');
    el.countJesusNotes.textContent = state.jesusNotes.length;
    el.countGoodDeeds.textContent = state.goodDeeds.length;

    // 認識耶穌筆記
    const jTab = document.getElementById('tab-jesusNotes');
    if (state.jesusNotes.length === 0) {
      jTab.innerHTML = '<div class="note-card"><p>隨著章節推進，每次透過卡洛認識耶穌的珍貴啟示都會收藏在這裡喔！</p></div>';
    } else {
      jTab.innerHTML = state.jesusNotes.map((n) => `
        <div class="note-card">
          <h4>☀️ ${n.title}</h4>
          <div class="verse">${n.verse}</div>
          <p>${n.reflection}</p>
          <p style="margin-top:8px;color:#8c4a1c;font-weight:700;">卡洛筆記：${n.carloQuote}</p>
        </div>
      `).join('');
    }

    // 善行加分
    const dTab = document.getElementById('tab-goodDeeds');
    if (state.goodDeeds.length === 0) {
      dTab.innerHTML = '<div class="note-card"><p>卡洛習慣在日記裡給善行「加分」。快去地圖裡幫助身邊的人吧！</p></div>';
    } else {
      dTab.innerHTML = state.goodDeeds.map((d) => `
        <div class="deed-item">
          <span>第 ${d.chapter} 章・${d.text}</span>
          <span class="deed-pts">+${d.points} 分</span>
        </div>
      `).join('');
    }

    // 兒童成聖工具包
    const tTab = document.getElementById('tab-toolkit');
    tTab.innerHTML = window.GameData.TOOLKIT_ITEMS.map((item) => `
      <div class="toolkit-item">
        <div class="toolkit-num">${item.num}</div>
        <div>
          <strong style="font-size:16px;color:#3b2314;">${item.title}</strong>
          <p style="font-size:14px;color:#574234;margin-top:3px;line-height:1.5;">${item.desc}</p>
        </div>
      </div>
    `).join('');

    state.mode = 'modal';
    el.diaryModal.classList.remove('hidden');
  }

  function openLaptopModal() {
    el.badgeLaptop.classList.add('hidden');
    el.miracleCatalogList.innerHTML = window.GameData.MIRACLE_CATALOG.map((m) => {
      const unlocked = state.unlockedMiracles.includes(m.id);
      if (!unlocked) {
        return `
          <div class="miracle-card locked">
            <span class="miracle-place">🔒 尚未解鎖</span>
            <h4>${m.title}</h4>
            <p>推進故事（特別是第 1 章與第 4 章的聖體奇蹟網站任務）即可解鎖完整資料！</p>
          </div>
        `;
      }
      return `
        <div class="miracle-card">
          <span class="miracle-place">✨ ${m.place}</span>
          <h4>${m.title}</h4>
          <p>${m.summary}</p>
        </div>
      `;
    }).join('');
    state.mode = 'modal';
    el.laptopModal.classList.remove('hidden');
  }

  function openChaptersModal() {
    el.chapterList.innerHTML = window.GameData.CHAPTERS.map((ch, idx) => {
      const isCur = idx === state.chapterIdx;
      return `
        <div class="chapter-row ${isCur ? 'current' : ''}">
          <div>
            <h4>${ch.numLabel}・${ch.title} ${isCur ? '（目前位置）' : ''}</h4>
            <p>${ch.subtitle}</p>
          </div>
          <button class="secondary-btn" data-jump-chapter="${idx}">
            ${isCur ? '繼續探索' : '前往本章'}
          </button>
        </div>
      `;
    }).join('');

    el.chapterList.querySelectorAll('[data-jump-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-jump-chapter'));
        closeAllModals();
        if (idx !== state.chapterIdx) {
          loadChapter(idx, true);
        }
      });
    });

    state.mode = 'modal';
    el.chaptersModal.classList.remove('hidden');
  }

  function showEndingModal() {
    el.endingStats.innerHTML = `
      <div class="ending-stat-box"><strong>${state.totalPoints}</strong><span>善行愛德積分</span></div>
      <div class="ending-stat-box"><strong>${state.jesusNotes.length} / 5</strong><span>認識耶穌筆記</span></div>
      <div class="ending-stat-box"><strong>${state.unlockedMiracles.length} / 4</strong><span>聖體奇蹟檔案</span></div>
    `;
    state.mode = 'modal';
    el.endingModal.classList.remove('hidden');
    window.soundEngine.playJesusMoment();
  }

  function closeAllModals() {
    [el.diaryModal, el.laptopModal, el.chaptersModal, el.endingModal].forEach((m) => m.classList.add('hidden'));
    if (state.mode === 'modal') state.mode = 'play';
  }

  // ==================== 地圖渲染引擎（溫暖像素小鎮風格） ====================
  function drawSceneBackground(ch) {
    const W = ch.worldW;
    const H = ch.worldH;

    // 基礎底色
    if (ch.bgStyle === 'milan_home') {
      ctx.fillStyle = '#7bb661'; // 陽光草坪
      ctx.fillRect(0, 0, W, H);
      // 柔和草地像素紋理
      ctx.fillStyle = '#6da854';
      for (let gx = 40; gx < W; gx += 64) {
        for (let gy = 100; gy < H - 40; gy += 56) {
          ctx.fillRect(gx, gy, 8, 4);
          ctx.fillRect(gx + 22, gy + 18, 6, 4);
        }
      }
    } else if (ch.bgStyle === 'milan_school') {
      ctx.fillStyle = '#d9c5a0';
      ctx.fillRect(0, 0, W, H);
    } else if (ch.bgStyle === 'street_seaside') {
      ctx.fillStyle = '#d4c2a3';
      ctx.fillRect(0, 0, W, 380);
    } else if (ch.bgStyle === 'desk_and_church') {
      ctx.fillStyle = '#c89b6e';
      ctx.fillRect(0, 0, W, H);
    } else if (ch.bgStyle === 'assisi_labyrinth') {
      ctx.fillStyle = '#89b864';
      ctx.fillRect(0, 0, W, H);
    }

    // 繪製各區域與裝飾
    (ch.decor || []).forEach((d) => {
      switch (d.type) {
        case 'zone_home': {
          // 暖色義大利住宅屋頂與庭院地磚
          ctx.fillStyle = '#f2e2c4';
          ctx.fillRect(d.x, d.y + 110, d.w, d.h - 110);
          ctx.strokeStyle = '#c7a97b';
          ctx.lineWidth = 4;
          ctx.strokeRect(d.x, d.y + 110, d.w, d.h - 110);
          // 屋頂磚瓦
          ctx.fillStyle = '#c95c3c';
          ctx.fillRect(d.x - 10, d.y, d.w + 20, 76);
          ctx.fillStyle = '#b34b2e';
          for (let rx = d.x; rx < d.x + d.w; rx += 28) {
            ctx.fillRect(rx, d.y + 12, 14, 52);
          }
          ctx.fillStyle = '#f6ebd4';
          ctx.fillRect(d.x, d.y + 76, d.w, 34);
          drawZoneBanner(d.x + d.w / 2, d.y + 98, d.label);
          break;
        }
        case 'zone_church': {
          // 聖堂內部大理石地板與紅地毯
          ctx.fillStyle = '#f5eedc';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#ebe0c5';
          for (let tx = d.x; tx < d.x + d.w; tx += 44) {
            for (let ty = d.y; ty < d.y + d.h; ty += 44) {
              if (((tx + ty) / 44) % 2 === 0) ctx.fillRect(tx, ty, 44, 44);
            }
          }
          // 聖堂紅毯
          ctx.fillStyle = '#b53c35';
          ctx.fillRect(d.x + 175, d.y + 110, 82, d.h - 110);
          ctx.fillStyle = '#e6a82e';
          ctx.fillRect(d.x + 181, d.y + 110, 4, d.h - 110);
          ctx.fillRect(d.x + 247, d.y + 110, 4, d.h - 110);
          // 彩繪玻璃陽光光束
          drawSunbeam(d.x + 120, d.y + 80, 120, 260, 'rgba(255, 226, 130, 0.2)');
          drawSunbeam(d.x + 280, d.y + 80, 120, 260, 'rgba(135, 206, 250, 0.16)');
          // 屋簷與十字架
          ctx.fillStyle = '#6c4931';
          ctx.fillRect(d.x - 10, d.y - 16, d.w + 20, 32);
          drawZoneBanner(d.x + d.w / 2, d.y + 38, d.label);
          break;
        }
        case 'garden_path': {
          ctx.fillStyle = '#e5cfa7';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#d4ba8e';
          for (let px = d.x + 14; px < d.x + d.w - 14; px += 38) {
            ctx.fillRect(px, d.y + 12, 22, 18);
            ctx.fillRect(px + 12, d.y + 42, 20, 18);
          }
          break;
        }
        case 'school_building': {
          ctx.fillStyle = '#d88c51';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#b85337';
          ctx.fillRect(d.x - 10, d.y, d.w + 20, 26);
          // 窗戶排
          for (let wx = d.x + 40; wx < d.x + d.w - 50; wx += 95) {
            ctx.fillStyle = '#73a9c9';
            ctx.fillRect(wx, d.y + 42, 46, 42);
            ctx.strokeStyle = '#fff5e1';
            ctx.lineWidth = 3;
            ctx.strokeRect(wx, d.y + 42, 46, 42);
          }
          drawZoneBanner(d.x + d.w / 2, d.y + 104, d.label);
          break;
        }
        case 'courtyard_tile': {
          ctx.fillStyle = '#efe2c6';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.strokeStyle = '#d8c29b';
          ctx.lineWidth = 2;
          for (let x = d.x; x <= d.x + d.w; x += 64) {
            ctx.beginPath(); ctx.moveTo(x, d.y); ctx.lineTo(x, d.y + d.h); ctx.stroke();
          }
          for (let y = d.y; y <= d.y + d.h; y += 64) {
            ctx.beginPath(); ctx.moveTo(d.x, y); ctx.lineTo(d.x + d.w, y); ctx.stroke();
          }
          break;
        }
        case 'bench': {
          ctx.fillStyle = '#7a4b2a';
          ctx.fillRect(d.x - 42, d.y - 10, 84, 18);
          ctx.fillStyle = '#5c361c';
          ctx.fillRect(d.x - 36, d.y + 8, 8, 8);
          ctx.fillRect(d.x + 28, d.y + 8, 8, 8);
          break;
        }
        case 'street_top': {
          // 義大利石板路
          ctx.fillStyle = '#d9cbb3';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#c85a3a';
          ctx.fillRect(0, 0, W, 62);
          ctx.fillStyle = '#f3e5cd';
          ctx.fillRect(0, 62, W, 38);
          for (let x = 20; x < W; x += 48) {
            ctx.fillStyle = 'rgba(130, 108, 84, 0.2)';
            ctx.fillRect(x, 260, 32, 16);
            ctx.fillRect(x + 18, 300, 32, 16);
          }
          drawZoneBanner(590, 86, d.label);
          break;
        }
        case 'beach_sand': {
          ctx.fillStyle = '#f3dca8';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#e5c88c';
          for (let sx = 40; sx < d.w; sx += 90) {
            ctx.fillRect(sx, d.y + 45, 16, 4);
            ctx.fillRect(sx + 35, d.y + 120, 22, 4);
          }
          drawZoneBanner(210, d.y + 30, d.label);
          break;
        }
        case 'ocean': {
          ctx.fillStyle = '#3a88b5';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          // 動態海浪白沫
          const waveShift = Math.sin(state.tick * 0.05) * 14;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.fillRect(d.x, d.y, d.w, 8 + Math.sin(state.tick * 0.06) * 3);
          ctx.fillStyle = 'rgba(180, 232, 255, 0.35)';
          for (let wx = 30; wx < d.w; wx += 110) {
            ctx.fillRect(wx + waveShift, d.y + 38, 44, 5);
            ctx.fillRect(wx - waveShift + 30, d.y + 92, 52, 5);
          }
          break;
        }
        case 'pier': {
          ctx.fillStyle = '#8b5a34';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#6e4323';
          for (let py = d.y + 10; py < d.y + d.h; py += 18) {
            ctx.fillRect(d.x, py, d.w, 3);
          }
          break;
        }
        case 'study_room': {
          // 溫暖木頭書房地板
          ctx.fillStyle = '#d4a977';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#c49663';
          for (let y = d.y; y < d.y + d.h; y += 36) {
            ctx.fillRect(d.x, y, d.w, 3);
          }
          // 房間暖色地毯
          ctx.fillStyle = '#b54c43';
          ctx.fillRect(d.x + 80, d.y + 240, 260, 170);
          ctx.strokeStyle = '#f2c76b';
          ctx.lineWidth = 4;
          ctx.strokeRect(d.x + 90, d.y + 250, 240, 150);
          drawZoneBanner(d.x + d.w / 2, d.y + 34, d.label);
          break;
        }
        case 'grand_church': {
          ctx.fillStyle = '#f4ede0';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#e7dcc5';
          for (let tx = d.x; tx < d.x + d.w; tx += 48) {
            for (let ty = d.y; ty < d.y + d.h; ty += 48) {
              if (((Math.floor(tx / 48) + Math.floor(ty / 48)) % 2) === 0) ctx.fillRect(tx, ty, 48, 48);
            }
          }
          // 彩繪玻璃光束
          drawSunbeam(d.x + 120, d.y + 40, 130, 500, 'rgba(255, 215, 110, 0.22)');
          drawSunbeam(d.x + 340, d.y + 40, 130, 500, 'rgba(130, 195, 255, 0.16)');
          drawZoneBanner(d.x + d.w / 2, d.y + 34, d.label);
          break;
        }
        case 'carpet_aisle': {
          ctx.fillStyle = '#ad3732';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.fillStyle = '#e6b23e';
          ctx.fillRect(d.x, d.y + 7, d.w, 4);
          ctx.fillRect(d.x, d.y + d.h - 11, d.w, 4);
          break;
        }
        case 'assisi_hill': {
          const g = ctx.createLinearGradient(d.x, d.y, d.x, d.y + d.h);
          g.addColorStop(0, '#96c26c');
          g.addColorStop(1, '#79a853');
          ctx.fillStyle = g;
          ctx.fillRect(d.x, d.y, d.w, d.h);
          // 寶尊堂石砌小路徑
          ctx.fillStyle = '#e5d4b3';
          ctx.fillRect(d.x + 120, d.y + 280, 420, 68);
          drawZoneBanner(d.x + d.w / 2, d.y + 32, d.label);
          break;
        }
        case 'labyrinth_floor': {
          ctx.fillStyle = '#eee3cc';
          ctx.fillRect(d.x, d.y, d.w, d.h);
          ctx.strokeStyle = '#c8aa74';
          ctx.lineWidth = 3;
          ctx.strokeRect(d.x + 8, d.y + 8, d.w - 16, d.h - 16);
          drawZoneBanner(d.x + d.w / 2, d.y - 16, d.label);
          break;
        }
        case 'tree':
        case 'olive_tree': {
          const leafColor = d.type === 'olive_tree' ? '#668a5c' : '#4a8542';
          const hiColor = d.type === 'olive_tree' ? '#85a879' : '#68a65b';
          ctx.fillStyle = 'rgba(30,20,10,0.18)';
          ctx.beginPath(); ctx.ellipse(d.x, d.y + 24, 26, 10, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#6e472b';
          ctx.fillRect(d.x - 8, d.y, 16, 26);
          ctx.fillStyle = leafColor;
          ctx.beginPath(); ctx.arc(d.x, d.y - 12, 28, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = hiColor;
          ctx.beginPath(); ctx.arc(d.x - 8, d.y - 18, 16, 0, Math.PI * 2); ctx.fill();
          break;
        }
        case 'flowers': {
          const colors = ['#f27289', '#ffd257', '#fff', '#8ecae6'];
          for (let i = 0; i < 6; i++) {
            ctx.fillStyle = colors[i % colors.length];
            ctx.fillRect(d.x + (i % 3) * 18, d.y + Math.floor(i / 3) * 14, 6, 6);
          }
          break;
        }
      }
    });

    // 繪製可見牆壁（第 5 章迷宮矮石牆 & 第 4 章隔間牆）
    if (ch.id === 4) {
      ch.walls.slice(4).forEach((w) => {
        ctx.fillStyle = '#b5996e';
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.fillStyle = '#d1b990';
        ctx.fillRect(w.x, w.y, w.w, 6);
        ctx.strokeStyle = '#7c6240';
        ctx.lineWidth = 2;
        ctx.strokeRect(w.x, w.y, w.w, w.h);
      });
    } else if (ch.id === 3) {
      ch.walls.slice(4).forEach((w) => {
        ctx.fillStyle = '#6c4931';
        ctx.fillRect(w.x, w.y, w.w, w.h);
      });
    }
  }

  function drawZoneBanner(cx, y, text) {
    ctx.save();
    ctx.font = 'bold 14px "PingFang TC", sans-serif';
    const tw = ctx.measureText(text).width + 24;
    ctx.fillStyle = 'rgba(59, 35, 20, 0.82)';
    ctx.beginPath();
    ctx.roundRect(cx - tw / 2, y - 14, tw, 26, 13);
    ctx.fill();
    ctx.fillStyle = '#ffe28a';
    ctx.textAlign = 'center';
    ctx.fillText(text, cx, y + 4);
    ctx.restore();
  }

  function drawSunbeam(x, y, w, h, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w + 75, y + h);
    ctx.lineTo(x + 75, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ==================== 移動與碰撞 ====================
  function hitsWall(nx, ny, ch) {
    const hw = 13;
    const hh = 10;
    for (const w of ch.walls) {
      if (nx + hw > w.x && nx - hw < w.x + w.w && ny + hh > w.y && ny - hh < w.y + w.h) {
        return true;
      }
    }
    return false;
  }

  function visibleEntities(ch) {
    return ch.entities.filter((e) => {
      if (e.showOnlyWhen && !e.showOnlyWhen(state.flags)) return false;
      if (e.hideWhenDone && e.isDone && e.isDone(state.flags)) return false;
      return true;
    });
  }

  function triggerEntityInteract(ent) {
    if (!ent) return;
    window.soundEngine.playSelect();
    const lines = ent.interact(gameApi);
    if (lines && lines.length) startDialogue(lines);
  }

  // ==================== 主更新迴圈 ====================
  function update() {
    state.tick++;

    // 對話打字機推進（示範模式放慢語速，方便輕鬆閱讀）
    if (state.mode === 'dialogue' && state.dialogue.typing) {
      const typeInterval = state.demo.active ? 4 : 2;
      if (state.tick % typeInterval === 0 && !(state.demo.active && state.demo.paused)) {
        state.dialogue.shownChars = Math.min(state.dialogue.fullText.length, state.dialogue.shownChars + 1);
        el.dialogueText.textContent = state.dialogue.fullText.slice(0, state.dialogue.shownChars);
        if (state.dialogue.shownChars % 4 === 0) {
          window.soundEngine.playBlip(390);
        }
        if (state.dialogue.shownChars >= state.dialogue.fullText.length) {
          state.dialogue.typing = false;
          showChoicesIfAny();
          if (state.demo.active) {
            scheduleDemoDialogueStep();
          }
        }
      }
    }

    const ch = currentChapter();

    // 玩家探索移動（示範模式放慢散步速度，暫停時原地等候）
    if (state.mode === 'play') {
      let dx = 0;
      let dy = 0;
      const speed = state.demo.active ? 1.85 : 3.5;

      if (state.demo.active && state.demo.paused) {
        state.player.moving = false;
      } else {
        if (state.keys['ArrowUp'] || state.keys['KeyW']) dy -= 1;
        if (state.keys['ArrowDown'] || state.keys['KeyS']) dy += 1;
        if (state.keys['ArrowLeft'] || state.keys['KeyA']) dx -= 1;
        if (state.keys['ArrowRight'] || state.keys['KeyD']) dx += 1;
      }

      if (dx !== 0 || dy !== 0) {
        state.player.target = null;
        state.player.pendingInteract = null;
        const len = Math.hypot(dx, dy);
        dx = (dx / len) * speed;
        dy = (dy / len) * speed;
      } else if (state.player.target && !(state.demo.active && state.demo.paused)) {
        const tx = state.player.target.x - state.player.x;
        const ty = state.player.target.y - state.player.y;
        const dist = Math.hypot(tx, ty);
        if (dist < 10) {
          state.player.target = null;
          if (state.demo.active && state.demo.waypoints.length > 0) {
            const nextWp = state.demo.waypoints.shift();
            state.clickRipple = { x: nextWp.x, y: nextWp.y, t: 0 };
            state.player.target = nextWp;
          } else if (state.player.pendingInteract) {
            const ent = state.player.pendingInteract;
            state.player.pendingInteract = null;
            triggerEntityInteract(ent);
          }
        } else {
          dx = (tx / dist) * speed;
          dy = (ty / dist) * speed;
        }
      }

      if (dx !== 0 || dy !== 0) {
        state.player.moving = true;
        state.player.walkFrame++;
        if (Math.abs(dx) > Math.abs(dy)) {
          state.player.dir = dx < 0 ? 'left' : 'right';
        } else {
          state.player.dir = dy < 0 ? 'up' : 'down';
        }

        const nextX = state.player.x + dx;
        const nextY = state.player.y + dy;
        let moved = false;
        if (!hitsWall(nextX, state.player.y, ch)) {
          state.player.x = nextX;
          moved = true;
        }
        if (!hitsWall(state.player.x, nextY, ch)) {
          state.player.y = nextY;
          moved = true;
        }
        if (!moved && state.player.target) {
          state.player.target = null;
          state.player.pendingInteract = null;
        }

        if (moved && state.stepSoundCooldown <= 0) {
          window.soundEngine.playStep();
          state.stepSoundCooldown = 16;
        }
      } else {
        state.player.moving = false;
      }

      if (state.stepSoundCooldown > 0) state.stepSoundCooldown--;

      // 偵測附近可互動對象
      let best = null;
      let bestDist = 78;
      for (const ent of visibleEntities(ch)) {
        const d = Math.hypot(ent.x - state.player.x, ent.y - state.player.y);
        if (d < bestDist) {
          bestDist = d;
          best = ent;
        }
      }
      state.nearestEntity = best;

      if (best) {
        el.interactLabel.textContent = best.label;
        el.interactPrompt.classList.remove('hidden');
      } else {
        el.interactPrompt.classList.add('hidden');
      }
    } else {
      el.interactPrompt.classList.add('hidden');
    }

    // 相機平滑跟隨（大螢幕則居中顯示整個小鎮）
    const viewW = canvas.width / (window.devicePixelRatio || 1);
    const viewH = canvas.height / (window.devicePixelRatio || 1);
    let targetCamX = state.player.x - viewW / 2;
    let targetCamY = state.player.y - viewH / 2;

    if (viewW >= ch.worldW) {
      targetCamX = (ch.worldW - viewW) / 2;
    } else {
      targetCamX = Math.max(0, Math.min(ch.worldW - viewW, targetCamX));
    }
    if (viewH >= ch.worldH) {
      targetCamY = (ch.worldH - viewH) / 2;
    } else {
      targetCamY = Math.max(0, Math.min(ch.worldH - viewH, targetCamY));
    }
    state.camera.x += (targetCamX - state.camera.x) * 0.14;
    state.camera.y += (targetCamY - state.camera.y) * 0.14;

    // 粒子更新
    for (const p of state.particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < 0) { p.y = ch.worldH; p.x = Math.random() * ch.worldW; }
    }

    if (state.clickRipple) {
      state.clickRipple.t += 1;
      if (state.clickRipple.t > 24) state.clickRipple = null;
    }
  }

  function render() {
    const dpr = window.devicePixelRatio || 1;
    const viewW = canvas.width / dpr;
    const viewH = canvas.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#2b1d14';
    ctx.fillRect(0, 0, viewW, viewH);

    const ch = currentChapter();
    ctx.save();
    ctx.translate(-Math.round(state.camera.x), -Math.round(state.camera.y));

    drawSceneBackground(ch);

    // 點擊波紋
    if (state.clickRipple) {
      const r = state.clickRipple;
      ctx.strokeStyle = `rgba(255, 226, 138, ${1 - r.t / 24})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 6 + r.t * 1.1, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Y 軸深度排序：把玩家與場景物件一起排序，立體感更好！
    const drawables = [];
    visibleEntities(ch).forEach((ent) => {
      drawables.push({ y: ent.y, type: 'entity', ent });
    });
    drawables.push({ y: state.player.y, type: 'player' });
    drawables.sort((a, b) => a.y - b.y);

    for (const item of drawables) {
      if (item.type === 'player') {
        Sprites.drawCharacter(
          ctx,
          state.player.x,
          state.player.y,
          'carlo',
          state.player.dir,
          state.player.walkFrame,
          2.6,
          state.player.moving
        );
      } else {
        const e = item.ent;
        const done = e.isDone ? e.isDone(state.flags) : false;
        const isHighlighted = state.nearestEntity && state.nearestEntity.id === e.id;

        if (isHighlighted) {
          ctx.fillStyle = 'rgba(255, 226, 138, 0.35)';
          ctx.beginPath();
          ctx.ellipse(e.x, e.y + 8, 28, 12, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        if (e.kind === 'npc') {
          Sprites.drawCharacter(ctx, e.x, e.y, e.charId, 'down', state.tick, 2.5, false);
        } else {
          Sprites.drawProp(ctx, e.x, e.y, e.propType, state.tick);
        }

        if (!e.optional) {
          Sprites.drawQuestMarker(ctx, e.x, e.y, state.tick, done, e.markerOffsetY || 62);
        }

        // 名稱標籤（靠近或重要物件顯示）
        if (isHighlighted || (!e.optional && !done)) {
          ctx.font = 'bold 12px "PingFang TC", sans-serif';
          const tw = ctx.measureText(e.label).width + 14;
          ctx.fillStyle = 'rgba(46, 29, 18, 0.78)';
          ctx.beginPath();
          ctx.roundRect(e.x - tw / 2, e.y + 18, tw, 20, 8);
          ctx.fill();
          ctx.fillStyle = '#fff8e8';
          ctx.textAlign = 'center';
          ctx.fillText(e.label, e.x, e.y + 32);
        }
      }
    }

    // 陽光光點粒子
    for (const p of state.particles) {
      ctx.fillStyle = `rgba(255, 240, 175, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function loop() {
    update();
    render();
    requestAnimationFrame(loop);
  }

  // 畫布自適應 iMac Retina 解析度
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // ==================== 事件監聽 ====================
  window.addEventListener('keydown', (e) => {
    state.keys[e.code] = true;

    // 若正在自動示範，按方向鍵或 WASD 立即平滑接手操作
    if (state.demo.active && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
      takeoverFromDemo();
      return;
    }

    if (state.mode === 'dialogue') {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        advanceDialogue();
      } else if (state.dialogue.activeChoices && !state.dialogue.typing) {
        if (e.key === '1' && state.dialogue.activeChoices[0]) pickChoice(state.dialogue.activeChoices[0]);
        if (e.key === '2' && state.dialogue.activeChoices[1]) pickChoice(state.dialogue.activeChoices[1]);
        if (e.key === '3' && state.dialogue.activeChoices[2]) pickChoice(state.dialogue.activeChoices[2]);
      }
      return;
    }

    if (state.mode === 'modal') {
      if (e.code === 'Escape') {
        // 僅允許關閉一般資訊面板（不打斷小遊戲）
        if (!el.diaryModal.classList.contains('hidden') || !el.laptopModal.classList.contains('hidden') || !el.chaptersModal.classList.contains('hidden')) {
          closeAllModals();
        }
      }
      return;
    }

    if (state.mode === 'play') {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') {
        e.preventDefault();
        if (state.nearestEntity) triggerEntityInteract(state.nearestEntity);
      } else if (e.code === 'KeyJ') {
        openDiaryModal();
      } else if (e.code === 'KeyM') {
        openLaptopModal();
      } else if (e.code === 'Escape') {
        openChaptersModal();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    state.keys[e.code] = false;
  });

  // 滑鼠點擊地圖移動或點擊人物直接走去互動
  canvas.addEventListener('click', (e) => {
    window.soundEngine.ensureContext();
    if (state.demo.active) {
      takeoverFromDemo();
    }
    if (state.mode !== 'play') return;
    const rect = canvas.getBoundingClientRect();
    const wx = e.clientX - rect.left + state.camera.x;
    const wy = e.clientY - rect.top + state.camera.y;

    state.clickRipple = { x: wx, y: wy, t: 0 };

    const ch = currentChapter();
    let clickedEnt = null;
    const hitRadius = window.matchMedia && window.matchMedia('(pointer: coarse)').matches ? 60 : 48;
    for (const ent of visibleEntities(ch)) {
      if (Math.hypot(ent.x - wx, ent.y - wy) < hitRadius) {
        clickedEnt = ent;
        break;
      }
    }

    if (clickedEnt) {
      if (Math.hypot(clickedEnt.x - state.player.x, clickedEnt.y - state.player.y) < 82) {
        triggerEntityInteract(clickedEnt);
      } else {
        state.player.target = { x: clickedEnt.x, y: clickedEnt.y + 30 };
        state.player.pendingInteract = clickedEnt;
      }
    } else {
      state.player.target = { x: wx, y: wy };
      state.player.pendingInteract = null;
    }
  });

  el.interactPrompt.addEventListener('click', () => {
    if (state.mode === 'play' && state.nearestEntity) {
      triggerEntityInteract(state.nearestEntity);
    }
  });

  el.dialogueOverlay.addEventListener('click', () => advanceDialogue());

  el.btnCloseJesusMoment.addEventListener('click', () => {
    window.soundEngine.playSelect();
    el.jesusMomentModal.classList.add('hidden');
    state.mode = 'play';
    const cb = state.jesusCallback;
    state.jesusCallback = null;
    if (cb) cb();
    if (state.demo.active) {
      clearDemoTimer();
      showDemoFinishedPrompt();
    }
  });

  // HUD 按鈕
  el.btnDiary.addEventListener('click', () => { window.soundEngine.playSelect(); openDiaryModal(); });
  el.btnLaptop.addEventListener('click', () => { window.soundEngine.playSelect(); openLaptopModal(); });
  el.btnChapters.addEventListener('click', () => { window.soundEngine.playSelect(); openChaptersModal(); });
  el.btnAudio.addEventListener('click', () => {
    const on = window.soundEngine.toggle();
    el.btnAudio.textContent = on ? '🔊' : '🔇';
  });

  // 關閉面板按鈕
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.soundEngine.playSelect();
      closeAllModals();
    });
  });

  // 日記分頁切換
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.getAttribute('data-tab')).classList.add('active');
    });
  });

  // ==================== 早期自動示範模式（Demo / Attract Mode） ====================
  function clearDemoTimer() {
    if (state.demo.timerId) {
      clearTimeout(state.demo.timerId);
      state.demo.timerId = null;
    }
  }

  function stopAttractCountdown() {
    if (state.demo.attractTimerId) {
      clearInterval(state.demo.attractTimerId);
      state.demo.attractTimerId = null;
    }
  }

  function startAttractCountdown() {
    stopAttractCountdown();
    state.demo.attractSeconds = 8;
    state.demo.attractPaused = false;
    el.attractBar.classList.remove('hidden');
    el.btnCancelAttract.textContent = '暫停倒數';
    el.attractText.textContent = `🎬 ${state.demo.attractSeconds} 秒後將自動播放早期遊戲示範，方便直接觀看...`;

    state.demo.attractTimerId = setInterval(() => {
      if (state.mode !== 'title' || state.demo.attractPaused) return;
      state.demo.attractSeconds--;
      if (state.demo.attractSeconds <= 0) {
        stopAttractCountdown();
        startDemoMode();
      } else {
        el.attractText.textContent = `🎬 ${state.demo.attractSeconds} 秒後將自動播放早期遊戲示範，方便直接觀看...`;
      }
    }, 1000);
  }

  function updateDemoStatus(text) {
    el.demoStatusText.textContent = text;
  }

  function startDemoMode() {
    stopAttractCountdown();
    clearDemoTimer();
    state.demo.active = true;
    state.demo.paused = false;
    state.demo.stage = 0;
    state.demo.waypoints = [];
    state.flags = {};
    state.goodDeeds = [];
    state.totalPoints = 0;
    state.jesusNotes = [];
    state.unlockedMiracles = [];
    state.unlockedChapter = 0;

    enterGameUI();
    el.controlsHint.classList.add('hidden');
    el.demoBanner.classList.remove('hidden');
    el.hud.classList.add('demo-active');
    el.btnPauseDemo.textContent = '⏸️ 暫停';
    updateDemoStatus('🎬 自動示範（1/3）：認識聖卡洛與米蘭家園');
    loadChapter(0, true);
  }

  function scheduleDemoJesusCardAutoClose() {
    clearDemoTimer();
    if (!state.demo.active || state.demo.paused) return;
    state.demo.timerId = setTimeout(() => {
      if (!state.demo.active || state.demo.paused) return;
      el.jesusMomentModal.classList.add('hidden');
      state.mode = 'play';
      const cb = state.jesusCallback;
      state.jesusCallback = null;
      if (cb) cb();
      showDemoFinishedPrompt();
    }, 11500);
  }

  function scheduleDemoDialogueStep() {
    clearDemoTimer();
    if (!state.demo.active || state.demo.paused || state.mode !== 'dialogue') return;

    const choices = state.dialogue.activeChoices;
    if (choices && choices.length > 0) {
      // 示範最後的結束選單停下來給使用者自己選
      if (state.demo.stage >= 99) return;
      // 留充裕時間先讓觀眾慢慢讀完所有選項，再亮起並點選
      state.demo.timerId = setTimeout(() => {
        if (!state.demo.active || state.demo.paused || state.mode !== 'dialogue') return;
        const firstBtn = el.choicesContainer.querySelector('.choice-btn');
        if (firstBtn) firstBtn.classList.add('demo-highlight');
        state.demo.timerId = setTimeout(() => {
          if (!state.demo.active || state.demo.paused || state.mode !== 'dialogue') return;
          pickChoice(choices[0]);
        }, 2200);
      }, 3400);
      return;
    }

    // 充裕的閱讀停留時間（打字完成後再停留 4.5～8.5 秒，依字數自動調整）
    const readDelay = Math.min(8500, Math.max(4500, state.dialogue.fullText.length * 105));
    state.demo.timerId = setTimeout(() => {
      if (!state.demo.active || state.demo.paused || state.mode !== 'dialogue') return;
      advanceDialogue();
    }, readDelay);
  }

  function walkDemoPath(points, targetEntityId) {
    const ch = currentChapter();
    const ent = ch.entities.find((e) => e.id === targetEntityId) || null;
    const queue = points.slice();
    const first = queue.shift();
    state.demo.waypoints = queue;
    state.player.pendingInteract = ent;
    if (first) {
      state.clickRipple = { x: first.x, y: first.y, t: 0 };
      state.player.target = first;
    }
  }

  function scheduleDemoNextAction(delay = 1600) {
    clearDemoTimer();
    if (!state.demo.active || state.demo.paused || state.mode !== 'play') return;
    if (state.chapterIdx !== 0) return;

    state.demo.timerId = setTimeout(() => {
      if (!state.demo.active || state.demo.paused || state.mode !== 'play') return;

      if (!state.flags.c1_lamb) {
        state.demo.stage = 1;
        updateDemoStatus('🎬 自動示範（1/3）：探索童年禮物「白色小羊」');
        walkDemoPath([{ x: 205, y: 332 }], 'lamb_toy');
      } else if (!state.flags.c1_beata) {
        state.demo.stage = 2;
        updateDemoStatus('🎬 自動示範（2/3）：向波蘭保母學習玫瑰經');
        walkDemoPath([{ x: 382, y: 372 }], 'beata');
      } else if (!state.flags.c1_altar) {
        state.demo.stage = 3;
        updateDemoStatus('🎬 自動示範（3/3）：走進聖堂，7 歲初領聖體！');
        walkDemoPath(
          [
            { x: 525, y: 535 },
            { x: 820, y: 535 },
            { x: 820, y: 268 }
          ],
          'c1_altar'
        );
      }
    }, delay);
  }

  function showDemoFinishedPrompt() {
    clearDemoTimer();
    state.demo.stage = 99;
    updateDemoStatus('🎬 早期示範播畢！換您親自帶領卡洛探索');
    startDialogue([
      {
        speaker: 'carlo',
        name: '卡洛',
        tag: '遊戲示範完成',
        text: '剛剛就是遊戲開頭的示範！接下來還有米蘭校園、海邊遇見海豚、建立聖體奇蹟網站與亞西西生命迷宮，現在換你親自出發吧！',
        choices: [
          {
            text: '🎮 從這裡直接接手，繼續與媽媽對話前往第 2 章',
            reply: '',
            onSelectDemoAction: 'takeover'
          },
          {
            text: '☀️ 回到第 1 章開頭，由我親自從頭體驗',
            reply: '',
            onSelectDemoAction: 'restart'
          },
          {
            text: '🔁 再重新觀看一次自動示範',
            reply: '',
            onSelectDemoAction: 'replay'
          }
        ]
      }
    ]);
  }

  function takeoverFromDemo() {
    clearDemoTimer();
    state.demo.active = false;
    state.demo.paused = false;
    state.demo.waypoints = [];
    state.player.target = null;
    state.player.pendingInteract = null;
    el.demoBanner.classList.add('hidden');
    el.hud.classList.remove('demo-active');
    el.controlsHint.classList.remove('hidden');
    persistSave();
    showToast('🎮 已切換為親自操作！用方向鍵或滑鼠帶卡洛繼續冒險');
  }

  function exitDemoToTitle() {
    clearDemoTimer();
    state.demo.active = false;
    state.demo.paused = false;
    state.demo.waypoints = [];
    state.player.target = null;
    state.player.pendingInteract = null;
    closeDialogue();
    el.jesusMomentModal.classList.add('hidden');
    el.demoBanner.classList.add('hidden');
    el.hud.classList.remove('demo-active');
    el.hud.classList.add('hidden');
    el.controlsHint.classList.add('hidden');
    window.soundEngine.stopBGM();
    el.titleScreen.classList.remove('hidden');
    state.mode = 'title';
    startAttractCountdown();
  }

  el.btnWatchDemo.addEventListener('click', () => {
    window.soundEngine.ensureContext();
    window.soundEngine.playSelect();
    startDemoMode();
  });

  el.btnPauseDemo.addEventListener('click', () => {
    if (!state.demo.active) return;
    window.soundEngine.playSelect();
    state.demo.paused = !state.demo.paused;
    if (state.demo.paused) {
      clearDemoTimer();
      el.btnPauseDemo.textContent = '▶️ 繼續';
      showToast('⏸️ 已暫停示範，您可以慢慢閱讀畫面與對白');
    } else {
      el.btnPauseDemo.textContent = '⏸️ 暫停';
      if (state.mode === 'dialogue' && !state.dialogue.typing) {
        scheduleDemoDialogueStep();
      } else if (state.mode === 'play' && !state.player.target) {
        scheduleDemoNextAction(600);
      } else if (state.mode === 'modal' && !el.jesusMomentModal.classList.contains('hidden')) {
        scheduleDemoJesusCardAutoClose();
      }
    }
  });

  el.btnTakeoverDemo.addEventListener('click', () => {
    window.soundEngine.playSelect();
    takeoverFromDemo();
  });

  el.btnExitDemo.addEventListener('click', () => {
    window.soundEngine.playSelect();
    exitDemoToTitle();
  });

  el.btnCancelAttract.addEventListener('click', () => {
    state.demo.attractPaused = !state.demo.attractPaused;
    if (state.demo.attractPaused) {
      el.attractText.textContent = '⏸️ 已暫停自動示範倒數，您可隨時點上方「🎬 觀看遊戲示範」';
      el.btnCancelAttract.textContent = '恢復倒數';
    } else {
      el.attractText.textContent = `🎬 ${state.demo.attractSeconds} 秒後將自動播放早期遊戲示範，方便直接觀看...`;
      el.btnCancelAttract.textContent = '暫停倒數';
    }
  });

  // 標題按鈕：展開新旅程 / 繼續
  function enterGameUI() {
    stopAttractCountdown();
    el.titleScreen.classList.add('hidden');
    el.hud.classList.remove('hidden');
    el.controlsHint.classList.remove('hidden');
    window.soundEngine.ensureContext();
  }

  el.btnStartGame.addEventListener('click', () => {
    clearDemoTimer();
    state.demo.active = false;
    el.demoBanner.classList.add('hidden');
    state.flags = {};
    state.goodDeeds = [];
    state.totalPoints = 0;
    state.jesusNotes = [];
    state.unlockedMiracles = [];
    state.unlockedChapter = 0;
    enterGameUI();
    window.soundEngine.playSelect();
    loadChapter(0, true);
  });

  el.btnContinueGame.addEventListener('click', () => {
    clearDemoTimer();
    state.demo.active = false;
    el.demoBanner.classList.add('hidden');
    const saved = loadSave();
    if (saved) {
      state.flags = saved.flags || {};
      state.goodDeeds = saved.goodDeeds || [];
      state.totalPoints = saved.totalPoints || 0;
      state.jesusNotes = saved.jesusNotes || [];
      state.unlockedMiracles = saved.unlockedMiracles || [];
      state.unlockedChapter = saved.unlockedChapter || 0;
      enterGameUI();
      window.soundEngine.playSelect();
      loadChapter(saved.chapterIdx || 0, false);
    }
  });

  el.btnReturnTitle.addEventListener('click', () => {
    clearDemoTimer();
    state.demo.active = false;
    el.demoBanner.classList.add('hidden');
    closeAllModals();
    window.soundEngine.stopBGM();
    el.hud.classList.add('hidden');
    el.controlsHint.classList.add('hidden');
    el.titleScreen.classList.remove('hidden');
    if (loadSave()) el.btnContinueGame.classList.remove('hidden');
    state.mode = 'title';
    startAttractCountdown();
  });

  el.btnResetProgress.addEventListener('click', () => {
    try { localStorage.removeItem(SAVE_KEY); } catch {}
    closeAllModals();
    state.flags = {};
    state.goodDeeds = [];
    state.totalPoints = 0;
    state.jesusNotes = [];
    state.unlockedMiracles = [];
    state.unlockedChapter = 0;
    loadChapter(0, true);
    showToast('✨ 已重新展開新旅程！');
  });

  el.btnContinueExplore.addEventListener('click', () => closeAllModals());
  el.btnEndingChapters.addEventListener('click', () => {
    el.endingModal.classList.add('hidden');
    openChaptersModal();
  });

  // iOS Safari 首次觸控自動解鎖音效
  window.addEventListener('touchstart', () => {
    window.soundEngine.ensureContext();
  }, { passive: true, once: true });

  // 註冊 PWA 離線快取 Service Worker（僅於 http/https 環境啟用）
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // 啟動背景動畫（標題畫面時背景已渲染溫暖米蘭家園）並開始自動示範倒數
  initParticles(1120, 720);
  startAttractCountdown();
  loop();
})();
