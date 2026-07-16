"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

const MAX = 3;

export function useCompare() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const slugs = (searchParams.get("compare") ?? "").split(",").filter(Boolean);

  const setParams = useCallback(
    (next: string[]) => {
      const params = new URLSearchParams(searchParams.toString());
      if (next.length === 0) {
        params.delete("compare");
      } else {
        params.set("compare", next.join(","));
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const add = useCallback(
    (slug: string) => {
      if (slugs.length >= MAX || slugs.includes(slug)) return;
      setParams([...slugs, slug]);
    },
    [slugs, setParams]
  );

  const remove = useCallback(
    (slug: string) => setParams(slugs.filter((s) => s !== slug)),
    [slugs, setParams]
  );

  const clear = useCallback(() => setParams([]), [setParams]);

  const isSelected = useCallback((slug: string) => slugs.includes(slug), [slugs]);
  const isFull = slugs.length >= MAX;

  return { slugs, add, remove, clear, isSelected, isFull, count: slugs.length };
}
