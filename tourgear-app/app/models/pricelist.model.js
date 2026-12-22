const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define("pricelist", {
    category: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false }
  });
