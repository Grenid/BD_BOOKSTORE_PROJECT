module.exports = (sequelize, Sequelize) => {
  const SaleItem = sequelize.define("sale_item", {
    qty: { type: Sequelize.INTEGER, allowNull: false },
    salePrice: { type: Sequelize.DECIMAL(8, 2), allowNull: false }
  });

  return SaleItem;
};
