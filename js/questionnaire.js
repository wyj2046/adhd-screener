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