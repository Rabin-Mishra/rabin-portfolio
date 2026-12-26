"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { categoryColorStyle, matchesCategory } from "@/lib/categories";
import { SanityBlogCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  categories: SanityBlogCategory[];
  totalPosts: number;
}

export function CategoryFilter({ categories, totalPosts }: CategoryFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "All";

  const handleSelect = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const buttons = [
    { key: "all", title: "All", count: totalPosts, color: undefined, active: activeCategory === "All" },
    ...categories.map((category) => ({
      key: category.id,
      title: category.title,
      count: category.postCount,
      color: categoryColorStyle(category.color),
      active: matchesCategory(category, activeCategory),
    })),
  ];

  return (
    <div className="flex min-w-0 items-center overflow-x-auto pb-4 md:flex-wrap md:pb-0 gap-2 scrollbar-hide">
      {buttons.map((button) => (
        <button
          key={button.key}
          type="button"
          onClick={() => handleSelect(button.title)}
          aria-pressed={button.active}
          style={button.active ? button.color : undefined}
          className={cn(
            "relative flex shrink-0 items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
            button.active
              ? "bg-primary text-white"
              : "bg-surface hover:bg-border text-textMuted hover:text-textPrimary"
          )}
        >
          {!button.active && button.color && (
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: button.color.backgroundColor }}
            />
          )}
          {button.title}
          <span className="text-xs opacity-80">
            {button.count}
            <span className="sr-only"> {button.count === 1 ? "post" : "posts"}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
