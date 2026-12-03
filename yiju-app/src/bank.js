import { aids } from "./aids.js"
import { items as sourceItems, topics } from "./bank-data.js"

export { topics }

export const items = sourceItems.map((item) => {
  const aid = aids[item.id]
  if (!aid) throw new Error(`缺少学习注释：${item.id}`)
  const words = item.answers[0].split(" ")
  if (aid.zh.length !== words.length) throw new Error(`逐词对照数量不对：${item.id}`)
  return {
    ...item,
    gloss: words.map((word, index) => [word, aid.zh[index]]),
    grammar: aid.grammar,
  }
})

export const byId = new Map(items.map((item) => [item.id, item]))
