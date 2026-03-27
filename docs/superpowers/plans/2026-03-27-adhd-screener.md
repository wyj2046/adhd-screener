# ADHD 筛查应用实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个基于 ASRS-v1.1 量表的 ADHD 自我筛查静态 Web 应用

**Architecture:** 纯静态 HTML/CSS/JS 应用，使用发布-订阅模式的状态管理，Chart.js 可视化结果，localStorage 本地存储

**Tech Stack:** HTML5, CSS3, JavaScript (ES6+), Chart.js (CDN), localStorage

---

## 文件结构概览

```
adhd-screener/
├── index.html              # 主入口，包含所有页面容器
├── css/
│   ├── style.css           # 全局样式、配色、字体
│   ├── components.css      # 按钮、卡片、进度条等组件样式
│   └── responsive.css      # 移动端、平板响应式样式
├── js/
│   ├── state-manager.js    # 状态管理器（发布-订阅模式）
│   ├── scoring.js          # ASRS 评分计算逻辑
│   ├── questionnaire.js    # 问卷展示和交互逻辑
│   ├── results.js          # 结果页渲染和图表生成
│   ├── storage.js          # localStorage 存取逻辑
│   └── app.js              # 应用入口，初始化和路由
├── data/
│   └── questions.json      # ASRS-v1.1 问卷数据（18题）
└── README.md               # 项目说明文档
```

---

## Task 1: 创建项目基础结构

**Files:**
- Create: `css/style.css`
- Create: `css/components.css`
- Create: `css/responsive.css`
- Create: `js/state-manager.js`
- Create: `js/scoring.js`
- Create: `js/questionnaire.js`
- Create: `js/results.js`
- Create: `js/storage.js`
- Create: `js/app.js`
- Create: `data/questions.json`
- Create: `README.md`

- [ ] **Step 1: 创建目录结构**

```bash
mkdir -p css js data
touch css/style.css css/components.css css/responsive.css
touch js/state-manager.js js/scoring.js js/questionnaire.js js/results.js js/storage.js js/app.js
touch data/questions.json README.md
```

- [ ] **Step 2: 初始化 Git 仓库**

```bash
git init
git add .
git commit -m "chore: init project structure"
```

---

## Task 2: 创建基础 HTML 骨架

**Files:**
- Create: `index.html`

- [ ] **Step 1: 创建 HTML 文件骨架**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ADHD 自我筛查</title>
  <meta name="description" content="一个基于国际标准量表的 ADHD 自我筛查工具">

  <!-- CSS -->
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">

  <!-- Chart.js CDN -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
</head>
<body>
  <!-- 页面容器 -->
  <div id="app">
    <!-- 欢迎页 -->
    <section id="welcome-page" class="page active">
      <div class="container">
        <!-- 内容将在后续任务填充 -->
      </div>
    </section>

    <!-- 问卷页 -->
    <section id="questionnaire-page" class="page">
      <div class="container">
        <!-- 内容将在后续任务填充 -->
      </div>
    </section>

    <!-- 结果页 -->
    <section id="results-page" class="page">
      <div class="container">
        <!-- 内容将在后续任务填充 -->
      </div>
    </section>

    <!-- 资源页 -->
    <section id="resources-page" class="page">
      <div class="container">
        <!-- 内容将在后续任务填充 -->
      </div>
    </section>
  </div>

  <!-- JavaScript -->
  <script src="js/state-manager.js"></script>
  <script src="js/storage.js"></script>
  <script src="js/scoring.js"></script>
  <script src="js/questionnaire.js"></script>
  <script src="js/results.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

- [ ] **Step 2: 提交更改**

```bash
git add index.html
git commit -m "feat: add HTML skeleton with page containers"
```

---

## Task 3: 创建全局样式

**Files:**
- Create: `css/style.css`

- [ ] **Step 1: 编写全局样式**

```css
/* css/style.css - 全局样式 */

/* CSS 变量 - 配色方案 */
:root {
  --primary-start: #6B73B0;
  --primary-end: #9B8FD8;
  --accent: #F4A261;
  --success: #7CB342;
  --warning: #FBC02D;
  --danger: #E57373;
  --background: #F5F5F5;
  --text: #333333;
  --text-light: #666666;
  --white: #FFFFFF;
  --shadow: rgba(0, 0, 0, 0.1);
}

/* 全局重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 字体设置 */
body {
  font-family: "PingFang SC", "Microsoft YaHei", "Helvetica Neue", -apple-system, sans-serif;
  font-size: 18px;
  line-height: 1.6;
  color: var(--text);
  background: var(--background);
}

/* 主容器 */
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 页面容器 */
.page {
  display: none;
  flex: 1;
  padding: 40px 20px;
}

.page.active {
  display: flex;
  justify-content: center;
  align-items: center;
}

.page:not(.active) {
  display: none;
}

/* 内部容器 */
.container {
  max-width: 600px;
  width: 100%;
  margin: 0 auto;
}

/* 标题样式 */
h1 {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
}

h2 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 16px;
}

h3 {
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 12px;
}

/* 段落 */
p {
  margin-bottom: 16px;
}

/* 链接 */
a {
  color: var(--primary-start);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

/* 过渡动画 */
.page {
  transition: opacity 0.3s ease;
}

.page.active {
  opacity: 1;
}
```

- [ ] **Step 2: 提交更改**

```bash
git add css/style.css
git commit -m "feat: add global styles with color scheme and typography"
```

---

## Task 4: 创建组件样式

**Files:**
- Create: `css/components.css`

- [ ] **Step 1: 编写按钮样式**

```css
/* css/components.css - 组件样式 */

/* 按钮 */
.btn {
  display: inline-block;
  padding: 16px 32px;
  font-size: 18px;
  font-weight: 500;
  text-align: center;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary-start), var(--primary-end));
  color: var(--white);
}

.btn-primary:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px var(--shadow);
}

.btn-secondary {
  background: var(--white);
  color: var(--primary-start);
  border: 2px solid var(--primary-start);
}

.btn-secondary:hover {
  background: var(--primary-start);
  color: var(--white);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 按钮组 */
.btn-group {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 24px;
}
```

- [ ] **Step 2: 编写卡片样式**

```css
/* 卡片 */
.card {
  background: var(--white);
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 2px 8px var(--shadow);
}

.card-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 24px;
}

/* 图标 */
.icon {
  width: 100%;
  height: 100%;
}

.icon-brain {
  fill: var(--primary-start);
}
```

- [ ] **Step 3: 编写进度条样式**

```css
/* 进度条 */
.progress-bar {
  width: 100%;
  height: 8px;
  background: var(--background);
  border-radius: 4px;
  margin-bottom: 32px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-start), var(--primary-end));
  border-radius: 4px;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 8px;
}
```

- [ ] **Step 4: 编写选项样式**

