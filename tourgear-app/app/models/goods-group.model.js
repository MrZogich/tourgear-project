const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define("goodsgroup", {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.STRING, allowNull: true },
    baseGoodsGroup: { type: DataTypes.INTEGER, allowNull: true }
  });
