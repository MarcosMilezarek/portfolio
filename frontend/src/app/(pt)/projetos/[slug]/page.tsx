import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaCaso from "@/components/caso/PaginaCaso";
import { buscarCaso, slugs } from "@/conteudo/casos";
import { construirMetadadosCaso } from "@/lib/metadados";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caso = buscarCaso(slug);
  if (!caso) notFound();
  return construirMetadadosCaso(caso, "pt");
}

export default async function PaginaDoCaso({ params }: Props) {
  const { slug } = await params;
  const caso = buscarCaso(slug);
  if (!caso) notFound();
  return <PaginaCaso caso={caso} idioma="pt" />;
}
