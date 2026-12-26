import { InlineKeyboard } from "grammy"

export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply("Salam! TikTok LIVE linkini mənə göndər, sənə yayına keçid verim.")
  )

  bot.command("help", (ctx) =>
    ctx.reply("TikTok LIVE linkini göndər. Mən sənə Yayına get düyməsi yaradacağam.")
  )

  bot.command("ping", (ctx) => ctx.reply("Bot işləyir!"))

  bot.command("id", (ctx) =>
    ctx.reply(`Chat ID: ${ctx.chat.id}`)
  )

  bot.on("message:text", async (ctx) => {
    const match = ctx.message.text.match(/https?:\/\/[^\s]+/i)
    const link = match?.[0]?.replace(/[),.!?]+$/, "")

    if (!link) {
      return ctx.reply("Mənə TikTok LIVE linki göndər.")
    }

    try {
      const url = new URL(link)

      if (
        url.hostname !== "tiktok.com" &&
        !url.hostname.endsWith(".tiktok.com")
      ) {
        return ctx.reply("Bu, TikTok linki deyil.")
      }

      return ctx.reply("TikTok yayımına keç:", {
        reply_markup: new InlineKeyboard().url(
          "🎥 Yayına get",
          link
        ),
      })
    } catch {
      return ctx.reply("Link düzgün deyil. Yenidən göndər.")
    }
  })
}
