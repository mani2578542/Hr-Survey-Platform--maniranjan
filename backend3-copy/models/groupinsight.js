
module.exports = (sequelize, DataTypes) => {
  const GroupInsight = sequelize.define("GroupInsight", {
    groupId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true
    },
    insight: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    insightEmployeesCount: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    lastInsightText: {
      type: DataTypes.TEXT, // Stores the full string that was used to generate the group insight
      allowNull: false
    }
  });

  return GroupInsight;
};
