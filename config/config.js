import dotenv from "dotenv";

dotenv.config();

const config={
    development:{
        username:process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || 'abcd1234',
        database: process.env.DB_DATABASE || 'tuitionDesk',
        host: process.env.DB_HOST || 'localhost',
        dialect:'postgres',
        logging:console.log,    }
}

export default config;