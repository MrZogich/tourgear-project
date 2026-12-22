const { Op } = require("sequelize");

module.exports = (Model, title) => {
  const fail = (res, err) =>
    res.status(/Validation|Constraint/.test(err.name) ? 400 : 500).send({ message: err.message });
  const notFound = (res, id) => res.status(404).send({ message: `${title} id=${id} не найден` });

  return {
    create: (req, res) => Model.create(req.body).then((d) => res.status(201).send(d)).catch((e) => fail(res, e)),

    findAll: (req, res) => {
      const { name } = req.query;
      const where = name && Model.rawAttributes.name ? { name: { [Op.iLike]: `%${name}%` } } : {};
      Model.findAll({ where }).then((d) => res.send(d)).catch((e) => fail(res, e));
    },

    findAllPaged: (req, res) => {
      const page = Math.max(parseInt(req.query.page) || 1, 1);
      const size = Math.max(parseInt(req.query.size) || 10, 1);
      Model.findAndCountAll({ limit: size, offset: (page - 1) * size, order: [["id", "ASC"]] })
        .then(({ count, rows }) =>
          res.send({ totalItems: count, totalPages: Math.ceil(count / size), currentPage: page, items: rows }))
        .catch((e) => fail(res, e));
    },

    findOne: (req, res) =>
      Model.findByPk(req.params.id)
        .then((d) => (d ? res.send(d) : notFound(res, req.params.id)))
        .catch((e) => fail(res, e)),

    update: (req, res) =>
      Model.findByPk(req.params.id)
        .then(async (d) => (d ? res.send(await d.update(req.body)) : notFound(res, req.params.id)))
        .catch((e) => fail(res, e)),

    delete: (req, res) =>
      Model.destroy({ where: { id: req.params.id } })
        .then((n) => (n ? res.send({ message: `${title} удален` }) : notFound(res, req.params.id)))
        .catch((e) => fail(res, e)),

    deleteAll: (req, res) =>
      Model.destroy({ where: {} })
        .then((n) => res.send({ message: `Удалено записей: ${n}` }))
        .catch((e) => fail(res, e))
  };
};
