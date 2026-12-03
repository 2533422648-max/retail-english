import { byId, items, topics } from "./bank.js"
import {
  buildQueue,
  formatMonthDay,
  grade,
  liveStats,
  loadState,
  normalize,
  recordItem,
  saveState,
  shanghaiDate,
  shiftDate,
} from "./engine.js"
import {
  prepareVoices,
  showSpeechNote,
  speakEnglish,
  speechAvailable,
  stopSpeaking,
} from "./speech.js"
import "./style.css"

const SCOPE = "/retail-english/yiju/"

const app = {
  data: null,
  view: "home",
  installEvent: null,
  focusAnswer: false,
  homeMessage: "",
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue
    if (key === "class") node.className = value
    else if (key === "style") node.setAttribute("style", value)
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value)
    else if (key === "value" && (tag === "textarea" || tag === "input")) node.value = String(value)
    else if (key === "disabled") node.disabled = true
    else node.setAttribute(key, value === true ? "" : String(value))
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue
    node.append(child instanceof Node ? child : document.createTextNode(String(child)))
  }
  return node
}

function topicName(id) {
  if (!id || id === "all") return "随机练"
  return topics.find((topic) => topic.id === id)?.name || "练习"
}

function today() {
  return shanghaiDate()
}

function persist() {
  saveState(app.data)
}

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark"
  document.documentElement.dataset.theme = next
  document.documentElement.style.background = next === "light" ? "#f3eee6" : "#141210"
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute("content", next === "light" ? "#f3eee6" : "#141210")
}

function sessionOpen() {
  const session = app.data.activeSession
  return !!(session && session.index < session.ids.length)
}

function missedItems(topic = "all") {
  return items.filter((item) => {
    if (topic !== "all" && item.topic !== topic) return false
    const stats = app.data.items[item.id]
    return stats && (stats.last === "miss" || stats.shaky)
  })
}

function libraryStats() {
  let known = 0
  let seen = 0
  for (const item of items) {
    const stats = app.data.items[item.id]
    if (!stats) continue
    seen += 1
    if (stats.last === "ok" && !stats.shaky) known += 1
  }
  return { known, seen, total: items.length }
}

function currentItem() {
  const session = app.data.activeSession
  if (!session) return null
  while (session.index < session.ids.length && !byId.get(session.ids[session.index])) session.index += 1
  if (session.index >= session.ids.length) return null
  return byId.get(session.ids[session.index])
}

function stepOf(session, id) {
  if (!session.steps[id]) {
    session.steps[id] = {
      attempts: 0,
      best: 0,
      revealed: false,
      skipped: false,
      lastScore: null,
      lastBand: "",
      lastForbid: false,
      lastMatched: "",
      lastNote: "",
      counted: false,
      outcome: null,
    }
  }
  return session.steps[id]
}

function outcomeOf(step) {
  if (step.skipped || step.revealed) return "miss"
  if ((step.best || 0) >= 8 && step.attempts <= 1) return "clean"
  if ((step.best || 0) >= 8) return "shaky"
  return "miss"
}

function countStep(item, step) {
  if (!item || step.counted) return
  step.outcome = outcomeOf(step)
  step.counted = true
  const countToday = step.attempts > 0 || step.revealed
  app.data = recordItem(app.data, item.id, step.outcome, step.lastScore || 0, today(), Date.now(), countToday)
}

function readDraft() {
  const field = document.querySelector("#answer")
  if (field && app.data.activeSession) app.data.activeSession.draft = field.value
  return app.data.activeSession?.draft || ""
}

function startQueue(options) {
  const queue = buildQueue(items, app.data.items, options)
  if (!queue.length) {
    app.homeMessage = "现在没有要复习的错题。"
    app.view = "home"
    render()
    return
  }
  app.homeMessage = ""
  app.data.activeSession = {
    mode: options.mode || "daily",
    topic: options.topic || "all",
    ids: queue.map((item) => item.id),
    index: 0,
    draft: "",
    submitted: "",
    hintShown: false,
    phase: "compose",
    nudge: "",
    steps: {},
    startedAt: Date.now(),
  }
  app.view = "drill"
  app.focusAnswer = true
  persist()
  render()
}

