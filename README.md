<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**全球顶尖大模型统一API网关 · One API for All Top-Tier AI Models**

[![Price](https://img.shields.io/badge/价格倍率-0.09x-28a745?style=for-the-badge&logo=cashapp)](https://ahg.codes)
[![Ratio](https://img.shields.io/badge/充值比例-1:1-007bff?style=for-the-badge&logo=credit-card)](https://ahg.codes)
[![Native](https://img.shields.io/badge/原生官方号池-100%25-ff6b6b?style=for-the-badge&logo=shield)](https://ahg.codes)
[![Models](https://img.shields.io/badge/支持模型-6+-orange?style=for-the-badge&logo=openai)](https://ahg.codes)
[![Compatible](https://img.shields.io/badge/OpenAI兼容-零代码迁移-9b59b6?style=for-the-badge&logo=code)](https://ahg.codes)

**🌐 官方网站：[https://ahg.codes](https://ahg.codes)**

</div>

---

## 📝 简介 | Introduction

**蓝鹰AI网关（BlueEagle AI Gateway）** 是一个专业的AI大模型API中转服务平台，致力于为全球开发者和企业提供**一站式接入所有主流AI大模型**的统一API网关。

通过蓝鹰AI网关，您无需分别对接OpenAI、Anthropic、Google等不同厂商的API，只需修改一行 `base_url`，即可无缝调用GPT-4o、Claude 3.5、Gemini等全球顶尖大模型，享受极致性价比的AI服务。

> 💡 **核心优势**：官方定价的 **9%**（0.09x倍率）+ 人民币美元 **1:1** 充值，成本降低 **91%**！

---

## ✨ 核心优势 | Core Advantages

| 优势 | 说明 | 价值 |
|------|------|------|
| 🏷️ **极致性价比** | **0.09x** 倍率，仅为官方定价的9% | 成本直降 **91%** |
| 💳 **1:1充值比例** | 充1元人民币 = 1美元官方额度 | 无汇率损失，真金白银 |
| 🛡️ **原生官方号池** | 100%官方API，无掺假、无共享、无二次中转 | 稳定、安全、可信赖 |
| ⚡ **智能负载均衡** | 多账号自动调度，毫秒级故障切换 | 99.9%可用性保障 |
| 🔌 **完全兼容OpenAI** | 标准OpenAI接口格式，零代码迁移 | 1分钟完成接入 |
| 🎁 **免费测试额度** | 注册即送测试额度，先体验后付费 | 零风险试用 |
| ♾️ **永久有效** | 额度永不过期，不清零、不作废 | 用多少付多少 |

---

## 📋 支持模型 | Supported Models

| 厂商 | 模型系列 | 状态 |
|------|----------|------|
| **OpenAI** | GPT-4o / GPT-4o-mini / GPT-4-turbo / GPT-3.5-turbo / o1 / o3-mini | ✅ 已支持 |
| **Anthropic** | Claude 3.5 Sonnet / Claude 3 Opus / Claude 3 Haiku | ✅ 已支持 |
| **Google** | Gemini 1.5 Pro / Gemini 1.5 Flash / Gemini Ultra | ✅ 已支持 |
| **Antigravity** | 全系列模型 | ✅ 已支持 |
| **DeepSeek** | DeepSeek-V3 / DeepSeek-R1 / DeepSeek-Coder | 🚀 即将支持 |
| **阿里云** | 通义千问 Qwen-Max / Qwen-Plus / Qwen-Turbo | 🚀 即将支持 |
| **Meta** | Llama 3 / Llama 3.1 全系列 | 🚀 即将支持 |

> 💬 需要其他模型？请联系我们，快速对接上线！

---

## 🚀 快速开始 | Quick Start

只需将 `base_url` 修改为 `https://ahg.codes/v1`，即可开始使用！

### 1. curl 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello, BlueEagle!"}]
  }'
```

### 2. Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
    ]
)

print(response.choices[0].message.content)
```

### 3. Node.js 示例

```javascript
const OpenAI = require('openai');

const client = new OpenAI({
  api_key: 'YOUR_API_KEY',
  base_url: 'https://ahg.codes/v1'
});

async function chat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, BlueEagle AI Gateway!' }
    ]
  });
  console.log(response.choices[0].message.content);
}

chat();
```

### 4. 切换模型示例

```python
# 调用 Claude 3.5 Sonnet
response = client.chat.completions.create(
    model="claude-3-5-sonnet-20241022",
    messages=[{"role": "user", "content": "Hello, Claude!"}]
)

# 调用 Gemini 1.5 Pro
response = client.chat.completions.create(
    model="gemini-1.5-pro-latest",
    messages=[{"role": "user", "content": "Hello, Gemini!"}]
)
```

---

## 💰 充值与计费 | Pricing

### 充值比例

| 充值金额 | 获得额度 | 相当于官方 |
|----------|----------|------------|
| ¥10 | $10 | ~¥73 |
| ¥50 | $50 | ~¥365 |
| ¥100 | $100 | ~¥730 |
| ¥500 | $500 | ~¥3,650 |

### 消耗示例（0.09x倍率）

| 模型 | 官方价格（输入/输出 per 1M tokens） | 蓝鹰价格 | 节省 |
|------|-------------------------------------|----------|------|
| GPT-4o | $5.00 / $15.00 | $0.45 / $1.35 | **91%** |
| GPT-4o-mini | $0.15 / $0.60 | $0.014 / $0.054 | **91%** |
| Claude 3.5 Sonnet | $3.00 / $15.00 | $0.27 / $1.35 | **91%** |
| Gemini 1.5 Pro | $3.50 / $10.50 | $0.32 / $0.95 | **91%** |

> 📌 **计费规则**：按量计费，用多少扣多少，额度**永久有效、永不清零**。

---

## ⚔️ 竞品对比 | Comparison

| 特性 | 蓝鹰AI网关 | 其他中转站A | 其他中转站B | 官方直连 |
|------|------------|-------------|-------------|----------|
| **价格倍率** | **0.09x** | 0.3x - 0.5x | 0.5x - 1.0x | 1.0x |
| **充值比例** | **1:1** | 1:0.7 | 1:0.8 | - |
| **原生号池** | ✅ 100%官方 | ❌ 共享池 | ❌ 二次中转 | ✅ 官方 |
| **负载均衡** | ✅ 智能多账号 | ❌ 单点 | ❌ 单点 | - |
| **故障切换** | ✅ 毫秒级 | ❌ 无 | ❌ 手动 | - |
| **免费测试** | ✅ 注册即送 | ❌ 付费 | ❌ 付费 | ✅ 少量 |
| **额度有效期** | ♾️ 永久 | ⚠️ 限时 | ⚠️ 限时 | - |
| **Claude支持** | ✅ 全系列 | ⚠️ 部分 | ❌ 无 | 需单独申请 |
| **Gemini支持** | ✅ 全系列 | ❌ 无 | ⚠️ 部分 | 需单独申请 |

---

## 🔧 进阶配置 | Advanced

### 环境变量配置

```bash
export OPENAI_API_KEY="YOUR_API_KEY"
export OPENAI_BASE_URL="https://ahg.codes/v1"
```

### LangChain 集成

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    openai_api_key="YOUR_API_KEY",
    openai_api_base="https://ahg.codes/v1",
    model="gpt-4o"
)
```

### 流式输出 (Streaming)

```python
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "讲个故事"}],
    stream=True
)

for chunk in response:
    print(chunk.choices[0].delta.content or "", end="")
```

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**：[https://ahg.codes](https://ahg.codes)
- 💬 **在线客服**：官网右下角在线客服
- 📧 **商务合作**：请联系官网客服
- 🐛 **问题反馈**：通过官网工单系统提交

---

## ⚠️ 免责声明 | Disclaimer

1. 蓝鹰AI网关仅为API中转服务提供商，不对AI模型生成内容的真实性、准确性、合法性负责。
2. 用户应遵守相关法律法规及AI服务提供商的使用政策，不得用于非法用途。
3. 本平台采用官方正版API接口，保证服务的稳定性和数据安全。
4. 价格及支持的模型可能随官方调整而变化，请以官网最新公告为准。

---

<div align="center">

**🦅 蓝鹰AI网关 —— 让全球顶尖AI触手可及**

**[立即注册，免费体验](https://ahg.codes)**

</div>
