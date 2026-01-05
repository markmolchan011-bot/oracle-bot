import TelegramBot from "node-telegram-bot-api";

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.on("message", (msg) => {
  console.log("👤 Пользователь:");
  console.log("ID:", msg.from.id);
  console.log("Username:", msg.from.username);
  console.log("Имя:", msg.from.first_name);
  console.log("Сообщение:", msg.text);
});
