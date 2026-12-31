import { headers } from 'next/headers';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { auth } from '@/server/auth';
import DeleteDataButton from '../components/DeleteDataButton';
import { Button } from '@/components/ui/button';

export const instant = false;

const PrivacyPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <main className="container mx-auto px-4 py-8 max-w-2xl">
      <Button variant="ghost" asChild className="mb-6 -ml-4 gap-2">
        <Link href="/">
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </Button>
      <h1>Política de Privacidade</h1>
      <p>
        Este é um app de gerenciamento de tarefas. Dados que armazenamos Nome, e-mail e foto de perfil da
        sua conta Google Identificador da conta e tokens de acesso emitidos pelo Google Dados da sessão, como endereço
        IP e navegador As tarefas que você cria Como usamos Apenas para permitir o login e salvar suas tarefas. Não
        vendemos seus dados nem os usamos para publicidade. Usamos cookies somente para o login. Onde ficam No MongoDB
        Atlas, um serviço de banco de dados em nuvem, cujos servidores podem estar fora do Brasil. O login é feito pelo
        Google. Seus direitos Você pode apagar sua conta e todas as tarefas pelo botão abaixo quando estiver logado. A
        exclusão é permanente. Para acessar ou corrigir seus dados, ou tirar dúvidas, escreva para
        leandrosousa12324@gmail.com.
      </p>

      {session && <DeleteDataButton />}
    </main>
  );
};

export default PrivacyPage;
