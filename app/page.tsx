import Link from 'next/link';
import { connection } from 'next/server';
import { headers } from 'next/headers';

import { createCallerInstance } from '@/server/api/root';
import TaskList from './components/TaskList';
import { Button } from '@/components/ui/button';
import AuthButton from './components/AuthButton';
import { auth } from '@/server/auth';
import LoginScreen from './components/LoginScreen';

export const instant = false;

export default async function Home() {
  await connection();

  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return <LoginScreen />;
  }

  let initialPage;

  try {
    initialPage = await createCallerInstance.task.list({ cursor: null, limit: 10 });
  } catch (error) {
    console.error('Erro ao buscar tarefas iniciais:', error);
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Minhas Tarefas</h1>
        </div>
        <AuthButton />

        <Button asChild className="gap-2">
          <Link href="/privacy">Privacidade</Link>
        </Button>

        <Button asChild className="gap-2">
          <Link href="/tasks/new">Nova Tarefa</Link>
        </Button>
      </div>

      <TaskList initialPage={initialPage} />
    </main>
  );
}
