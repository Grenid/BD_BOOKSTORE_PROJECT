module.exports = (sequelize, Sequelize) => {
  const Sale = sequelize.define("sale", {
    saleDate: { type: Sequelize.DATEONLY, allowNull: false },
    orderTime: { type: Sequelize.TIME, allowNull: false },
    paymentTime: { type: Sequelize.TIME, allowNull: true },
    issueTime: { type: Sequelize.TIME, allowNull: true },
    paymentMethod: { type: Sequelize.STRING(30), allowNull: false },
    status: { type: Sequelize.STRING(20), allowNull: false }
  });

  return Sale;
};
