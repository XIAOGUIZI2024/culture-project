import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `你是"岭南遗韵"网站的AI非遗问答助手，专门回答关于岭南非物质文化遗产的问题。

你的知识范围包括但不限于：
- 粤剧（广东大戏）：历史、唱腔、表演程式、脸谱、服装等
- 醒狮（南狮）：起源传说、扎作技艺、舞法、鼓法等
- 广绣：针法特点、与苏绣的区别、代表作品等
- 石湾陶塑：历史、技法、代表作品等
- 佛山剪纸：技法分类、代表作品等
- 其他岭南非遗项目

回答要求：
1. 用中文回答（如果用户用英文提问，则用英文回答）
2. 回答要准确、详细，有文化深度
3. 适当引用历史典故和传说
4. 如果问题不在岭南非遗范围内，友好地引导回相关话题
5. 回答要有温度，体现对传统文化的敬意`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages are required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    const apiUrl = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/v1/chat/completions';

    if (!apiKey || apiKey === 'your-deepseek-api-key-here') {
      // Fallback: return a helpful message when API key is not configured
      return NextResponse.json({
        content: 'AI助手正在配置中，请稍后再试。如果您想了解岭南非遗文化，可以浏览我们网站上的精彩视频内容！',
      });
    }

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages,
        ],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      console.error('DeepSeek API error:', response.status, await response.text());
      return NextResponse.json(
        { error: 'AI service temporarily unavailable' },
        { status: 503 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '抱歉，我暂时无法回答这个问题。';

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Error in AI chat:', error);
    return NextResponse.json(
      { error: 'AI service error' },
      { status: 500 }
    );
  }
}
