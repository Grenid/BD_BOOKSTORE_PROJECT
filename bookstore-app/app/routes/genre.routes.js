/**
 * @swagger
 * components:
 *   schemas:
 *     Genre:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Fantasy
 *         description:
 *           type: string
 *           example: Root genre
 *         baseGenreId:
 *           type: integer
 *           nullable: true
 *           example: null
 */

/**
 * @swagger
 * /api/genres:
 *   get:
 *     summary: Retrieve a list of genres
 *     responses:
 *       200:
 *         description: A list of genres
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Genre'
 *   post:
 *     summary: Create a new genre
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Genre'
 *     responses:
 *       200:
 *         description: Genre created
 *
 * /api/genres/{id}:
 *   get:
 *     summary: Retrieve a single genre by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Genre ID
 *     responses:
 *       200:
 *         description: Genre object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Genre'
 */

module.exports = (app) => {
  const genres = require("../controllers/genre.controller.js");
  const router = require("express").Router();

  router.post("/", genres.create);
  router.get("/", genres.findAll);
  router.get("/:id", genres.findOne);
  router.put("/:id", genres.update);
  router.delete("/:id", genres.delete);
  router.delete("/", genres.deleteAll);

  app.use("/api/genres", router);
};
