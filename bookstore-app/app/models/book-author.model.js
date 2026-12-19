module.exports = (sequelize, Sequelize) => {
  const BookAuthor = sequelize.define("book_author", {
    authorOrder: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 }
  });

  return BookAuthor;
};
