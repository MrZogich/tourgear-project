const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  define: { underscored: true },
  port: dbConfig.port,

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.goodsGroup = require("./goods-group.model.js")(sequelize);
db.goods = require("./goods.model.js")(sequelize);
db.pricelist = require("./pricelist.model.js")(sequelize);
db.pricelistGoods = require("./pricelistgoods.model.js")(sequelize);
db.purchase = require("./purchase.model.js")(sequelize);
db.purchaseGoods = require("./purchasegoods.model.js")(sequelize);
require("./references.model.js")(db);

module.exports = db;
