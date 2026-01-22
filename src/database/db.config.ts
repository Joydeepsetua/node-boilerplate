import { Dialect, Sequelize, Options } from 'sequelize';
import * as dotenv from 'dotenv';
dotenv.config();

export interface DatabaseConfig {
  username: string;
  password: string;
  database: string;
  host: string;
  port: number;
  dialect: Dialect;
  pool?: {
    max: number;
    min: number;
    acquire: number;
    idle: number;
  };
  logging?: boolean | ((sql: string) => void);
  timezone?: string;
  define?: {
    timestamps: boolean;
    underscored: boolean;
    freezeTableName: boolean;
  };
}

/**
 * Get database configuration from environment variables
 */
const getDbConfig = (): DatabaseConfig => {
  const appEnv = process.env.APP_ENV || 'development';
  
  return {
    username: process.env.DB_USERNAME || process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || process.env.DB_NAME || 'zypido',
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    dialect: (process.env.DB_DIALECT as Dialect) || 'mysql',
    pool: {
      max: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    logging: appEnv === 'development' 
      ? (sql: string) => console.log(`[SQL] ${sql}`) 
      : false,
    timezone: '+00:00',
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: false,
    },
  };
};

/**
 * Create Sequelize instance with configuration
 */
const createSequelizeInstance = (): Sequelize => {
  const config = getDbConfig();
  
  const sequelizeOptions: Options = {
    host: config.host,
    port: config.port,
    dialect: config.dialect,
    pool: config.pool,
    logging: config.logging,
    timezone: config.timezone,
    define: config.define,
    dialectOptions: {
      connectTimeout: 60000,
      dateStrings: true,
      typeCast: true,
    },
  };

  const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    sequelizeOptions
  );

  return sequelize;
};

// Create and export Sequelize instance
const sequelize = createSequelizeInstance();

/**
 * Test database connection
 */
export const testConnection = async (): Promise<boolean> => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully');
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    return false;
  }
};

/**
 * Close database connection
 */
export const closeConnection = async (): Promise<void> => {
  try {
    await sequelize.close();
    console.log('✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error closing database connection:', error);
    throw error;
  }
};

export default sequelize;
