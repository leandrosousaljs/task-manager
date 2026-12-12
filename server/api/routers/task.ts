import { z } from 'zod';
import { TRPCError } from '@trpc/server';

import { tasks } from '@/server/data/taskStore';
import { publicProcedure, router } from '../trpc';
import connectToDatabase from '@/server/db/mongodb';
import Task from '@/models/task.model';

export const taskRouter = router({
  listPaginated: publicProcedure
    .input(
      z.object({
        cursor: z.number().int().min(0).nullish(),
        limit: z.number().int().min(1).max(50).default(10),
      }),
    )
    .query(async ({ input }) => {
      await connectToDatabase();

      const offset = input.cursor ?? 0;

      const items = await Task.find().sort({ _id: -1 }).skip(offset).limit(input.limit).lean();

      const nextCursor = items.length === input.limit ? offset + input.limit : null;

      return {
        items,
        nextCursor,
      };
    }),

  getById: publicProcedure
    .input(
      z.object({
        id: z.string().trim().min(1, 'O ID é obrigatório'),
      }),
    )
    .query(({ input }) => {
      const task = tasks.find((t) => t.id === input.id);

      if (!task) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Tarefa não encontrada',
        });
      }

      return task;
    }),

  create: publicProcedure
    .input(
      z.object({
        title: z
          .string()
          .trim()
          .min(3, 'O título deve ter pelo menos 3 caracteres')
          .max(100, 'O título deve ter no máximo 100 caracteres'),
        description: z.string().trim().max(500, 'A descrição deve ter no máximo 500 caracteres').optional(),
      }),
    )
    .mutation(({ input }) => {
      const newTask = {
        id: crypto.randomUUID(),
        title: input.title,
        description: input.description,
        createdAt: new Date(),
      };

      tasks.unshift(newTask);

      return newTask;
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        title: z
          .string()
          .trim()
          .min(3, 'O título deve ter pelo menos 3 caracteres')
          .max(100, 'O título deve ter no máximo 100 caracteres'),
        description: z.string().trim().max(500, 'A descrição deve ter no máximo 500 caracteres').optional(),
      }),
    )
    .mutation(({ input }) => {
      const task = tasks.find((t) => t.id === input.id);

      if (!task) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Tarefa não encontrada',
        });
      }

      task.title = input.title;
      task.description = input.description;

      return task;
    }),

  delete: publicProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .mutation(({ input }) => {
      const taskIndex = tasks.findIndex((t) => t.id === input.id);

      if (taskIndex === -1) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Tarefa não encontrada',
        });
      }

      const deletedTask = tasks.splice(taskIndex, 1)[0];

      return deletedTask;
    }),
});
