// module.exports = (sequelize, DataTypes) => {
//   const EmployeeInsight = sequelize.define("EmployeeInsight", {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     insight: DataTypes.TEXT
//   });
//   return EmployeeInsight;
// };


module.exports = (sequelize, DataTypes) => {
  const EmployeeInsight = sequelize.define("EmployeeInsight", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    EmployeeId: { type: DataTypes.INTEGER, allowNull: false },   // <-- Add this
    insight: DataTypes.TEXT
  });
  return EmployeeInsight;
};