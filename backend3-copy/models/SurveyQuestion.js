// module.exports = (sequelize, DataTypes) => {
//   const SurveyQuestion = sequelize.define('SurveyQuestion', {
//     questionText: DataTypes.STRING,
//     surveyId: DataTypes.INTEGER,
//   });

//   SurveyQuestion.associate = models => {
//     SurveyQuestion.belongsTo(models.Survey, { foreignKey: 'surveyId' });
//   };

//   return SurveyQuestion;
// };

module.exports = (sequelize, DataTypes) => {
  const SurveyQuestion = sequelize.define('SurveyQuestion', {
    questionText: DataTypes.STRING,
    surveyId: DataTypes.INTEGER,

    // 🔽 NEW FIELD TO IDENTIFY QUESTION TYPE
    type: {
      type: DataTypes.ENUM('scale', 'text'),
      allowNull: false,
      defaultValue: 'text'
    }
  });

  SurveyQuestion.associate = models => {
    SurveyQuestion.belongsTo(models.Survey, { foreignKey: 'surveyId' });
  
SurveyQuestion.hasMany(models.SurveyResponse, { foreignKey: 'SurveyQuestionId' });

  };

  return SurveyQuestion;
};
