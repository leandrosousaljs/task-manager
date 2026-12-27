'use client';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { authClient } from '@/lib/authClient';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

const AuthButton = () => {
  const { data: session, isPending } = authClient.useSession();

  const router = useRouter();
  const queryClient = useQueryClient();

  const handleSignOut = async () => {
    await authClient.signOut();
    queryClient.removeQueries();
    router.refresh();
  };

  if (isPending) {
    return <Spinner className="w-6 h-6" />;
  }

  if (session) {
    return (
      <div className="flex items-center gap-2">
        <span>{session.user.name}</span>
        <Button variant="destructive" onClick={handleSignOut}>
          Sign out
        </Button>
      </div>
    );
  }

  return (
    <Button onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: '/' })}>
      Sign in with Google
    </Button>
  );
};

export default AuthButton;
