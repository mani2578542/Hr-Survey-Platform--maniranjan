module.exports = (sequelize, DataTypes) => {
  const SurveyResponse = sequelize.define("SurveyResponse", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    EmployeeId: { type: DataTypes.INTEGER, allowNull: false },
    SurveyQuestionId: { type: DataTypes.INTEGER, allowNull: false },

    // 🔽 NEW FIELDS
    scaleAnswer: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 1,
        max: 5
      }
    },
    textAnswer: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  });

  SurveyResponse.associate = (models) => {
    SurveyResponse.belongsTo(models.Employee, {
      foreignKey: {
        name: 'EmployeeId',
        allowNull: false,
      },
      onDelete: 'CASCADE',
    });

    SurveyResponse.belongsTo(models.SurveyQuestion, {
      foreignKey: {
        name: 'SurveyQuestionId',
        allowNull: false,
      },
      onDelete: 'CASCADE',
    });
  };






  return SurveyResponse;
};


