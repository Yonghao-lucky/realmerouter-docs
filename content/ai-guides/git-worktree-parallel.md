> 你有没有遇到过这种情况：Codex 正在改 A 功能，突然来了个紧急 bug 要修，但切分支会打断它，stash 又怕丢东西？
> 
> 这篇教程解决的就是这个问题：**让多个 Codex 任务同时跑，互不干扰。**

## 一句话概括

**Git Worktree 隔离现场，Codex 并行干活，Squash 整理提交。**

三个工具各管一件事：

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20720%20200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20Worktree%20--%3E%0A%20%20%3Crect%20x%3D%2220%22%20y%3D%2250%22%20width%3D%22200%22%20height%3D%22120%22%20rx%3D%2214%22%20fill%3D%22%23EFF6FF%22%20stroke%3D%22%233B82F6%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22120%22%20y%3D%2290%22%20text-anchor%3D%22middle%22%20font-weight%3D%22bold%22%20font-size%3D%2216%22%20fill%3D%22%231E40AF%22%3EGit%20Worktree%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22120%22%20y%3D%22118%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22%23374151%22%3E%E9%9A%94%E7%A6%BB%E5%A4%9A%E4%B8%AA%E5%B7%A5%E4%BD%9C%E7%9B%AE%E5%BD%95%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22120%22%20y%3D%22140%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%90%8C%E4%B8%80%E4%BB%93%E5%BA%93%EF%BC%8C%E4%B8%8D%E5%90%8C%E5%88%86%E6%94%AF%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22120%22%20y%3D%22158%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%90%84%E8%87%AA%E7%8B%AC%E7%AB%8B%E7%9A%84%E6%96%87%E4%BB%B6%E7%8E%B0%E5%9C%BA%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Arrow%20--%3E%0A%20%20%3Cpath%20d%3D%22M235%20110%20L265%20110%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20marker-end%3D%22url(%23arr)%22%2F%3E%0A%0A%20%20%3C!--%20Codex%20--%3E%0A%20%20%3Crect%20x%3D%22280%22%20y%3D%2250%22%20width%3D%22180%22%20height%3D%22120%22%20rx%3D%2214%22%20fill%3D%22%23ECFDF5%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22370%22%20y%3D%2290%22%20text-anchor%3D%22middle%22%20font-weight%3D%22bold%22%20font-size%3D%2216%22%20fill%3D%22%23065F46%22%3ECodex%20%E5%B9%B6%E8%A1%8C%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22370%22%20y%3D%22118%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22%23374151%22%3E%E5%A4%9A%E4%B8%AA%E4%BB%BB%E5%8A%A1%E5%90%8C%E6%97%B6%E5%BC%80%E5%B7%A5%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22370%22%20y%3D%22140%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E7%BB%88%E7%AB%AF%20A%20%E2%86%92%20%E4%BB%BB%E5%8A%A1%201%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22370%22%20y%3D%22158%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E7%BB%88%E7%AB%AF%20B%20%E2%86%92%20%E4%BB%BB%E5%8A%A1%202%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Arrow%20--%3E%0A%20%20%3Cpath%20d%3D%22M475%20110%20L505%20110%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20marker-end%3D%22url(%23arr)%22%2F%3E%0A%0A%20%20%3C!--%20Squash%20--%3E%0A%20%20%3Crect%20x%3D%22520%22%20y%3D%2250%22%20width%3D%22180%22%20height%3D%22120%22%20rx%3D%2214%22%20fill%3D%22%23FFF7ED%22%20stroke%3D%22%23F59E0B%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22610%22%20y%3D%2290%22%20text-anchor%3D%22middle%22%20font-weight%3D%22bold%22%20font-size%3D%2216%22%20fill%3D%22%2392400E%22%3ESquash%20%E5%90%88%E5%B9%B6%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22610%22%20y%3D%22118%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22%23374151%22%3E%E5%8E%8B%E6%88%90%E5%B9%B2%E5%87%80%E7%9A%84%E4%B8%80%E6%9D%A1%E6%8F%90%E4%BA%A4%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22610%22%20y%3D%22140%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%8E%86%E5%8F%B2%E6%B8%85%E7%88%BD%E5%8F%AF%E8%AF%BB%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22610%22%20y%3D%22158%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3EPR%20%E4%B8%80%E7%9B%AE%E4%BA%86%E7%84%B6%3C%2Ftext%3E%0A%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3Cmarker%20id%3D%22arr%22%20viewBox%3D%220%200%2010%2010%22%20refX%3D%229%22%20refY%3D%225%22%20markerWidth%3D%226%22%20markerHeight%3D%226%22%20orient%3D%22auto-start-reverse%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M%200%200%20L%2010%205%20L%200%2010%20z%22%20fill%3D%22%239CA3AF%22%2F%3E%0A%20%20%20%20%3C%2Fmarker%3E%0A%20%20%3C%2Fdefs%3E%0A%3C%2Fsvg%3E%0A)

## 核心原理

### Git Worktree：不是复制，是开窗

很多人第一次听到 worktree 会觉得是"复制一份项目"。其实不是。

