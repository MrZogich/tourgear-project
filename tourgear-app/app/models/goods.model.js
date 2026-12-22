const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define("goods", {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    article: { type: DataTypes.STRING, allowNull: false, unique: true },
    certificate: { type: DataTypes.INTEGER, allowNull: true },
    producer: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: true },
    goodsGroup: { type: DataTypes.INTEGER, allowNull: false }
  });
