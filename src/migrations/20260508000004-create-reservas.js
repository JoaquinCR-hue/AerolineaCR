'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('reservas', {
      id_reserva: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      id_usuario: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'usuarios',
          key: 'id_usuario'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_vuelo: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'vuelos',
          key: 'id_vuelo'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      fecha_reserva: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      estado: {
        type: Sequelize.ENUM('PENDIENTE', 'CONFIRMADA', 'CANCELADA'),
        defaultValue: 'CONFIRMADA'
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('reservas');
  }
};