**Worktree 的本质是：让同一个 Git 仓库同时拥有多个独立的工作目录。**

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20600%20340%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20Shared%20.git%20--%3E%0A%20%20%3Crect%20x%3D%22180%22%20y%3D%2210%22%20width%3D%22240%22%20height%3D%2260%22%20rx%3D%2210%22%20fill%3D%22%23FEE2E2%22%20stroke%3D%22%23EF4444%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Ctext%20x%3D%22300%22%20y%3D%2248%22%20text-anchor%3D%22middle%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23991B1B%22%3E%E5%85%B1%E4%BA%AB%E5%90%8C%E4%B8%80%E4%B8%AA%20.git%20%E4%BB%93%E5%BA%93%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Lines%20from%20.git%20to%20worktrees%20--%3E%0A%20%20%3Cline%20x1%3D%22250%22%20y1%3D%2270%22%20x2%3D%22140%22%20y2%3D%22130%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%221.5%22%20stroke-dasharray%3D%225%2C3%22%2F%3E%0A%20%20%3Cline%20x1%3D%22300%22%20y1%3D%2270%22%20x2%3D%22300%22%20y2%3D%22130%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%221.5%22%20stroke-dasharray%3D%225%2C3%22%2F%3E%0A%20%20%3Cline%20x1%3D%22350%22%20y1%3D%2270%22%20x2%3D%22460%22%20y2%3D%22130%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%221.5%22%20stroke-dasharray%3D%225%2C3%22%2F%3E%0A%0A%20%20%3C!--%20Main%20worktree%20--%3E%0A%20%20%3Crect%20x%3D%2240%22%20y%3D%22130%22%20width%3D%22200%22%20height%3D%22180%22%20rx%3D%2210%22%20fill%3D%22%23EFF6FF%22%20stroke%3D%22%233B82F6%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22140%22%20y%3D%22160%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%231E40AF%22%3E%E4%B8%BB%20worktree%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22140%22%20y%3D%22182%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3Eaurora-web%2F%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22140%22%20y%3D%22204%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%88%86%E6%94%AF%3A%20main%3C%2Ftext%3E%0A%20%20%3Crect%20x%3D%2260%22%20y%3D%22220%22%20width%3D%22160%22%20height%3D%2270%22%20rx%3D%226%22%20fill%3D%22%23DBEAFE%22%20stroke%3D%22%2393C5FD%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ctext%20x%3D%22140%22%20y%3D%22242%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%231E3A8A%22%3Esrc%2F%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22140%22%20y%3D%22258%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%231E3A8A%22%3Epackage.json%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22140%22%20y%3D%22274%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%231E3A8A%22%3Enode_modules%2F%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Worktree%20A%20--%3E%0A%20%20%3Crect%20x%3D%22210%22%20y%3D%22130%22%20width%3D%22200%22%20height%3D%22180%22%20rx%3D%2210%22%20fill%3D%22%23ECFDF5%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22310%22%20y%3D%22160%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3Eworktree%20A%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22310%22%20y%3D%22182%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3Eaurora-fix-login%2F%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22310%22%20y%3D%22204%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%88%86%E6%94%AF%3A%20fix%2Flogin-bug%3C%2Ftext%3E%0A%20%20%3Crect%20x%3D%22230%22%20y%3D%22220%22%20width%3D%22160%22%20height%3D%2270%22%20rx%3D%226%22%20fill%3D%22%23D1FAE5%22%20stroke%3D%22%236EE7B7%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ctext%20x%3D%22310%22%20y%3D%22242%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%23064E3B%22%3Esrc%2Fauth.ts%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22310%22%20y%3D%22258%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%23064E3B%22%3E%E6%94%B9%E5%8A%A8%3A%20%2B12%20-3%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22310%22%20y%3D%22274%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%23064E3B%22%3E%E4%B8%8D%E5%BD%B1%E5%93%8D%E4%B8%BB%E7%9B%AE%E5%BD%95%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Worktree%20B%20--%3E%0A%20%20%3Crect%20x%3D%22380%22%20y%3D%22130%22%20width%3D%22200%22%20height%3D%22180%22%20rx%3D%2210%22%20fill%3D%22%23FFF7ED%22%20stroke%3D%22%23F59E0B%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22160%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%2392400E%22%3Eworktree%20B%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22182%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3Eaurora-dark-mode%2F%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22204%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%88%86%E6%94%AF%3A%20feat%2Fdark-mode%3C%2Ftext%3E%0A%20%20%3Crect%20x%3D%22400%22%20y%3D%22220%22%20width%3D%22160%22%20height%3D%2270%22%20rx%3D%226%22%20fill%3D%22%23FEF3C7%22%20stroke%3D%22%23FCD34D%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22242%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%2378350F%22%3Esrc%2Ftheme.ts%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22258%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%2378350F%22%3E%E6%94%B9%E5%8A%A8%3A%20%2B45%20-8%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22274%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%2378350F%22%3E%E4%B8%8D%E5%BD%B1%E5%93%8D%E4%B8%BB%E7%9B%AE%E5%BD%95%3C%2Ftext%3E%0A%3C%2Fsvg%3E%0A)

**它隔离什么：**

-   代码文件：各目录独立，改了 A 不会出现在 B
-   当前分支：每个 worktree 挂不同分支
-   暂存区和未提交改动：完全隔离
-   node\_modules、构建产物、本地 .env

**它不自动隔离什么：**

-   端口：两个后端都用 3000 端口会撞车
-   Redis / 数据库：指向同一个实例就共享状态
-   浏览器登录态

> 一句话：worktree 隔离的是文件和 Git 状态，不隔离系统资源。跑两套服务记得换端口。

### Squash：整理提交的橡皮擦

Codex 会帮你做很多小提交——修一行、跑测试、改个配置，每次一个 commit。这在开发过程中完全正常，但合并进主分支时，你不会想要这堆碎提交。

