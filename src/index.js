// Importación de los modelos
const Role = require("./models/Role");
const Usuario = require("./models/Usuario");
const Vuelo = require("./models/Vuelo");
const Reserva = require("./models/Reserva");

// Definición de asociaciones (Relaciones)

// Usuario <-> Role
Usuario.belongsTo(Role, {
    foreignKey: "id_rol",
    targetKey: "id",
    as: "rol",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

Role.hasMany(Usuario, {
    foreignKey: "id_rol",
    sourceKey: "id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

// Reserva <-> Usuario
Reserva.belongsTo(Usuario, {
    foreignKey: "id_usuario",
    as: "usuario",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

Usuario.hasMany(Reserva, {
    foreignKey: "id_usuario",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

// Reserva <-> Vuelo
Reserva.belongsTo(Vuelo, {
    foreignKey: "id_vuelo",
    as: "vuelo",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

Vuelo.hasMany(Reserva, {
    foreignKey: "id_vuelo",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

// Exportación de modelos para uso centralizado
module.exports = {
    Role,
    Usuario,
    Vuelo,
    Reserva
};
