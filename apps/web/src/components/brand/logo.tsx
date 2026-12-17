import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Prefer full lockup in headers; mark for compact UI. */
  variant?: "full" | "mark";
  /**
   * light = original navy+orange (for light backgrounds)
   * dark = white+orange (for dark backgrounds)
   */
  tone?: "light" | "dark";
  priority?: boolean;
};

const ASSETS = {
  full: {
    light: { src: "/brand/billnosh-logo.png", width: 1024, height: 197 },
    dark: { src: "/brand/billnosh-logo-on-dark.png", width: 1024, height: 196 },
  },
  mark: {
    light: { src: "/brand/billnosh-mark.png", width: 217, height: 217 },
    dark: { src: "/brand/billnosh-mark-on-dark.png", width: 225, height: 225 },
  },
} as const;

export function LogoMark({
  className,
  tone = "light",
  priority = false,
}: {
  className?: string;
  tone?: "light" | "dark";
  priority?: boolean;
}) {
  const asset = ASSETS.mark[tone];
  return (
    <Image
      src={asset.src}
      alt="Billnosh"
      width={asset.width}
      height={asset.height}
      priority={priority}
      className={cn("h-8 w-8 object-contain", className)}
    />
  );
}

export function Logo({ className, variant = "full", tone = "light", priority = false }: LogoProps) {
  if (variant === "mark") {
    return <LogoMark className={className} tone={tone} priority={priority} />;
  }

  const asset = ASSETS.full[tone];
  return (
    <Image
      src={asset.src}
      alt="Billnosh"
      width={asset.width}
      height={asset.height}
      priority={priority}
      className={cn("h-8 w-auto object-contain object-left md:h-9", className)}
    />
  );
}
