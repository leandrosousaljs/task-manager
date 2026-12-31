'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';
import * as A from '@/components/ui/alert-dialog';
import { authClient } from '@/lib/authClient';

const DeleteDataButton = () => {
  const [open, setOpen] = useState(false);
  const { showToast } = useToast();
  const router = useRouter();
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const { error } = await authClient.deleteUser();
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.removeQueries();
      showToast('Seus dados foram apagados.', 'success');
      router.replace('/');
      router.refresh();
    },
    onError: (error) => {
      console.error('Erro ao apagar os dados:', error);
      showToast('Não foi possível apagar. Saia, entre novamente e tente de novo.', 'error');
      setOpen(false);
    },
  });

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        Apagar meus dados
      </Button>

      <A.AlertDialog open={open} onOpenChange={setOpen}>
        <A.AlertDialogContent>
          <A.AlertDialogHeader>
            <A.AlertDialogTitle>Tem certeza que deseja apagar seus dados?</A.AlertDialogTitle>
            <A.AlertDialogDescription>
              Sua conta e todas suas tarefas serão apagadas. Isso não pode ser desfeito.
            </A.AlertDialogDescription>
          </A.AlertDialogHeader>
          <A.AlertDialogFooter>
            <A.AlertDialogCancel disabled={deleteMutation.isPending}>Cancelar</A.AlertDialogCancel>
            <Button variant="destructive" disabled={deleteMutation.isPending} onClick={() => deleteMutation.mutate()}>
              {deleteMutation.isPending ? 'Apagando...' : 'Sim, tenho certeza'}
            </Button>
          </A.AlertDialogFooter>
        </A.AlertDialogContent>
      </A.AlertDialog>
    </>
  );
};

export default DeleteDataButton;