**Squash 把一整条分支的提交压成一条**，保留最终代码，去掉中间过程。

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20600%20260%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20Before%20squash%20--%3E%0A%20%20%3Ctext%20x%3D%22140%22%20y%3D%2225%22%20text-anchor%3D%22middle%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3ESquash%20%E5%89%8D%3C%2Ftext%3E%0A%20%20%3Ccircle%20cx%3D%2260%22%20cy%3D%2270%22%20r%3D%228%22%20fill%3D%22%233B82F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%2260%22%20y%3D%2260%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3Emain%3C%2Ftext%3E%0A%20%20%3Cline%20x1%3D%2268%22%20y1%3D%2270%22%20x2%3D%22112%22%20y2%3D%2270%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22120%22%20cy%3D%2270%22%20r%3D%228%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Cline%20x1%3D%22128%22%20y1%3D%2270%22%20x2%3D%22172%22%20y2%3D%2270%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22180%22%20cy%3D%2270%22%20r%3D%228%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Cline%20x1%3D%22188%22%20y1%3D%2270%22%20x2%3D%22232%22%20y2%3D%2270%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22240%22%20cy%3D%2270%22%20r%3D%228%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Cline%20x1%3D%22248%22%20y1%3D%2270%22%20x2%3D%22252%22%20y2%3D%2270%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%2F%3E%0A%0A%20%20%3Ctext%20x%3D%22120%22%20y%3D%22100%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3Efix%20typo%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22180%22%20y%3D%22100%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3Eadd%20API%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22240%22%20y%3D%22100%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3Efix%20test%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Arrow%20--%3E%0A%20%20%3Ctext%20x%3D%22300%22%20y%3D%2275%22%20text-anchor%3D%22middle%22%20font-size%3D%2224%22%20fill%3D%22%239CA3AF%22%3E%E2%86%92%3C%2Ftext%3E%0A%0A%20%20%3C!--%20After%20squash%20--%3E%0A%20%20%3Ctext%20x%3D%22440%22%20y%3D%2225%22%20text-anchor%3D%22middle%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3ESquash%20%E5%90%8E%3C%2Ftext%3E%0A%20%20%3Ccircle%20cx%3D%22380%22%20cy%3D%2270%22%20r%3D%228%22%20fill%3D%22%233B82F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22380%22%20y%3D%2260%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3Emain%3C%2Ftext%3E%0A%20%20%3Cline%20x1%3D%22388%22%20y1%3D%2270%22%20x2%3D%22432%22%20y2%3D%2270%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22440%22%20cy%3D%2270%22%20r%3D%2210%22%20fill%3D%22%23F59E0B%22%2F%3E%0A%20%20%3Ctext%20x%3D%22440%22%20y%3D%22100%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%2392400E%22%20font-weight%3D%22bold%22%3Efeat%3A%20add%20user%20API%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22440%22%20y%3D%22114%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3E%E4%B8%80%E6%9D%A1%E5%B9%B2%E5%87%80%E7%9A%84%E6%8F%90%E4%BA%A4%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Detail%20section%20--%3E%0A%20%20%3Crect%20x%3D%2240%22%20y%3D%22140%22%20width%3D%22520%22%20height%3D%22100%22%20rx%3D%228%22%20fill%3D%22%23F9FAFB%22%20stroke%3D%22%23E5E7EB%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ctext%20x%3D%2260%22%20y%3D%22168%22%20font-size%3D%2212%22%20fill%3D%22%23374151%22%20font-weight%3D%22bold%22%3E%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A6%81%E5%9C%A8%E5%90%88%E5%B9%B6%E5%89%8D%20Squash%EF%BC%9F%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2260%22%20y%3D%22190%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E2%80%A2%20%E4%B8%BB%E5%88%86%E6%94%AF%E5%8E%86%E5%8F%B2%E5%8F%AA%E4%BF%9D%E7%95%99%E6%9C%89%E6%84%8F%E4%B9%89%E7%9A%84%E5%8A%9F%E8%83%BD%E6%8F%90%E4%BA%A4%EF%BC%8C%E4%B8%8D%E5%A4%B9%E6%9D%82%E8%B0%83%E8%AF%95%E8%BF%87%E7%A8%8B%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2260%22%20y%3D%22208%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E2%80%A2%20git%20revert%20%E6%97%B6%E5%8F%AF%E4%BB%A5%E6%95%B4%E6%9D%A1%E5%8A%9F%E8%83%BD%E4%B8%80%E6%AC%A1%E6%80%A7%E5%9B%9E%E6%BB%9A%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2260%22%20y%3D%22226%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E2%80%A2%20PR%20%E5%AE%A1%E6%9F%A5%E6%97%B6%E7%9C%8B%E5%88%B0%E7%9A%84%E6%98%AF%E4%B8%80%E6%9D%A1%E5%AE%8C%E6%95%B4%E5%8F%98%E6%9B%B4%EF%BC%8C%E8%80%8C%E4%B8%8D%E6%98%AF%2020%20%E6%9D%A1%E7%A2%8E%E7%89%87%3C%2Ftext%3E%0A%3C%2Fsvg%3E%0A)

