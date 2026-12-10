import type { ReactNode } from 'react';

export default function HomePage(): ReactNode {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">WhatsApp Agent MVP</h1>
      <p className="mt-3 text-slate-600">Dashboard foundation</p>
    </main>
  );
}
