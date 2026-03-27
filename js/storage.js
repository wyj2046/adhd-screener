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