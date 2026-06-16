# RealmeRouter Docs

RealmeRouter Docs 是 RealmeRouter 的前端文档站，包含充值订阅、令牌创建、客户端接入、API、SDK、调用示例和 AI 使用指南。

项目是纯前端静态站。正式部署推荐走 Docker：构建阶段用 Node.js 生成 `dist/`，运行阶段用 Nginx 在 `0.0.0.0:8000` 提供静态访问。Zerbur 从 GitHub 拉取代码后，只需要识别仓库里的 `Dockerfile` 自动构建和运行。

## 当前版本与技术栈

| 项目 | 信息 |
| --- | --- |
| 项目名 | `realmerouter-docs` |
| 当前版本 | `0.0.0` |
| 包管理器 | npm |
| 锁文件 | `package-lock.json` |
| 构建阶段 Node.js | `node:20-alpine` |
| 运行阶段服务 | `nginx:1.27-alpine` |
| React | `19.2.6` |
| Vite | `8.0.12` |
| TypeScript | `~6.0.2` |
| 构建产物 | `dist/` |
| 容器端口 | `8000` |

## 部署方式

正式部署使用 Docker，不需要手动填写 npm install/build/start 命令。

### Zeabur Docker Images 页面

如果使用 Zeabur 的 `Add Service` -> `Docker Images` -> `自定义 Prebuilt` 页面，填写：

| 配置项 | 值 |
| --- | --- |
| Image | `ghcr.io/yonghao-lucky/realmerouter-docs:latest` |
| 用户名 | 公开镜像留空；私有镜像填写 `Yonghao-lucky` |
| 密码 | 公开镜像留空；私有镜像填写拥有 `read:packages` 权限的 GitHub token |
| Environment Variable | 不需要填写 |
| Port Name | `web` |
| Port | `8000` |
| Port Type | `HTTP` |
| Volumes | 不需要填写 |
| Start Command | 留空 |

也可以使用固定版本镜像：

```text
ghcr.io/yonghao-lucky/realmerouter-docs:02fa602
```

`latest` 会跟随最新推送更新；固定版本 tag 更适合回滚。

GHCR 新推送的包默认可能是 private。如果想让 Zeabur 不填用户名和密码，需要在 GitHub 包设置里把 `realmerouter-docs` container package 改为 Public。

### GitHub 源码部署

Zerbur 自动流程：

1. 从 GitHub 拉取源码。
2. 发现仓库根目录的 `Dockerfile`。
3. 使用 `node:20-alpine` 安装依赖并执行 `npm run build`。
4. 将生成的 `dist/` 复制到 Nginx 镜像。
5. 使用 Nginx 启动容器。
6. 容器监听 `8000` 端口。

Dockerfile 已经固定：

```text
EXPOSE 8000
```

如果 Zerbur 需要识别端口，请选择或暴露：

```text
8000
```

域名后续在 Zerbur 平台自行绑定，不需要写入代码。

## Docker 与 npm start 的区别

### 之前的方式

之前的 `npm run start` 使用：

```bash
vite preview --host 0.0.0.0 --port 8000
```

这种方式适合本地预览，也能临时部署，但线上会保留 Node.js 运行进程。

### Docker 方式

Docker 方式是多阶段构建：

- 构建阶段：Node.js 安装依赖并生成 `dist/`。
- 运行阶段：Nginx 只服务静态文件。
- 最终线上容器不运行 Vite dev server，也不需要 `node_modules`。

### 性能影响

不会变慢。对于这个静态文档站，Docker + Nginx 通常更稳：

- 静态文件由 Nginx 直接返回，资源占用更低。
- 容器启动更明确，只监听 `8000`。
- 深层路由通过 Nginx `try_files` 回落到 `index.html`。
- `/assets/` 使用长期缓存，图片、CSS、JS 访问更快。

## 目录结构

```text
.
├── Dockerfile               # Docker 多阶段构建入口
├── nginx.conf               # Nginx 8000 端口与 SPA fallback 配置
├── .dockerignore            # Docker 构建忽略规则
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

本地开发服务只用于开发，不作为正式部署方式。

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

## 本地 Docker 验证

构建镜像：

```bash
docker build -t realmerouter-docs .
```

启动容器：

```bash
docker run --rm -p 8000:8000 realmerouter-docs
```

验证地址：

```text
http://127.0.0.1:8000/
http://127.0.0.1:8000/apps/cc-switch
http://127.0.0.1:8000/faq
http://127.0.0.1:8000/health
```

停止容器：在运行容器的终端按 `Ctrl+C`。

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
- `docker build -t realmerouter-docs .` 通过。
- Docker 容器监听 `8000`。
- 首页 `/` 正常打开。
- `/apps/cc-switch` 深层路由刷新不 404。
- `/faq` 正常打开。
- `/health` 返回 `ok`。
- 文档图片正常显示。
- 搜索框可以搜索到文档。
- 主题切换包含 `日间`、`暗夜`、`Neo`，并且切换正常。
- 移动端宽度下没有明显横向溢出。
- `src/data/site.ts` 中的外部链接是正式可访问地址。
- `public/favicon.svg` 已替换为正式图标，或确认继续使用当前占位图标。

## 常见故障排查

### Zerbur 没有按 Docker 构建

确认仓库根目录存在：

```text
Dockerfile
```

如果平台有运行方式选择，选择 Docker 或 Dockerfile 部署。

如果使用的是 Zeabur `Docker Images` 页面，不需要它读取仓库里的 Dockerfile，而是直接填写：

```text
ghcr.io/yonghao-lucky/realmerouter-docs:latest
```

### 服务启动后无法访问

确认平台暴露端口是：

```text
8000
```

确认 Dockerfile 中存在：

```dockerfile
EXPOSE 8000
```

确认 `nginx.conf` 中存在：

```nginx
listen 8000;
```

### 首页能打开，刷新深层页面 404

本项目使用 React Router 前端路由。Nginx 已配置：

```nginx
try_files $uri $uri/ /index.html;
```

如果深层路由仍然 404，检查 Zerbur 是否真的运行了本仓库的 Dockerfile，而不是改成了裸静态目录托管。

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

### 不要提交构建产物

不要把下面目录作为源码提交：

```text
dist/
node_modules/
```

`dist/` 会在 Docker build 阶段自动生成。

## 给 AI 执行时的约束

如果让 AI 继续维护本项目，请遵守：

- 不要删除 `content/` 中的文档，除非明确要求。
- 不要提交 `dist/` 或 `node_modules/`。
- 不要把容器端口改成其他端口，除非明确要求。
- 不要移除 Dockerfile、nginx.conf 或 .dockerignore。
- 不要把部署方式改成 GitHub Actions、Nginx 服务器手动部署或裸 npm start，除非明确要求。
- 修改文档优先编辑 Markdown。
- 修改图片优先替换 `public/assets/` 下对应文件。
- 每次改完至少执行 `npm run lint`、`npm run build` 和 `docker build -t realmerouter-docs .`。
