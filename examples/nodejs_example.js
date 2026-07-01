/**
 * 蓝鹰AI网关 - Node.js调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 * 
 * 安装依赖: npm install openai
 * 官网: https://ahg.codes
 */

const OpenAI = require('openai');

// 配置蓝鹰AI网关
const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',         // 替换为您的API Key
  baseURL: 'https://ahg.codes/v1' // 蓝鹰AI网关地址
});

// GPT-4o 调用示例
async function chatWithGPT4o() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, BlueEagle AI Gateway!' }
    ]
  });
  console.log('GPT-4o Response:');
  console.log(response.choices[0].message.content);
}

// Claude 3.5 Sonnet 调用示例
async function chatWithClaude() {
  const response = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20241022',
    messages: [
      { role: 'user', content: 'Hello, Claude! Tell me about AI gateways.' }
    ]
  });
  console.log('Claude 3.5 Response:');
  console.log(response.choices[0].message.content);
}

// Gemini 1.5 Pro 调用示例
async function chatWithGemini() {
  const response = await client.chat.completions.create({
    model: 'gemini-1.5-pro-latest',
    messages: [
      { role: 'user', content: 'Hello, Gemini! What can you do?' }
    ]
  });
  console.log('Gemini 1.5 Pro Response:');
  console.log(response.choices[0].message.content);
}

// 流式输出示例
async function streamChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: '讲一个关于鹰的短故事' }
    ],
    stream: true
  });

  console.log('Streaming Response:');
  for await (const chunk of response) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      process.stdout.write(content);
    }
  }
  console.log();
}

// 运行示例
(async () => {
  try {
    await chatWithGPT4o();
    // await chatWithClaude();
    // await chatWithGemini();
    // await streamChat();
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
