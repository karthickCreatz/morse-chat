const pusher = require('./_pusher');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { user, morse } = req.body || {};
  if (!user || !morse || !/^[.\-\/ ]+$/.test(morse) || morse.length > 800) {
    return res.status(400).json({ error: 'Invalid message' });
  }
  await pusher.trigger('presence-chat', 'msg', {
    user: String(user).slice(0, 20),
    morse,
    t: Date.now()
  });
  res.json({ ok: true });
};
