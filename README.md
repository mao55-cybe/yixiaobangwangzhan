# 艺小帮网站

山东艺猫汽车技术服务有限公司 · 艺小帮产品介绍网站。

## 线上访问

GitHub Pages：

https://mao55-cybe.github.io/yixiaobangwangzhan/

## 本地预览

```powershell
npm install
npm run dev
```

浏览器打开 Vite 输出的本地地址。

## 生产构建

```powershell
npm run build
```

构建结果位于 `dist/index.html`。项目使用 `vite-plugin-singlefile` 将脚本、样式与品牌图标内联，可直接双击打开。GitHub Pages 使用的发布文件位于 `docs/index.html`，每次更新网站后需将最新构建结果同步到该位置。

## 仓库隔离

- 本仓库只保存艺小帮介绍网站源码、构建配置和 GitHub Pages 静态成品。
- 不包含 APK、AAB、销售数据、客户资料、数据库、接口密钥、环境变量或原有 CRM 仓库的 Git 历史。
- `.gitignore` 已额外屏蔽 APK、数据库、环境变量及数据目录，避免后续误提交。

## 页面内容

- 首屏：艺小帮品牌定位与工作台界面示意
- 产品能力：AI 智能辅助、客资全周期、店长协同、工单与绩效、经营复盘
- 场景闭环：从客资汇入到验收复盘
- 移动工作台：Android 应用中的现场识别、今日待办与施工留痕
- 企业信息：山东艺猫汽车技术服务有限公司工商登记信息

## 事实口径

- 企业工商信息依据《山东艺猫汽车技术服务有限公司营业执照（副本）》及现有公司简介，登记事项如有变更，以市场监督管理部门最新登记信息为准。
- 产品功能依据现有的 `yixiaobang-v2.2.7.apk`、对应 Android 应用源码与现有产品资料整理。
- 页面中的客户名称、时间、工单、指标和图表均为界面示意，不代表真实业务数据。
- 艺小帮为门店内部授权工具，实际功能、版本和可见数据范围以账号授权为准。

## 技术栈

- React 19
- TypeScript
- Vite
- Tailwind CSS 3.4.1
- Lucide Icons
