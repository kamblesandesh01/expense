import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  size?: number;
  alt?: string;
};

export default function BrandLogo({
  className,
  size = 56,
  alt = "Logo",
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  const style = useMemo(
    () => ({
      width: size,
      height: size,
    }),
    [size],
  );

  if (failed) {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground font-black",
          className,
        )}
        style={style}
        aria-label={alt}
      >
        ES
      </div>
    );
  }

  return (
    <img
      src="/logo.svg"
      alt={alt}
      className={cn("rounded-2xl object-contain", className)}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}

