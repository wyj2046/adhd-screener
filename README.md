# ADHD 自我筛查应用

一个基于 WHO ASRS-v1.1 量表的 ADHD 自我筛查 Web 应用。

## 功能特点

- 基于国际标准量表 ASRS-v1.1
- 18 题完整筛查，包含通俗中文解释
- 完全隐私，所有计算在浏览器本地完成
- 可视化结果展示（雷达图）
- 个性化建议
- 响应式设计，支持手机、平板、桌面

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
│   └── questions.json      # ASRS 问卷数据
└── README.md               # 说明文档
```

## 部署

### GitHub Pages

1. 创建 GitHub 仓库
2. 推送代码
3. 在仓库 Settings -> Pages 中启用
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