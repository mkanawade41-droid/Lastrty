import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { messages, userMessage } = await request.json()

    const systemPrompt = `You are a helpful AI assistant for Indicoproxies, a premium proxy service provider. 
    
    Key information about Indicoproxies:
    - They offer 90M+ premium IPs from 190+ countries
    - Pricing: 1GB for $1
    - Features: High-speed IP rotation, strong encryption, 24/7 uptime
    - Perfect for: Automation tools, Business Intelligence & SEO, Account Management & Scraping, Checkers/Bots/AIO Tools, Captcha Solvers
    - IPs refresh every 24 hours with clean, premium quality
    - Quality is their promise - premium proxies only
    
    Be helpful, friendly, and professional. Provide accurate information about their services.
    For sales inquiries, mention they can reach out on Telegram: @indicoproxiess`

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      system: systemPrompt,
      messages: [
        ...messages.map((m: { role: string; content: string }) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
        {
          role: "user" as const,
          content: userMessage,
        },
      ],
      temperature: 0.7,
      maxTokens: 300,
    })

    return Response.json({ content: text })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({ error: "Failed to process chat message" }, { status: 500 })
  }
}
