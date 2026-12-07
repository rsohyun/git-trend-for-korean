const nodemailer = require("nodemailer");
const { redis, ip } = require("./_lib");

const LIMIT = 5; // 같은 IP는 1시간에 5통

// 입력 검사. 통과하면 null, 아니면 오류 문구.
function check({ message, email } = {}) {
  if (typeof message !== "string" || !message.trim()) return "의견을 입력해 주세요.";
  if (message.length > 2000) return "의견은 2,000자까지 쓸 수 있어요.";
  if (email && (typeof email !== "string" || email.length > 200 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)))
    return "메일 주소를 확인해 주세요.";
  return null;
}

async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({});
  const body = req.body || {};
  if (body.website) return res.json({ ok: true }); // honeypot: 봇에게는 성공처럼 보인다
  const err = check(body);
  if (err) return res.status(400).json({ error: err });
  const { GMAIL_USER, GMAIL_APP_PASSWORD, MAIL_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !MAIL_TO) return res.status(503).json({ error: "지금은 의견을 받을 수 없어요." });
  try {
    const key = `fb:ip:${ip(req)}`;
    const out = await redis(["INCR", key], ["EXPIRE", key, 3600, "NX"]);
    if (out && out[0] > LIMIT) return res.status(429).json({ error: "잠시 뒤에 다시 보내 주세요." });
    await nodemailer.createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD } }).sendMail({
      from: GMAIL_USER,
      to: MAIL_TO,
      replyTo: body.email || undefined,
      subject: "[Github 트렌딩] 사이트 의견",
      text: `${body.message}\n\n답장받을 메일: ${body.email || "(없음)"}`,
    });
    res.json({ ok: true });
  } catch { res.status(500).json({ error: "메일을 보내지 못했어요. 잠시 뒤에 다시 시도해 주세요." }); }
}

module.exports = handler;
module.exports.check = check;
