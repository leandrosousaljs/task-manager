'use client';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { authClient } from '@/lib/authClient';

const AuthButton = () => {
  const { data: session, isPending } = authClient.useSession();

  console.log(session);

  if (isPending) {
    return <Spinner className="w-6 h-6" />;
  }

  if (session) {
    return (
      <div className="flex items-center gap-2">
        <span>{session.user.name}</span>
        <Button variant="destructive" onClick={() => authClient.signOut()}>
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