```css
/* 选项列表 */
.options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 24px;
}

.option {
  padding: 16px 20px;
  background: var(--white);
  border: 2px solid var(--background);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 18px;
}

.option:hover {
  border-color: var(--primary-start);
}

.option.selected {
  border-color: var(--primary-start);
  background: linear-gradient(135deg, rgba(107, 115, 176, 0.1), rgba(155, 143, 216, 0.1));
  transform: scale(1.02);
}

/* 单选按钮 */
.option input[type="radio"] {
  display: none;
}
```

- [ ] **Step 5: 编写提示框样式**

```css
/* 提示框 */
.tooltip {
  padding: 12px 16px;
  background: var(--background);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-light);
  margin-top: 12px;
  display: none;
}

.tooltip.show {
  display: block;
}

.tooltip-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  font-size: 14px;
  color: var(--primary-start);
  cursor: pointer;
}

.tooltip-btn:hover {
  text-decoration: underline;
}
```

- [ ] **Step 6: 编写免责声明样式**

```css
/* 免责声明 */
.disclaimer {
  font-size: 14px;
  color: var(--text-light);
  text-align: center;
  margin-top: 24px;
  padding: 12px;
  background: rgba(251, 192, 45, 0.1);
  border-radius: 8px;
}
```

- [ ] **Step 7: 编写列表样式**

```css
/* 列表 */
.list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.list-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.list-item::before {
  content: "✓";
  color: var(--success);
  font-weight: 600;
}
```

- [ ] **Step 8: 提交更改**

```bash
git add css/components.css
git commit -m "feat: add component styles for buttons, cards, progress, options"
```

---

## Task 5: 创建响应式样式

**Files:**
- Create: `css/responsive.css`

- [ ] **Step 1: 编写响应式样式**

```css
/* css/responsive.css - 响应式样式 */

/* 平板 (768px+) */
@media (min-width: 768px) {
  body {
    font-size: 18px;
  }

  .container {
    max-width: 700px;
  }

  h1 {
    font-size: 32px;
  }

  .btn {
    padding: 18px 36px;
  }

  .card {
    padding: 40px;
  }
}

/* 桌面 (1024px+) */
@media (min-width: 1024px) {
  .container {
    max-width: 800px;
  }

  h1 {
    font-size: 36px;
  }

  .card {
    padding: 48px;
  }

  .options {
    gap: 16px;
  }

  .option {
    padding: 18px 24px;
  }
}

/* 移动端 (375px-) */
@media (max-width: 375px) {
  body {
    font-size: 16px;
  }

  .container {
    padding: 0 16px;
  }

  h1 {
    font-size: 24px;
  }

  h2 {
    font-size: 20px;
  }

  .btn {
    padding: 14px 24px;
    font-size: 16px;
  }

  .card {
    padding: 24px;
    border-radius: 12px;
  }

  .card-icon {
    width: 60px;
    height: 60px;
  }

  .option {
    padding: 12px 16px;
    font-size: 16px;
  }

  .btn-group {
    flex-direction: column;
  }
}
```

- [ ] **Step 2: 提交更改**

```bash
git add css/responsive.css
git commit -m "feat: add responsive styles for mobile, tablet, desktop"
```

---

## Task 6: 创建状态管理器

**Files:**
- Create: `js/state-manager.js`

- [ ] **Step 1: 编写状态管理器**

```javascript
// js/state-manager.js - 状态管理器（发布-订阅模式）

/**
 * 应用状态对象
 */
const AppState = {
  currentStep: 'welcome',      // welcome | questionnaire | results | resources
  currentQuestion: 0,          // 当前题目索引 (0-17)
  answers: [],                 // 用户答案数组 [0-4]，长度 18
  scores: {
    partA: 0,                  // Part A 总分 (0-24)
    partB: 0,                  // Part B 总分 (0-48)
    attention: 0,              // 注意力缺陷维度 (0-36)
    hyperactivity: 0           // 多动/冲动维度 (0-36)
  },
  riskLevel: 'low',            // low | medium | high
  startTime: null,             // 开始时间戳
  completedTime: null          // 完成时间戳
};

/**
 * 状态管理器类
 * 实现简单的发布-订阅模式
 */
class StateManager {
  constructor(initialState) {
    this.state = initialState;
    this.listeners = [];
  }

  /**
   * 获取当前状态
   * @returns {Object} 当前状态对象
   */
  getState() {
    return this.state;
  }

  /**
   * 更新状态并通知所有订阅者
   * @param {Object} newState - 新的状态片段
   */
  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.notify();
  }

  /**
   * 重置状态到初始值
   */
  reset() {
    this.state = {
      currentStep: 'welcome',
      currentQuestion: 0,
      answers: [],
      scores: {
        partA: 0,
        partB: 0,
        attention: 0,
        hyperactivity: 0
      },
      riskLevel: 'low',
      startTime: null,
      completedTime: null
    };
    this.notify();
  }

  /**
   * 订阅状态变化
   * @param {Function} listener - 回调函数，接收新状态作为参数
   */
  subscribe(listener) {
    this.listeners.push(listener);
  }

  /**
   * 取消订阅
   * @param {Function} listener - 要取消的回调函数
   */
  unsubscribe(listener) {
    this.listeners = this.listeners.filter(l => l !== listener);
  }

  /**
   * 通知所有订阅者状态已更新
   */
  notify() {
    this.listeners.forEach(listener => {
      try {
        listener(this.state);
      } catch (error) {
        console.error('Listener error:', error);
      }
    });
  }
}

// 创建全局状态管理器实例
const stateManager = new StateManager(AppState);
```

- [ ] **Step 2: 提交更改**

```bash
git add js/state-manager.js
git commit -m "feat: add state manager with pub-sub pattern"
```

---

## Task 7: 创建问卷数据

**Files:**
- Create: `data/questions.json`

- [ ] **Step 1: 编写 ASRS-v1.1 问卷数据**

