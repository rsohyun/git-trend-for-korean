const { redis, ip } = require("./_lib");

// GET: 숫자 읽기, POST {on:true|false}: 1 올리거나 내리기. 같은 IP는 2초에 한 번.
module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") {
      const out = await redis(["GET", "likes"]);
      return out ? res.json({ likes: Number(out[0]) || 0 }) : res.status(503).json({});
    }
    const gate = await redis(["SET", `like:ip:${ip(req)}`, "1", "NX", "EX", 2]);
    if (!gate) return res.status(503).json({});
    if (gate[0] !== "OK") return res.status(429).json({});
    let [n] = await redis([req.body?.on ? "INCR" : "DECR", "likes"]);
    if (n < 0) { await redis(["SET", "likes", 0]); n = 0; }
    res.json({ likes: n });
  } catch { res.status(503).json({}); }
};
