"use client";
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface DialogDescriptionProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function DialogDescription({
  className,
  typographyVariant = "b2",
  children,
}: DialogDescriptionProps) {
  return (
    <RxDialog.Description asChild>
      <Typography
        variant={typographyVariant}
        className={twMerge("dialog-description", className)}
      >
        {children}
      </Typography>
    </RxDialog.Description>
  );
}

export default DialogDescription;