function reviewRecap(recap) {
  const ids = (recap?.review || [])
    .map((item) => item.id)
    .filter((id) => byId.get(id))
    .slice(0, 15)
  if (!ids.length) {
    app.homeMessage = "这组没有要再练的句子。"
    app.view = "home"
    render()
    return
  }
  app.data.activeSession = {
    mode: "review",
    topic: recap.topic || "all",
    ids,
    index: 0,
    draft: "",
    submitted: "",
    hintShown: false,
    phase: "compose",
    nudge: "",
    steps: {},
    startedAt: Date.now(),
  }
  app.view = "drill"
  app.focusAnswer = true
  persist()
  render()
}

function onSubmit(event) {
  event?.preventDefault()
  const session = app.data.activeSession
  const item = currentItem()
  if (!session || !item) return
  const draft = readDraft()
  if (!draft.trim()) {
    session.nudge = "先打一句英语。"
    app.focusAnswer = true
    persist()
    render()
    document.querySelector("#answer")?.classList.add("shake")
    return
  }
  const step = stepOf(session, item.id)
  const result = grade(draft, item)
  step.attempts += 1
  step.best = Math.max(step.best || 0, result.score)
  step.lastScore = result.score
  step.lastBand = result.band
  step.lastForbid = result.forbid
  step.lastMatched = result.matched || ""
  step.lastNote = result.note || ""
  session.phase = "feedback"
  session.nudge = ""
  session.submitted = draft
  session.draft = draft
  app.focusAnswer = result.score < 8
  persist()
  render()
  document.querySelector(".result")?.scrollIntoView({ block: "nearest" })
}

function goNext() {
  const session = app.data.activeSession
  const item = currentItem()
  if (!session || !item) {
    finishSet()
    return
  }
  const step = stepOf(session, item.id)
  if (session.phase !== "feedback" && step.attempts === 0 && !step.revealed) step.skipped = true
  countStep(item, step)
  session.index += 1
  session.draft = ""
  session.submitted = ""
  session.hintShown = false
  session.phase = "compose"
  session.nudge = ""
  if (session.index >= session.ids.length) finishSet()
  else {
    app.focusAnswer = true
    persist()
    render()
  }
}

function finishSet() {
  const session = app.data.activeSession
  if (!session) {
    app.view = "home"
    render()
    return
  }
  const review = []
  let clean = 0
  for (const id of session.ids) {
    const item = byId.get(id)
    if (!item) continue
    const step = stepOf(session, id)
    if (!step.counted) {
      if (step.attempts === 0 && !step.revealed) step.skipped = true
      countStep(item, step)
    }
    if (step.outcome === "clean") clean += 1
    else {
      review.push({
        id,
        prompt: item.prompt,
        model: item.answers[0],
        outcome: step.outcome,
        score: step.best || 0,
        revealed: !!step.revealed,
        skipped: !!step.skipped,
      })
    }
  }
  app.data.lastRecap = {
    at: Date.now(),
    total: session.ids.length,
    clean,
    topic: session.topic,
    mode: session.mode,
    review,
  }
  app.data.activeSession = null
  app.view = "recap"
  persist()
  render()
}

function showHint() {
  const session = app.data.activeSession
  if (!session) return
  readDraft()
  session.hintShown = true
  app.focusAnswer = true
  persist()
  render()
}

function revealAnswer() {
  const session = app.data.activeSession
  const item = currentItem()
  if (!session || !item) return
  const step = stepOf(session, item.id)
  step.revealed = true
  session.hintShown = false
  session.phase = "compose"
  session.draft = ""
  session.submitted = ""
  session.nudge = ""
  app.focusAnswer = true
  persist()
  render()
}

function editAgain() {
  app.focusAnswer = true
  render()
}

function exitDrill() {
  readDraft()
  app.view = "home"
  app.focusAnswer = false
  persist()
  render()
}

function toggleTheme() {
  app.data.theme = app.data.theme === "light" ? "dark" : "light"
  applyTheme(app.data.theme)
  persist()
  render()
}

async function installApp() {
  if (!app.installEvent) return
  app.installEvent.prompt()
  await app.installEvent.userChoice.catch(() => {})
  app.installEvent = null
  render()
}

