// PostgreSQL Database Configuration
export const DATABASE_CONFIG = {
  host: 'localhost',
  port: 5438,
  database: 'parking_dashboard',
  user: 'postgres',
  password: 'postgres', // Change this if your DBngin uses different password
};

// Connection string format
export const DATABASE_URL = `postgresql://${DATABASE_CONFIG.user}:${DATABASE_CONFIG.password}@${DATABASE_CONFIG.host}:${DATABASE_CONFIG.port}/${DATABASE_CONFIG.database}`;

