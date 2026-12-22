const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define("purchasegoods", {
    amount: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
    purchaseId: { type: DataTypes.INTEGER, allowNull: false },
    goods: { type: DataTypes.INTEGER, allowNull: false }
  });
