'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTRPC } from '@/trpc/Provider';
import { cn } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

const DeleteTaskButton = ({ id }: { id: string }) => {
  const { showToast } = useToast();
  const [confirming, setConfirming] = useState(false);

  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const deleteMutation = useMutation(
    trpc.task.delete.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.task.list.infiniteQueryFilter({ limit: 10 }));

        showToast('Tarefa excluída com sucesso!', 'success');
      },
      onError: (error) => {
        showToast('Ocorreu um erro ao excluir a tarefa.', 'error');
        console.error('Erro ao excluir a tarefa:', error);
      },
    }),
  );

  const handleClick = () => {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }

    deleteMutation.mutate({ id });
    setConfirming(false);
  };

  return (
    <Button
      onClick={handleClick}
      disabled={deleteMutation.isPending}
      variant="destructive"
      size="sm"
      className={cn('gap-2', confirming && 'ring-2 ring-destructive ring-offset-2')}
    >
      <Trash2 className="w-4 h-4" />
      {deleteMutation.isPending ? 'Excluindo...' : confirming ? 'Confirmar' : 'Excluir'}
    </Button>
  );
};

export default DeleteTaskButton;
