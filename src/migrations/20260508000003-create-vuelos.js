'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('vuelos', {
      id_vuelo: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      numero_vuelo: {
        type: Sequelize.STRING(20),
        allowNull: false
      },
      origen: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      destino: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      fecha_salida: {
        type: Sequelize.DATE,
        allowNull: false
      },
      fecha_llegada: {
        type: Sequelize.DATE,
        allowNull: false
      },
      precio: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      capacidad: {
        type: Sequelize.INTEGER,
        allowNull: false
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
    await queryInterface.dropTable('vuelos');
  }
};
