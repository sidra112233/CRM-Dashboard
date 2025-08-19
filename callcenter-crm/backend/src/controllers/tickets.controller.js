import { Ticket, Customer } from '../setup.js';

export async function listTickets(req, res) {
  const tickets = await Ticket.findAll({ include: Customer, order: [['id','DESC']] });
  res.json(tickets);
}

export async function createTicket(req, res) {
  const { subject, customer_id, priority } = req.body;
  const t = await Ticket.create({ subject, customer_id, priority: priority || 'LOW' });
  res.status(201).json(t);
}

export async function updateTicket(req, res) {
  const { id } = req.params;
  const t = await Ticket.findByPk(id);
  if (!t) return res.status(404).json({ error: 'Not found' });
  const { subject, status, priority } = req.body;
  if (subject) t.subject = subject;
  if (status) t.status = status;
  if (priority) t.priority = priority;
  await t.save();
  res.json(t);
}

export async function deleteTicket(req, res) {
  const { id } = req.params;
  const t = await Ticket.findByPk(id);
  if (!t) return res.status(404).json({ error: 'Not found' });
  await t.destroy();
  res.json({ ok: true });
}
