import React, { PropsWithChildren, useMemo } from "react";
import { twMerge } from "tailwind-merge";

export type AlertVariants = "info" | "success" | "warning" | "error";

export interface AlertProps extends PropsWithChildren {
  variant?: AlertVariants;
  className?: string;
  role?: "alert" | "status";
}

const variantClassMapping: Record<AlertVariants, string> = {
  info: "info",
  success: "success",
  warning: "warning",
  error: "error",
};

export function Alert({
  variant = "info",
  className,
  role = "alert",
  children,
}: AlertProps) {
  const rootClassName = useMemo(
    () =>
      twMerge(
        "alert flex items-start",
        variantClassMapping[variant],
        className
      ),
    [variant, className]
  );

  return (
    <div role={role} className={rootClassName}>
      {children}
    </div>
  );
}

export default Alert;
