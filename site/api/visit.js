const { redis, todayKst } = require("./_lib");

// GET: 값만 읽기, POST: 오늘·누적을 1씩 올리고 읽기
module.exports = async (req, res) => {
  const day = `visits:${todayKst()}`;
  try {
    const out = req.method === "POST"
      ? await redis(["INCR", day], ["EXPIRE", day, 172800], ["INCR", "visits:total"])
      : await redis(["GET", day], ["GET", "visits:total"]);
    if (!out) return res.status(503).json({});
    const [today, total] = req.method === "POST" ? [out[0], out[2]] : out;
    res.json({ today: Number(today) || 0, total: Number(total) || 0 });
  } catch { res.status(503).json({}); }
};
