import { User, Team } from '../setup.js';
import bcrypt from 'bcryptjs';

export async function me(req, res) {
  const user = await User.findByPk(req.user.id, { include: Team });
  res.json(user);
}

export async function listUsers(req, res) {
  const users = await User.findAll({ include: Team, order: [['id','DESC']] });
  res.json(users);
}

export async function createUser(req, res) {
  const { name, email, password, role, team_id } = req.body;
  const hash = await bcrypt.hash(password || 'password123', 10);
  const user = await User.create({ name, email, password_hash: hash, role: role || 'AGENT', team_id });
  res.status(201).json(user);
}

export async function updateUser(req, res) {
  const { id } = req.params;
  const { name, email, password, role, team_id, status } = req.body;
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  if (password) user.password_hash = await bcrypt.hash(password, 10);
  if (name) user.name = name;
  if (email) user.email = email;
  if (role) user.role = role;
  if (team_id !== undefined) user.team_id = team_id;
  if (status) user.status = status;
  await user.save();
  res.json(user);
}

export async function deleteUser(req, res) {
  const { id } = req.params;
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  await user.destroy();
  res.json({ ok: true });
}