```json
{
  "version": "1.0",
  "scale": "ASRS-v1.1",
  "title": "WHO Adult ADHD Self-Report Scale",
  "totalQuestions": 18,
  "options": [
    { "value": 0, "label": "从不" },
    { "value": 1, "label": "很少" },
    { "value": 2, "label": "有时" },
    { "value": 3, "label": "经常" },
    { "value": 4, "label": "非常频繁" }
  ],
  "questions": [
    {
      "id": 1,
      "part": "A",
      "dimension": "attention",
      "original": "How often do you have trouble wrapping up the final details of a project, once the challenging parts have been done?",
      "chinese": "你是不是经常在做完一件事的主要内容后，就很难收尾了？",
      "tip": "比如写报告，主要内容写完了，但一直拖着想最后再改改，结果拖了很久。"
    },
    {
      "id": 2,
      "part": "A",
      "dimension": "attention",
      "original": "How often do you have difficulty getting things in order when you have to do a task that requires organization?",
      "chinese": "你是不是经常在做需要组织规划的事情时，感到很难把事情安排好顺序？",
      "tip": "比如要完成一个复杂任务，不知道从哪一步开始，或者搞不清楚先做什么后做什么。"
    },
    {
      "id": 3,
      "part": "A",
      "dimension": "attention",
      "original": "How often do you have problems remembering appointments or obligations?",
      "chinese": "你是不是经常忘记重要的约会或事情？",
      "tip": "比如答应了别人的事、会议时间、交作业的日期，经常忘掉。"
    },
    {
      "id": 4,
      "part": "A",
      "dimension": "hyperactivity",
      "original": "When you have a task that requires a lot of thought, how often do you avoid or delay getting started?",
      "chinese": "当你要做一件需要认真思考的事情时，你是不是经常拖着不开始？",
      "tip": "比如写论文、做报告，明明知道要做，但一直找借口拖延。"
    },
    {
      "id": 5,
      "part": "A",
      "dimension": "hyperactivity",
      "original": "How often do you fidget or squirm with your hands or feet when you have to sit down for a long time?",
      "chinese": "当你要长时间坐着的时候，你是不是经常坐不住，手脚动个不停？",
      "tip": "比如开会、上课、看电影，总想动一动、换个姿势，或者玩笔、抖腿。"
    },
    {
      "id": 6,
      "part": "A",
      "dimension": "hyperactivity",
      "original": "How often do you feel overly active and compelled to do things, like you were driven by a motor?",
      "chinese": "你是不是经常感觉特别活跃，好像被什么东西推着一样，必须动起来？",
      "tip": "比如内心一直有股冲动想做事，很难安静下来休息。"
    },
    {
      "id": 7,
      "part": "B",
      "dimension": "attention",
      "original": "How often do you make careless mistakes when you have to work on a boring or difficult project?",
      "chinese": "做无聊或困难的任务时，你是不是经常犯粗心的错误？",
      "tip": "比如看错数字、漏掉细节，不是因为你不会，而是因为注意力不集中。"
    },
    {
      "id": 8,
      "part": "B",
      "dimension": "attention",
      "original": "How often do you have difficulty keeping your attention when you are doing boring or repetitive work?",
      "chinese": "做无聊或重复的工作时，你是不是很难保持注意力？",
      "tip": "比如整理数据、填写表格，很容易走神，想别的事情。"
    },
    {
      "id": 9,
      "part": "B",
      "dimension": "attention",
      "original": "How often do you have difficulty concentrating on what people say to you, even when they are speaking to you directly?",
      "chinese": "即使别人直接跟你说话，你是不是也很难集中注意力听？",
      "tip": "比如对方在跟你聊天，你表面上在听，但脑子里在想别的事，或者很快就走神了。"
    },
    {
      "id": 10,
      "part": "B",
      "dimension": "attention",
      "original": "How often do you misplace or have difficulty finding things at home or at work?",
      "chinese": "你是不是经常把东西放错地方，或者找不到东西？",
      "tip": "比如钥匙、手机、文件，明明刚用过，却找不到放在哪里了。"
    },
    {
      "id": 11,
      "part": "B",
      "dimension": "attention",
      "original": "How often are you distracted by activity or noise around you?",
      "chinese": "你是不是很容易被周围的活动或噪音分散注意力？",
      "tip": "比如别人说话、手机响、窗外有动静，注意力就被吸引走了。"
    },
    {
      "id": 12,
      "part": "B",
      "dimension": "attention",
      "original": "How often do you leave your seat in meetings or other situations in which you are expected to remain seated?",
      "chinese": "在需要坐着的时候（比如开会），你是不是经常忍不住站起来走动？",
      "tip": "比如会议还没结束就想出去，或者上课时想上厕所、想走动。"
    },
    {
      "id": 13,
      "part": "B",
      "dimension": "hyperactivity",
      "original": "How often do you feel restless or fidgety?",
      "chinese": "你是不是经常感觉坐立不安，浑身不舒服？",
      "tip": "比如内心焦躁，总想动一动，很难安静坐着。"
    },
    {
      "id": 14,
      "part": "B",
      "dimension": "hyperactivity",
      "original": "How often do you have difficulty unwinding or relaxing when you have time to yourself?",
      "chinese": "当你有时间休息放松的时候，你是不是很难让自己放松下来？",
      "tip": "比如周末想休息，但脑子里还在想工作，很难真正放松。"
    },
    {
      "id": 15,
      "part": "B",
      "dimension": "hyperactivity",
      "original": "How often do you find yourself talking too much when you are in social situations?",
      "chinese": "在社交场合，你是不是经常说话太多？",
      "tip": "比如跟朋友聊天，你说了很多，别人很难插上话。"
    },
    {
      "id": 16,
      "part": "B",
      "dimension": "hyperactivity",
      "original": "When you're in a conversation, how often do you find yourself finishing the sentences of the people you are talking to, before they can finish them themselves?",
      "chinese": "聊天的时候，你是不是经常抢着替别人把话说完？",
      "tip": "比如对方还没说完，你就猜到了意思，直接帮对方说完。"
    },
    {
      "id": 17,
      "part": "B",
      "dimension": "hyperactivity",
      "original": "How often do you have difficulty waiting your turn in situations when turn taking is required?",
      "chinese": "需要排队或轮流的时候，你是不是很难耐心等待？",
      "tip": "比如排队买东西、等人说话，感觉很焦躁，想快点轮到自己。"
    },
    {
      "id": 18,
      "part": "B",
      "dimension": "hyperactivity",
      "original": "How often do you interrupt others when they are busy?",
      "chinese": "当别人正忙的时候，你是不是经常打断他们？",
      "tip": "比如别人正在做事，你忍不住插话或打断，即使知道不应该。"
    }
  ],
  "scoringRules": {
    "partA": {
      "range": [0, 24],
      "levels": [
        { "min": 0, "max": 9, "level": "low", "label": "ADHD 可能性低" },
        { "min": 10, "max": 14, "level": "medium", "label": "ADHD 可能性中等" },
        { "min": 15, "max": 24, "level": "high", "label": "ADHD 可能性高" }
      ]
    },
    "partB": {
      "range": [0, 48],
      "description": "症状严重程度评估"
    },
    "dimensions": {
      "attention": {
        "questions": [1, 2, 3, 7, 8, 9, 10, 11, 12],
        "label": "注意力缺陷"
      },
      "hyperactivity": {
        "questions": [4, 5, 6, 13, 14, 15, 16, 17, 18],
        "label": "多动/冲动"
      }
    }
  },
  "recommendations": {
    "low": [
      "继续保持良好的生活习惯",
      "定期自我观察注意力和行为模式",
      "如有疑虑，可了解更多 ADHD 相关知识"
    ],
    "medium": [
      "建议记录你的注意力模式和行为表现",
      "持续观察 2-4 周后再进行自我评估",
      "可考虑咨询专业医生或心理咨询师"
    ],
    "high": [
      "强烈建议咨询专业医生进行正式评估",
      "记录具体症状表现，便于就医时沟通",
      "寻求家人或朋友的支持和理解"
    ]
  }
}
```

- [ ] **Step 2: 提交更改**