把这张图放到实际的分支合并场景里，就是这样的：

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20720%20360%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20Title%20--%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%2225%22%20text-anchor%3D%22middle%22%20font-size%3D%2215%22%20font-weight%3D%22bold%22%20fill%3D%22%23374151%22%3E%E4%B8%A4%E6%9D%A1%E5%88%86%E6%94%AF%E5%B9%B6%E8%A1%8C%E5%BC%80%E5%8F%91%EF%BC%8C%E5%90%84%E8%87%AA%20squash%20%E5%90%88%E5%B9%B6%E5%9B%9E%20main%3C%2Ftext%3E%0A%0A%20%20%3C!--%20main%20line%20--%3E%0A%20%20%3Cline%20x1%3D%2260%22%20y1%3D%2280%22%20x2%3D%22660%22%20y2%3D%2280%22%20stroke%3D%22%233B82F6%22%20stroke-width%3D%223%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%2260%22%20cy%3D%2280%22%20r%3D%228%22%20fill%3D%22%233B82F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%2260%22%20y%3D%2270%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E5%BC%80%E5%A7%8B%3C%2Ftext%3E%0A%20%20%3Ccircle%20cx%3D%22660%22%20cy%3D%2280%22%20r%3D%2210%22%20fill%3D%22%233B82F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22660%22%20y%3D%2270%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%231E40AF%22%20font-weight%3D%22bold%22%3Emain%20(%E6%9C%80%E6%96%B0)%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Branch%20A%3A%20fix%2Fpassword-validate%20--%3E%0A%20%20%3Cline%20x1%3D%22160%22%20y1%3D%2280%22%20x2%3D%22190%22%20y2%3D%22140%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Cline%20x1%3D%22190%22%20y1%3D%22140%22%20x2%3D%22250%22%20y2%3D%22140%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22190%22%20cy%3D%22140%22%20r%3D%226%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22250%22%20cy%3D%22140%22%20r%3D%226%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Cline%20x1%3D%22250%22%20y1%3D%22140%22%20x2%3D%22310%22%20y2%3D%22140%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22310%22%20cy%3D%22140%22%20r%3D%226%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Ctext%20x%3D%22250%22%20y%3D%22170%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%23065F46%22%3Efix%2Fpassword-validate%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22250%22%20y%3D%22186%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3Efix%20typo%20%E2%86%92%20add%20API%20%E2%86%92%20fix%20test%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Squash%20merge%20arrow%20A%20--%3E%0A%20%20%3Cpath%20d%3D%22M310%20140%20Q360%20140%20360%2080%22%20stroke%3D%22%23F59E0B%22%20stroke-width%3D%222.5%22%20fill%3D%22none%22%20stroke-dasharray%3D%226%2C3%22%2F%3E%0A%20%20%3Cpolygon%20points%3D%22360%2C85%20355%2C95%20365%2C95%22%20fill%3D%22%23F59E0B%22%2F%3E%0A%20%20%3Ctext%20x%3D%22350%22%20y%3D%22125%22%20font-size%3D%2210%22%20fill%3D%22%2392400E%22%20font-weight%3D%22bold%22%3Esquash%20merge%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Squash%20commit%20on%20main%20--%3E%0A%20%20%3Ccircle%20cx%3D%22380%22%20cy%3D%2280%22%20r%3D%2210%22%20fill%3D%22%23F59E0B%22%2F%3E%0A%20%20%3Ctext%20x%3D%22380%22%20y%3D%22105%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%2392400E%22%3Efix%3A%20%E5%AF%86%E7%A0%81%E6%A0%A1%E9%AA%8C%E4%BF%AE%E5%A4%8D%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Branch%20B%3A%20feat%2Fdark-mode%20--%3E%0A%20%20%3Cline%20x1%3D%22380%22%20y1%3D%2280%22%20x2%3D%22420%22%20y2%3D%22200%22%20stroke%3D%22%238B5CF6%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Cline%20x1%3D%22420%22%20y1%3D%22200%22%20x2%3D%22480%22%20y2%3D%22200%22%20stroke%3D%22%238B5CF6%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22420%22%20cy%3D%22200%22%20r%3D%226%22%20fill%3D%22%238B5CF6%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22480%22%20cy%3D%22200%22%20r%3D%226%22%20fill%3D%22%238B5CF6%22%2F%3E%0A%20%20%3Cline%20x1%3D%22480%22%20y1%3D%22200%22%20x2%3D%22540%22%20y2%3D%22200%22%20stroke%3D%22%238B5CF6%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22540%22%20cy%3D%22200%22%20r%3D%226%22%20fill%3D%22%238B5CF6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22230%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236D28D9%22%3Efeat%2Fdark-mode%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22480%22%20y%3D%22246%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%236B7280%22%3Etheme%20CSS%20%E2%86%92%20toggle%20btn%20%E2%86%92%20localStorage%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Squash%20merge%20arrow%20B%20--%3E%0A%20%20%3Cpath%20d%3D%22M540%20200%20Q590%20200%20590%2080%22%20stroke%3D%22%23F59E0B%22%20stroke-width%3D%222.5%22%20fill%3D%22none%22%20stroke-dasharray%3D%226%2C3%22%2F%3E%0A%20%20%3Cpolygon%20points%3D%22590%2C85%20585%2C95%20595%2C95%22%20fill%3D%22%23F59E0B%22%2F%3E%0A%20%20%3Ctext%20x%3D%22575%22%20y%3D%22160%22%20font-size%3D%2210%22%20fill%3D%22%2392400E%22%20font-weight%3D%22bold%22%3Esquash%20merge%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Squash%20commit%20on%20main%20B%20--%3E%0A%20%20%3Ccircle%20cx%3D%22610%22%20cy%3D%2280%22%20r%3D%2210%22%20fill%3D%22%23F59E0B%22%2F%3E%0A%20%20%3Ctext%20x%3D%22610%22%20y%3D%22105%22%20text-anchor%3D%22middle%22%20font-size%3D%2210%22%20fill%3D%22%2392400E%22%3Efeat%3A%20%E6%B7%B1%E8%89%B2%E6%A8%A1%E5%BC%8F%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Legend%20--%3E%0A%20%20%3Crect%20x%3D%22140%22%20y%3D%22275%22%20width%3D%22440%22%20height%3D%2270%22%20rx%3D%228%22%20fill%3D%22%23F9FAFB%22%20stroke%3D%22%23E5E7EB%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22170%22%20cy%3D%22300%22%20r%3D%226%22%20fill%3D%22%233B82F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22185%22%20y%3D%22304%22%20font-size%3D%2211%22%20fill%3D%22%23374151%22%3Emain%20%E5%88%86%E6%94%AF%3C%2Ftext%3E%0A%20%20%3Ccircle%20cx%3D%22310%22%20cy%3D%22300%22%20r%3D%226%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Ctext%20x%3D%22325%22%20y%3D%22304%22%20font-size%3D%2211%22%20fill%3D%22%23374151%22%3E%E5%8A%9F%E8%83%BD%E5%88%86%E6%94%AF%20A%3C%2Ftext%3E%0A%20%20%3Ccircle%20cx%3D%22440%22%20cy%3D%22300%22%20r%3D%226%22%20fill%3D%22%238B5CF6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22455%22%20y%3D%22304%22%20font-size%3D%2211%22%20fill%3D%22%23374151%22%3E%E5%8A%9F%E8%83%BD%E5%88%86%E6%94%AF%20B%3C%2Ftext%3E%0A%20%20%3Ccircle%20cx%3D%22550%22%20cy%3D%22300%22%20r%3D%228%22%20fill%3D%22%23F59E0B%22%2F%3E%0A%20%20%3Ctext%20x%3D%22565%22%20y%3D%22304%22%20font-size%3D%2211%22%20fill%3D%22%2392400E%22%20font-weight%3D%22bold%22%3Esquash%20%E5%90%88%E5%B9%B6%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E4%B8%A4%E6%9D%A1%E5%88%86%E6%94%AF%E5%90%84%E8%87%AA%E7%8B%AC%E7%AB%8B%E5%BC%80%E5%8F%91%EF%BC%8Csquash%20%E5%90%8E%20main%20%E5%8F%AA%E7%9C%8B%E5%88%B0%E4%B8%A4%E6%9D%A1%E5%B9%B2%E5%87%80%E7%9A%84%E6%8F%90%E4%BA%A4%3C%2Ftext%3E%0A%3C%2Fsvg%3E%0A)

