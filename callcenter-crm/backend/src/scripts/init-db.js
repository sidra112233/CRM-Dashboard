import { sequelize, seedDefaultAdmin } from '../setup.js';

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    await seedDefaultAdmin();
    console.log('Database initialized.');
    process.exit(0);
  } catch (e) {
    console.error('DB init failed:', e);
    process.exit(1);
  }
})();
