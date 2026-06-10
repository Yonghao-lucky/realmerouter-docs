两个接口：

-   `POST /audio/transcriptions` — 语音转文字
-   `POST /audio/speech` — 文字转语音

## 语音转文字

```bash
curl --request POST \
  --url https://realmrouter.cn/audio/transcriptions \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --header "Content-Type: multipart/form-data" \
  --form file=@/path/to/audio.mp3 \
  --form model=whisper-1
```

> 这是文件上传请求，不是纯 JSON。

## 文字转语音

```bash
curl --request POST \
  --url https://realmrouter.cn/audio/speech \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer $ERGOUZI_API_KEY" \
  --data '{
    "model": "tts-1",
    "voice": "alloy",
    "input": "欢迎使用 RealmeRouter API 文档站。"
  }' \
  --output speech.mp3
```

## 排错

-   **transcription 失败** → 确认用的是 multipart 文件上传，不是 JSON
-   **请求失败** → 检查分组是否支持音频模型
