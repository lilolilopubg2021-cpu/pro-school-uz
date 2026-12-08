import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const course = String(body.course || "").trim();
    const groupLang = String(body.groupLang || "").trim();
    const quizResult = String(body.quizResult || "").trim();
    const note = String(body.note || "").trim();

    if (fullName.length < 2 || phone.replace(/\D/g, "").length < 9) {
      return NextResponse.json(
        { ok: false, error: "Ism va telefon raqamni to'g'ri kiriting." },
        { status: 400 }
      );
    }

    const lines = [
      "Pro School saytidan yangi ariza:",
      `Ism: ${fullName}`,
      `Telefon: ${phone}`,
      `Kurs: ${course}`,
      `Guruh: ${groupLang}`,
    ];
    if (quizResult) lines.push(`Test natijasi: ${quizResult}`);
    if (note) lines.push(`Izoh: ${note}`);
    const formatted = lines.join("\n");

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (botToken && chatId) {
      const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: formatted }),
      });
      if (!tgRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Telegram serveriga yuborishda xato." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, delivered: "telegram", formatted });
    }

    return NextResponse.json({ ok: true, delivered: "preview", formatted });
  } catch {
    return NextResponse.json(
      { ok: false, error: "So'rovni o'qib bo'lmadi." },
      { status: 400 }
    );
  }
}