const schemas = {
  "GoodsGroup": {
    "type": "object",
    "required": [
      "name"
    ],
    "properties": {
      "name": {
        "type": "string",
        "example": "text"
      },
      "description": {
        "type": "string",
        "example": "text"
      },
      "baseGoodsGroup": {
        "type": "integer",
        "example": 1
      }
    }
  },
  "Goods": {
    "type": "object",
    "required": [
      "name",
      "article",
      "producer",
      "goodsGroup"
    ],
    "properties": {
      "name": {
        "type": "string",
        "example": "text"
      },
      "article": {
        "type": "string",
        "example": "text"
      },
      "certificate": {
        "type": "integer",
        "example": 1
      },
      "producer": {
        "type": "string",
        "example": "text"
      },
      "description": {
        "type": "string",
        "example": "text"
      },
      "goodsGroup": {
        "type": "integer",
        "example": 1
      }
    }
  },
  "Pricelist": {
    "type": "object",
    "required": [
      "category",
      "date"
    ],
    "properties": {
      "category": {
        "type": "string",
        "example": "text"
      },
      "date": {
        "type": "string",
        "example": "2026-12-22"
      }
    }
  },
  "PricelistGoods": {
    "type": "object",
    "required": [
      "price",
      "priceList",
      "goods"
    ],
    "properties": {
      "price": {
        "type": "number",
        "example": 1500
      },
      "priceList": {
        "type": "integer",
        "example": 1
      },
      "goods": {
        "type": "integer",
        "example": 1
      }
    }
  },
  "Purchase": {
    "type": "object",
    "required": [
      "saleDate",
      "issueTime",
      "priceList"
    ],
    "properties": {
      "saleDate": {
        "type": "string",
        "example": "2026-12-22"
      },
      "issueTime": {
        "type": "string",
        "example": "10:00"
      },
      "payTime": {
        "type": "string",
        "example": "10:00"
      },
      "receiptTime": {
        "type": "string",
        "example": "10:00"
      },
      "priceList": {
        "type": "integer",
        "example": 1
      }
    }
  },
  "PurchaseGoods": {
    "type": "object",
    "required": [
      "amount",
      "purchaseId",
      "goods"
    ],
    "properties": {
      "amount": {
        "type": "integer",
        "example": 1
      },
      "purchaseId": {
        "type": "integer",
        "example": 1
      },
      "goods": {
        "type": "integer",
        "example": 1
      }
    }
  }
};
const custom = [["/api/goods/{id}/goodsgroupname", []], ["/api/goods/{id}/goodsgroup", []], ["/api/goods/search", ["producer"]], ["/api/goods/{id}/prices", []], ["/api/goodsgroups/{id}/subgroups", []], ["/api/goodsgroups/{id}/goods", []], ["/api/purchases/period", ["from", "to"]], ["/api/purchases/{id}/items", []]];

const json = (name) => ({ "application/json": { schema: { $ref: "#/components/schemas/" + name } } });
const par = (name, where, type = "string") => ({ name, in: where, required: where === "path", schema: { type } });
const op = (tag, summary, parameters = [], body) => ({
  tags: [tag], summary, parameters,
  ...(body && { requestBody: { required: true, content: json(body) } }),
  responses: { 200: { description: "OK" }, 400: { description: "Ошибка данных" }, 404: { description: "Не найдено" } }
});

const paths = {};
for (const name of Object.keys(schemas)) {
  const base = name === "Goods" ? "/api/goods" : `/api/${name.toLowerCase().replace(/s?$/, "s")}`;
  const url = base.replace("goodss", "goods");
  const id = [par("id", "path", "integer")];
  paths[url] = {
    get: op(name, "Список", /Goods/.test(name) ? [par("name", "query")] : []),
    post: { ...op(name, "Создать", [], name), responses: { 201: { description: "Создано", content: json(name) } } },
    delete: op(name, "Удалить все")
  };
  paths[url + "/{id}"] = {
    get: op(name, "Получить по id", id),
    put: op(name, "Изменить", id, name),
    delete: op(name, "Удалить по id", id)
  };
}
paths["/api/goods/paged"] = { get: op("Goods", "Постраничный список", [par("page", "query", "integer"), par("size", "query", "integer")]) };
for (const [url, query] of custom) {
  const params = query.map((q) => ({ ...par(q, "query"), required: q !== "producer" }));
  if (url.includes("{id}")) params.push(par("id", "path", "integer"));
  paths[url] = { get: op("Запросы", url, params) };
}

module.exports = {
  openapi: "3.0.0",
  info: { title: "TourGear API", version: "1.0.0", description: "API магазина туристического снаряжения" },
  paths,
  components: { schemas }
};
