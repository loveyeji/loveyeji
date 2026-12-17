![loveyeji · FinTech & AI Products · Risk research and product design](https://raw.githubusercontent.com/loveyeji/loveyeji/main/hero.svg)

<p align="center">
  <strong>How much can we trust a number?</strong><br>
  我研究极端行情下的投资组合风险，也为财报分析设计能核对原文的 AI 工具。
</p>

## Selected work　精选作品

### 01　[Robust CVaR](https://github.com/loveyeji/robust-cvar-calibration)　尾部风险研究

*How conservative should a risk estimate be?*

极端亏损很少出现，历史样本又有限，怎样判断风险上界是否过于保守？我用 Python 比较历史模拟法、参数法和极值理论方法，并用 SGLD 做稳健组合优化。

在公开的合成实验中，自动校准和固定参数得到的组合风险相近。自动校准把**风险上界与真实 CVaR 的平均差距从 0.00882 缩小到 0.00769**。这里比较的是估计的保守程度，实验使用模拟数据。

[Simulation · 模拟代码](https://github.com/loveyeji/robust-cvar-calibration/blob/master/task2_simulation.py)　/　[Research note · 英文推导](https://github.com/loveyeji/robust-cvar-calibration/blob/master/TASK2_CHAPTER.md)　/　[Backtesting · 小组回测工具](https://github.com/loveyeji/tail-risk-group-project)

### 02　[Financial AI Evaluation](https://github.com/loveyeji/loveyeji/blob/main/eval.cjs)　财报抽取评测

*Can a model tell missing revenue from zero revenue?*

用六条模拟披露检查模型能否区分报告期、营收与交易额、预测值与实际值。金额和引文分别评分，让分析师能发现数字正确、引用却不存在的回答。

<details>
<summary><strong>Try a case　·　点开查看一道评测题</strong></summary>

> 2025 年上半年收入 900 万元，全年收入尚未披露。

**Question**　What was the company’s actual revenue for the full year?

**Expected output**　`{"id":"B","revenue":null,"quote":null}`

半年报无法回答全年收入。填入零会把缺失值误记成真实业务结果，直接翻倍又会引入未经验证的季节性假设。

在本仓库运行 `node eval.cjs --prompt` 获取全部题目。将模型返回的 JSON 数组保存为 `answers.json`，运行 `node eval.cjs answers.json` 查看逐条评分。

</details>

### 03　[Tala](https://github.com/loveyeji/tala-app)　用户研究与产品原型

*What makes a good match beyond shared interests?*

玩家说“希望有回应”，产品能怎么做？从用户自述中整理出沟通偏好和交往边界，把这些信息用在筛选标签和推荐理由里，让用户在发出邀请前就知道彼此为什么合拍。

[Prototype · 查看界面](https://github.com/loveyeji/tala-app/tree/main/docs/screenshots)　·　Vue 3 / uni-app / Mock data

## Experience　实践经历

| Focus | 工作内容 |
| --- | --- |
| **Banking Technology**<br>银行科技 | 跟进消费金融系统交付，协调跨地区双语会议，统一需求评审模板，用看板标记进度风险和交付阻塞点。 |
| **Equity Research**<br>证券研究 | 覆盖消费零售与连锁餐饮，分析财报、搭建估值模型，结合业绩会和访谈参与撰写公司报告。 |
| **Consulting**<br>咨询分析 | 整理行业资料和访谈记录，独立完成数据分析与报告撰写。 |
| **Growth Operations**<br>增长运营 | 梳理用户进入社群后的转化流程，改进培训材料和留存策略。 |

<details>
<summary><strong>Research desk　·　消费行业研究方法</strong></summary>

- **Industry mapping**　追踪茶饮、休闲零售和餐饮大盘数据，对照不同品牌的商业模式与竞争格局。
- **Financial modeling**　整理现金流量表、资产负债表与股本变动，建立可比公司估值模型。
- **Evidence review**　把财报披露与双语业绩会、专家访谈纪要交叉核对，区分已披露数据和管理层预期。

</details>

## Background　教育与实践

**Financial Technology** · 金融科技研究生阶段，研究方向为风险度量与稳健优化。<br>
**Operations Management** · 本科主修营运管理，侧重商业分析与建模。

<details>
<summary><strong>Beyond research　·　产品竞赛与公益实践</strong></summary>

- **Smart retail**　带队设计智慧门店方案，用电子价签和商家终端连接购物、客流与库存管理。
- **Social innovation**　参与住房公益应用设计与传播，开展社区需求调研。
- **Community**　参与学生社群运营、公益项目视觉设计与知识分享活动。

</details>

## Toolkit　工具与语言

![Data · Python, SQL, R, Excel VBA. AI · ChatGPT, Codex, Kimi, DeepSeek, CodeBuddy, LLM evals. Research · iFind, valuation, backtesting.](https://raw.githubusercontent.com/loveyeji/loveyeji/main/skills.svg)

Mandarin · 普通话（母语）　 /　 English · 英语（流利）　 /　 Cantonese · 粤语（熟悉）
