import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface AlertDescriptionProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function AlertDescription({
  className,
  typographyVariant = "b2",
  children,
}: AlertDescriptionProps) {
  return (
    <Typography
      variant={typographyVariant}
      className={twMerge("alert-description block", className)}
    >
      {children}
    </Typography>
  );
}

export default AlertDescription;
