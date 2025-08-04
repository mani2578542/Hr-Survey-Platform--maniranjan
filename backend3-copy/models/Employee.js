module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    groupId: DataTypes.INTEGER,
    surveyToken: DataTypes.STRING,
    surveyStatus: {
      type: DataTypes.ENUM('pending', 'complete'),
      defaultValue: 'pending'
    }
  });

  Employee.associate = models => {
    Employee.belongsTo(models.Group, { foreignKey: 'groupId' });
    // Use 'as' to ensure correct aliasing for eager loading
    Employee.hasOne(models.EmployeeSurvey, { foreignKey: 'employeeId', as: 'EmployeeSurvey' });
      Employee.hasMany(models.SurveyResponse, { foreignKey: 'EmployeeId' });
  };

  return Employee;
};