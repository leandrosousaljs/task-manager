'use client';

export default function ErrorPage() {
  return (
    <main className="py-16 text-center">
      <p>Algo deu errado. Tente novamente em instantes.</p>
      <button onClick={() => window.location.reload()}>Tentar novamente</button>
    </main>
  );
}
