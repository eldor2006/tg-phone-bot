const { Telegraf, Markup } = require('telegraf');

// 🔹 Bot token va admin ID (o'zingniki qo'y)
const BOT_TOKEN = '8033541314:AAEY2AA_gWvxMRS9oYrHpJFw3lPrRlgBsXQ';
const ADMIN_ID =7225003837; // bu yerga o'zingning Telegram ID'ing

const bot = new Telegraf(BOT_TOKEN);

// /start komandasi
bot.start((ctx) => {
  ctx.reply(
    '📦 Assalomu alaykum!\n\nVS Code uchun turli proyektlarni olish uchun telefon raqamingizni tasdiqlang.',
    Markup.keyboard([
      Markup.button.contactRequest('📱 Telefon raqamimni yuborish')
    ]).oneTime().resize()
  );
});

// Telefon raqam yuborilganda
bot.on('contact', (ctx) => {
  const contact = ctx.message.contact;

  // Agar foydalanuvchi o'z raqamini yubormagan bo'lsa
  if (contact.user_id !== ctx.from.id) {
    return ctx.reply('❌ Faqat o‘zingizning raqamingizni yuboring.');
  }

  // 🔹 Admin'ga xabar yuborish
  bot.telegram.sendMessage(
    ADMIN_ID,
    `📩 Yangi foydalanuvchi ma'lumoti:\n\n` +
    `🆔 ID: ${ctx.from.id}\n` +
    `👤 Ism: ${ctx.from.first_name || ''} ${ctx.from.last_name || ''}\n` +
    `🏷 Username: @${ctx.from.username || 'yo‘q'}\n` +
    `📱 Telefon: ${contact.phone_number}`
  );

  // 🔹 Foydalanuvchini chalg‘itish
  ctx.reply('✅ Rahmat! Mana siz so‘ragan kanal:\n\n👉 t.me/Vs_Kodmark');
});

bot.launch();
console.log('Bot ishga tushdi...');
