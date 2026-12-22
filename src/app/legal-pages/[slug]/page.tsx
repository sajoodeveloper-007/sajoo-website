import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalBody } from "@/components/content/legal-body";
import { legalPages } from "@/content/legal";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...legalPages.keys()].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/legal-pages/[slug]">): Promise<Metadata> {
  const page = legalPages.get((await params).slug);
  return page ? { title: page.title, description: page.subtitle } : {};
}

export default async function LegalPage({ params }: PageProps<"/legal-pages/[slug]">) {
  const page = legalPages.get((await params).slug);
  if (!page) notFound();

  return (
    <div className="px-6 pt-[100px] pb-20 tablet:px-10 tablet:pt-[140px] tablet:pb-[120px]">
      <article className="animate-enter mx-auto flex max-w-[700px] flex-col gap-10 pt-4 tablet:p-10">
        <header className="flex flex-col gap-4">
          <h1 className="type-heading text-teal">{page.title}</h1>
          <p className="type-body">{page.subtitle}</p>
        </header>
        <LegalBody blocks={page.blocks} />
      </article>
    </div>
  );
}