### Codex：真正的劳动力

Codex 不是"你让它写一个函数"就完了。在这套工作流里，你给它一个完整的任务描述，它在一个隔离的 worktree 里独立完成整个开发循环：改代码、跑测试、修错误、提 PR。

你需要做的，只是**定义任务**和**审查结果**。

## 完整实战流程

假设你有一个前端项目 `aurora-web`，现在要并行推进两件事：

-   任务 A：修复登录页的密码校验 bug
-   任务 B：给设置页加上深色模式

### 第一步：创建两个 Worktree

```powershell
cd D:\Project\github\aurora-web
git fetch origin

# 任务 A：修 bug
git worktree add -b fix/password-validate ..\aurora-fix-password origin/main

# 任务 B：新功能
git worktree add -b feat/dark-mode ..\aurora-dark-mode origin/main
```

执行完后，你的磁盘上会有三个目录：

```text
D:\Project\github\
  aurora-web/            ← 主目录（main 分支）
  aurora-fix-password/   ← worktree A（fix/password-validate 分支）
  aurora-dark-mode/      ← worktree B（feat/dark-mode 分支）
```

三个目录共享同一个 Git 历史，但文件、分支、改动完全隔离。

### 第二步：给每个任务独立的数据库和端口

这一步容易忘，但非常重要。两个 worktree 如果同时跑服务，端口和数据库必须分开。

```powershell
# 任务 A：端口 3000
cd D:\Project\github\aurora-fix-password
$env:SQLITE_PATH="D:\Project\github\aurora-fix-password\local.db"
npm run dev            # 默认跑在 3000

# 任务 B：端口 3010
cd D:\Project\github\aurora-dark-mode
$env:SQLITE_PATH="D:\Project\github\aurora-dark-mode\local.db"
$env:PORT="3010"
npm run dev            # 跑在 3010
```

> 前端同理：任务 A 用 `5173`，任务 B 换 `5174`，分别指向各自的后端端口。

### 第三步：在两个终端里分别启动 Codex

打开两个终端窗口，分别进入各自的 worktree，让 Codex 干活。

> **快捷操作：** 在 Codex 界面中按 `Ctrl + Shift + N` 可以直接打开新窗口，无需手动再开一个终端。每个窗口各自进入不同的 worktree 目录，就能同时跑多个独立的对话任务。

**终端 A — 修 bug：**

```powershell
cd D:\Project\github\aurora-fix-password
codex
```

在 Codex 里描述任务：

> 登录页的密码校验有 bug：当密码包含特殊字符 `&` 和 `=` 时，校验会跳过长度检查。请在 `src/auth/validate.ts` 中修复，并补充对应的单元测试。

**终端 B — 新功能：**

```powershell
cd D:\Project\github\aurora-dark-mode
codex
```

在 Codex 里描述任务：

> 给设置页添加深色模式切换。要求：1. 在 `src/components/Settings.tsx` 添加切换按钮；2. 用 CSS 变量实现主题色；3. 记住用户选择到 localStorage。

