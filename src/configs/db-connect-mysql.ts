import { Sequelize } from "sequelize-typescript";
import CONFIG from "./config";
import path from "path";

const config =  {
  host: CONFIG.dbConfig.DB_HOST,
  port: Number(CONFIG.dbConfig.DB_PORT) ,
  username: CONFIG.dbConfig.DB_USERNAME ,
  password: CONFIG.dbConfig.DB_PASSWORD ,
  database: CONFIG.dbConfig.DB_NAME ,
  
}

const sequalize = new Sequelize(
  {
    host: CONFIG.dbConfig.DB_HOST,
    port: Number(CONFIG.dbConfig.DB_PORT),
    username: config.username,
    password: config.password,
    database: config.database,
    dialect: 'mysql',
    models: [path.join(__dirname, '../models/*.mysql.{ts,js}')],
    logging: false,
  }
);

export default sequalize;
