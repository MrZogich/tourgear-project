const { QueryTypes } = require("sequelize");
const db = require("../models");

const raw = (model, sql, one) => (req, res) =>
  db.sequelize
    .query(sql, {
      model: db[model],
      mapToModel: true,
      type: QueryTypes.SELECT,
      replacements: { ...req.query, ...req.params, producer: `%${req.query.producer || ""}%` }
    })
    .then((rows) => {
      if (one && !rows.length) return res.status(404).send({ message: "Не найдено" });
      res.send(one ? rows[0] : rows);
    })
    .catch((err) => res.status(500).send({ message: err.message }));

exports.getGoodsGroupName = raw("goodsGroup",
  "SELECT gg.name FROM goodsgroups gg JOIN goods g ON gg.id = g.goods_group WHERE g.id = :id", true);
exports.getGoodsGroup = raw("goodsGroup",
  "SELECT gg.* FROM goodsgroups gg JOIN goods g ON gg.id = g.goods_group WHERE g.id = :id", true);
exports.searchGoods = raw("goods",
  "SELECT * FROM goods WHERE producer ILIKE :producer ORDER BY name");
exports.getPrices = raw("pricelistGoods",
  "SELECT * FROM pricelistgoods WHERE goods = :id ORDER BY price_list");
exports.getSubgroups = raw("goodsGroup",
  "SELECT * FROM goodsgroups WHERE base_goods_group = :id ORDER BY name");
exports.getGroupGoods = raw("goods",
  "SELECT * FROM goods WHERE goods_group = :id ORDER BY name");
exports.getPurchasesByPeriod = raw("purchase",
  "SELECT * FROM purchases WHERE sale_date BETWEEN :from AND :to ORDER BY sale_date");
exports.getPurchaseItems = raw("purchaseGoods",
  "SELECT * FROM purchasegoods WHERE purchase_id = :id");
