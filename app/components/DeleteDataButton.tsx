'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';
import { authClient } from '@/lib/authClient';
import { cn } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const DeleteDataButton = () => {
  const [confirming, setConfirming] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const { showToast } = useToast();
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleClick = async () => {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }

    setConfirming(false);
    setIsPending(true);
    const { error } = await authClient.deleteUser();

    if (error) {
      console.error('Erro ao apagar os dados:', error);
      showToast('Não foi possível apagar. Saia, entre novamente e tente de novo.', 'error');
      setIsPending(false);
      return;
    }

    queryClient.removeQueries();
    showToast('Seus dados foram apagados.', 'success');
    router.replace('/');
    router.refresh();
  };

  return (
    <Button
      variant="destructive"
      onClick={handleClick}
      disabled={isPending}
      className={cn(confirming && 'ring-2 ring-destructive ring-offset-2')}
    >
      {isPending ? 'Apagando...' : confirming ? 'Confirmar' : 'Apagar meus dados'}
    </Button>
  );
};

export default DeleteDataButton;
