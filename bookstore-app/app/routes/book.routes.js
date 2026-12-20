module.exports = (app) => {
  const books = require("../controllers/book.controller.js");
  const router = require("express").Router();

  router.post("/", books.create);
  router.get("/", books.findAll);
  router.get("/:id/genrename", books.getGenreName);
  router.get("/:id/genre", books.getGenre);

  app.use("/api/books", router);
};
