const db = require("../models");
const Genre = db.genres;
const Op = db.Sequelize.Op;

// Создать новый жанр
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Name can not be empty!" });
    return;
  }

  const genre = {
    name: req.body.name,
    description: req.body.description ?? null,
    baseGenreId: req.body.baseGenreId ?? null
  };

  Genre.create(genre)
    .then((data) => res.send(data))
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Genre."
      });
    });
};

// Получить все жанры (с опциональным фильтром ?name=...)
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Genre.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving genres."
      });
    });
};

// Получить жанр по id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Genre.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Genre with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: `Error retrieving Genre with id=${id}.` });
    });
};

// Обновить жанр по id
exports.update = (req, res) => {
  const id = req.params.id;

  Genre.update(req.body, { where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "Genre was updated successfully." });
      else res.send({ message: `Cannot update Genre with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: `Error updating Genre with id=${id}.` });
    });
};

// Удалить жанр по id
exports.delete = (req, res) => {
  const id = req.params.id;

  Genre.destroy({ where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "Genre was deleted successfully!" });
      else res.send({ message: `Cannot delete Genre with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: `Could not delete Genre with id=${id}.` });
    });
};

// Удалить все жанры
exports.deleteAll = (req, res) => {
  Genre.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Genres were deleted successfully!` }))
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all genres."
      });
    });
};