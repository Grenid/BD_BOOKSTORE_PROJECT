const db = require("../models");
const Book = db.books;
const Genre = db.genres;
const { QueryTypes } = db.Sequelize;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.title) {
    res.status(400).send({ message: "Title can not be empty!" });
    return;
  }

  Book.create({
    title: req.body.title,
    genreId: req.body.genreId
  })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating Book." }));
};

exports.findAll = (req, res) => {
  const title = req.query.title;
  const condition = title ? { title: { [Op.iLike]: `%${title}%` } } : null;

  Book.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving books." }));
};

exports.getGenreName = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT g.name FROM genres g LEFT JOIN books b ON g.id = b.genre_id WHERE b.id = :id",
      {
        replacements: { id },
        type: QueryTypes.SELECT
      }
    )
    .then((result) => {
      if (!result.length) {
        res.status(404).send({ message: `Book with id=${id} not found.` });
        return;
      }
      res.send({ name: result[0].name || "NO_NAME_ERROR" });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting genre name."
      });
    });
};

exports.getGenre = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT g.* FROM genres g LEFT JOIN books b ON g.id = b.genre_id WHERE b.id = :id",
      {
        model: Genre,
        mapToModel: true,
        replacements: { id },
        type: QueryTypes.SELECT
      }
    )
    .then((result) => {
      if (!result.length) {
        res.status(404).send({ message: `Book with id=${id} not found.` });
        return;
      }
      res.send(result[0]);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting genre."
      });
    });
};
