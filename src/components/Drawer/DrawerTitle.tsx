"use client";
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface DrawerTitleProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function DrawerTitle({
  className,
  typographyVariant = "h4",
  children,
}: DrawerTitleProps) {
  return (
    <RxDialog.Title asChild>
      <Typography
        variant={typographyVariant}
        className={twMerge("drawer-title", className)}
      >
        {children}
      </Typography>
    </RxDialog.Title>
  );
}

export default DrawerTitle;
