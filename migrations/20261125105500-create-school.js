export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('schools', {                             
      id: { type: Sequelize.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING, allowNull: false },
      logo_url: { type: Sequelize.STRING, allowNull: true },
      education_level: { type: Sequelize.STRING, allowNull: false },
      lowest_class: { type: Sequelize.STRING, allowNull: false },
      city: { type: Sequelize.STRING, allowNull: false },
      address: { type: Sequelize.STRING, allowNull: false },
      phone: { type: Sequelize.STRING, allowNull: false },
      session_start_month: { type: Sequelize.INTEGER, allowNull: false },          
      size_range: { type: Sequelize.STRING, allowNull: false },
      fee_due_day: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 10 },             
      late_fine_amount: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },          
      sibling_discount_percent: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },  
      next_admission_no: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },        
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') }, 
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') }, 
    });
  },

  async down(queryInterface) {                                                     
    await queryInterface.dropTable('schools');
  },
};