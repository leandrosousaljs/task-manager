import { taskRouter } from './routers/task';
import { createCallerFactory, createContext, router } from './trpc';

export const appRouter = router({
  task: taskRouter,
});

const createCaller = createCallerFactory(appRouter);

export const createCallerInstance = createCaller(createContext);

export type AppRouter = typeof appRouter;
