import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class School extends Model {
    static associate(models) {
      School.hasMany(models.User, { foreignKey: 'school_id', as: 'users' });   
    }
  }

  School.init({
    name: { type: DataTypes.STRING, allowNull: false },
    logo_url: { type: DataTypes.STRING, allowNull: true },
    education_level: { type: DataTypes.STRING, allowNull: false },
    lowest_class: { type: DataTypes.STRING, allowNull: false },
    city: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    session_start_month: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 12 } },
    size_range: { type: DataTypes.STRING, allowNull: false },
    fee_due_day: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 10 },               
    late_fine_amount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },           
    sibling_discount_percent: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },   
    next_admission_no: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },          
  }, {
    sequelize,
    modelName: 'School',
    tableName: 'schools',   
    underscored: true,      
  });

  return School;
};