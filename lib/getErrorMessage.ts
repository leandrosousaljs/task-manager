import type { TRPCClientErrorLike } from '@trpc/client';
import type { AppRouter } from '@/server/api/root';

export const getErrorMessage = (error: TRPCClientErrorLike<AppRouter>, fallback: string) => {
  const fieldErrors = Object.values(error.data?.zodError?.fieldErrors ?? {}).flat();
  return (fieldErrors[0] as string | undefined) ?? fallback;
};
