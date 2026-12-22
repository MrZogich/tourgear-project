module.exports = (app) => {
  const c = require("../controllers/goods.controller.js");
  const router = require("express").Router();
  const q = require("../controllers/queries.controller.js");
  router.get("/paged", c.findAllPaged);
  router.get("/search", q.searchGoods);
  router.get("/:id/goodsgroupname", q.getGoodsGroupName);
  router.get("/:id/goodsgroup", q.getGoodsGroup);
  router.get("/:id/prices", q.getPrices);
  router.post("/", c.create);
  router.get("/", c.findAll);
  router.get("/:id", c.findOne);
  router.put("/:id", c.update);
  router.delete("/:id", c.delete);
  router.delete("/", c.deleteAll);
  app.use("/api/goods", router);
};
