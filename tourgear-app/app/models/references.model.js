module.exports = (db) => {
  db.goodsGroup.belongsTo(db.goodsGroup, { foreignKey: "baseGoodsGroup", onDelete: "CASCADE" });
  db.goods.belongsTo(db.goodsGroup, { foreignKey: "goodsGroup", onDelete: "RESTRICT" });
  db.pricelistGoods.belongsTo(db.pricelist, { foreignKey: "priceList", onDelete: "RESTRICT" });
  db.pricelistGoods.belongsTo(db.goods, { foreignKey: "goods", onDelete: "RESTRICT" });
  db.purchase.belongsTo(db.pricelist, { foreignKey: "priceList", onDelete: "RESTRICT" });
  db.purchaseGoods.belongsTo(db.purchase, { foreignKey: "purchaseId", onDelete: "RESTRICT" });
  db.purchaseGoods.belongsTo(db.goods, { foreignKey: "goods", onDelete: "RESTRICT" });
};
