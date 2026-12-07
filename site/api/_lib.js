// Upstash Redis REST를 fetch로 바로 부른다. 환경 변수가 없으면 null을 돌려주고 화면은 숫자를 숨긴다.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(...cmds) {
  if (!URL_ || !TOKEN) return null;
  const r = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).map(x => x.result);
}

const ip = req => String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
const todayKst = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);

module.exports = { redis, ip, todayKst };
