import { useEffect, useRef } from "react";

export function useInfiniteScroll(onLoadMore: () => void) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => entries[0]?.isIntersecting && onLoadMore(),
      { rootMargin: "600px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [onLoadMore]);
  return ref;
}