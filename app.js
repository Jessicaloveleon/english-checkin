// ============================================================
// app.js — 英语打卡小程序核心逻辑
// ============================================================

const App = (() => {
  const STORAGE_KEY = 'englishCheckin_v1';

  // ── 默认数据结构 ──────────────────────────────────────────
  const defaultState = () => ({
    totalStars: 0,
    streakDays: 0,
    lastCheckinDate: null,
    checkHistory: {},      // { 'YYYY-MM-DD': { vocab: bool, listen: bool, speak: bool, read: bool, bonus: bool } }
    badges: [],            // 已解锁徽章 id 列表
    vocabProgress: {},     // { wordId: { seen: bool, mastered: bool } }
    stickers: [],          // 已收集贴纸
  });

  // ── 读写 localStorage ─────────────────────────────────────
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
    } catch { return defaultState(); }
  }

  function save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // ── 日期工具 ──────────────────────────────────────────────
  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  function dateLabel(dateStr) {
    const [y, m, d] = dateStr.split('-');
    return `${m}月${d}日`;
  }

  // ── 打卡核心逻辑 ──────────────────────────────────────────
  function getTodayRecord() {
    const state = load();
    const t = today();
    if (!state.checkHistory[t]) {
      state.checkHistory[t] = { vocab: false, listen: false, speak: false, read: false, bonus: false };
    }
    return state.checkHistory[t];
  }

  function getModuleStatus() {
    return getTodayRecord();
  }

  function completeModule(module) {
    // module: 'vocab' | 'listen' | 'speak' | 'read'
    const REWARDS = { vocab: 10, listen: 10, speak: 15, read: 10, bonus: 20 };
    const state = load();
    const t = today();
    if (!state.checkHistory[t]) {
      state.checkHistory[t] = { vocab: false, listen: false, speak: false, read: false, bonus: false };
    }
    if (state.checkHistory[t][module]) return { alreadyDone: true };
    
    state.checkHistory[t][module] = true;
    let earned = REWARDS[module] || 0;
    
    // 检查是否全部完成
    const rec = state.checkHistory[t];
    const allDone = rec.vocab && rec.listen && rec.speak && rec.read;
    let bonusEarned = 0;
    if (allDone && !rec.bonus) {
      rec.bonus = true;
      bonusEarned = REWARDS.bonus;
      earned += bonusEarned;
    }
    
    state.totalStars += earned;
    
    // 更新连续打卡
    updateStreak(state, t);
    
    // 检查徽章
    const newBadges = checkBadges(state);
    
    save(state);
    return { earned, bonusEarned, allDone, newBadges, totalStars: state.totalStars, streak: state.streakDays };
  }

  function updateStreak(state, t) {
    const last = state.lastCheckinDate;
    if (!last) {
      state.streakDays = 1;
      state.lastCheckinDate = t;
      return;
    }
    if (last === t) return; // 今天已经算过了
    const diff = dateDiff(last, t);
    if (diff === 1) {
      state.streakDays += 1;
    } else if (diff > 1) {
      state.streakDays = 1; // 中断了
    }
    state.lastCheckinDate = t;
  }

  function dateDiff(a, b) {
    return Math.round((new Date(b) - new Date(a)) / 86400000);
  }

  // ── 徽章系统 ──────────────────────────────────────────────
  const BADGE_DEFS = [
    { id: 'b_streak3',  emoji: '🔥', name: '勤学徽章',     desc: '连续打卡3天',  check: (s) => s.streakDays >= 3 },
    { id: 'b_streak7',  emoji: '⭐', name: '一周小达人',   desc: '连续打卡7天',  check: (s) => s.streakDays >= 7 },
    { id: 'b_streak30', emoji: '🏆', name: '英语小超人',   desc: '连续打卡30天', check: (s) => s.streakDays >= 30 },
    { id: 'b_stars50',  emoji: '🌟', name: '星光闪闪',     desc: '累计获得50颗星', check: (s) => s.totalStars >= 50 },
    { id: 'b_stars200', emoji: '💫', name: '星星收集家',   desc: '累计获得200颗星', check: (s) => s.totalStars >= 200 },
    { id: 'b_vocab',    emoji: '📚', name: '单词小能手',   desc: '完成首次单词学习', check: (s) => Object.values(s.checkHistory).some(r => r.vocab) },
    { id: 'b_speak',    emoji: '🎤', name: '小小播音员',   desc: '完成首次口语跟读', check: (s) => Object.values(s.checkHistory).some(r => r.speak) },
    { id: 'b_allday',   emoji: '🌈', name: '全能学霸',     desc: '完成首次当日全部打卡', check: (s) => Object.values(s.checkHistory).some(r => r.bonus) },
  ];

  function checkBadges(state) {
    const newBadges = [];
    for (const def of BADGE_DEFS) {
      if (!state.badges.includes(def.id) && def.check(state)) {
        state.badges.push(def.id);
        newBadges.push(def);
      }
    }
    return newBadges;
  }

  function getBadgeDefs() { return BADGE_DEFS; }
  function getBadges() { return load().badges; }

  // ── 打卡日历（最近30天） ──────────────────────────────────
  function getCalendar(days = 30) {
    const state = load();
    const result = [];
    const now = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const ds = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      const rec = state.checkHistory[ds] || {};
      const modules = ['vocab','listen','speak','read'];
      const completed = modules.filter(m => rec[m]).length;
      result.push({ date: ds, label: String(d.getDate()), completed, total: 4, isToday: ds === today() });
    }
    return result;
  }

  // ── 单词进度 ──────────────────────────────────────────────
  function markWordSeen(wordId) {
    const state = load();
    if (!state.vocabProgress[wordId]) state.vocabProgress[wordId] = { seen: false, mastered: false };
    state.vocabProgress[wordId].seen = true;
    save(state);
  }

  function markWordMastered(wordId) {
    const state = load();
    if (!state.vocabProgress[wordId]) state.vocabProgress[wordId] = { seen: true, mastered: false };
    state.vocabProgress[wordId].mastered = true;
    save(state);
  }

  function getVocabProgress() { return load().vocabProgress; }

  // ── 统计概览 ──────────────────────────────────────────────
  function getStats() {
    const state = load();
    const totalDays = Object.keys(state.checkHistory).length;
    const allDoneDays = Object.values(state.checkHistory).filter(r => r.bonus).length;
    return {
      totalStars: state.totalStars,
      streakDays: state.streakDays,
      totalDays,
      allDoneDays,
      badges: state.badges,
    };
  }

  // ── 语音工具 ──────────────────────────────────────────────
  function speak(text, lang = 'en-US', rate = 0.85) {
    return new Promise((resolve) => {
      if (!window.speechSynthesis) { resolve(); return; }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = rate;
      utter.onend = resolve;
      utter.onerror = resolve;
      // 等待 voices 加载
      const doSpeak = () => {
        const voices = window.speechSynthesis.getVoices();
        const en = voices.find(v => v.lang.startsWith('en'));
        if (en) utter.voice = en;
        window.speechSynthesis.speak(utter);
      };
      if (window.speechSynthesis.getVoices().length > 0) {
        doSpeak();
      } else {
        window.speechSynthesis.onvoiceschanged = doSpeak;
      }
    });
  }

  // SpeechRecognition 跟读评测
  function startRecognition(targetText, onResult, onError) {
    const SRClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SRClass) { onError('not_supported'); return null; }
    const sr = new SRClass();
    sr.lang = 'en-US';
    sr.interimResults = false;
    sr.maxAlternatives = 3;
    sr.onresult = (e) => {
      const results = Array.from(e.results[0]).map(r => r.transcript.toLowerCase().trim());
      const target = targetText.toLowerCase().replace(/[^a-z\s']/gi, '').trim();
      const score = calcSimilarity(results[0] || '', target);
      onResult({ recognized: results[0] || '', score, results });
    };
    sr.onerror = (e) => onError(e.error);
    sr.start();
    return sr;
  }

  function calcSimilarity(a, b) {
    if (!a || !b) return 0;
    a = a.toLowerCase().trim();
    b = b.toLowerCase().trim();
    if (a === b) return 100;
    // 简单词级别匹配
    const aWords = a.split(/\s+/);
    const bWords = b.split(/\s+/);
    let matched = 0;
    for (const w of bWords) {
      if (aWords.includes(w)) matched++;
    }
    const ratio = (matched / bWords.length) * 100;
    return Math.round(ratio);
  }

  // ── 工具函数 ──────────────────────────────────────────────
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getDailyWords(count = 10) {
    // 根据日期选择今天的单词
    const t = today();
    const dayNum = parseInt(t.replace(/-/g, ''));
    const start = (dayNum % Math.max(1, APP_DATA.vocabulary.length - count + 1));
    return [...APP_DATA.vocabulary.slice(start, start + count), ...APP_DATA.vocabulary.slice(0, Math.max(0, count - (APP_DATA.vocabulary.length - start)))].slice(0, count);
  }

  function getDailyListening(count = 5) {
    const t = today();
    const dayNum = parseInt(t.replace(/-/g, ''));
    const items = shuffle([...APP_DATA.listening]);
    return items.slice(0, count);
  }

  function getDailySpeaking(count = 4) {
    const t = today();
    const items = shuffle([...APP_DATA.speaking]);
    return items.slice(0, count);
  }

  function getDailyReading() {
    const t = today();
    const dayNum = parseInt(t.replace(/-/g, ''));
    return APP_DATA.reading[dayNum % APP_DATA.reading.length];
  }

  // ── 公开 API ──────────────────────────────────────────────
  return {
    today,
    dateLabel,
    load,
    save,
    getModuleStatus,
    completeModule,
    getCalendar,
    getStats,
    getBadges,
    getBadgeDefs,
    markWordSeen,
    markWordMastered,
    getVocabProgress,
    speak,
    startRecognition,
    calcSimilarity,
    shuffle,
    getDailyWords,
    getDailyListening,
    getDailySpeaking,
    getDailyReading,
  };
})();