两个 Codex 同时开工，互不干扰。

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20700%20300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20Terminal%20A%20--%3E%0A%20%20%3Crect%20x%3D%2220%22%20y%3D%2220%22%20width%3D%22320%22%20height%3D%22260%22%20rx%3D%2210%22%20fill%3D%22%231F2937%22%20stroke%3D%22%23374151%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Crect%20x%3D%2220%22%20y%3D%2220%22%20width%3D%22320%22%20height%3D%2230%22%20rx%3D%2210%22%20fill%3D%22%23374151%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%2240%22%20cy%3D%2235%22%20r%3D%225%22%20fill%3D%22%23EF4444%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%2255%22%20cy%3D%2235%22%20r%3D%225%22%20fill%3D%22%23FBBF24%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%2270%22%20cy%3D%2235%22%20r%3D%225%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Ctext%20x%3D%22180%22%20y%3D%2240%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%239CA3AF%22%3E%E7%BB%88%E7%AB%AF%20A%20%E2%80%94%20aurora-fix-password%3C%2Ftext%3E%0A%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%2272%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%24%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2248%22%20y%3D%2272%22%20font-size%3D%2211%22%20fill%3D%22%23D1D5DB%22%3Ecodex%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%2295%22%20font-size%3D%2211%22%20fill%3D%22%23FBBF24%22%3E%E2%96%B8%20%E4%BF%AE%E5%A4%8D%E5%AF%86%E7%A0%81%E6%A0%A1%E9%AA%8C%20bug...%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22115%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%E2%9C%93%20%E6%89%BE%E5%88%B0%20src%2Fauth%2Fvalidate.ts%20%E7%AC%AC%2042%20%E8%A1%8C%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22135%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%E2%9C%93%20%E5%B7%B2%E4%BF%AE%E5%A4%8D%E7%89%B9%E6%AE%8A%E5%AD%97%E7%AC%A6%E8%BD%AC%E4%B9%89%E9%80%BB%E8%BE%91%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22155%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%E2%9C%93%20%E8%A1%A5%E5%85%85%203%20%E4%B8%AA%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95%E7%94%A8%E4%BE%8B%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22175%22%20font-size%3D%2211%22%20fill%3D%22%23FBBF24%22%3E%E2%96%B8%20%E8%B7%91%E6%B5%8B%E8%AF%95%E4%B8%AD...%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22200%22%20font-size%3D%2211%22%20fill%3D%22%239CA3AF%22%3E%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22220%22%20font-size%3D%2211%22%20fill%3D%22%23D1D5DB%22%3E%E5%88%86%E6%94%AF%3A%20fix%2Fpassword-validate%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22240%22%20font-size%3D%2211%22%20fill%3D%22%23D1D5DB%22%3E%E6%94%B9%E5%8A%A8%3A%202%20files%2C%20%2B18%20-5%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%2235%22%20y%3D%22260%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E7%8A%B6%E6%80%81%3A%20Codex%20%E6%89%A7%E8%A1%8C%E4%B8%AD...%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Terminal%20B%20--%3E%0A%20%20%3Crect%20x%3D%22360%22%20y%3D%2220%22%20width%3D%22320%22%20height%3D%22260%22%20rx%3D%2210%22%20fill%3D%22%231F2937%22%20stroke%3D%22%23374151%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Crect%20x%3D%22360%22%20y%3D%2220%22%20width%3D%22320%22%20height%3D%2230%22%20rx%3D%2210%22%20fill%3D%22%23374151%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22380%22%20cy%3D%2235%22%20r%3D%225%22%20fill%3D%22%23EF4444%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22395%22%20cy%3D%2235%22%20r%3D%225%22%20fill%3D%22%23FBBF24%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22410%22%20cy%3D%2235%22%20r%3D%225%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Ctext%20x%3D%22520%22%20y%3D%2240%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%239CA3AF%22%3E%E7%BB%88%E7%AB%AF%20B%20%E2%80%94%20aurora-dark-mode%3C%2Ftext%3E%0A%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%2272%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%24%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22388%22%20y%3D%2272%22%20font-size%3D%2211%22%20fill%3D%22%23D1D5DB%22%3Ecodex%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%2295%22%20font-size%3D%2211%22%20fill%3D%22%23FBBF24%22%3E%E2%96%B8%20%E6%B7%BB%E5%8A%A0%E6%B7%B1%E8%89%B2%E6%A8%A1%E5%BC%8F...%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22115%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%E2%9C%93%20%E5%88%9B%E5%BB%BA%20src%2Fstyles%2Ftheme.css%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22135%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%E2%9C%93%20%E4%BF%AE%E6%94%B9%20Settings.tsx%20%E6%B7%BB%E5%8A%A0%E5%88%87%E6%8D%A2%E6%8C%89%E9%92%AE%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22155%22%20font-size%3D%2211%22%20fill%3D%22%236EE7B7%22%3E%E2%9C%93%20localStorage%20%E6%8C%81%E4%B9%85%E5%8C%96%E5%B7%B2%E6%8E%A5%E5%85%A5%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22175%22%20font-size%3D%2211%22%20fill%3D%22%23FBBF24%22%3E%E2%96%B8%20%E7%BB%84%E4%BB%B6%E6%B5%8B%E8%AF%95%E4%B8%AD...%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22200%22%20font-size%3D%2211%22%20fill%3D%22%239CA3AF%22%3E%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%E2%94%80%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22220%22%20font-size%3D%2211%22%20fill%3D%22%23D1D5DB%22%3E%E5%88%86%E6%94%AF%3A%20feat%2Fdark-mode%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22240%22%20font-size%3D%2211%22%20fill%3D%22%23D1D5DB%22%3E%E6%94%B9%E5%8A%A8%3A%204%20files%2C%20%2B86%20-12%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22375%22%20y%3D%22260%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E7%8A%B6%E6%80%81%3A%20Codex%20%E6%89%A7%E8%A1%8C%E4%B8%AD...%3C%2Ftext%3E%0A%3C%2Fsvg%3E%0A)

### 第四步：审查、调整、继续

Codex 跑完后，切换到各自的 worktree 检查结果：

```powershell
# 检查任务 A 的改动
cd D:\Project\github\aurora-fix-password
git log --oneline -5
git diff --stat origin/main

# 检查任务 B 的改动
cd D:\Project\github\aurora-dark-mode
git log --oneline -5
git diff --stat origin/main
```

如果需要调整，回到对应终端继续让 Codex 迭代。两个任务可以独立推进，不需要等另一个完成。

### 第五步：Squash 合并

两个任务都完成后，分别 squash 成干净提交，合并回 main：

```powershell
# 回到主目录
cd D:\Project\github\aurora-web
git checkout main
git pull origin main

# 合并任务 A（squash 成一条提交）
git merge --squash fix/password-validate
git commit -m "fix: 密码校验跳过特殊字符长度检查的问题"

# 合并任务 B（squash 成一条提交）
git merge --squash feat/dark-mode
git commit -m "feat: 设置页添加深色模式切换"

# 推送
git push origin main
```

如果你更习惯用 PR，也可以把每个 worktree 的分支推送上去，在 GitHub 上创建 PR 并勾选 **Squash and merge**：

```powershell
# 推送任务 A 分支
cd D:\Project\github\aurora-fix-password
git push origin fix/password-validate

# 推送任务 B 分支
cd D:\Project\github\aurora-dark-mode
git push origin feat/dark-mode
```

### 第六步：清理 Worktree

任务合并后，及时清理 worktree：

```powershell
cd D:\Project\github\aurora-web

# 移除 worktree
git worktree remove ..\aurora-fix-password
git worktree remove ..\aurora-dark-mode

# 删除已合并的分支
git branch -d fix/password-validate
git branch -d feat/dark-mode
```

