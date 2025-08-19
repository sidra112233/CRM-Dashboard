import { Team } from '../setup.js';

export async function listTeams(req, res) {
  const teams = await Team.findAll({ order: [['id','ASC']] });
  res.json(teams);
}

export async function createTeam(req, res) {
  const { name } = req.body;
  const t = await Team.create({ name });
  res.status(201).json(t);
}
