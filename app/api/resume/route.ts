import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.siliconflow.cn/v1",
});

export async function POST(req: Request) {
  const body = await req.json();

  const completion = await openai.chat.completions.create({
    model: "deepseek-ai/DeepSeek-V3",
    messages: [
      {
        role: "system",
        content: "你是一名专业HR，请优化用户简历。",
      },
      {
        role: "user",
        content: body.resume,
      },
    ],
  });

  return Response.json({
    result: completion.choices[0].message.content,
  });
}