function hideInstallHint() {
  app.data.installHintHidden = true
  persist()
  render()
}

function onAnswerKey(event) {
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return
  event.preventDefault()
  const session = app.data.activeSession
  const item = currentItem()
  if (!session || !item) return
  const step = stepOf(session, item.id)
  readDraft()
  if (session.phase === "feedback" && session.draft.trim() === (session.submitted || "").trim() && (step.best || 0) >= 8) goNext()
  else onSubmit()
}

function modelBlock(sentence) {
  const supported = speechAvailable()
  const button = el(
    "button",
    {
      class: "speak",
      type: "button",
      "aria-label": "朗读这句英语",
      disabled: !supported,
      onclick: () => {
        const result = speakEnglish(sentence, button)
        if (!result.ok) showSpeechNote(button, result.message)
      },
    },
    "听一遍",
  )
  const block = el(
    "div",
    { class: "model-block" },
    el("div", { class: "model-row" }, el("p", { class: "model", lang: "en" }, sentence), button),
  )
  if (!supported) block.append(el("p", { class: "speech-note" }, "这台手机暂时不能朗读。"))
  return block
}

function aidsBlock(item) {
  const row = el("div", { class: "interlinear" })
  for (const [word, zh] of item.gloss) {
    row.append(
      el(
        "span",
        { class: "tok" },
        el("span", { class: "tok-en", lang: "en" }, word),
        el("span", { class: "tok-zh", lang: "zh-CN" }, zh),
      ),
    )
  }
  const notes = el("ul", { class: "grammar" })
  for (const line of item.grammar) notes.append(el("li", {}, line))
  return el("div", { class: "aids" }, el("p", { class: "eyebrow" }, "逐词对照"), row, el("p", { class: "eyebrow" }, "看懂这句"), notes)
}

function sentenceAids(item, note) {
  return [modelBlock(item.answers[0]), note ? el("p", { class: "gloss" }, note) : null, aidsBlock(item)].filter(Boolean)
}

function render() {
  stopSpeaking()
  const root = document.querySelector("#app")
  root.replaceChildren()
  const shell = el("div", { class: "shell" })
  if (app.view === "drill" && sessionOpen()) shell.append(drillView())
  else if (app.view === "recap" && app.data.lastRecap) shell.append(recapView())
  else {
    app.view = "home"
    shell.append(homeView())
  }
  root.append(shell)
  focusAnswer()
}

function homeView() {
  const date = today()
  const stats = liveStats(app.data, date)
  const library = libraryStats()
  const missed = missedItems()
  const session = app.data.activeSession
  const page = document.createDocumentFragment()
  page.append(el("header", { class: "top" }, el("p", { class: "top-date" }, formatMonthDay(date), " · 上海"), themeButton()))
  const main = el("main", { class: "main home" })
  main.append(
    el(
      "div",
      { class: "brand-row" },
      el("div", { class: "mark", "aria-hidden": "true" }),
      el(
        "div",
        {},
        el("h1", { class: "brand" }, "一句一练"),
        el("p", { class: "lede" }, "一句中文，马上说英语。打分就在手机里，不用等。"),
      ),
    ),
    el(
      "div",
      { class: "stats" },
      el("div", { class: "stat" }, el("span", {}, "连续"), el("b", {}, String(stats.streak)), el("span", {}, "天")),
      el("div", { class: "stat" }, el("span", {}, "今日"), el("b", {}, String(stats.todayCount)), el("span", {}, "句")),
    ),
    el("p", { class: "note-line" }, streakNote(app.data, date)),
  )
  const actions = el("div", { class: "stack" })
  if (sessionOpen()) {
    actions.append(
      el(
        "button",
        { class: "btn primary", type: "button", onclick: () => { app.view = "drill"; app.focusAnswer = true; render() } },
        `继续练习 · ${session.index + 1}/${session.ids.length}`,
      ),
    )
  }
  actions.append(
    el(
      "button",
      {
        class: sessionOpen() ? "btn ghost" : "btn primary",
        type: "button",
        onclick: () => startQueue({ mode: "daily", topic: "all" }),
      },
      sessionOpen() ? "新的一组" : "开始今天的练习",
    ),
  )
  if (missed.length) {
    actions.append(
      el(
        "button",
        { class: "btn ghost", type: "button", onclick: () => startQueue({ mode: "missed", topic: "all" }) },
        `再练错题 · ${missed.length}`,
      ),
    )
  }
  main.append(actions)
  if (app.homeMessage) main.append(el("p", { class: "nudge" }, app.homeMessage))
  main.append(el("h2", { class: "section-label" }, "选题"))
  const list = el("div", { class: "topics" })
  list.append(topicButton({ id: "all", name: "随机练", blurb: "从全部句子里打乱抽" }, "random"))
  for (const topic of topics) list.append(topicButton(topic, "daily"))
  main.append(list)
  if (sessionOpen()) main.append(el("p", { class: "quiet" }, "选一个话题会开始新的一组。"))
  const recap = app.data.lastRecap
  if (recap?.review?.length) {
    main.append(
      el(
        "button",
        { class: "text-btn recap-link", type: "button", onclick: () => { app.view = "recap"; render() } },
        `上次还有 ${recap.review.length} 句要看`,
      ),
    )
  }
  main.append(
    el(
      "p",
      { class: "quiet library" },
      library.seen ? `题库 ${library.total} 句 · 掌握 ${library.known}` : `题库 ${library.total} 句，都存在这台手机上。`,
    ),
  )
  main.append(installCard())
  page.append(main)
  return page
}

