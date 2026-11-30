import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class OtpCode extends Model {
    static associate(models) {
      OtpCode.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
    }
} OtpCode.init({
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      purpose: { type: DataTypes.STRING, allowNull: false, validate: { isIn: [['verify_email', 'reset_password']] } },
      code_hash: { type: DataTypes.STRING, allowNull: false },
      expires_at: { type: DataTypes.DATE, allowNull: false },
      attempts: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    }, {
      sequelize,
      modelName: 'OtpCode',
      tableName: 'otp_codes',
      underscored: true,
    })
    return OtpCode;
  }