// module.exports = (sequelize, DataTypes) => {
//   const GroupInsight = sequelize.define("GroupInsight", {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     groupId: { type: DataTypes.INTEGER, allowNull: false }, // <-- add this!
//     insight: DataTypes.TEXT
//   });
//   return GroupInsight;
// };

// models/GroupInsight.js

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
