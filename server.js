require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log("Bot is ready!");
});

async function generateContent(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

client.on("messageCreate", async (message) => {
  const isBot = message.author.bot;
  if (isBot) return;

  const content = await generateContent(message.content);
  if (content) {
    message.channel.send(content);
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
