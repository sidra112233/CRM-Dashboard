import { Customer } from '../setup.js';

export async function listCustomers(req, res) {
  const q = req.query.q;
  const where = q ? {
    name: { $like: `%${q}%` }
  } : {};
  const customers = await Customer.findAll({ order: [['id','DESC']] });
  res.json(customers);
}

export async function createCustomer(req, res) {
  const { name, phone, email, tags, notes } = req.body;
  const c = await Customer.create({ name, phone, email, tags, notes });
  res.status(201).json(c);
}

export async function updateCustomer(req, res) {
  const { id } = req.params;
  const c = await Customer.findByPk(id);
  if (!c) return res.status(404).json({ error: 'Not found' });
  const { name, phone, email, tags, notes } = req.body;
  if (name) c.name = name;
  if (phone) c.phone = phone;
  if (email) c.email = email;
  if (tags !== undefined) c.tags = tags;
  if (notes !== undefined) c.notes = notes;
  await c.save();
  res.json(c);
}

export async function deleteCustomer(req, res) {
  const { id } = req.params;
  const c = await Customer.findByPk(id);
  if (!c) return res.status(404).json({ error: 'Not found' });
  await c.destroy();
  res.json({ ok: true });
}
