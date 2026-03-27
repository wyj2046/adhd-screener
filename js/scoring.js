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