import { headers } from 'next/headers';
import { ZodError } from 'zod';
import { initTRPC, TRPCError } from '@trpc/server';
import connectToDatabase from '../db/mongodb';
import { auth } from '../auth';

export const createContext = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return { session };
};

const t = initTRPC.context<typeof createContext>().create({
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError: error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

const withDatabase = t.middleware(async ({ next }) => {
  await connectToDatabase();
  return next();
});

export const router = t.router;
export const publicProcedure = t.procedure.use(withDatabase);
export const protectedProcedure = publicProcedure.use(({ ctx, next }) => {
  if (!ctx.session) throw new TRPCError({ code: 'UNAUTHORIZED' });
  return next({ ctx: { user: ctx.session.user } });
});
export const createCallerFactory = t.createCallerFactory;
