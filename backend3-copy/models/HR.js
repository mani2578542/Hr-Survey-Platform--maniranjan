module.exports = (sequelize, DataTypes) => {
  const HR = sequelize.define('HR', {
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    password: DataTypes.STRING
  });

  HR.associate = models => {
    HR.hasMany(models.Group, { foreignKey: 'hrId' });
  };

  return HR;
};