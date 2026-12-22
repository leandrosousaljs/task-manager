import mongoose from 'mongoose';

const DB_URI = process.env.MONGODB_URI;

if (!DB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

const globalForMongoose = globalThis as typeof globalThis & {
  mongoosePromise?: Promise<typeof mongoose>;
};

const connectToDatabase = async () => {
  globalForMongoose.mongoosePromise ??= mongoose.connect(DB_URI).then((m) => {
    console.log('Connected to MongoDB');
    return m;
  });

  try {
    return await globalForMongoose.mongoosePromise;
  } catch (error) {
    globalForMongoose.mongoosePromise = undefined;
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

export default connectToDatabase;
