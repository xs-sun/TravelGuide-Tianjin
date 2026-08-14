# 部署到 Cloudflare Pages

本站点为纯静态文件，无需构建步骤（no build step）。

## 文件结构
```
index.html              首页（入口）
assets/css/styles.css   样式
assets/js/main.js        轻量交互
```

## 方式一：直接上传文件夹（最简单）
1. 登录 Cloudflare 控制台 → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**。
2. 将本目录（含 `index.html` 与 `assets/`）压缩上传，或拖拽整个文件夹。
3. 构建命令留空，输出目录留空（已是静态产物）。
4. 部署完成后获得 `*.pages.dev` 域名，可在 **Custom domains** 绑定自己的域名。

## 方式二：连接 Git 仓库（推荐，可自动更新）
1. 将本目录推送到 GitHub / GitLab 仓库。
2. Pages 中 **Create** → 选择仓库 → 框架预设选 **None**。
3. 构建命令：`（留空）`，构建输出目录：`（留空，根目录即入口）`。
4. 每次 push 自动重新部署。

## 说明
- 字体通过 Google Fonts（Noto Serif SC / Noto Sans SC）加载，访问者需联网；离线时自动回退到系统宋体 / 黑体，不影响阅读。
- 站内图片均为内联 SVG，无外部图片依赖，加载稳定。
- 如希望彻底离线（不连 Google Fonts），可把 `<link>` 字体引用删掉，改用系统字体栈（已配置 fallback）。
