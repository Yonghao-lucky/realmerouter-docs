Cherry Studio 是桌面聊天客户端，配置入口集中在界面里，不需要写代码，接通后直接在聊天界面验证。

## 开始前先准备好

-   RealmeRouter 令牌（如果还没有，先去看 [创建令牌](/guides/token)）
-   已安装 Cherry Studio

不清楚分组和模型支持的关系，先看 [令牌、分组与计费](/guides/token-billing)。

## 配置流程

1.  进入设置，添加提供商
2.  填写令牌和地址
3.  拉取并添加模型
4.  切换模型，发消息验证

> 地址只填 `https://realmrouter.cn`，不要手动补 `/v1` 或 `/chat/completions`，客户端会自动拼接。

## 第一步：添加提供商

打开设置 → **模型服务** → 点击 **添加**：

-   提供商名称：`realmerouter`
-   提供商类型：`OpenAI`

![Cherry Studio 模型服务页底部的添加按钮](/assets/cherry-studio/api-server-add-entry.png)

 

![Cherry Studio 添加提供商弹窗，名称填写 realmerouter，类型选择 OpenAI](/assets/cherry-studio/add-provider-dialog.png)

## 第二步：填写令牌和地址

选中刚创建的 **realmerouter** 提供商，填写：

-   **API 密钥**：你的 RealmeRouter 令牌
-   **API 地址**：`https://realmrouter.cn`

确认右上角开关已启用，然后点击 **获取模型列表**。

> 地址预览变成 `https://realmrouter.cn/v1/chat/completions` 是正常的。

![Cherry Studio 中 realmerouter 提供商的 API 密钥和 API 地址配置](/assets/cherry-studio/provider-config.png)

## 第三步：添加模型

在模型列表弹窗中，找到要使用的模型，点击右侧 **+** 加入。

建议先加一个文本模型如 `gpt-5.4`，跑通后再加其他模型。

![Cherry Studio 模型列表弹窗中模型右侧的加号](/assets/cherry-studio/model-picker-add.png)

添加完成后，提供商详情页的模型区域应能看到已加入的模型。

![Cherry Studio realmerouter 提供商下已添加的模型列表](/assets/cherry-studio/model-list-result.png)

## 第四步：验证

回到首页，点击顶部模型名称，切换到 `realmerouter` 分组下的文本模型，发一条消息。

能正常回复就说明配置成功。

![Cherry Studio 使用 realmerouter 模型正常回复测试消息](/assets/cherry-studio/chat-test-success.png)

## 排错

-   **模型列表为空** → 检查地址是否为 `https://realmrouter.cn`，令牌是否完整
-   **首页选不到模型** → 确认在弹窗里点了 **+** 加入，不只是看到了列表
-   **聊天没有回复** → 确认选的是文本模型（如 `gpt-5.4`），不是图片模型
-   **报 401 / 403** → 令牌无效、被禁用，或当前分组不支持该模型
