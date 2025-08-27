const { sequelize } = require('../models');

(async () => {
  await sequelize.sync({ force: true }); // Crea tablas
  console.log('✅ Base de datos sincronizada');
  process.exit(0);
})();