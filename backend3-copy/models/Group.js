module.exports = (sequelize, DataTypes) => {
  const Group = sequelize.define('Group', {
    name: DataTypes.STRING,
    surveyId: DataTypes.INTEGER,
    hrId: DataTypes.INTEGER
  });

  Group.associate = models => {
    Group.belongsTo(models.HR, { foreignKey: 'hrId' });
    Group.belongsTo(models.Survey, { foreignKey: 'surveyId' });
    Group.hasMany(models.Employee, { foreignKey: 'groupId' });
  };

  return Group;
};