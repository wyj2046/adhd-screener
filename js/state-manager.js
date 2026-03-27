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