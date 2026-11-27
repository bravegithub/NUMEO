import React from "react";

interface Props {
  title: string;
  className?: string;
}

const MagicBadge = ({ title, className }: Props) => {
  return (
    <div className={`relative inline-flex h-8 overflow-hidden rounded-full p-[1.5px] focus:outline-none select-none shadow-sm ${className || ""}`}>
      <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#2563eb_0%,#38bdf8_50%,#2563eb_100%)]" />
      <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-background/95 px-4 py-1 text-xs sm:text-sm font-medium text-foreground backdrop-blur-3xl border border-border/40">
        {title}
      </span>
    </div>
  );
};

export default MagicBadge;