function topicButton(topic, mode) {
  const count = topic.id === "all" ? items.length : items.filter((item) => item.topic === topic.id).length
  const due = topic.id === "all" ? missedItems().length : missedItems(topic.id).length
  return el(
    "button",
    { class: "topic", type: "button", onclick: () => startQueue({ mode, topic: topic.id }) },
    el("span", {}, el("b", {}, topic.name), el("small", {}, due ? `${topic.blurb} · ${due} 句要复习` : topic.blurb)),
    el("span", { class: "meta" }, String(count)),
  )
}

function drillView() {
  const session = app.data.activeSession
  const item = currentItem()
  if (!item) {
    queueMicrotask(() => finishSet())
    return el("main", { class: "main" }, el("p", {}, "这一组结束了。"))
  }
  const step = stepOf(session, item.id)
  const total = session.ids.length
  const passed = session.phase === "feedback" && (step.best || 0) >= 8
  const gaveUp = session.phase === "feedback" && step.attempts >= 2 && !passed
  const last = session.index === total - 1
  const page = document.createDocumentFragment()
  page.append(
    el(
      "header",
      { class: "top" },
      el("button", { class: "text-btn", type: "button", onclick: exitDrill }, "退出"),
      el("div", { class: "top-title" }, sessionTitle(session)),
      el(
        "div",
        { class: "count", "aria-label": `第 ${session.index + 1} 句，共 ${total} 句` },
        `${session.index + 1}/${total}`,
      ),
      themeButton(),
    ),
  )
  const main = el("main", { class: "main drill" })
  main.append(
    el("div", { class: "progress", "aria-hidden": "true" }, el("span", { style: `width:${(session.index / total) * 100}%` })),
    el("p", { class: "kicker" }, topicName(item.topic)),
    el("h1", { class: "prompt", id: "prompt", lang: "zh-CN" }, item.prompt),
  )
  if (step.revealed && session.phase !== "feedback") {
    main.append(copyCard(item))
  } else if (session.hintShown && !step.revealed) {
    main.append(el("p", { class: "hint" }, "提示：", item.hint))
  }
  const form = el("form", { id: "drill-form", onsubmit: onSubmit })
  const field = el("textarea", {
    id: "answer",
    class: "answer",
    name: "answer",
    rows: "3",
    maxlength: "240",
    enterkeyhint: "send",
    autocapitalize: "sentences",
    autocomplete: "off",
    spellcheck: "true",
    "aria-labelledby": "prompt",
    placeholder: step.revealed ? "照着参考句打一遍" : "用英语说出来…",
    onkeydown: onAnswerKey,
    oninput: (event) => {
      session.draft = event.target.value
      const stale = session.phase === "feedback" && event.target.value !== session.submitted
      document.querySelector(".result")?.classList.toggle("stale", stale)
    },
  })
  field.value = session.draft || ""
  form.append(field)
  main.append(form)
  if (session.nudge) main.append(el("p", { class: "nudge", "aria-live": "polite" }, session.nudge))
  if (session.phase === "feedback") main.append(resultCard(item, step))
  page.append(main)
  const dock = el("footer", { class: "dock" })
  if (!passed) {
    dock.append(
      el(
        "div",
        { class: "tools" },
        el(
          "button",
          { class: "tool", type: "button", onclick: showHint, disabled: session.hintShown || step.revealed },
          session.hintShown ? "已提示" : "提示",
        ),
        el("button", { class: "tool", type: "button", onclick: revealAnswer, disabled: step.revealed }, "不会"),
      ),
    )
  }
  const nextLabel = last ? "看这组结果" : "下一题"
  const skipLabel = last ? "跳过，看结果" : "下一题"
  if (!session.phase || session.phase === "compose") {
    dock.append(el("button", { class: "btn primary", type: "submit", form: "drill-form" }, "提交"))
    dock.append(el("button", { class: "btn ghost", type: "button", onclick: goNext }, skipLabel))
  } else if (passed) {
    dock.append(el("button", { class: "btn primary", type: "button", onclick: goNext }, nextLabel))
    dock.append(el("button", { class: "btn ghost", type: "button", onclick: editAgain }, "再改一句"))
  } else if (gaveUp) {
    dock.append(el("button", { class: "btn primary", type: "button", onclick: goNext }, nextLabel))
    dock.append(el("button", { class: "btn ghost", type: "submit", form: "drill-form" }, "再交一次"))
  } else {
    dock.append(el("button", { class: "btn primary", type: "submit", form: "drill-form" }, "再交一次"))
    dock.append(el("button", { class: "btn ghost", type: "button", onclick: goNext }, skipLabel))
  }
  page.append(dock)
  return page
}

