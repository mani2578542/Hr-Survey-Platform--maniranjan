// module.exports = (sequelize, DataTypes) => {
//   const EmployeeGroup = sequelize.define("EmployeeGroup", {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     surveyToken: DataTypes.STRING,
//     status: { type: DataTypes.STRING, defaultValue: "pending" }
//   });
//   return EmployeeGroup;
// };

module.exports = (sequelize, DataTypes) => {
  const EmployeeGroup = sequelize.define("EmployeeGroup", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    EmployeeId: { type: DataTypes.INTEGER, allowNull: false },  // <-- Add this
    GroupId: { type: DataTypes.INTEGER, allowNull: false },     // <-- Add this
    surveyToken: DataTypes.STRING,
    status: { type: DataTypes.STRING, defaultValue: "pending" }
  });
  return EmployeeGroup;
};