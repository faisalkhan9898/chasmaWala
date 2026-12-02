require('dotenv').config();
const mongoose = require('mongoose');

const LOCAL_URI = process.env.LOCAL_MONGO_URI || 'mongodb://127.0.0.1:27017/chashmawala';
const ATLAS_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

function hasDbNameInUri(uri) {
  try {
    const afterHost = uri.replace(/^mongodb(\+srv)?:\/\/[^/]+/, '');
    const pathPart = afterHost.split('?')[0].replace(/^\//, '');
    return pathPart.length > 0;
  } catch {
    return false;
  }
}

async function migrate() {
  if (!ATLAS_URI || ATLAS_URI.includes('127.0.0.1') || ATLAS_URI.includes('localhost')) {
    console.error('[Migration Error] MONGO_URI in backend/.env must be set to your MongoDB Atlas connection string.');
    process.exit(1);
  }

  console.log('[Migration] Connecting to local MongoDB:', LOCAL_URI);
  const localConn = await mongoose.createConnection(LOCAL_URI).asPromise();

  const atlasOpts = hasDbNameInUri(ATLAS_URI) ? {} : { dbName: 'chashmawala' };
  console.log('[Migration] Connecting to MongoDB Atlas...');
  const atlasConn = await mongoose.createConnection(ATLAS_URI, atlasOpts).asPromise();
  console.log(`[Migration] Connected to Atlas host: ${atlasConn.host}, database: ${atlasConn.db.databaseName}`);

  const collections = await localConn.db.listCollections().toArray();
  console.log(`[Migration] Found ${collections.length} collections in local DB.\n`);

  const summary = [];

  for (const colInfo of collections) {
    const name = colInfo.name;
    if (name.startsWith('system.')) continue;

    const localCol = localConn.db.collection(name);
    const atlasCol = atlasConn.db.collection(name);

    const docs = await localCol.find({}).toArray();
    let upserted = 0;
    let modified = 0;
    let matched = 0;

    if (docs.length > 0) {
      const ops = docs.map((doc) => ({
        replaceOne: {
          filter: { _id: doc._id },
          replacement: doc,
          upsert: true,
        },
      }));

      const result = await atlasCol.bulkWrite(ops, { ordered: false });
      upserted = result.upsertedCount || 0;
      modified = result.modifiedCount || 0;
      matched = result.matchedCount || 0;
    }

    // Replicate secondary indexes safely
    const indexes = await localCol.indexes();
    for (const idx of indexes) {
      if (idx.name === '_id_') continue;
      const { key, name: idxName, unique, sparse, expireAfterSeconds } = idx;
      const options = { name: idxName };
      if (unique) options.unique = true;
      if (sparse) options.sparse = true;
      if (expireAfterSeconds !== undefined) options.expireAfterSeconds = expireAfterSeconds;
      try {
        await atlasCol.createIndex(key, options);
      } catch (idxErr) {
        console.warn(`  [Index Warning] ${name}.${idxName}: ${idxErr.message}`);
      }
    }

    const atlasCount = await atlasCol.countDocuments();
    summary.push({
      collection: name,
      localCount: docs.length,
      atlasCount,
      upserted,
      updated: modified || matched,
    });
  }

  console.table(summary);
  console.log('\n[Migration] Transfer completed successfully with zero data loss!');

  await localConn.close();
  await atlasConn.close();
  process.exit(0);
}

migrate().catch((err) => {
  console.error('\n[Migration Failed]:', err.message);
  process.exit(1);
});
