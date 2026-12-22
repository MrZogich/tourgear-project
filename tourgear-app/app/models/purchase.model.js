const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define("purchase", {
    saleDate: { type: DataTypes.DATEONLY, allowNull: false },
    issueTime: { type: DataTypes.TIME, allowNull: false },
    payTime: { type: DataTypes.TIME, allowNull: true },
    receiptTime: { type: DataTypes.TIME, allowNull: true },
    priceList: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    validate: {
      times() {
        const sec = (t) => t.split(":").reduce((s, v, i) => s + v * [3600, 60, 1][i], 0);
        if (this.payTime) {
          const d = sec(this.payTime) - sec(this.issueTime);
          if (d <= 0 || d > 3600) throw new Error("Оплата: позже выписки и не позднее 1 часа");
        }
        if (this.receiptTime && (!this.payTime || sec(this.receiptTime) <= sec(this.payTime)))
          throw new Error("Получение товара возможно только после оплаты");
      }
    }
  });
