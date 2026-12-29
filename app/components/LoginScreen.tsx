import AuthButton from './AuthButton';

const LoginScreen = () => {
  return (
    <>
      <main>
        <h1>Task Manager</h1>
        <p>Bem vindo ao task manager, faça login para criar e editar suas tarefas.</p>
        <AuthButton />
        <p>
          Nós armazenamos o seu nome, email, foto de perfil, dados de sign-in e tarefas. Para deletar seus dados, acesse
          /privacy.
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
