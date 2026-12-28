import { z } from 'zod';
import { TRPCError } from '@trpc/server';

import { protectedProcedure, router } from '../trpc';
import Task from '@/models/task.model';
import { objectId, toTask } from '../utils';

export const taskRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        cursor: objectId.nullish(),
        limit: z.number().int().min(1).max(50).default(10),
      }),
    )
    .query(async ({ ctx, input }) => {
      const filter = {
        userId: ctx.user.id,
        ...(input.cursor && { _id: { $lt: input.cursor } }),
      };

      const tasks = await Task.find(filter)
        .sort({ _id: -1 })
        .limit(input.limit + 1)
        .lean();

      const hasMore = tasks.length > input.limit;
      const page = hasMore ? tasks.slice(0, input.limit) : tasks;

      const items = page.map(toTask);

      return {
        items,
        nextCursor: hasMore ? items[items.length - 1].id : null,
      };
    }),

  getById: protectedProcedure.input(z.object({ id: objectId })).query(async ({ ctx, input }) => {
    const task = await Task.findOne({
      _id: input.id,
      userId: ctx.user.id,
    }).lean();

    if (!task) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Tarefa não encontrada',
      });
    }

    return toTask(task);
  }),

  create: protectedProcedure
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
    .mutation(async ({ ctx, input }) => {
      const newTask = await Task.create({
        title: input.title,
        description: input.description,
        userId: ctx.user.id,
      });

      return toTask(newTask);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: objectId,
        title: z
          .string()
          .trim()
          .min(3, 'O título deve ter pelo menos 3 caracteres')
          .max(100, 'O título deve ter no máximo 100 caracteres'),
        description: z.string().trim().max(500, 'A descrição deve ter no máximo 500 caracteres').optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const task = await Task.findOneAndUpdate(
        { _id: input.id, userId: ctx.user.id },
        { title: input.title, description: input.description },
        { returnDocument: 'after', runValidators: true },
      ).lean();

      if (!task) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Tarefa não encontrada',
        });
      }

      return toTask(task);
    }),

  delete: protectedProcedure
    .input(
      z.object({
        id: objectId,
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const task = await Task.findOneAndDelete({
        _id: input.id,
        userId: ctx.user.id,
      }).lean();

      if (!task) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Tarefa não encontrada',
        });
      }

      return toTask(task);
    }),
});
