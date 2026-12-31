import Link from 'next/link';
import AuthButton from './AuthButton';

const LoginScreen = () => {
  return (
    <>
      <main>
        <h1>Task Manager</h1>
        <p>Bem vindo ao task manager, faça login para criar e editar suas tarefas.</p>
        <AuthButton />
        <p>
          Nós armazenamos o seu nome, email e foto de perfil. Saiba mais:{' '}
          <Link href="/privacy">Política de Privacidade</Link>.
        </p>
      </main>
      <footer>
        <p>
          Source code: <a href="https://github.com/leandrosousaljs/task-manager">GitHub</a>
        </p>
      </footer>
    </>
  );
};

export default LoginScreen;
