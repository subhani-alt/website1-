import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');

let mongoConnected = false;

export const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    console.log('⚠️  No MONGO_URI specified in environment. Using local JSON file database fallback.');
    setupLocalDataDir();
    return;
  }

  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000 // Quick timeout to switch to local fallback if Mongo is offline
    });
    mongoConnected = true;
    console.log('✅ Connected to MongoDB successfully.');
  } catch (error) {
    console.log(`⚠️  Could not connect to MongoDB (${error.message}). Falling back to local JSON database.`);
    setupLocalDataDir();
  }
};

export const isMongoConnected = () => {
  return mongoConnected;
};

// --- JSON FALLBACK IMPLEMENTATION ---

function setupLocalDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    console.log(`📁 Created local database directory at ${DATA_DIR}`);
  }
}

const getFilePath = (collectionName) => {
  return path.join(DATA_DIR, `${collectionName}.json`);
};

export const getLocals = async (collectionName) => {
  const filePath = getFilePath(collectionName);
  if (!fs.existsSync(filePath)) {
    return [];
  }
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error(`Error reading local database file for ${collectionName}:`, err);
    return [];
  }
};

export const saveLocal = async (collectionName, item) => {
  const filePath = getFilePath(collectionName);
  const items = await getLocals(collectionName);
  
  items.push(item);
  
  try {
    fs.writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf-8');
    return item;
  } catch (err) {
    console.error(`Error writing to local database file for ${collectionName}:`, err);
    throw err;
  }
};

export const saveLocals = async (collectionName, newItems) => {
  const filePath = getFilePath(collectionName);
  try {
    fs.writeFileSync(filePath, JSON.stringify(newItems, null, 2), 'utf-8');
    return newItems;
  } catch (err) {
    console.error(`Error rewriting local database file for ${collectionName}:`, err);
    throw err;
  }
};