```bash
git add data/questions.json
git commit -m "feat: add ASRS-v1.1 questionnaire data with Chinese translations"
```

---

## Task 8: 创建评分计算逻辑

**Files:**
- Create: `js/scoring.js`

- [ ] **Step 1: 编写评分计算模块**

```javascript
// js/scoring.js - ASRS 评分计算逻辑

/**
 * 计算问卷得分
 * @param {Array} answers - 用户答案数组，长度 18，每个值为 0-4
 * @returns {Object} 包含 partA, partB, attention, hyperactivity, riskLevel
 */
function calculateScores(answers) {
  // 验证答案数组
  if (!answers || answers.length !== 18) {
    throw new Error('Answers array must have exactly 18 elements');
  }

  // Part A：前 6 题 (index 0-5)
  const partA = answers.slice(0, 6).reduce((sum, val) => sum + (val || 0), 0);

  // Part B：后 12 题 (index 6-17)
  const partB = answers.slice(6, 18).reduce((sum, val) => sum + (val || 0), 0);

  // 注意力缺陷维度：题目 1, 2, 3, 7, 8, 9, 10, 11, 12 (index 0, 1, 2, 6, 7, 8, 9, 10, 11)
  const attentionQuestions = [0, 1, 2, 6, 7, 8, 9, 10, 11];
  const attention = attentionQuestions.reduce((sum, idx) => sum + (answers[idx] || 0), 0);

  // 多动/冲动维度：题目 4, 5, 6, 13, 14, 15, 16, 17, 18 (index 3, 4, 5, 12, 13, 14, 15, 16, 17)
  const hyperactivityQuestions = [3, 4, 5, 12, 13, 14, 15, 16, 17];
  const hyperactivity = hyperactivityQuestions.reduce((sum, idx) => sum + (answers[idx] || 0), 0);

  // 确定风险等级（基于 Part A）
  const riskLevel = determineRiskLevel(partA);

  return {
    partA,
    partB,
    attention,
    hyperactivity,
    riskLevel
  };
}

/**
 * 根据 Part A 分数确定风险等级
 * @param {number} partA - Part A 总分 (0-24)
 * @returns {string} low | medium | high
 */
function determineRiskLevel(partA) {
  if (partA >= 15) {
    return 'high';
  } else if (partA >= 10) {
    return 'medium';
  } else {
    return 'low';
  }
}

/**
 * 获取风险等级的中文标签
 * @param {string} level - risk level (low | medium | high)
 * @returns {string} 中文标签
 */
function getRiskLabel(level) {
  const labels = {
    low: 'ADHD 可能性低',
    medium: 'ADHD 可能性中等',
    high: 'ADHD 可能性高'
  };
  return labels[level] || '未知';
}

/**
 * 获取风险等级的颜色类名
 * @param {string} level - risk level (low | medium | high)
 * @returns {string} CSS class name
 */
function getRiskColorClass(level) {
  const classes = {
    low: 'risk-low',
    medium: 'risk-medium',
    high: 'risk-high'
  };
  return classes[level] || '';
}

// 导出函数（全局可用）
window.calculateScores = calculateScores;
window.determineRiskLevel = determineRiskLevel;
window.getRiskLabel = getRiskLabel;
window.getRiskColorClass = getRiskColorClass;
```

- [ ] **Step 2: 提交更改**

```bash
git add js/scoring.js
git commit -m "feat: add scoring calculation logic for ASRS-v1.1"
```

---

## Task 9: 创建 localStorage 存取逻辑

**Files:**
- Create: `js/storage.js`

- [ ] **Step 1: 编写 localStorage 存取模块**

```javascript
// js/storage.js - localStorage 存取逻辑

const STORAGE_KEY = 'adhd_screener_data';
const STORAGE_VERSION = '1.0';
const EXPIRE_DAYS = 30;

/**
 * 检查 localStorage 是否可用
 * @returns {boolean}
 */
function isStorageAvailable() {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * 保存数据到 localStorage
 * @param {Object} data - 要保存的数据对象
 */
function saveToStorage(data) {
  if (!isStorageAvailable()) {
    console.warn('localStorage is not available');
    return false;
  }

  const storageData = {
    version: STORAGE_VERSION,
    timestamp: Date.now(),
    expireDays: EXPIRE_DAYS,
    ...data
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storageData));
    return true;
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
    return false;
  }
}

/**
 * 从 localStorage 读取数据
 * @returns {Object|null} 存储的数据对象，如果不存在或已过期则返回 null
 */
function loadFromStorage() {
  if (!isStorageAvailable()) {
    return null;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return null;
    }

    const data = JSON.parse(stored);

    // 检查版本是否匹配
    if (data.version !== STORAGE_VERSION) {
      clearStorage();
      return null;
    }

    // 检查是否过期
    const now = Date.now();
    const storedTime = data.timestamp;
    const expireMs = EXPIRE_DAYS * 24 * 60 * 60 * 1000;

    if (now - storedTime > expireMs) {
      clearStorage();
      return null;
    }

    return data;
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
    return null;
  }
}

/**
 * 清除 localStorage 数据
 */
function clearStorage() {
  if (!isStorageAvailable()) {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear localStorage:', e);
  }
}

/**
 * 检查是否有未完成的测试
 * @returns {boolean}
 */
function hasUnfinishedTest() {
  const data = loadFromStorage();
  return data && data.answers && data.answers.length > 0 && data.answers.length < 18;
}

/**
 * 检查是否有已完成的结果
 * @returns {boolean}
 */
function hasCompletedResult() {
  const data = loadFromStorage();
  return data && data.answers && data.answers.length === 18;
}

// 导出函数（全局可用）
window.isStorageAvailable = isStorageAvailable;
window.saveToStorage = saveToStorage;
window.loadFromStorage = loadFromStorage;
window.clearStorage = clearStorage;
window.hasUnfinishedTest = hasUnfinishedTest;
window.hasCompletedResult = hasCompletedResult;
```

- [ ] **Step 2: 提交更改**

```bash
git add js/storage.js
git commit -m "feat: add localStorage storage logic with expiration check"
```

---

## Task 10: 创建欢迎页内容

**Files:**
- Modify: `index.html` (welcome-page section)

- [ ] **Step 1: 添加欢迎页 HTML 内容**

在 `index.html` 的 `<!-- 欢迎页 -->` 部分替换为：

