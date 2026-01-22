import sequelize from "../database/db.config";

// Initialize models
const models = {
  };
const initializeDatabase = async () => {
    try {
      // Initialize associations
      Object.values(models).forEach((model: any) => {
        console.log(model.associate);
  
        if (typeof model.associate === 'function') {
          model.associate(models);
        }
      });
  
      // Optional: Sync models
      // await sequelize.sync({ alter: true }); // ⚠️ Use with care in prod
    } catch (error) {
      console.error('❌ Unable to connect to the database:', error);
    }
  };

  // Export all models + Sequelize instance
export { initializeDatabase };
export default models;