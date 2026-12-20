# 全球运营指挥中心

这是一个面向 1920×1080 墙面屏幕的 React + TypeScript + Vite 指挥中心。项目包含三栏运营仪表盘、ECharts 图表、延迟加载的 three.js 3D 地球、区域→城市→门店三级下钻、自动巡览、告警滚动和深浅主题。

## 运行

需要 Node.js 18 或更高版本。

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

业务模拟数据全部集中在 `src/data.ts`。项目没有 CDN 资源引用，ECharts 和 three.js 都由 npm 依赖打包。地球会在 KPI 与图表完成首屏绘制后异步初始化，页面隐藏时停止地球动画。