```html
<!-- 欢迎页 -->
<section id="welcome-page" class="page active">
  <div class="container">
    <div class="card">
      <!-- 大脑图标 -->
      <div class="card-icon">
        <svg class="icon icon-brain" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 7.5 8 8.5 8.5 9C7 9.5 6 11 6 13C6 15.5 8 17.5 10.5 17.5C11 17.5 11.5 17.5 12 17.5V22H13V17.5C13.5 17.5 14 17.5 14.5 17.5C17 17.5 19 15.5 19 13C19 11 18 9.5 16.5 9C17 8.5 17.5 7.5 17.5 6.5C17.5 4 15.5 2 13 2H12Z"/>
        </svg>
      </div>

      <!-- 标题 -->
      <h1>了解你的注意力模式</h1>
      <p style="text-align: center; color: var(--text-light); margin-bottom: 32px;">
        一个 5 分钟的科学筛查
      </p>

      <!-- 特点列表 -->
      <div class="list" style="margin-bottom: 32px;">
        <div class="list-item">完全隐私，数据不上传</div>
        <div class="list-item">国际标准量表（WHO ASRS-v1.1）</div>
        <div class="list-item">立即查看结果</div>
      </div>

      <!-- 开始按钮 -->
      <button class="btn btn-primary btn-block" id="start-btn" onclick="startQuestionnaire()">
        开始筛查
      </button>

      <!-- 免责声明 -->
      <div class="disclaimer">
        ⚠️ 这不是医学诊断，仅作筛查参考。如有疑虑请咨询专业医生。
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: 添加按钮块样式**

在 `css/components.css` 文件末尾添加：

```css
/* 块级按钮 */
.btn-block {
  display: block;
  width: 100%;
}
```

- [ ] **Step 3: 提交更改**

```bash
git add index.html css/components.css
git commit -m "feat: add welcome page content with brain icon and disclaimer"
```

---

## Task 11: 创建问卷页面内容

**Files:**
- Modify: `index.html` (questionnaire-page section)

- [ ] **Step 1: 添加问卷页 HTML 内容**

在 `index.html` 的 `<!-- 问卷页 -->` 部分替换为：

```html
<!-- 问卷页 -->
<section id="questionnaire-page" class="page">
  <div class="container">
    <div class="card">
      <!-- 进度条 -->
      <div class="progress-text" id="progress-text">
        问题 1 / 18
      </div>
      <div class="progress-bar">
        <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
      </div>

      <!-- 问题内容 -->
      <h2 id="question-number">问题 1</h2>
      <p id="question-text" style="font-size: 20px; margin-bottom: 24px;"></p>

      <!-- 提示按钮 -->
      <div class="tooltip-btn" id="tooltip-btn" onclick="toggleTooltip()">
        <span>💡</span>
        <span>小贴士：通俗解释</span>
      </div>
      <div class="tooltip" id="tooltip"></div>

      <!-- 选项列表 -->
      <div class="options" id="options-container">
        <!-- 选项将由 JavaScript 动态生成 -->
      </div>

      <!-- 导航按钮 -->
      <div class="btn-group">
        <button class="btn btn-secondary" id="prev-btn" onclick="prevQuestion()" disabled>
          ← 上一题
        </button>
        <button class="btn btn-secondary" id="skip-btn" onclick="skipQuestion()">
          跳过 →
        </button>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: 提交更改**

```bash
git add index.html
git commit -m "feat: add questionnaire page structure with progress bar and options"
```

---

## Task 12: 创建问卷逻辑 JavaScript

**Files:**
- Create: `js/questionnaire.js`

- [ ] **Step 1: 编写问卷逻辑模块**

```javascript
// js/questionnaire.js - 问卷展示和交互逻辑

// 全局变量：问卷数据
let questionsData = null;

// 防抖标志：防止快速点击
let isAnswering = false;

/**
 * 加载问卷数据
 */
async function loadQuestionsData() {
  try {
    const response = await fetch('data/questions.json');
    questionsData = await response.json();
    return questionsData;
  } catch (error) {
    console.error('Failed to load questions data:', error);
    return null;
  }
}

/**
 * 开始问卷
 */
function startQuestionnaire() {
  // 更新状态
  stateManager.setState({
    currentStep: 'questionnaire',
    currentQuestion: 0,
    startTime: Date.now()
  });

  // 显示问卷页
  showPage('questionnaire');

  // 渲染第一题
  renderQuestion(0);
}

/**
 * 渲染指定题目
 * @param {number} index - 题目索引 (0-17)
 */
function renderQuestion(index) {
  if (!questionsData) {
    console.error('Questions data not loaded');
    return;
  }

  const question = questionsData.questions[index];
  const state = stateManager.getState();

  // 更新进度条
  const progressPercent = ((index + 1) / 18) * 100;
  document.getElementById('progress-fill').style.width = `${progressPercent}%`;
  document.getElementById('progress-text').textContent = `问题 ${index + 1} / 18`;

  // 更新题目内容
  document.getElementById('question-number').textContent = `问题 ${index + 1}`;
  document.getElementById('question-text').textContent = question.chinese;

  // 更新提示
  document.getElementById('tooltip').textContent = question.tip;
  document.getElementById('tooltip').classList.remove('show');

  // 渲染选项
  renderOptions(index, state.answers[index]);

  // 更新导航按钮状态
  document.getElementById('prev-btn').disabled = index === 0;
}

/**
 * 渲染选项列表
 * @param {number} questionIndex - 题目索引
 * @param {number|undefined} selectedValue - 已选择的值
 */
function renderOptions(questionIndex, selectedValue) {
  const container = document.getElementById('options-container');
  const options = questionsData.options;

  container.innerHTML = '';

  options.forEach(option => {
    const optionEl = document.createElement('div');
    optionEl.className = 'option';
    if (selectedValue === option.value) {
      optionEl.classList.add('selected');
    }

    optionEl.innerHTML = `
      <input type="radio" name="answer" value="${option.value}"
             ${selectedValue === option.value ? 'checked' : ''}>
      <span>${option.label}</span>
    `;

    optionEl.addEventListener('click', () => selectAnswer(questionIndex, option.value));
    container.appendChild(optionEl);
  });
}

/**
 * 选择答案
 * @param {number} questionIndex - 题目索引
 * @param {number} value - 答案值 (0-4)
 */
function selectAnswer(questionIndex, value) {
  // 防抖检查
  if (isAnswering) {
    return;
  }
  isAnswering = true;

  // 更新状态
  const state = stateManager.getState();
  const newAnswers = [...state.answers];
  newAnswers[questionIndex] = value;
  stateManager.setState({ answers: newAnswers });

  // 更新选项样式
  renderOptions(questionIndex, value);

  // 保存进度
  saveToStorage({
    currentQuestion: questionIndex,
    answers: newAnswers
  });

  // 如果不是最后一题，自动进入下一题
  if (questionIndex < 17) {
    setTimeout(() => {
      nextQuestion();
      isAnswering = false;
    }, 300);
  } else {
    // 最后一题，检查是否完成所有题目
    setTimeout(() => {
      isAnswering = false;
      checkCompletion();
    }, 300);
  }
}

/**
 * 进入下一题
 */
function nextQuestion() {
  const state = stateManager.getState();
  const nextIndex = state.currentQuestion + 1;

  if (nextIndex < 18) {
    stateManager.setState({ currentQuestion: nextIndex });
    renderQuestion(nextIndex);
  }
}

/**
 * 返回上一题
 */
function prevQuestion() {
  const state = stateManager.getState();
  const prevIndex = state.currentQuestion - 1;

  if (prevIndex >= 0) {
    stateManager.setState({ currentQuestion: prevIndex });
    renderQuestion(prevIndex);
  }
}

/**
 * 跳过当前题目
 */
function skipQuestion() {
  nextQuestion();
}

/**
 * 显示/隐藏提示
 */
function toggleTooltip() {
  const tooltip = document.getElementById('tooltip');
  tooltip.classList.toggle('show');
}

/**
 * 检查是否完成所有题目
 */
function checkCompletion() {
  const state = stateManager.getState();
  const unanswered = state.answers.findIndex(a => a === undefined);

  if (unanswered === -1) {
    // 所有题目都已回答，计算分数并显示结果
    const scores = calculateScores(state.answers);
    stateManager.setState({
      currentStep: 'results',
      scores,
      completedTime: Date.now()
    });

    // 保存结果
    saveToStorage({
      currentStep: 'results',
      answers: state.answers,
      scores,
      completedTime: Date.now()
    });

    // 显示结果页
    showPage('results');
    renderResults();
  } else {
    // 有未回答的题目，跳转到第一个
    stateManager.setState({ currentQuestion: unanswered });
    renderQuestion(unanswered);
    alert('请完成所有题目后再查看结果');
  }
}

/**
 * 显示指定页面
 * @param {string} pageId - 页面 ID (welcome | questionnaire | results | resources)
 */
function showPage(pageId) {
  // 隐藏所有页面
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  // 显示目标页面
  const targetPage = document.getElementById(`${pageId}-page`);
  if (targetPage) {
    targetPage.classList.add('active');
  }
}

// 导出函数（全局可用）
window.startQuestionnaire = startQuestionnaire;
window.nextQuestion = nextQuestion;
window.prevQuestion = prevQuestion;
window.skipQuestion = skipQuestion;
window.toggleTooltip = toggleTooltip;
window.selectAnswer = selectAnswer;
window.showPage = showPage;
window.loadQuestionsData = loadQuestionsData;
```

