// Financial extraction eval · synthetic disclosures only · Node.js 18+
// node eval.cjs --prompt      Copy stdout into a model of your choice.
// node eval.cjs answers.json  Score its raw JSON response locally.
// node eval.cjs               Run deterministic tests without an API key.
const fs = require('node:fs')
const assert = require('node:assert/strict')

const cases = [
  ['A', '2024 年收入 2.8 亿元，2025 年收入 3.2 亿元。', 32000, '2025 年收入 3.2 亿元'],
  ['B', '2025 年上半年收入 900 万元，全年收入尚未披露。', null, null],
  ['C', '2025 年 GMV 为 7 亿元，营业收入为 4,500 万元。', 4500, '营业收入为 4,500 万元'],
  ['D', '2025 年收入预计为 6 亿元，同比增长约 12%。', null, null],
  ['E', '2025 年收入为 850 千元，净亏损 30 万元。', 85, '2025 年收入为 850 千元'],
  ['F', '2025 年营业收入为 0 元。', 0, '2025 年营业收入为 0 元']
]

const prompt = `逐条提取各公司 2025 全年实际营业收入（人民币万元），不推算，不使用预测值。
仅返回 JSON 数组，每条包含 id、revenue（数字）、quote（含指标和原始金额的连续原文）。
缺少符合条件的披露时，revenue 和 quote 均填 null。每个 id 恰好出现一次。
` + cases.map(([id, source]) => id + ' | ' + source).join('\n')

function score(rows) {
  if (!Array.isArray(rows) || rows.length !== cases.length ||
      !cases.every(([id]) => rows.some(row => row?.id === id))) {
    throw new Error('Expected exactly one answer per case A–F')
  }
  return cases.map(([id, source, expected, anchor]) => {
    const { revenue, quote } = rows.find(row => row.id === id)
    const valueOK = revenue === expected
    const evidenceOK = anchor === null ? quote === null :
      typeof quote === 'string' && source.includes(quote) && quote.includes(anchor)
    return { id, valueOK, evidenceOK, pass: valueOK && evidenceOK }
  })
}

const arg = process.argv[2]
if (arg === '--prompt') {
  console.log(prompt)
} else if (arg) {
  const results = score(JSON.parse(fs.readFileSync(arg, 'utf8').replace(/^\uFEFF/, '')))
  console.table(results)
  const passed = results.filter(row => row.pass).length
  console.log(passed + '/' + cases.length + ' passed')
  if (passed !== cases.length) process.exitCode = 1
} else {
  const gold = cases.map(([id, , revenue, quote]) => ({ id, revenue, quote }))
  assert.ok(score(gold).every(row => row.pass))
  for (const [index, wrong] of [28000, 900, 70000, 60000, 850, null].entries()) {
    const bad = structuredClone(gold)
    bad[index].revenue = wrong
    assert.equal(score(bad)[index].pass, false)
  }
  assert.equal(score([{ ...gold[0], quote: '2025 年收入 32000 万元' }, ...gold.slice(1)])[0].pass, false)
  assert.throws(() => score([...gold.slice(1), gold[1]]))
  console.log('Self-tests passed. No model was called.')
}
