# 刘珂欣 · Kexin Liu

**AI 产品与金融科技**　/　香港科技大学（广州）金融科技 MPhil · 2028 届<br>
香港科技大学营运管理学士（商业分析方向）

我研究小样本下的金融尾部风险，也做面向分析师的工具。我最关心两个问题：模型给出的数字能追溯到哪条证据？当数据不足时，产品应该怎样告诉用户？

[财报抽取评测](https://github.com/loveyeji/loveyeji/blob/main/eval.cjs)　·　[风险校准研究](https://github.com/loveyeji/robust-cvar-calibration)　·　[交互式回测](https://github.com/loveyeji/tail-risk-group-project)　·　[产品原型](https://github.com/loveyeji/tala-app)

## AI 工具如何读懂财报？

> “2025 年上半年收入 900 万元，全年收入尚未披露。”<br>
> 如果分析师问的是全年收入，模型应返回 `null`。填入 900、简单年化或填零，都会改变后续估值的输入。

[**财报抽取评测 · JavaScript**](https://github.com/loveyeji/loveyeji/blob/main/eval.cjs) 用 6 条模拟披露测试报告期、GMV 与营收、单位换算、预测值和真实零值。评分分两步，先核对金额，再检查引文是否来自原文并包含关键证据。这样可以单独找出“数字答对了，但引用是编的”这类错误。

<details>
<summary>运行示例 · Node.js 18+，无需安装依赖</summary>

在本仓库根目录运行以下命令，将第二条命令输出的提示词交给待测模型，把返回的 JSON 数组保存为 `answers.json`。

```sh
node eval.cjs
node eval.cjs --prompt
node eval.cjs answers.json
```

第一条命令只检查评分逻辑。第三条命令逐项输出金额和引文的判定结果。引文按预设片段严格匹配，可能拒绝含义相同的其他摘录。这组小样本用于排查错误，无法代表模型在真实财报上的准确率。

</details>

## 风险研究与产品实践

### [有限样本下的稳健 CVaR 校准](https://github.com/loveyeji/robust-cvar-calibration) · MPhil 研究

如果只观察到很少的极端行情，怎样估计最差一部分情形下的平均损失？我用 Python 比较历史模拟法、参数法和极值理论方法，并实现基于 SGLD 的稳健组合优化。**在课题的小样本实验中，尾部风险估计误差较基准模型降低了 16%。**

公开仓库还检验了另一个问题：风险上界有多保守？在 3 种资产、5 种情景的合成实验中，自动校准与固定参数两组的真实 CVaR 接近。相比固定 η₂ = 0.1，自动校准将上界与真实值的平均差距从 **0.00882 缩小到 0.00769**。

[模拟代码](https://github.com/loveyeji/robust-cvar-calibration/blob/master/task2_simulation.py) · [英文推导](https://github.com/loveyeji/robust-cvar-calibration/blob/master/TASK2_CHAPTER.md)

### [从论文到交互式回测](https://github.com/loveyeji/tail-risk-group-project) · 小组项目

把 Robust SGLD 论文复现接入对话式界面。用户可以修改惩罚参数，运行滚动回测，在同一张图上比较组合净值，再查看调仓权重和 Sharpe 比率。[Python 后端](https://github.com/loveyeji/tail-risk-group-project/blob/main/server.py)负责实际回测，界面中的风控卡片使用演示数据。

### [她岛 Tala](https://github.com/loveyeji/tala-app) · 用户研究与跨端原型

36 份玩家自述中，23 份提到希望“有回应”，14 份提到介意“冷暴力”。这些表达决定了匹配标签、偏好筛选顺序和推荐理由。基于 Vue 3 与 uni-app 制作的原型使用本地模拟数据，可在仓库中查看从用户洞察到匹配界面的[产品截图](https://github.com/loveyeji/tala-app/tree/main/docs/screenshots)。

## 业务经验

| 场景 | 我的工作 |
| --- | --- |
| **星展科技中国 · PMO**<br>2026.01 – 06 | 支持两个消费金融系统的开发交付。协调广州、印度和新加坡团队的双语评审，统一需求文档模板，搭建看板跟踪进度、风险和交付阻塞点。 |
| **东吴证券（香港）· 行研**<br>2025.04 – 07 | 跟踪现制茶饮、休闲零食和连锁餐饮，搭建财务模型并做可比公司估值，结合财报、业绩会和专家访谈参与撰写研究报告。 |
| **制造业 AI 产品 · 团队项目** | 在广州南沙走访中小企业，与团队制作面向制造商的 AI 宣传工具原型。我负责数据分析、市场研究和商业化可行性评估。 |

**工具**　Python · SQL · R · Excel / VBA · iFind · DeepSeek · CodeBuddy<br>
**语言**　普通话（母语） · 英语（流利） · 粤语（熟悉）

欢迎联系我交流 **AI 产品、金融科技与风险策略** 方向的实习机会。<br>
[GitHub](https://github.com/loveyeji)
