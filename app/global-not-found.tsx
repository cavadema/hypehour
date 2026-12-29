import type { Metadata } from "next";
import Link from "next/link";
import RootLayout from "./(site)/layout";

export const metadata: Metadata = {
  title: "Página não encontrada | Hypehour",
  description: "A página que você procura não existe ou mudou de endereço.",
};

export default function GlobalNotFound() {
  return (
    <RootLayout>
      <div className="max-w-3xl mx-auto py-24 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Página não encontrada</h1>
        <p className="text-gray-600 mb-8">Ela não existe ou mudou de endereço.</p>
        <Link href="/" className="underline">Voltar para a página inicial</Link>
      </div>
    </RootLayout>
  );
}