- [ ] **Step 2: 提交更改**

```bash
git add js/questionnaire.js
git commit -m "feat: add questionnaire logic with navigation and answer selection"
```

---

## Task 13: 创建结果页内容

**Files:**
- Modify: `index.html` (results-page section)
- Modify: `css/components.css` (add result styles)

- [ ] **Step 1: 添加结果页 HTML 内容**

在 `index.html` 的 `<!-- 结果页 -->` 部分替换为：

```html
<!-- 结果页 -->
<section id="results-page" class="page">
  <div class="container">
    <div class="card">
      <!-- 标题 -->
      <h1>你的筛查结果</h1>

      <!-- Part A 分数 -->
      <div class="result-score">
        <div class="score-label">Part A 总分</div>
        <div class="score-value" id="score-partA">0 / 24</div>
        <div class="score-bar">
          <div class="score-bar-fill" id="score-bar-fill"></div>
        </div>
      </div>

      <!-- 风险等级 -->
      <div class="risk-indicator" id="risk-indicator">
        <span class="risk-icon" id="risk-icon">🟢</span>
        <span class="risk-label" id="risk-label">ADHD 可能性低</span>
      </div>

      <!-- 维度分析图表 -->
      <div class="chart-container">
        <h3>维度分析</h3>
        <canvas id="dimension-chart"></canvas>
      </div>

      <!-- 个性化建议 -->
      <div class="recommendations" id="recommendations">
        <h3>给你的建议</h3>
        <div class="recommendation-list" id="recommendation-list"></div>
      </div>

      <!-- 免责声明 -->
      <div class="disclaimer">
        ⚠️ 筛查结果仅供参考，不等于医学诊断。建议寻求专业医生评估。
      </div>

      <!-- 操作按钮 -->
      <div class="btn-group">
        <button class="btn btn-secondary" onclick="showPage('resources')">
          查看教育资源
        </button>
        <button class="btn btn-primary" onclick="restartTest()">
          重新测试
        </button>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: 添加结果页样式**

在 `css/components.css` 文件末尾添加：

```css
/* 结果页样式 */
.result-score {
  text-align: center;
  margin-bottom: 24px;
}

.score-label {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 8px;
}

.score-value {
  font-size: 32px;
  font-weight: 600;
  color: var(--primary-start);
}

.score-bar {
  width: 100%;
  height: 12px;
  background: var(--background);
  border-radius: 6px;
  margin-top: 12px;
}

.score-bar-fill {
  height: 100%;
  border-radius: 6px;
  transition: width 0.8s ease;
}

.score-bar-fill.risk-low {
  background: var(--success);
}

.score-bar-fill.risk-medium {
  background: var(--warning);
}

.score-bar-fill.risk-high {
  background: var(--danger);
}

/* 风险等级指示器 */
.risk-indicator {
  text-align: center;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 32px;
}

.risk-indicator.risk-low {
  background: rgba(124, 179, 66, 0.1);
}

.risk-indicator.risk-medium {
  background: rgba(251, 192, 45, 0.1);
}

.risk-indicator.risk-high {
  background: rgba(229, 115, 115, 0.1);
}

.risk-icon {
  font-size: 24px;
  margin-right: 8px;
}

.risk-label {
  font-size: 20px;
  font-weight: 500;
}

/* 图表容器 */
.chart-container {
  margin-bottom: 32px;
}

.chart-container h3 {
  text-align: center;
  margin-bottom: 16px;
}

/* 建议区域 */
.recommendations {
  margin-bottom: 24px;
}

.recommendation-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.recommendation-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  background: var(--background);
  border-radius: 8px;
}

.recommendation-item::before {
  content: "•";
  color: var(--accent);
  font-weight: 600;
}
```

- [ ] **Step 3: 提交更改**

```bash
git add index.html css/components.css
git commit -m "feat: add results page content with score display and chart area"
```

---

## Task 14: 创建结果渲染逻辑

**Files:**
- Create: `js/results.js`

- [ ] **Step 1: 编写结果渲染模块**

```javascript
// js/results.js - 结果页渲染和图表生成

let dimensionChart = null;

/**
 * 渲染结果页
 */
function renderResults() {
  const state = stateManager.getState();
  const scores = state.scores;

  // 更新 Part A 分数
  document.getElementById('score-partA').textContent = `${scores.partA} / 24`;

  // 更新分数条
  const scorePercent = (scores.partA / 24) * 100;
  const scoreBarFill = document.getElementById('score-bar-fill');
  scoreBarFill.style.width = `${scorePercent}%`;
  scoreBarFill.className = `score-bar-fill ${getRiskColorClass(scores.riskLevel)}`;

  // 更新风险等级指示器
  const riskIndicator = document.getElementById('risk-indicator');
  riskIndicator.className = `risk-indicator ${getRiskColorClass(scores.riskLevel)}`;

  const riskIcon = document.getElementById('risk-icon');
  const icons = {
    low: '🟢',
    medium: '🟡',
    high: '🔴'
  };
  riskIcon.textContent = icons[scores.riskLevel];

  const riskLabel = document.getElementById('risk-label');
  riskLabel.textContent = getRiskLabel(scores.riskLevel);

  // 渲染建议
  renderRecommendations(scores.riskLevel);

  // 渲染图表
  renderDimensionChart(scores);
}

