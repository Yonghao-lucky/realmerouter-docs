# RealmeRouter Docs

RealmeRouter Docs 是 RealmeRouter 的前端文档站，包含充值订阅、令牌创建、客户端接入、API、SDK、调用示例和 AI 使用指南。

项目是纯前端静态站：Zerbur 从 GitHub 拉取源码后执行构建命令生成 `dist/`，再通过 `npm run start` 用 Vite preview 在 `0.0.0.0:8000` 提供访问。

## 当前版本与技术栈

| 项目 | 信息 |
| --- | --- |
| 项目名 | `realmerouter-docs` |
| 当前版本 | `0.0.0` |
| 包管理器 | npm |
| 锁文件 | `package-lock.json` |
| Node.js | 建议 `>= 20` |
| React | `19.2.6` |
| Vite | `8.0.12` |
| TypeScript | `~6.0.2` |
| 构建产物 | `dist/` |
| 生产端口 | `8000` |

## 目录结构

```text
.
├── content/                 # Markdown 文档内容
│   ├── guides/              # 新手、充值、令牌等教程
│   ├── apps/                # 客户端接入教程
│   ├── api/                 # API 接入说明
│   ├── sdk/                 # SDK 示例
│   ├── examples/            # 请求示例
│   ├── ai-guides/           # AI 使用指南
│   └── pages/               # FAQ 等独立页面
├── public/
│   ├── assets/              # 文档图片资源
│   └── favicon.svg          # 浏览器图标
├── src/
│   ├── components/          # 页面组件
│   ├── data/                # 站点配置、文档导航数据
│   ├── pages/               # 页面入口
│   └── index.css            # 全局样式与主题
├── dist/                    # 构建后产物，不需要手动提交
├── package.json
└── vite.config.ts
```

## 本地开发

安装依赖：

```bash
npm install
```

启动开发服务：

```bash
npm run dev
```

默认会启动 Vite 开发服务器，终端会显示本地访问地址。

## 本地检查

上线前至少执行：

```bash
npm run lint
npm run build
```

本地预览生产构建：

```bash
npm run start
```

然后访问：

```text
http://127.0.0.1:8000/
http://127.0.0.1:8000/apps/cc-switch
http://127.0.0.1:8000/faq
```

`npm run start` 会读取已经构建好的 `dist/`，并监听 `0.0.0.0:8000`。如果没有先执行 `npm run build`，生产预览可能无法正常启动。

## Zerbur 部署配置

Zerbur 从 GitHub 拉取此仓库源码后，按下面配置部署：

| 配置项 | 值 |
| --- | --- |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Start Command | `npm run start` |
| Port | `8000` |

部署逻辑：

1. Zerbur 拉取 GitHub 源码。
2. Zerbur 执行 `npm ci` 安装依赖。
3. Zerbur 执行 `npm run build` 生成 `dist/`。
4. Zerbur 执行 `npm run start`。
5. 服务监听 `0.0.0.0:8000`。
6. 域名后续在 Zerbur 平台自行绑定，不需要写入代码。

不要手动上传 `dist/` 作为主要部署方式，也不要把 `dist/` 当成源码维护。`dist/` 是每次构建自动生成的产物。

## 内容维护

### 修改文档

文档正文都在 `content/**/*.md`。

常见路径：

```text
content/guides/subscription.md
content/guides/token.md
content/apps/cc-switch.md
content/apps/cherry-studio.md
content/apps/trae-cn.md
content/pages/faq.md
```

修改文案后重新执行：

```bash
npm run lint
npm run build
```

### 修改图片

本地图片都放在：

```text
public/assets/
```

Markdown 中使用 `/assets/...` 引用图片，例如：

```md
![订阅套餐页面](/assets/purchase/subscription-page.png)
```

如果只替换图片内容，并保持文件名不变，不需要改 Markdown。

如果修改文件名，需要同步修改对应 Markdown 中的图片路径。

### 修改站点配置

站点名称、描述、控制台地址、充值地址、客服地址在：

```text
src/data/site.ts
```

浏览器图标在：

```text
public/favicon.svg
```

顶部品牌标识在：

```text
src/components/Topbar.tsx
```

## 上线前检查清单

每次部署前检查：

- `npm run lint` 通过。
- `npm run build` 通过。
- 首页 `/` 正常打开。
- `/apps/cc-switch` 深层路由刷新不 404。
- `/faq` 正常打开。
- 文档图片正常显示。
- 搜索框可以搜索到文档。
- 主题切换包含 `日间`、`暗夜`、`Neo`，并且切换正常。
- 移动端宽度下没有明显横向溢出。
- `src/data/site.ts` 中的外部链接是正式可访问地址。
- `public/favicon.svg` 已替换为正式图标，或确认继续使用当前占位图标。

## 常见故障排查

### Zerbur 显示构建失败

先看 Build Log，重点检查：

```bash
npm ci
npm run build
```

如果 `npm ci` 失败，通常是 `package-lock.json` 与 `package.json` 不一致。解决方式是在本地执行：

```bash
npm install
```

确认 `package-lock.json` 更新后再提交。

### 服务启动后无法访问

确认 Zerbur 配置的端口是：

```text
8000
```

确认 Start Command 是：

```bash
npm run start
```

确认 `package.json` 中存在：

```json
"start": "vite preview --host 0.0.0.0 --port 8000"
```

### 首页能打开，刷新深层页面 404

本项目使用 React Router 前端路由。生产服务需要把未知路径回落到 `index.html`。

使用 `vite preview` 启动时通常会自动处理该场景。如果 Zerbur 改成裸静态目录托管，需要确认平台支持 SPA fallback。

需要验证的路径：

```text
/apps/cc-switch
/api/openai-compatible
/faq
```

### 图片 404

检查 Markdown 中的图片路径是否以 `/assets/` 开头，例如：

```md
![示例](/assets/token/step1.png)
```

对应文件必须存在于：

```text
public/assets/token/step1.png
```

### 修改内容后线上没变化

确认已经重新部署最新 GitHub commit。

如果只换了图片但文件名不变，浏览器或平台缓存可能还在。可以尝试：

- 强制刷新浏览器。
- 改图片文件名并同步修改 Markdown 引用。
- 等待平台缓存刷新。

### 不要在生产环境使用开发服务

不要把下面命令作为线上启动命令：

```bash
npm run dev
```

线上必须使用：

```bash
npm run start
```

## 给 AI 执行时的约束

如果让 AI 继续维护本项目，请遵守：

- 不要删除 `content/` 中的文档，除非明确要求。
- 不要提交 `dist/` 作为主要源码。
- 不要把生产端口改成其他端口，除非明确要求。
- 不要把部署方式改成 GitHub Actions、Nginx 或 Docker，除非明确要求。
- 修改文档优先编辑 Markdown。
- 修改图片优先替换 `public/assets/` 下对应文件。
- 每次改完至少执行 `npm run lint` 和 `npm run build`。
