import { betterAuth } from 'better-auth';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import mongoose from 'mongoose';
import connectToDatabase from './db/mongodb';
import Task from '@/models/task.model';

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
  user: {
    deleteUser: {
      enabled: true,
      beforeDelete: async (user) => {
        await Task.deleteMany({ userId: user.id });
      },
    },
  },
});
