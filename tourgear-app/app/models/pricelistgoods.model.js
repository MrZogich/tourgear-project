const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define("pricelistgoods", {
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
    priceList: { type: DataTypes.INTEGER, allowNull: false },
    goods: { type: DataTypes.INTEGER, allowNull: false }
  });
