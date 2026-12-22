import type { Metadata } from "next";
import { ArticleCard } from "@/components/content/article-card";
import { articles } from "@/content/articles";

const description =
  "Built by two women who got tired of waiting for someone else to solve this.";

export const metadata: Metadata = { title: "Our Story", description };

export default function OurStoryPage() {
  const [featured, ...rest] = articles;

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-[100px] pb-20 tablet:px-10 tablet:pb-[100px] desktop:pt-[140px] desktop:pb-[120px]">
      <header className="animate-enter flex flex-col items-center gap-4 pb-12 text-center tablet:pb-20 desktop:pb-[120px]">
        <h1 className="type-page-title text-teal">Our Story</h1>
        <p className="type-lead">{description}</p>
      </header>

      <div className="animate-enter grid gap-6 desktop:grid-cols-2">
        <ArticleCard article={featured} featured />
        {rest.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
