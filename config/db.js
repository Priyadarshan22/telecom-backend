const sql = require("mssql");

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  options: {
    trustServerCertificate: true,
    encrypt: false
  }
};

const connectDB = async () => {
  try {
    await sql.connect(config);

    console.log("SQL Server Connected");

  } catch (err) {
    console.log("DB CONNECTION ERROR:");
    console.log(err.message);
  }
};

module.exports = {
  sql,
  connectDB
};