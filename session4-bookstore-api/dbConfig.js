// Connection settings are kept outside app.js; .env is ignored by Git.
require('dotenv').config({ path: require('path').join(__dirname, '.env'), quiet: true });

const dbConfig = {
  server: process.env.DB_SERVER || 'localhost',
  port: Number(process.env.DB_PORT || 1433),
  database: process.env.DB_NAME || 'NPBookstore',
  options: { encrypt: true, trustServerCertificate: true }
};

if (process.env.DB_AUTH === 'windows') {
  dbConfig.driver = 'ODBC Driver 18 for SQL Server';
  dbConfig.options.trustedConnection = true;
  // ODBC uses its own connection string for the local development certificate.
  dbConfig.connectionString = `Driver={ODBC Driver 18 for SQL Server};Server=${dbConfig.server},${dbConfig.port};Database=${dbConfig.database};Trusted_Connection=yes;Encrypt=yes;TrustServerCertificate=yes;`;
} else {
  dbConfig.user = process.env.DB_USER;
  dbConfig.password = process.env.DB_PASSWORD;
}

module.exports = dbConfig;
