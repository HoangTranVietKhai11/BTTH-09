import 'dotenv/config';

export default {
  development: {
    client: 'postgresql',
    
    // TẤT CẢ PHẢI NẰM TRONG OBJECT connection NÀY
    connection: { 
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: { rejectUnauthorized: false } // Bắt buộc cho Supabase
    }, // KẾT THÚC connection
    
    pool: {
      min: 2,
      max: 10
    },
    migrations: {
      directory: './db/migrations',
      tableName: 'knex_migrations'
    },
    seeds: {
      directory: './db/seeds'
    }
  },

  production: {
    
  }
};