import dotenv from 'dotenv';
dotenv.config();
import { Sequelize, DataTypes } from 'sequelize';
import bcrypt from 'bcryptjs';

export const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  dialect: 'mysql',
  logging: false,
  define: { freezeTableName: true, underscored: false }
});

// Models
export const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(120), allowNull: false },
  email: { type: DataTypes.STRING(160), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('ADMIN','SUPERVISOR','AGENT'), defaultValue: 'AGENT' },
  status: { type: DataTypes.ENUM('ONLINE','OFFLINE','BUSY','AWAY'), defaultValue: 'OFFLINE' }
}, { timestamps: true });

export const Team = sequelize.define('Team', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(120), allowNull: false }
}, { timestamps: true });

User.belongsTo(Team, { foreignKey: { name: 'team_id', allowNull: true } });
Team.hasMany(User, { foreignKey: { name: 'team_id', allowNull: true } });

export const Customer = sequelize.define('Customer', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(160), allowNull: false },
  phone: { type: DataTypes.STRING(40) },
  email: { type: DataTypes.STRING(160) },
  tags: { type: DataTypes.JSON, allowNull: true },
  notes: { type: DataTypes.TEXT, allowNull: true }
}, { timestamps: true });

export const Ticket = sequelize.define('Ticket', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  subject: { type: DataTypes.STRING(200), allowNull: false },
  status: { type: DataTypes.ENUM('OPEN','PENDING','RESOLVED','CLOSED'), defaultValue: 'OPEN' },
  priority: { type: DataTypes.ENUM('LOW','MEDIUM','HIGH','URGENT'), defaultValue: 'LOW' }
}, { timestamps: true });

Ticket.belongsTo(Customer, { foreignKey: { name: 'customer_id', allowNull: false } });
Customer.hasMany(Ticket, { foreignKey: { name: 'customer_id', allowNull: false } });

export const CallLog = sequelize.define('CallLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  direction: { type: DataTypes.ENUM('INBOUND','OUTBOUND'), allowNull: false },
  from_number: { type: DataTypes.STRING(40) },
  to_number: { type: DataTypes.STRING(40) },
  disposition: { type: DataTypes.STRING(80) },
  duration_sec: { type: DataTypes.INTEGER, defaultValue: 0 },
  notes: { type: DataTypes.TEXT }
}, { timestamps: true });

CallLog.belongsTo(Customer, { foreignKey: { name: 'customer_id', allowNull: true } });
CallLog.belongsTo(User, { foreignKey: { name: 'agent_id', allowNull: true } });

export const Message = sequelize.define('Message', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  channel: { type: DataTypes.ENUM('WEBCHAT','WHATSAPP','EMAIL'), allowNull: false },
  direction: { type: DataTypes.ENUM('IN','OUT'), allowNull: false },
  body: { type: DataTypes.TEXT, allowNull: false }
}, { timestamps: true });

Message.belongsTo(Customer, { foreignKey: { name: 'customer_id', allowNull: true } });
Message.belongsTo(User, { foreignKey: { name: 'agent_id', allowNull: true } });
Message.belongsTo(Ticket, { foreignKey: { name: 'ticket_id', allowNull: true } });

export async function seedDefaultAdmin() {
  const count = await User.count();
  if (count === 0) {
    const hash = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Admin',
      email: 'admin@crm.local',
      password_hash: hash,
      role: 'ADMIN',
      status: 'ONLINE'
    });
    console.log('Seeded default admin: admin@crm.local / admin123');
  }
}
