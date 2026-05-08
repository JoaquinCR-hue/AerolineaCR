const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Vuelo extends Model {}

Vuelo.init({
    id_vuelo: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    numero_vuelo: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    origen: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    destino: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    fecha_salida: {
        type: DataTypes.DATE,
        allowNull: false
    },
    fecha_llegada: {
        type: DataTypes.DATE,
        allowNull: false
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    capacidad: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Vuelo',
    tableName: 'vuelos',
    timestamps: true
});

module.exports = Vuelo;
