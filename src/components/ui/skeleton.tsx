// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-white/[0.06]", className)} />;
}
