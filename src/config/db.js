const { Sequelize } = require('sequelize');
const config = require('./config'); // Importamos la configuración
const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
    dbConfig.database,
    dbConfig.username,
    dbConfig.password,
    {
        host: dbConfig.host,
        dialect: dbConfig.dialect,
        logging: false,
        define: {
            timestamps: true,
            underscored: true
        }
    }
);

// Probar la conexión
sequelize.authenticate()
    .then(() => {
        console.log('✅ Conectado a la base de datos MySQL con Sequelize');
    })
    .catch(err => {
        console.error('❌ Error al conectar con Sequelize:', err.message);
    });

module.exports = sequelize;
