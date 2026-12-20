module.exports = (sequelize, Sequelize) => {
  const Genre = sequelize.define("genre", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.STRING(500),
      allowNull: true
    },
    baseGenreId: {
      type: Sequelize.INTEGER,
      allowNull: true
    }
  });

  return Genre;
};
