import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/content/article-body";
import { articleHref, articles, formatDate, getArticle } from "@/content/articles";
import { images } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/our-story/[slug]">): Promise<Metadata> {
  const entry = getArticle((await params).slug);
  if (!entry) return {};

  const { title, excerpt, image } = entry.article;
  return {
    title,
    description: excerpt,
    openGraph: { type: "article", title, description: excerpt, images: [images(image)] },
  };
}

export default async function ArticlePage({ params }: PageProps<"/our-story/[slug]">) {
  const entry = getArticle((await params).slug);
  if (!entry) notFound();

  const { article, previous, next } = entry;

  return (
    <div className="px-6 pt-[100px] pb-20 tablet:px-10 tablet:pt-[140px] tablet:pb-[120px]">
      <article className="animate-enter mx-auto flex max-w-[700px] flex-col gap-8 rounded-[32px] pt-4 tablet:p-10">
        <header className="flex flex-col gap-[15px]">
          <h1 className="type-heading text-teal">{article.title}</h1>
          <p className="type-lead">{article.excerpt}</p>
          <time dateTime={article.date} className="type-body">
            {formatDate(article.date)}
          </time>
        </header>
        <Image
          src={images(article.image)}
          alt=""
          width={1240}
          height={688}
          sizes="(min-width: 810px) 620px, 100vw"
          preload
          className="aspect-[620/344] w-full rounded-xl object-cover tablet:rounded-3xl"
        />
        <ArticleBody blocks={article.blocks} />
        <nav aria-label="More stories" className="type-body flex justify-between text-teal">
          {previous && (
            <Link href={articleHref(previous)} className="hover:underline">
              ‹ Previous
            </Link>
          )}
          {next && (
            <Link href={articleHref(next)} className="ml-auto hover:underline">
              Next ›
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
