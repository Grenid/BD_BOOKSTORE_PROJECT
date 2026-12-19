const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.genres = require("./genre.model.js")(sequelize, Sequelize);
db.authors = require("./author.model.js")(sequelize, Sequelize);
db.books = require("./book.model.js")(sequelize, Sequelize);
db.customers = require("./customer.model.js")(sequelize, Sequelize);
db.sales = require("./sale.model.js")(sequelize, Sequelize);
db.bookAuthors = require("./book-author.model.js")(sequelize, Sequelize);
db.saleItems = require("./sale-item.model.js")(sequelize, Sequelize);

// Связи предметной области «Книжный магазин»
db.genres.hasMany(db.books, { foreignKey: { name: "genreId", allowNull: false }, onDelete: "RESTRICT" });
db.books.belongsTo(db.genres, { foreignKey: { name: "genreId", allowNull: false }, onDelete: "RESTRICT" });

db.books.belongsToMany(db.authors, { through: db.bookAuthors, foreignKey: "bookId", otherKey: "authorId" });
db.authors.belongsToMany(db.books, { through: db.bookAuthors, foreignKey: "authorId", otherKey: "bookId" });

db.customers.hasMany(db.sales, { foreignKey: { name: "customerId", allowNull: true }, onDelete: "SET NULL" });
db.sales.belongsTo(db.customers, { foreignKey: { name: "customerId", allowNull: true }, onDelete: "SET NULL" });

db.sales.belongsToMany(db.books, { through: db.saleItems, foreignKey: "saleId", otherKey: "bookId" });
db.books.belongsToMany(db.sales, { through: db.saleItems, foreignKey: "bookId", otherKey: "saleId" });

module.exports = db;
