module.exports = (sequelize, Sequelize) => {
  const Book = sequelize.define("book", {
    title: { type: Sequelize.STRING },
    isbn: { type: Sequelize.STRING },
    publisher: { type: Sequelize.STRING },
    publishYear: { type: Sequelize.INTEGER },
    retailPrice: { type: Sequelize.DECIMAL(8, 2) }
  });

  return Book;
};