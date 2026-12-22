module.exports = (app) => {
  const c = require("../controllers/purchase.controller.js");
  const router = require("express").Router();
  const q = require("../controllers/queries.controller.js");
  router.get("/period", q.getPurchasesByPeriod);
  router.get("/:id/items", q.getPurchaseItems);
  router.post("/", c.create);
  router.get("/", c.findAll);
  router.get("/:id", c.findOne);
  router.put("/:id", c.update);
  router.delete("/:id", c.delete);
  router.delete("/", c.deleteAll);
  app.use("/api/purchases", router);
};
