"use client";
import React, { PropsWithChildren } from "react";
import * as RxToast from "@radix-ui/react-toast";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface ToastTitleProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function ToastTitle({
  className,
  typographyVariant = "b1",
  children,
}: ToastTitleProps) {
  return (
    <RxToast.Title asChild>
      <Typography
        variant={typographyVariant}
        className={twMerge("toast-title block !font-bold", className)}
      >
        {children}
      </Typography>
    </RxToast.Title>
  );
}

export default ToastTitle;
