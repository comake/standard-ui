import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface AlertTitleProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function AlertTitle({
  className,
  typographyVariant = "b1",
  children,
}: AlertTitleProps) {
  return (
    <Typography
      variant={typographyVariant}
      className={twMerge("alert-title block !font-bold", className)}
    >
      {children}
    </Typography>
  );
}

export default AlertTitle;
