const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path'); // <-- Import the 'path' module
const Content = require('../models/Content');

console.log('--- Seeder script started ---');

// --- ROBUST .ENV PATH CONFIGURATION ---
// This creates an absolute path from this file to the .env file in the parent directory
const envPath = path.resolve(__dirname, '../.env');
console.log(`Attempting to load .env file from: ${envPath}`);
dotenv.config({ path: envPath });

// Check if MONGO_URI is loaded
if (process.env.MONGO_URI) {
  console.log('SUCCESS: MONGO_URI loaded from .env file.');
} else {
  console.error('ERROR: MONGO_URI not found. Check your .env file path and content.');
  process.exit(1);
}

const sampleContent = [
    // ... (Your sample content array, no changes needed here)
  {
    title: 'Aetherium Network: An Introduction',
    body: 'This is a foundational data stream accessible to all operators. It outlines the basic principles of the Aetherium network and its protocols.',
    accessLevel: 'free',
  },
  {
    title: 'Protocol Analysis: Cypher Tier',
    body: 'This stream provides detailed analysis of the enhanced encryption and AI-curated content nodes available to Cypher-level operators. Access is restricted.',
    accessLevel: 'basic',
  },
  {
    title: 'Advanced Heuristics: The Architect Core',
    body: 'A deep-dive into the sentient, predictive AI core. This data is highly sensitive and requires quantum-entangled encryption. Access is for Architects only.',
    accessLevel: 'premium',
  },
];

const connectDB = async () => {
    // ... (No changes needed in connectDB)
    try {
        console.log('Attempting to connect to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
          serverSelectionTimeoutMS: 5000 
        });
        console.log('SUCCESS: MongoDB Connected for Seeding.');
      } catch (err) {
        console.error(`ERROR: DB Connection Failed! Message: ${err.message}`);
        process.exit(1);
      }
};

const importData = async () => {
    // ... (No changes needed in importData)
    try {
        console.log('Attempting to delete existing data...');
        await Content.deleteMany();
        console.log('SUCCESS: Existing data deleted.');
    
        console.log('Attempting to insert sample data...');
        await Content.insertMany(sampleContent);
        console.log('SUCCESS: Data Imported!');
        process.exit();
      } catch (err) {
        console.error(`ERROR: Data import failed. Message: ${err}`);
        process.exit(1);
      }
};

const runSeeder = async () => {
    await connectDB();
    await importData();
};

runSeeder();