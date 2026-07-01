#!/bin/bash
# 蓝鹰AI网关 - curl调用示例
# BlueEagle AI Gateway - curl Usage Example
# 官网: https://ahg.codes

API_KEY="YOUR_API_KEY"
BASE_URL="https://ahg.codes/v1"

# GPT-4o 调用示例
echo "=== GPT-4o 调用 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
    ]
  }' | jq .

# Claude 3.5 Sonnet 调用示例
echo "=== Claude 3.5 Sonnet 调用 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [
      {"role": "user", "content": "Hello, Claude!"}
    ]
  }' | jq .

# Gemini 1.5 Pro 调用示例
echo "=== Gemini 1.5 Pro 调用 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-1.5-pro-latest",
    "messages": [
      {"role": "user", "content": "Hello, Gemini!"}
    ]
  }' | jq .

# 流式输出示例
echo "=== 流式输出 (SSE) ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "讲一个关于鹰的短故事"}
    ],
    "stream": true
  }'