function resultCard(item, step) {
  const score = step.lastScore || 0
  const tone = step.lastForbid || score < 5 ? "bad" : score >= 8 ? "good" : "close"
  const model = item.answers[0]
  const alternate = score === 10 && step.lastMatched && normalize(step.lastMatched) !== normalize(model)
  const fresh = app.data.activeSession?.draft === app.data.activeSession?.submitted
  const card = el("section", {
    class: `result ${tone}${fresh ? "" : " stale"}`,
    "aria-live": "polite",
  })
  card.append(
    el("p", { class: "scoreline" }, el("strong", {}, String(score)), el("span", {}, "/10")),
    el("p", { class: "feedback" }, feedbackText(step)),
    el(
      "p",
      { class: "eyebrow" },
      alternate ? "这种说法也可以。另一句自然的是：" : score >= 8 ? "参考" : "参考句",
    ),
    ...sentenceAids(item, step.lastNote),
  )
  return card
}

function feedbackText(step) {
  const score = step.lastScore || 0
  if (step.lastForbid) return "这句不是这个意思。"
  if (step.revealed && score >= 8) return "打对了。这句下次还会再出现。"
  if (score >= 10) return "就是这句。"
  if (score >= 8) return "很小的差别。看一下更顺的写法。"
  if (step.attempts >= 2) return "先记下这句，下一题继续。"
  if (score >= 5) return "意思接近。改一改，或者直接下一题。"
  return "先看参考句，再打一遍，或到下一题。"
}

function copyCard(item) {
  return el(
    "section",
    { class: "copycard" },
    el("p", { class: "eyebrow" }, "跟着打一遍"),
    ...sentenceAids(item, item.note || ""),
  )
}

