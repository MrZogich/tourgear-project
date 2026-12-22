const db = require("../models");
const crud = require("./crud");

Object.assign(exports, crud(db.pricelistGoods, "PricelistGoods"));
