三个接口：

-   `POST /images/generations` — 从提示词生成新图
-   `POST /images/edits` — 基于原图编辑（需上传文件）
-   `POST /images/variations` — 从原图派生变体（需上传文件）

> 建议先用 `generations` 跑通，再碰 `edits` 和 `variations`。

## 生成图片

```bash
curl --request POST \
  --url https://realmrouter.cn/images/generations \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "gpt-image-1",
    "prompt": "一张极简风格的 API 文档首页插画，米白底色，深绿色点缀",
    "size": "1024x1024"
  }'
```

> `gpt-image-2` 需要使用 **0.3折快速组** 的令牌调用，相比 `gpt-image-1` 拥有更快的响应速度。

## 编辑与变体

`edits` 和 `variations` 需要用 `multipart/form-data` 上传图片文件，不是纯 JSON 请求。

-   **edits**：上传原图 + 可选蒙版，指定要修改的内容
-   **variations**：上传原图，生成风格或细节不同的版本

## 排错

-   **请求失败** → 先检查分组是否支持图像模型
-   **上来就调 edits/variations 失败** → 先用 generations 确认图像接口通了
-   **文件上传方式错误** → edits/variations 是 multipart，不是 JSON
