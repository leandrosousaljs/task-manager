'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { authClient } from '@/lib/authClient';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useToast } from '@/components/ui/toast';

const AuthButton = () => {
  const { data: session, isPending } = authClient.useSession();
  const { showToast } = useToast();

  const router = useRouter();
  const queryClient = useQueryClient();

  const handleSignIn = async () => {
    const { error } = await authClient.signIn.social({
      provider: 'google',
      callbackURL: '/',
      errorCallbackURL: '/',
    });

    if (error) showToast('Não foi possível entrar. Tente novamente.', 'error');
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    queryClient.removeQueries();
    router.refresh();
  };

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('error')) {
      showToast('Não foi possível entrar. Tente novamente.', 'error');
    }
  }, []);

  if (isPending) {
    return <Spinner className="w-6 h-6" />;
  }

  if (session) {
    return (
      <div className="flex items-center gap-2">
        <span>{session.user.name}</span>
        <Button variant="destructive" onClick={handleSignOut}>
          Sair
        </Button>
      </div>
    );
  }

  return <Button onClick={handleSignIn}>Entrar com o google</Button>;
};

export default AuthButton;