function recapView() {
  const recap = app.data.lastRecap
  const page = document.createDocumentFragment()
  page.append(
    el(
      "header",
      { class: "top" },
      el("button", { class: "text-btn", type: "button", onclick: () => { app.view = "home"; render() } }, "回首页"),
      el("div", { class: "top-title" }, "这组结果"),
      themeButton(),
    ),
  )
  const main = el("main", { class: "main recap" })
  const left = recap.review.length
  main.append(
    el("h1", { class: "brand recap-title" }, left ? "这几句下次先练" : "这组都过了"),
    el(
      "p",
      { class: "lede" },
      left
        ? `${recap.total} 句里，${recap.clean} 句第一遍就过了。`
        : `${recap.total} 句都是第一遍过的。可以再来一组，也可以明天再练。`,
    ),
  )
  if (left) {
    const list = el("div", { class: "recap-list" })
    for (const entry of recap.review) {
      const item = byId.get(entry.id)
      list.append(
        el(
          "article",
          { class: "recap-item" },
          el("p", { class: "tag" }, recapTag(entry)),
          el("p", { class: "zh", lang: "zh-CN" }, entry.prompt),
          item ? sentenceAids(item, item.note || "") : el("p", { class: "model", lang: "en" }, entry.model),
        ),
      )
    }
    main.append(list)
  }
  const actions = el("div", { class: "stack recap-actions" })
  if (left) {
    actions.append(el("button", { class: "btn primary", type: "button", onclick: () => reviewRecap(recap) }, `再练这些 · ${Math.min(left, 15)}`))
  }
  actions.append(
    el(
      "button",
      { class: left ? "btn ghost" : "btn primary", type: "button", onclick: () => startQueue({ mode: "daily", topic: "all" }) },
      "再来一组",
    ),
    el("button", { class: "btn ghost", type: "button", onclick: () => { app.view = "home"; render() } }, "回首页"),
  )
  main.append(actions)
  page.append(main)
  return page
}

function recapTag(entry) {
  if (entry.skipped) return "跳过了"
  if (entry.revealed) return "看过答案"
  if (entry.outcome === "shaky") return "第二遍才过"
  return `${entry.score} 分`
}

function sessionTitle(session) {
  if (session.mode === "daily") return "今天的练习"
  if (session.mode === "random") return "随机练"
  if (session.mode === "missed" || session.mode === "review") return "错题"
  return topicName(session.topic)
}

function streakNote(state, date) {
  if (!state.lastActiveDate) return "练完一句，连续天数从今天起算。"
  if (state.lastActiveDate === date) return "今天已经开口了。"
  if (state.lastActiveDate === shiftDate(date, -1)) return "昨天练过。今天再练一句，连续还在。"
  return "中间断过。今天练一句，就重新计数。"
}

function installCard() {
  if (standalone()) return el("p", { class: "quiet" }, "已在主屏幕打开，断网也能练。")
  if (app.installEvent) {
    return el(
      "div",
      { class: "install" },
      el("p", {}, "加到主屏幕之后，打开就是这个练习，不需要浏览器。"),
      el("button", { class: "btn ghost", type: "button", onclick: installApp }, "安装到主屏幕"),
    )
  }
  if (app.data.installHintHidden) return el("p", { class: "quiet" }, "句子都在这台手机上，不上传。")
  const apple = /iphone|ipad|ipod/i.test(navigator.userAgent)
  return el(
    "div",
    { class: "install" },
    el(
      "p",
      {},
      apple
        ? "用 Safari 打开，点分享，再选「添加到主屏幕」。第一次打开之后可以离线练。"
        : "浏览器菜单里选「安装应用」或「添加到主屏幕」。第一次打开之后可以离线练。",
    ),
    el("button", { class: "text-btn", type: "button", onclick: hideInstallHint }, "知道了"),
  )
}

function themeButton() {
  const light = app.data.theme === "light"
  return el(
    "button",
    {
      class: "text-btn theme",
      type: "button",
      onclick: toggleTheme,
      "aria-label": light ? "切换到深色" : "切换到浅色",
    },
    light ? "深色" : "浅色",
  )
}

function standalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true
}

function focusAnswer() {
  if (app.view !== "drill" || !app.focusAnswer) return
  const field = document.querySelector("#answer")
  if (!field) return
  field.focus()
  const end = field.value.length
  field.setSelectionRange(end, end)
  app.focusAnswer = false
}

function boot() {
  app.data = loadState()
  applyTheme(app.data.theme)
  if (sessionOpen()) app.view = "drill"
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault()
    app.installEvent = event
    if (app.view === "home") render()
  })
  prepareVoices()
  render()
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(`${SCOPE}sw.js`, { scope: SCOPE }).catch(() => {})
    })
  }
}

boot()
