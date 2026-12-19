module.exports = (sequelize, Sequelize) => {
  const Author = sequelize.define("author", {
    fullName: { type: Sequelize.STRING(100), allowNull: false, unique: true },
    country: { type: Sequelize.STRING(50), allowNull: true },
    biography: { type: Sequelize.STRING(500), allowNull: true }
  });

  return Author;
};
