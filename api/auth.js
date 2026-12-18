const pusher = require('./_pusher');
const MAX_USERS = 5;

module.exports = async (req, res) => {
  const { socket_id, channel_name, username } = req.body || {};
  if (!socket_id || !channel_name || !username) return res.status(400).end();

  // 5 users limit
  try {
    const r = await pusher.get({ path: '/channels/presence-chat/users' });
    if (r.ok) {
      const data = await r.json();
      if (data.users && data.users.length >= MAX_USERS) {
        return res.status(403).json({ error: 'Room full (max 5 users)' });
      }
    }
  } catch (e) {}

  const name = String(username).slice(0, 20);
  const auth = pusher.authorizeChannel(socket_id, channel_name, {
    user_id: name + '-' + Math.random().toString(36).slice(2, 6),
    user_info: { name }
  });
  res.json(auth);
};
