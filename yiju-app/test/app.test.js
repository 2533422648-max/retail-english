import assert from "node:assert/strict"
import test from "node:test"
import { items } from "../src/bank.js"
import {
  buildQueue,
  bumpToday,
  emptyState,
  grade,
  liveStats,
  shiftDate,
} from "../src/engine.js"

const byId = new Map(items.map((item) => [item.id, item]))

test("every model sentence and accepted variant still scores as a pass", () => {
  for (const item of items) {
    for (const answer of item.answers) {
      const result = grade(answer, item)
      assert.equal(result.forbid, false, item.id)
      assert.ok(result.score >= 8, `${item.id} “${answer}” => ${result.score}`)
    }
    assert.equal(grade(item.answers[0], item).score, 10, item.id)
  }
})

test("empty answers and the forbidden takeaway phrase stay out of the pass band", () => {
  const first = items[0]
  assert.equal(grade("   ", first).band, "empty")
  assert.equal(grade("", first).score, 0)
  const takeaway = byId.get("food-togo")
  const forbidden = grade("Go away, please.", takeaway)
  assert.equal(forbidden.forbid, true)
  assert.ok(forbidden.score <= 2)
  assert.match(forbidden.note, /走开/)
})

test("small typos and spoken contractions still count as close enough", () => {
  const name = byId.get("intro-name")
  assert.ok(grade("I am Gao.", name).score >= 8)
  assert.ok(grade("Im Gao", name).score >= 8)
  const home = byId.get("intro-shanghai")
  assert.ok(grade("I live in Shangai.", home).score >= 8)
})

test("every item has a gloss for each word and a short Chinese grammar note", () => {
  assert.equal(items.length, 142)
  for (const item of items) {
    const words = item.answers[0].split(" ")
    assert.deepEqual(
      item.gloss.map(([word]) => word),
      words,
      item.id,
    )
    for (const [word, zh] of item.gloss) {
      assert.ok(zh.trim(), `${item.id} ${word}`)
      assert.match(zh, /[\u4e00-\u9fff]/, `${item.id} ${word}`)
    }
    assert.ok(item.grammar.length >= 1 && item.grammar.length <= 3, item.id)
    for (const line of item.grammar) {
      assert.match(line, /[\u4e00-\u9fff]/, item.id)
      assert.ok(line.length <= 80, `${item.id} ${line.length}`)
    }
  }
})

test("daily, missed, and topic queues keep the published limits", () => {
  const stats = {
    [items[0].id]: { last: "miss", shaky: false, wrong: 3, lastSeen: 1 },
    [items[1].id]: { last: "ok", shaky: true, wrong: 1, lastSeen: 2 },
    [items[2].id]: { last: "ok", shaky: false, wrong: 0, lastSeen: 3 },
  }
  const missed = buildQueue(items, stats, { mode: "missed", topic: "all", rng: () => 0.2 })
  const missedIds = new Set(missed.map((item) => item.id))
  assert.ok(missedIds.has(items[0].id))
  assert.ok(missedIds.has(items[1].id))
  assert.equal(missedIds.has(items[2].id), false)
  assert.ok(missed.length <= 15)

  const daily = buildQueue(items, {}, { mode: "daily", topic: "food", rng: () => 0.3 })
  assert.ok(daily.length > 0 && daily.length <= 15)
  assert.ok(daily.every((item) => item.topic === "food"))
})

test("streak uses Shanghai dates and resets after a gap", () => {
  const today = "2026-12-03"
  let state = emptyState()
  assert.equal(liveStats(state, today).streak, 0)
  state = bumpToday(state, today)
  assert.equal(state.streak, 1)
  assert.equal(state.todayCount, 1)
  state = bumpToday(state, today)
  assert.equal(state.todayCount, 2)
  assert.equal(state.streak, 1)
  state = bumpToday(state, shiftDate(today, 1))
  assert.equal(state.streak, 2)
  assert.equal(liveStats(state, shiftDate(today, 4)).streak, 0)
  assert.equal(liveStats(state, shiftDate(today, 1)).streak, 2)
})
