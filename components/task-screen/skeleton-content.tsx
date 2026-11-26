interface SkeletonContentProps {
  compact?: boolean;
  loadingMessage?: string;
}

export const SkeletonContent = ({
  compact = false,
  loadingMessage,
}: SkeletonContentProps) => (
  <div className="space-y-3">
    {loadingMessage && (
      <div className="text-sm text-foreground/60 mb-3 animate-pulse">
        {loadingMessage}
      </div>
    )}
    <div className={`animate-pulse space-y-3 ${loadingMessage ? "h-[50px]" : "h-[74px]"}`}>
      <div className="h-4 bg-foreground/10 rounded w-3/4" />
      <div className="h-4 bg-foreground/10 rounded w-2/4" />

      <div className="mt-4 h-6 bg-foreground/10 rounded w-20" />
    </div>
  </div>
);
