import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class User extends Model {
    static associate(models) {
      User.belongsTo(models.School, { foreignKey: 'school_id', as: 'school' }); 
    }
  }

  User.init({
    school_id: { type: DataTypes.INTEGER, allowNull: true },                     
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { isIn: [['owner', 'teacher']] },                            
    },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } }, 
    email_verified_at: { type: DataTypes.DATE, allowNull: true },
    phone: { type: DataTypes.STRING, allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING, allowNull: false },                 
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',                                                          
    underscored: true,                                                           
    defaultScope: { attributes: { exclude: ['password_hash'] } },                
    scopes: { withPassword: { attributes: { include: ['password_hash'] } } },    
  });

  return User;                                                                   
};