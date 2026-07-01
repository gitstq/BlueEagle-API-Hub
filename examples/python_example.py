"""
蓝鹰AI网关 - Python调用示例
BlueEagle AI Gateway - Python Usage Example

官网: https://ahg.codes
"""

from openai import OpenAI

# 配置蓝鹰AI网关
client = OpenAI(
    api_key="YOUR_API_KEY",          # 替换为您的API Key
    base_url="https://ahg.codes/v1"  # 蓝鹰AI网关地址
)


def chat_with_gpt4o():
    """调用 GPT-4o 模型"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
        ]
    )
    print("GPT-4o Response:")
    print(response.choices[0].message.content)


def chat_with_claude():
    """调用 Claude 3.5 Sonnet 模型"""
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[
            {"role": "user", "content": "Hello, Claude! Tell me about AI gateways."}
        ]
    )
    print("Claude 3.5 Response:")
    print(response.choices[0].message.content)


def chat_with_gemini():
    """调用 Gemini 1.5 Pro 模型"""
    response = client.chat.completions.create(
        model="gemini-1.5-pro-latest",
        messages=[
            {"role": "user", "content": "Hello, Gemini! What can you do?"}
        ]
    )
    print("Gemini 1.5 Pro Response:")
    print(response.choices[0].message.content)


def stream_chat():
    """流式输出示例"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": "讲一个关于鹰的短故事"}],
        stream=True
    )

    print("Streaming Response:")
    for chunk in response:
        content = chunk.choices[0].delta.content
        if content:
            print(content, end="", flush=True)
    print()


if __name__ == "__main__":
    chat_with_gpt4o()
    # chat_with_claude()
    # chat_with_gemini()
    # stream_chat()
