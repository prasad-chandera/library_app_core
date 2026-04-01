const appConfig = {
    APP_NAME: process.env.APP_NAME,
    APP_PORT: process.env.APP_PORT || 3000 ,
    NODE_ENV: process.env.NODE_ENV,
}

const dbConfig = {
    DB_HOST: process.env.DB_HOST,
    DB_PORT: process.env.DB_PORT,
    DB_NAME: process.env.DB_NAME,
    DB_USERNAME: process.env.DB_USERNAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
}

const firebaseConfig = {
	GOOGLE_APPLICATION_CREDENTIALS: process.env.GOOGLE_APPLICATION_CREDENTIALS
}

export default {
    appConfig,
    dbConfig,
    firebaseConfig
}