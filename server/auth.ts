import { betterAuth } from 'better-auth';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import mongoose from 'mongoose';
import connectToDatabase from './db/mongodb';

await connectToDatabase();

const client = mongoose.connection.getClient();

export const auth = betterAuth({
  database: mongodbAdapter(client.db(), { client }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});
