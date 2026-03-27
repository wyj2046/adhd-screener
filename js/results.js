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