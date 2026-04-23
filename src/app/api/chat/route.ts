import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

// 模拟OpenAI API Key和模型名称，后续可以从环境变量或配置中获取
const OPENAI_API_KEY = 'sk-503b60978f334c9f9330501f208d1f09'; // 模拟API Key
const OPENAI_MODEL = 'qwen3.6-flash'; // 模拟模型名称

// 创建OpenAI客户端实例
const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
  baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1"
});

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    // 创建一个ReadableStream来处理OpenAI的流式响应，使用text/event-stream格式
    const stream = new ReadableStream({
      async start(controller) {
        // 使用OpenAI SDK的流式API
        const response = await openai.chat.completions.create({
          model: OPENAI_MODEL,
          messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: message },
          ],
          stream: true,
        });

        // 处理流式响应，使用SSE格式 (Server-Sent Events)
        for await (const chunk of response) {
          const content = chunk.choices[0]?.delta?.content;
          if (content) {
            // SSE格式：data: {内容}\n\n
            const sseData = `data: ${content}\n\n`;
            controller.enqueue(new TextEncoder().encode(sseData));
          }
        }

        // 发送结束信号
        controller.enqueue(new TextEncoder().encode('data: [DONE]\n\n'));
        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Error:', error);
    return new NextResponse('Error processing request', {
      status: 500,
    });
  }
}