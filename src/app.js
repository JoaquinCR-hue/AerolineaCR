const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const sequelize = require('./config/db'); // Importamos la configuración de la base de datos
require('./index'); // Importamos el Hub de Modelos y Asociaciones
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors({
    origin: 'http://localhost:5173', // Ajustar al puerto de tu frontend
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/vuelos', require('./routes/vuelosRoutes'));
app.use('/api/reservas', require('./routes/reservasRoutes'));

app.get('/', (req, res) => {
    res.send('API de Lacsa Aerolínea en funcionamiento (Estructura Profesional) ✈️');
});

// Middleware para manejo de errores centralizado
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

// Sincronizar base de datos e iniciar servidor
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true })
    .then(() => {
        console.log('✅ Base de datos sincronizada correctamente');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Error al sincronizar la base de datos:', err);
    });

module.exports = app;
