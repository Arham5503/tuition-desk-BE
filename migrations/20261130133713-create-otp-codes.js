export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('otp_codes', {
      id:{type: Sequelize.INTEGER, allowNull:false, autoIncrement:true, primaryKey:true},
      user_id:{type: Sequelize.INTEGER, allowNull:false, references:{model:'users', key:'id'}, onDelete: 'CASCADE'},
      purpose: {type: Sequelize.STRING, allowNull:false},
      code_hash:{type: Sequelize.STRING, allowNull:false},
      expires_at:{type: Sequelize.DATE, allowNull:false},
      attempts:{type: Sequelize.INTEGER, allowNull:false, defaultValue:0},
      created_at:{type: Sequelize.DATE, allowNull:false, defaultValue: Sequelize.fn('now')},
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('otp_codes');
  }
};