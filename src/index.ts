import * as dotenv from 'dotenv';
import app from './routes';
import { initializeDatabase } from './models';
import { testConnection, closeConnection } from './database/db.config';

dotenv.config();

const PORT = process.env.PORT || 3000;

// Start server
async function startServer() {
  try {
    // Test database connection before starting server
    const isConnected = await testConnection();
    if (!isConnected) {
      console.error('❌ Database connection failed. Server will not start.');
      process.exit(1);
    }

    // Initialize database models
    await initializeDatabase();

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received: closing HTTP server');
  await closeConnection();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT signal received: closing HTTP server');
  await closeConnection();
  process.exit(0);
});

// Start the server
startServer();

