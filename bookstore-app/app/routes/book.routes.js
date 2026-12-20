/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Retrieve a list of books
 *     responses:
 *       200:
 *         description: A list of books
 *   post:
 *     summary: Create a new book
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Dune
 *               genreId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Book created
 *
 * /api/books/{id}/genrename:
 *   get:
 *     summary: Get genre name for a book
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Genre name
 *
 * /api/books/{id}/genre:
 *   get:
 *     summary: Get full genre entity for a book
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Genre object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Genre'
 */

module.exports = (app) => {
  const books = require("../controllers/book.controller.js");
  const router = require("express").Router();

  router.post("/", books.create);
  router.get("/", books.findAll);
  router.get("/:id/genrename", books.getGenreName);
  router.get("/:id/genre", books.getGenre);

  app.use("/api/books", router);
};
