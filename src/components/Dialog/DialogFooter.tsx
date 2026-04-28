import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export type DialogFooterAlignment = "start" | "center" | "end" | "between";

export interface DialogFooterProps extends PropsWithChildren {
  className?: string;
  align?: DialogFooterAlignment;
}

const alignClassMapping: Record<DialogFooterAlignment, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

export function DialogFooter({
  className,
  align = "end",
  children,
}: DialogFooterProps) {
  return (
    <div
      className={twMerge(
        "dialog-footer flex items-center",
        alignClassMapping[align],
        className
      )}
    >
      {children}
    </div>
  );
}

export default DialogFooter;
