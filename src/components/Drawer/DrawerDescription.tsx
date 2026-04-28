"use client";
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface DrawerDescriptionProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function DrawerDescription({
  className,
  typographyVariant = "b2",
  children,
}: DrawerDescriptionProps) {
  return (
    <RxDialog.Description asChild>
      <Typography
        variant={typographyVariant}
        className={twMerge("drawer-description", className)}
      >
        {children}
      </Typography>
    </RxDialog.Description>
  );
}

export default DrawerDescription;
