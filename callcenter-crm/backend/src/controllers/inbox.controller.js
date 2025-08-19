import { Message, Customer, User, Ticket } from '../setup.js';
import { io } from '../services/socket.service.js';

export async function listMessages(req, res) {
  const msgs = await Message.findAll({ include: [Customer, User, Ticket], order: [['id','DESC']], limit: 200 });
  res.json(msgs);
}

export async function sendWebchat(req, res) {
  const { body, customer_id, ticket_id } = req.body;
  const msg = await Message.create({ channel: 'WEBCHAT', direction: 'OUT', body, customer_id, ticket_id, agent_id: req.user.id });
  io.emit('message:new', msg.toJSON());
  res.status(201).json(msg);
}

// Simulate inbound webchat (demo only)
export async function demoInbound(req, res) {
  const { body, customer_id } = req.body;
  const msg = await Message.create({ channel: 'WEBCHAT', direction: 'IN', body, customer_id });
  io.emit('message:new', msg.toJSON());
  res.status(201).json(msg);
}