> 不要手动删 worktree 目录，用 `git worktree remove` 清理。手动删会留下残留引用，`git worktree list` 会报异常。

## 完整流程总览

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20720%20480%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20Step%201%20--%3E%0A%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%2230%22%20r%3D%2218%22%20fill%3D%22%233B82F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%2235%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22white%22%20font-weight%3D%22bold%22%3E1%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%2265%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%231E40AF%22%3E%E5%88%9B%E5%BB%BA%20Worktree%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%2283%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3Egit%20worktree%20add%20-b%20%E5%88%86%E6%94%AF%E5%90%8D%3C%2Ftext%3E%0A%20%20%3Cline%20x1%3D%22360%22%20y1%3D%22100%22%20x2%3D%22360%22%20y2%3D%22120%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%20marker-end%3D%22url(%23arr2)%22%2F%3E%0A%0A%20%20%3C!--%20Step%202%20--%3E%0A%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22138%22%20r%3D%2218%22%20fill%3D%22%233B82F6%22%2F%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22143%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22white%22%20font-weight%3D%22bold%22%3E2%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22173%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%231E40AF%22%3E%E9%9A%94%E7%A6%BB%E8%B5%84%E6%BA%90%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22191%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E6%8D%A2%E7%AB%AF%E5%8F%A3%E3%80%81%E6%8D%A2%E6%95%B0%E6%8D%AE%E5%BA%93%E8%B7%AF%E5%BE%84%3C%2Ftext%3E%0A%20%20%3Cline%20x1%3D%22360%22%20y1%3D%22208%22%20x2%3D%22360%22%20y2%3D%22228%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%20marker-end%3D%22url(%23arr2)%22%2F%3E%0A%0A%20%20%3C!--%20Step%203%20-%20parallel%20split%20--%3E%0A%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22246%22%20r%3D%2218%22%20fill%3D%22%2310B981%22%2F%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22251%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22white%22%20font-weight%3D%22bold%22%3E3%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22281%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3ECodex%20%E5%B9%B6%E8%A1%8C%E5%BC%80%E5%8F%91%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Left%20branch%20--%3E%0A%20%20%3Cline%20x1%3D%22342%22%20y1%3D%22288%22%20x2%3D%22180%22%20y2%3D%22310%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Crect%20x%3D%2280%22%20y%3D%22310%22%20width%3D%22200%22%20height%3D%2250%22%20rx%3D%228%22%20fill%3D%22%23ECFDF5%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Ctext%20x%3D%22180%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3E%E7%BB%88%E7%AB%AF%20A%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22180%22%20y%3D%22350%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E4%BF%AE%E5%AF%86%E7%A0%81%20bug%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Right%20branch%20--%3E%0A%20%20%3Cline%20x1%3D%22378%22%20y1%3D%22288%22%20x2%3D%22540%22%20y2%3D%22310%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Crect%20x%3D%22440%22%20y%3D%22310%22%20width%3D%22200%22%20height%3D%2250%22%20rx%3D%228%22%20fill%3D%22%23ECFDF5%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%3Ctext%20x%3D%22540%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3E%E7%BB%88%E7%AB%AF%20B%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22540%22%20y%3D%22350%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3E%E5%8A%A0%E6%B7%B1%E8%89%B2%E6%A8%A1%E5%BC%8F%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Converge%20--%3E%0A%20%20%3Cline%20x1%3D%22180%22%20y1%3D%22360%22%20x2%3D%22342%22%20y2%3D%22380%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Cline%20x1%3D%22540%22%20y1%3D%22360%22%20x2%3D%22378%22%20y2%3D%22380%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%0A%20%20%3C!--%20Step%204%20--%3E%0A%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22398%22%20r%3D%2218%22%20fill%3D%22%23F59E0B%22%2F%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22403%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22white%22%20font-weight%3D%22bold%22%3E4%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22433%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%2392400E%22%3ESquash%20%E5%90%88%E5%B9%B6%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22451%22%20text-anchor%3D%22middle%22%20font-size%3D%2211%22%20fill%3D%22%236B7280%22%3Egit%20merge%20--squash%20%E2%86%92%20%E5%B9%B2%E5%87%80%E6%8F%90%E4%BA%A4%20%E2%86%92%20git%20push%3C%2Ftext%3E%0A%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3Cmarker%20id%3D%22arr2%22%20viewBox%3D%220%200%2010%2010%22%20refX%3D%229%22%20refY%3D%225%22%20markerWidth%3D%226%22%20markerHeight%3D%226%22%20orient%3D%22auto-start-reverse%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M%200%200%20L%2010%205%20L%200%2010%20z%22%20fill%3D%22%23D1D5DB%22%2F%3E%0A%20%20%20%20%3C%2Fmarker%3E%0A%20%20%3C%2Fdefs%3E%0A%3C%2Fsvg%3E%0A)

## 其实，一句话就够了

上面六步是为了让你理解每一步在做什么。**实际使用时，你不需要手动操作任何一步。**

打开 Codex，用一句话告诉它：

> 帮我基于 main 分支，创建一个 worktree，开发深色模式功能。

Codex 会自动完成：创建 worktree、建分支、写代码、跑测试、提交代码。你只需要坐在旁边喝杯咖啡。

开发完成后，每个窗口各自提一个 PR 合并回 main，就完成了并行开发。