/**
 * 渲染个性化建议
 * @param {string} riskLevel - 风险等级
 */
function renderRecommendations(riskLevel) {
  const recommendations = questionsData.recommendations[riskLevel];
  const container = document.getElementById('recommendation-list');

  container.innerHTML = '';

  recommendations.forEach(text => {
    const item = document.createElement('div');
    item.className = 'recommendation-item';
    item.textContent = text;
    container.appendChild(item);
  });
}

/**
 * 渲染维度分析图表
 * @param {Object} scores - 分数对象
 */
function renderDimensionChart(scores) {
  const canvas = document.getElementById('dimension-chart');
  const ctx = canvas.getContext('2d');

  // 如果已有图表，先销毁
  if (dimensionChart) {
    dimensionChart.destroy();
  }

  // 检查 Chart.js 是否加载
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js not loaded, using fallback');
    renderFallbackChart(scores);
    return;
  }

  // 创建雷达图
  dimensionChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['注意力缺陷', '多动/冲动'],
      datasets: [{
        label: '得分',
        data: [scores.attention, scores.hyperactivity],
        backgroundColor: 'rgba(107, 115, 176, 0.2)',
        borderColor: 'rgba(107, 115, 176, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(107, 115, 176, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(107, 115, 176, 1)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          beginAtZero: true,
          max: 36,
          ticks: {
            stepSize: 6,
            font: {
              size: 12
            }
          },
          pointLabels: {
            font: {
              size: 14
            }
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

/**
 * 降级渲染文字版图表（Chart.js 未加载时）
 * @param {Object} scores - 分数对象
 */
function renderFallbackChart(scores) {
  const canvas = document.getElementById('dimension-chart');
  const parent = canvas.parentElement;

  // 替换 canvas 为文字版
  const fallbackHTML = `
    <div style="padding: 20px; background: var(--background); border-radius: 8px;">
      <div style="margin-bottom: 16px;">
        <strong>注意力缺陷：</strong> ${scores.attention} / 36
        <div style="height: 8px; background: var(--background); border-radius: 4px; margin-top: 8px;">
          <div style="width: ${(scores.attention / 36) * 100}%; height: 100%; background: var(--primary-start); border-radius: 4px;"></div>
        </div>
      </div>
      <div>
        <strong>多动/冲动：</strong> ${scores.hyperactivity} / 36
        <div style="height: 8px; background: var(--background); border-radius: 4px; margin-top: 8px;">
          <div style="width: ${(scores.hyperactivity / 36) * 100}%; height: 100%; background: var(--primary-end); border-radius: 4px;"></div>
        </div>
      </div>
    </div>
  `;

  canvas.style.display = 'none';
  const fallbackDiv = document.createElement('div');
  fallbackDiv.id = 'fallback-chart';
  fallbackDiv.innerHTML = fallbackHTML;
  parent.appendChild(fallbackDiv);
}

/**
 * 重新开始测试
 */
function restartTest() {
  // 清除存储
  clearStorage();

  // 重置状态
  stateManager.reset();

  // 显示欢迎页
  showPage('welcome');
}

// 导出函数（全局可用）
window.renderResults = renderResults;
window.renderRecommendations = renderRecommendations;
window.renderDimensionChart = renderDimensionChart;
window.restartTest = restartTest;
```

- [ ] **Step 2: 提交更改**

```bash
git add js/results.js
git commit -m "feat: add results rendering logic with Chart.js radar chart"
```

---

## Task 15: 创建资源页内容

**Files:**
- Modify: `index.html` (resources-page section)

- [ ] **Step 1: 添加资源页 HTML 内容**

在 `index.html` 的 `<!-- 资源页 -->` 部分替换为：

```html
<!-- 资源页 -->
<section id="resources-page" class="page">
  <div class="container">
    <div class="card">
      <!-- 标题 -->
      <h1>ADHD 相关资源</h1>
      <p style="color: var(--text-light); margin-bottom: 32px;">
        了解更多 ADHD 知识，寻求专业帮助
      </p>

      <!-- 科普资源 -->
      <div class="resource-section">
        <h3>📚 科普文章</h3>
        <div class="resource-links">
          <a href="https://www.additudemag.com/" target="_blank" class="resource-link">
            ADDitude Magazine（英文）
          </a>
          <a href="https://chadd.org/" target="_blank" class="resource-link">
            CHADD - ADHD 组织（英文）
          </a>
          <a href="https://www.who.int/" target="_blank" class="resource-link">
            世界卫生组织 WHO
          </a>
        </div>
      </div>

      <!-- 专业帮助 -->
      <div class="resource-section">
        <h3>🏥 专业帮助</h3>
        <div class="resource-links">
          <a href="#" class="resource-link" onclick="alert('请搜索当地医院精神科或心理科')">
            医院精神科/心理科
          </a>
          <a href="#" class="resource-link" onclick="alert('请搜索当地心理咨询机构')">
            心理咨询机构
          </a>
        </div>
      </div>

      <!-- 提示 -->
      <div class="disclaimer" style="margin-top: 32px;">
        💡 建议先记录自己的症状表现，就医时与医生详细沟通
      </div>

      <!-- 操作按钮 -->
      <div class="btn-group">
        <button class="btn btn-secondary" onclick="showPage('results')">
          返回结果
        </button>
        <button class="btn btn-primary" onclick="restartTest()">
          重新测试
        </button>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: 添加资源页样式**

在 `css/components.css` 文件末尾添加：

```css
/* 资源页样式 */
.resource-section {
  margin-bottom: 24px;
}

.resource-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.resource-link {
  padding: 12px 16px;
  background: var(--background);
  border-radius: 8px;
  display: block;
}

.resource-link:hover {
  background: rgba(107, 115, 176, 0.1);
  text-decoration: none;
}
```

- [ ] **Step 3: 提交更改**

```bash
git add index.html css/components.css
git commit -m "feat: add resources page with educational links and help resources"
```

---

## Task 16: 创建应用入口和初始化逻辑

**Files:**
- Create: `js/app.js`

- [ ] **Step 1: 编写应用入口模块**

```javascript
// js/app.js - 应用入口，初始化和路由

/**
 * 应用初始化
 */
async function initApp() {
  console.log('ADHD Screener App initializing...');

  // 加载问卷数据
  await loadQuestionsData();

  // 检查 localStorage
  if (isStorageAvailable()) {
    // 检查是否有未完成的测试
    if (hasUnfinishedTest()) {
      const shouldContinue = confirm('检测到未完成的测试，是否继续？');
      if (shouldContinue) {
        restoreProgress();
      } else {
        clearStorage();
      }
    }
  } else {
    alert('您的浏览器不支持本地存储，结果将无法保存');
  }

  // 订阅状态变化
  stateManager.subscribe(handleStateChange);

  console.log('App initialized successfully');
}

/**
 * 恢复未完成的测试进度
 */
function restoreProgress() {
  const stored = loadFromStorage();
  if (stored && stored.answers) {
    stateManager.setState({
      currentStep: 'questionnaire',
      currentQuestion: stored.currentQuestion || 0,
      answers: stored.answers,
      startTime: stored.startTime || Date.now()
    });

    showPage('questionnaire');
    renderQuestion(stored.currentQuestion || 0);
  }
}

/**
 * 处理状态变化
 * @param {Object} state - 新状态
 */
function handleStateChange(state) {
  console.log('State changed:', state);
  // 可以在这里添加额外的状态变化处理逻辑
}

/**
 * 页面加载完成后初始化
 */
document.addEventListener('DOMContentLoaded', initApp);

// 导出函数（全局可用）
window.initApp = initApp;
window.restoreProgress = restoreProgress;
```

- [ ] **Step 2: 提交更改**

```bash
git add js/app.js
git commit -m "feat: add app initialization with localStorage restore"
```

---

## Task 17: 添加风险等级颜色样式

**Files:**
- Modify: `css/style.css`

- [ ] **Step 1: 添加风险等级颜色类**

在 `css/style.css` 文件末尾添加：

```css
/* 风险等级颜色类 */
.risk-low {
  color: var(--success);
}

.risk-medium {
  color: var(--warning);
}

.risk-high {
  color: var(--danger);
}
```

- [ ] **Step 2: 提交更改**

```bash
git add css/style.css
git commit -m "feat: add risk level color classes"
```

---

## Task 18: 创建 README 文档

**Files:**
- Create: `README.md`

- [ ] **Step 1: 编写 README 文档**

```markdown
# ADHD 自我筛查应用

一个基于 WHO ASRS-v1.1 量表的 ADHD 自我筛查 Web 应用。

## 功能特点

- ✅ 基于国际标准量表 ASRS-v1.1
- ✅ 18 题完整筛查，包含通俗中文解释
- ✅ 完全隐私，所有计算在浏览器本地完成
- ✅ 可视化结果展示（雷达图）
- ✅ 个性化建议
- ✅ 响应式设计，支持手机、平板、桌面

## 使用方法

1. 打开 `index.html` 或访问部署后的网址
2. 点击"开始筛查"
3. 完成 18 题问卷（约 5 分钟）
4. 查看结果和建议

## 技术栈

- 纯 HTML + CSS + JavaScript（无需构建工具）
- Chart.js（图表可视化，CDN 引入）
- localStorage（本地存储）

## 文件结构

```
adhd-screener/
├── index.html              # 主入口
├── css/
│   ├── style.css           # 全局样式
│   ├── components.css      # 组件样式
│   └── responsive.css      # 响应式样式
├── js/
│   ├── state-manager.js    # 状态管理
│   ├── scoring.js          # 评分计算
│   ├── questionnaire.js    # 问卷逻辑
│   ├── results.js          # 结果渲染
│   ├── storage.js          # localStorage
│   └── app.js              # 应用入口
├── data/
│   └ questions.json        # ASRS 问卷数据
└── README.md               # 说明文档
```

## 部署

### GitHub Pages

1. 创建 GitHub 仓库
2. 推送代码
3. 在仓库 Settings → Pages 中启用
4. 选择 main 分支，根目录
5. 等待部署完成

### 本地测试

直接在浏览器中打开 `index.html` 文件即可。

## 免责声明

本应用提供的筛查结果仅供参考，不能替代专业医学诊断。如有心理健康疑虑，请咨询专业医生或心理健康专家。

## 许可证

MIT License

## 参考

- WHO ASRS-v1.1 量表: https://www.who.int/
```

- [ ] **Step 2: 提交更改**

```bash
git add README.md
git commit -m "docs: add README with usage instructions and disclaimer"
```

---

## Task 19: 本地测试验证

**Files:**
- None (manual testing)

- [ ] **Step 1: 在浏览器中打开应用**

```bash
# 在浏览器中打开 index.html
open index.html  # macOS
# 或使用 xdg-open index.html  # Linux
# 或手动打开文件
```

- [ ] **Step 2: 验证欢迎页**

检查：
- ✓ 标题显示正确
- ✓ 大脑图标显示
- ✓ 特点列表显示
- ✓ 开始按钮可点击
- ✓ 免责声明显示

- [ ] **Step 3: 验证问卷页**

点击"开始筛查"后检查：
- ✓ 进度条显示
- ✓ 问题内容显示
- ✓ 选项可点击
- ✓ 点击选项后自动进入下一题
- ✓ 提示按钮可展开
- ✓ 上一题按钮可返回
- ✓ 跳过按钮可用

- [ ] **Step 4: 完成完整问卷**

完成 18 题后检查：
- ✓ 自动进入结果页
- ✓ 分数显示正确
- ✓ 风险等级显示
- ✓ 雷达图显示
- ✓ 建议列表显示

- [ ] **Step 5: 验证结果页功能**

检查：
- ✓ "查看教育资源"按钮跳转到资源页
- ✓ "重新测试"按钮返回欢迎页
- ✓ localStorage 数据清除

- [ ] **Step 6: 验证响应式设计**

使用浏览器开发者工具检查：
- ✓ 手机尺寸（375px）布局正确
- ✓ 平板尺寸（768px）布局正确
- ✓ 桌面尺寸（1024px）布局正确

---

## Task 20: 最终提交和清理

**Files:**
- None (git operations)

- [ ] **Step 1: 查看最终状态**

```bash
git status
git log --oneline -10
```

- [ ] **Step 2: 确认所有文件已提交**

```bash
ls -la
ls -la css/
ls -la js/
ls -la data/
```

- [ ] **Step 3: 创建最终提交标签**

```bash
git tag v1.0.0
```

---

## Spec 自检清单

完成所有任务后，检查以下内容：

1. **Spec 覆盖性检查：**
   - ✓ 欢迎页：Task 10
   - ✓ 问卷页：Task 11, 12
   - ✓ 评分计算：Task 8
   - ✓ 结果页：Task 13, 14
   - ✓ 资源页：Task 15
   - ✓ 状态管理：Task 6
   - ✓ localStorage：Task 9
   - ✓ 响应式设计：Task 5
   - ✓ 错误处理：Task 9, 14（Chart.js 降级）

2. **占位符检查：**
   - ✓ 无 "TBD" 或 "TODO"
   - ✓ 所有代码完整
   - ✓ 所有步骤有具体内容

3. **类型一致性检查：**
   - ✓ 函数名称一致
   - ✓ 变量名称一致
   - ✓ CSS 类名一致

---

**计划完成日期：** 2026-03-27
**总任务数：** 20 个
**预计完成时间：** 2-3 小时