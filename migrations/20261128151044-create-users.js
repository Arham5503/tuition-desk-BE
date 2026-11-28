export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {                                    
      id: { type: Sequelize.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true },
      school_id: {
        type: Sequelize.INTEGER,
        allowNull: true,                                  
        references: { model: 'schools', key: 'id' },      
        onDelete: 'RESTRICT',
      },
      role: { type: Sequelize.STRING, allowNull: false },
      name: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },           
      email_verified_at: { type: Sequelize.DATE, allowNull: true },
      phone: { type: Sequelize.STRING, allowNull: false, unique: true },
      password_hash: { type: Sequelize.STRING, allowNull: false },                 
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
    });
  },

  async down(queryInterface) {                                                     
    await queryInterface.dropTable('users');
  },
};