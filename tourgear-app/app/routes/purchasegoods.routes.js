module.exports = (app) => {
  const c = require("../controllers/purchasegoods.controller.js");
  const router = require("express").Router();
  router.post("/", c.create);
  router.get("/", c.findAll);
  router.get("/:id", c.findOne);
  router.put("/:id", c.update);
  router.delete("/:id", c.delete);
  router.delete("/", c.deleteAll);
  app.use("/api/purchasegoods", router);
};
