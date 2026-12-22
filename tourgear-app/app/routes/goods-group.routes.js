module.exports = (app) => {
  const c = require("../controllers/goods-group.controller.js");
  const router = require("express").Router();
  const q = require("../controllers/queries.controller.js");
  router.get("/:id/subgroups", q.getSubgroups);
  router.get("/:id/goods", q.getGroupGoods);
  router.post("/", c.create);
  router.get("/", c.findAll);
  router.get("/:id", c.findOne);
  router.put("/:id", c.update);
  router.delete("/:id", c.delete);
  router.delete("/", c.deleteAll);
  app.use("/api/goodsgroups", router);
};