![SVG illustration](data:image/svg+xml;charset=utf-8,%3Csvg%20viewBox%3D%220%200%20720%20280%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%0A%20%20%3C!--%20You%20--%3E%0A%20%20%3Crect%20x%3D%22220%22%20y%3D%2210%22%20width%3D%22280%22%20height%3D%2270%22%20rx%3D%2212%22%20fill%3D%22%23FEF3C7%22%20stroke%3D%22%23F59E0B%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%2240%22%20text-anchor%3D%22middle%22%20font-size%3D%2215%22%20font-weight%3D%22bold%22%20fill%3D%22%2392400E%22%3E%E4%BD%A0%E8%AF%B4%E4%B8%80%E5%8F%A5%E8%AF%9D%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%2262%22%20text-anchor%3D%22middle%22%20font-size%3D%2213%22%20fill%3D%22%2378350F%22%3E%22%E5%9F%BA%E4%BA%8E%20main%20%E5%88%9B%E5%BB%BA%20worktree%EF%BC%8C%E5%BC%80%E5%8F%91%20xx%20%E5%8A%9F%E8%83%BD%22%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Arrow%20down%20--%3E%0A%20%20%3Cline%20x1%3D%22360%22%20y1%3D%2280%22%20x2%3D%22360%22%20y2%3D%22110%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%20marker-end%3D%22url(%23arr3)%22%2F%3E%0A%0A%20%20%3C!--%20Codex%20does%20everything%20--%3E%0A%20%20%3Crect%20x%3D%22160%22%20y%3D%22115%22%20width%3D%22400%22%20height%3D%2255%22%20rx%3D%2210%22%20fill%3D%22%23ECFDF5%22%20stroke%3D%22%2310B981%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22140%22%20text-anchor%3D%22middle%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23065F46%22%3ECodex%20%E5%85%A8%E8%87%AA%E5%8A%A8%E5%AE%8C%E6%88%90%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22158%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%88%9B%E5%BB%BA%20worktree%20%E2%86%92%20%E5%BB%BA%E5%88%86%E6%94%AF%20%E2%86%92%20%E5%86%99%E4%BB%A3%E7%A0%81%20%E2%86%92%20%E8%B7%91%E6%B5%8B%E8%AF%95%20%E2%86%92%20%E6%8F%90%E4%BA%A4%3C%2Ftext%3E%0A%0A%20%20%3C!--%20Arrow%20down%20--%3E%0A%20%20%3Cline%20x1%3D%22360%22%20y1%3D%22170%22%20x2%3D%22360%22%20y2%3D%22200%22%20stroke%3D%22%23D1D5DB%22%20stroke-width%3D%222%22%20marker-end%3D%22url(%23arr3)%22%2F%3E%0A%0A%20%20%3C!--%20PR%20--%3E%0A%20%20%3Crect%20x%3D%22220%22%20y%3D%22205%22%20width%3D%22280%22%20height%3D%2255%22%20rx%3D%2210%22%20fill%3D%22%23EFF6FF%22%20stroke%3D%22%233B82F6%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22230%22%20text-anchor%3D%22middle%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%231E40AF%22%3E%E6%AF%8F%E4%B8%AA%E7%AA%97%E5%8F%A3%E6%8F%90%20PR%20%E5%90%88%E5%B9%B6%E5%9B%9E%20main%3C%2Ftext%3E%0A%20%20%3Ctext%20x%3D%22360%22%20y%3D%22248%22%20text-anchor%3D%22middle%22%20font-size%3D%2212%22%20fill%3D%22%236B7280%22%3E%E5%B9%B6%E8%A1%8C%E5%BC%80%E5%8F%91%E5%AE%8C%E6%88%90%3C%2Ftext%3E%0A%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3Cmarker%20id%3D%22arr3%22%20viewBox%3D%220%200%2010%2010%22%20refX%3D%229%22%20refY%3D%225%22%20markerWidth%3D%226%22%20markerHeight%3D%226%22%20orient%3D%22auto-start-reverse%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M%200%200%20L%2010%205%20L%200%2010%20z%22%20fill%3D%22%23D1D5DB%22%2F%3E%0A%20%20%20%20%3C%2Fmarker%3E%0A%20%20%3C%2Fdefs%3E%0A%3C%2Fsvg%3E%0A)

**你需要做的事情只有一件：告诉 Codex 做什么。** 剩下的交给它。

## 常见问题

### 两个 worktree 能同时跑同一个服务吗？

可以，但必须换端口。不换端口会报 `EADDRINUSE`，因为两个进程抢同一个端口。

### Worktree 占多少磁盘？

不多。它只多一份工作文件，不复制 `.git` 仓库。通常比完整 `git clone` 少占一半以上空间。

### 可以在同一个分支上建两个 worktree 吗？

不可以。同一个分支只能被一个 worktree 检出。这是 Git 的硬限制，防止两个目录同时修改同一个分支造成冲突。

### Codex 能感知到 worktree 里的其他分支吗？

能。Codex 访问的是同一个 `.git`，所以 `git log`、`git diff` 都能看到全部分支。但 Codex 的文件操作只影响当前 worktree 的工作目录。

### 推荐几个 worktree 同时跑？

日常开发 2-3 个就够。超过 5 个时终端窗口管理会变麻烦，不如用 CI 或任务队列来调度。

## 适用场景

| 场景 | 适合用 Worktree 并行吗 |
| --- | --- |
| 修一个紧急 bug，同时在开发新功能 | ✅ 最典型场景 |
| 两个不相关的功能并行开发 | ✅ 完全隔离 |
| 一个功能需要前后端同时改 | ⚠️ 可以，但要协调端口 |
| 同一个文件的两种方案对比 | ✅ 开两个 worktree 各试一套 |
| 代码审查 / CI 调试 | ✅ 不影响当前工作 |

## 总结

这套工作流的精髓不在某个单一工具，而是三者的组合：

1.  **Worktree 负责隔离**：多任务并行，文件和分支互不污染
2.  **Codex 负责执行**：每个任务在独立环境里自主完成开发循环
3.  **Squash 负责整理**：把 Codex 产生的碎提交压缩成干净的合并记录

用熟以后，你的节奏会变成：**定义任务 → 启动 Codex → 去做别的事 → 回来审查 → 合并推送**。

代码在并行推进，你的注意力不用被钉死在一个终端上。
