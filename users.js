const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'your-secret-key'; // Use env var in production

// Mock users (in production, use a database)
const users = [
  { id: 1, username: 'admin', password: bcrypt.hashSync('adminpass', 10), role: 'admin' },
  { id: 2, username: 'user1', password: bcrypt.hashSync('userpass', 10), role: 'user' },
  { id: 3, username: 'user2', password: bcrypt.hashSync('userpass', 10), role: 'user' },
];

const login = async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
};

const logout = (req, res) => {
  // In a real app, invalidate token (e.g., via blacklist)
  res.json({ message: 'Logged out' });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
};

module.exports = { users, login, logout, verifyToken };