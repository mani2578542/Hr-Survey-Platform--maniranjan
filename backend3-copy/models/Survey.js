module.exports = (sequelize, DataTypes) => {
  const Survey = sequelize.define('Survey', {
    title: DataTypes.STRING,
    description: DataTypes.STRING
  });

  Survey.associate = models => {
    Survey.hasMany(models.SurveyQuestion, { foreignKey: 'surveyId' });
    Survey.hasMany(models.Group, { foreignKey: 'surveyId' });
  };

  return Survey;
};