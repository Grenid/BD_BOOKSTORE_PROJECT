module.exports = (db) => {
  // Рекурсивная связь жанров (E1 -> E1)
  db.genres.belongsTo(db.genres, {
    as: "baseGenre",
    foreignKey: "baseGenreId",
    onDelete: "CASCADE"
  });

  // Жанр -> Книга (1:N)
  db.genres.hasMany(db.books, {
    foreignKey: { name: "genreId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.books.belongsTo(db.genres, {
    foreignKey: { name: "genreId", allowNull: false },
    onDelete: "RESTRICT"
  });

  // Автор <-> Книга через Авторство книги (M:N)
  db.books.belongsToMany(db.authors, {
    through: db.bookAuthors,
    foreignKey: "bookId",
    otherKey: "authorId"
  });
  db.authors.belongsToMany(db.books, {
    through: db.bookAuthors,
    foreignKey: "authorId",
    otherKey: "bookId"
  });

  // Покупатель -> Продажа (0..1:N)
  db.customers.hasMany(db.sales, {
    foreignKey: { name: "customerId", allowNull: true },
    onDelete: "SET NULL"
  });
  db.sales.belongsTo(db.customers, {
    foreignKey: { name: "customerId", allowNull: true },
    onDelete: "SET NULL"
  });

  // Продажа <-> Книга через Позицию продажи (M:N)
  db.sales.belongsToMany(db.books, {
    through: db.saleItems,
    foreignKey: "saleId",
    otherKey: "bookId"
  });
  db.books.belongsToMany(db.sales, {
    through: db.saleItems,
    foreignKey: "bookId",
    otherKey: "saleId"
  });
};
