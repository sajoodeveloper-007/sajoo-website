import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { articleHref, type Article } from "@/content/articles";
import { images } from "@/content/site";
import { cn } from "@/lib/utils";

type ArticleCardProps = {
  article: Article;
  featured?: boolean;
};

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  return (
    <Link
      href={articleHref(article)}
      className={cn(
        "group grid items-center gap-6 rounded-2xl p-5 tablet:grid-cols-2",
        featured && "desktop:col-span-2",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
        <Image
          src={images(article.image)}
          alt=""
          fill
          preload={featured}
          sizes={featured ? "(min-width: 1200px) 648px, (min-width: 810px) 50vw, 100vw" : "(min-width: 1200px) 302px, (min-width: 810px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col items-start gap-2.5 tablet:gap-3">
        {featured && (
          <span className="type-badge rounded-xl bg-teal px-2 py-1 text-white">Featured</span>
        )}
        <h2 className="type-subheading text-teal">{article.title}</h2>
        <p className="type-body line-clamp-2">{article.excerpt}</p>
        <span className="type-label flex items-center gap-1 text-teal group-hover:underline">
          Read more
          <Icon name="arrowRight" className="size-5 tablet:hidden" />
        </span>
      </div>
    </Link>
  );
}
