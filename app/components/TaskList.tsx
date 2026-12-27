'use client';

import { useEffect, useRef } from 'react';
import { createCallerInstance } from '@/server/api/root';
import { useTRPC } from '@/trpc/Provider';
import { useInfiniteQuery } from '@tanstack/react-query';
import { CircleAlert, Inbox } from 'lucide-react';

import { useToast } from '@/components/ui/toast';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import TaskItem from './TaskItem';

type TaskListProps = {
  initialPage?: Awaited<ReturnType<typeof createCallerInstance.task.list>>;
  isLoggedIn?: boolean;
};

const TaskList = ({ initialPage, isLoggedIn }: TaskListProps) => {
  const trpc = useTRPC();

  const tasksQuery = useInfiniteQuery({
    enabled: isLoggedIn,
    ...trpc.task.list.infiniteQueryOptions(
      { limit: 10 },
      {
        initialCursor: null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      },
    ),
    initialData: initialPage
      ? {
          pages: [
            {
              ...initialPage,
              items: initialPage.items.map((task) => ({
                ...task,
                createdAt: task.createdAt.toISOString(),
              })),
            },
          ],
          pageParams: [null],
        }
      : undefined,
  });

  const tasks = tasksQuery.data?.pages.flatMap((page) => page.items) ?? [];
  const isFetchingNextPage = tasksQuery.isFetchingNextPage;

  const { showToast } = useToast();

  useEffect(() => {
    if (tasksQuery.error) {
      showToast('Erro ao carregar tarefas', 'error');
      console.error('Erro ao carregar tarefas:', tasksQuery.error);
    }
  }, [tasksQuery.error, showToast]);

  const observerTarget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = observerTarget.current;

    if (!target || !tasksQuery.hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !tasksQuery.isFetchingNextPage) {
          tasksQuery.fetchNextPage();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [tasksQuery.hasNextPage, tasksQuery.isFetchingNextPage, tasksQuery.fetchNextPage]);

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <p className="text-muted-foreground text-sm max-w-xs">Faça login para visualizar suas tarefas.</p>
      </div>
    );
  }

  if (tasksQuery.isPending) {
    return (
      <div className="flex min-h-64 items-center justify-center py-16">
        <Spinner className="size-6" />
      </div>
    );
  }

  if (tasksQuery.isError && tasks.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 px-4 py-12 text-center">
        <CircleAlert className="size-10 text-destructive" aria-hidden="true" />
        <p className="font-medium text-foreground">Não foi possível carregar suas tarefas.</p>
        <Button onClick={() => tasksQuery.refetch()}>Tente novamente</Button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Inbox className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Nenhuma tarefa encontrada</h3>
        <p className="text-muted-foreground text-sm max-w-xs">
          Comece criando uma nova tarefa para organizar suas atividades.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
      <div ref={observerTarget} className="py-4 text-center">
        {isFetchingNextPage && (
          <div className="flex justify-center py-4">
            <Spinner className="size-6" />
          </div>
        )}
      </div>
    </>
  );
};

export default TaskList;
