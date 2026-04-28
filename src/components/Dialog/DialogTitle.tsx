"use client";
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface DialogTitleProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function DialogTitle({
  className,
  typographyVariant = "h4",
  children,
}: DialogTitleProps) {
  return (
    <RxDialog.Title asChild>
      <Typography
        variant={typographyVariant}
        className={twMerge("dialog-title", className)}
      >
        {children}
      </Typography>
    </RxDialog.Title>
  );
}

export default DialogTitle;
