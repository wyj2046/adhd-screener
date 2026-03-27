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