const mongoose = require('mongoose');

function hasDbNameInUri(uri) {
  try {
    const afterHost = uri.replace(/^mongodb(\+srv)?:\/\/[^/]+/, '');
    const pathPart = afterHost.split('?')[0].replace(/^\//, '');
    return pathPart.length > 0;
  } catch {
    return false;
  }
}

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chashmawala';
    const opts = hasDbNameInUri(uri) ? {} : { dbName: 'chashmawala' };
    const conn = await mongoose.connect(uri, opts);
    console.log(`[MongoDB Connected]: ${conn.connection.host} (DB: ${conn.connection.name})`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
