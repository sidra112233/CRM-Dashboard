import { CallLog, Customer, User } from '../setup.js';

export async function listCalls(req, res) {
  const calls = await CallLog.findAll({ include: [Customer, User], order: [['id','DESC']] });
  res.json(calls);
}

export async function createCall(req, res) {
  const { direction, from_number, to_number, disposition, duration_sec, notes, customer_id } = req.body;
  const call = await CallLog.create({ direction, from_number, to_number, disposition, duration_sec, notes, customer_id, agent_id: req.user.id });
  res.status(201).json(call);
}
