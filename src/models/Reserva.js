const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Reserva extends Model {}

Reserva.init({
    id_reserva: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    id_vuelo: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    fecha_reserva: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    estado: {
        type: DataTypes.ENUM('PENDIENTE', 'CONFIRMADA', 'CANCELADA'),
        defaultValue: 'CONFIRMADA'
    }
}, {
    sequelize,
    modelName: 'Reserva',
    tableName: 'reservas',
    timestamps: true
});

module.exports = Reserva;
