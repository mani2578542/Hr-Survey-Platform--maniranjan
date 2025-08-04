// module.exports = (sequelize, DataTypes) => {
//   const EmployeeSurvey = sequelize.define('EmployeeSurvey', {
//     employeeId: DataTypes.INTEGER,
//     responses: DataTypes.JSONB,
//     aiInsights: DataTypes.JSONB
//   });

//   EmployeeSurvey.associate = models => {
//     EmployeeSurvey.belongsTo(models.Employee, { foreignKey: 'employeeId' });
//   };

//   return EmployeeSurvey;
// };

module.exports = (sequelize, DataTypes) => {
  const EmployeeSurvey = sequelize.define('EmployeeSurvey', {
    employeeId: DataTypes.INTEGER,
    responses: DataTypes.JSONB,
    aiInsights: DataTypes.JSONB
  });

  EmployeeSurvey.associate = models => {
    // Use 'as' to ensure correct aliasing for eager loading
    EmployeeSurvey.belongsTo(models.Employee, { foreignKey: 'employeeId', as: 'Employee' });
  };

  return EmployeeSurvey;
};