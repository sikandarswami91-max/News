import React from "react";

interface LoadingSkeletonProps {
  count?: number;
  type?: "card" | "hero" | "trending" | "detail";
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  count = 3,
  type = "card",
}) => {
  const cards = Array.from({ length: count });

  if (type === "hero") {
    return (
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
        <div className="lg:col-span-2 h-[450px] bg-neutral-200 dark:bg-neutral-800 rounded-3xl" />
        <div className="flex flex-col gap-4">
          <div className="h-1/2 bg-neutral-200 dark:bg-neutral-800 rounded-3xl" />
          <div className="h-1/2 bg-neutral-200 dark:bg-neutral-800 rounded-3xl" />
        </div>
      </div>
    );
  }

  if (type === "trending") {
    return (
      <div className="space-y-4 animate-pulse">
        {cards.map((_, idx) => (
          <div key={idx} className="flex gap-4 items-center">
            <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800" />
            <div className="w-16 h-16 rounded-xl bg-neutral-200 dark:bg-neutral-800" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-5/6" />
              <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "detail") {
    return (
      <div className="space-y-6 animate-pulse max-w-4xl mx-auto py-8">
        <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded w-1/3" />
        <div className="h-12 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4" />
        <div className="flex gap-4 items-center">
          <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-800" />
          <div className="space-y-2 flex-1">
            <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-24" />
            <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-36" />
          </div>
        </div>
        <div className="h-[400px] bg-neutral-200 dark:bg-neutral-800 rounded-3xl w-full" />
        <div className="space-y-4">
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-full" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-11/12" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-5/6" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {cards.map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col rounded-3xl border border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/40 p-4 space-y-4 animate-pulse shadow-sm"
        >
          {/* Image */}
          <div className="w-full h-48 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
          {/* Tags */}
          <div className="flex gap-2">
            <div className="h-5 bg-neutral-200 dark:bg-neutral-800 rounded w-16" />
            <div className="h-5 bg-neutral-200 dark:bg-neutral-800 rounded w-12" />
          </div>
          {/* Title */}
          <div className="space-y-2">
            <div className="h-5 bg-neutral-200 dark:bg-neutral-800 rounded w-11/12" />
            <div className="h-5 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4" />
          </div>
          {/* Description */}
          <div className="space-y-2">
            <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-full" />
            <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-5/6" />
          </div>
          {/* Divider */}
          <div className="border-t border-neutral-100 dark:border-neutral-800 pt-3 flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-16" />
            </div>
            <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-12" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
