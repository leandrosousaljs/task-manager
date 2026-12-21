import { initTRPC } from '@trpc/server';
import connectToDatabase from '../db/mongodb';

const t = initTRPC.create();

const withDatabase = t.middleware(async ({ next }) => {
  await connectToDatabase();
  return next();
});

export const router = t.router;
export const publicProcedure = t.procedure.use(withDatabase);
export const createCallerFactory = t.createCallerFactory;
