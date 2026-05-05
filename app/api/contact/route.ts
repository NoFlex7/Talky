export async function POST(req: Request) {
  const { name, phone, message } = await req.json();

  const text = `
📩 New Message

👤 Name: ${name}
📱 Phone: ${phone}
💬 Message: ${message}
`;

  const botToken = "8718261354:AAGmRi-hXyQbE-BOsPs2PV1-Oe0cO8NV7A4";
  const chatId = "8157466717";

  const res = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    }
  );

  return Response.json({ ok: true });
}