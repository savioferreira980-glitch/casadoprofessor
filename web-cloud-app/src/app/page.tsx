"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error ?? "Erro ao salvar dados");
      }

      setName("");
      setEmail("");
      setMessage("");
      setFeedback("Dados enviados com sucesso!");
    } catch (error) {
      const description =
        error instanceof Error ? error.message : "Erro ao enviar dados";
      setFeedback(description);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 py-16 text-white">
      <main className="w-full max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900/60 p-10 backdrop-blur">
        <header className="mb-12 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Envie sua mensagem
          </h1>
          <p className="mt-3 text-zinc-400">
            Preencha os dados abaixo. Sua mensagem será salva em nosso banco na
            nuvem.
          </p>
        </header>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-zinc-300">
              Nome
            </label>
            <input
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40"
              placeholder="Seu nome completo"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-zinc-300">
              E-mail
            </label>
            <input
              type="email"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40"
              placeholder="seu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-zinc-300">
              Mensagem
            </label>
            <textarea
              className="min-h-[160px] w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40"
              placeholder="Escreva sua mensagem"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 px-5 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Enviando..." : "Enviar"}
          </button>
        </form>

        {feedback && (
          <p className="mt-6 text-center text-sm text-purple-200">{feedback}</p>
        )}
      </main>
    </div>
  );
}
