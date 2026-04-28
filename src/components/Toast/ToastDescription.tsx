"use client";
import React, { PropsWithChildren } from "react";
import * as RxToast from "@radix-ui/react-toast";
import { twMerge } from "tailwind-merge";
import Typography, { TypographyVariants } from "../Typography";

export interface ToastDescriptionProps extends PropsWithChildren {
  className?: string;
  typographyVariant?: TypographyVariants;
}

export function ToastDescription({
  className,
  typographyVariant = "b2",
  children,
}: ToastDescriptionProps) {
  return (
    <RxToast.Description asChild>
      <Typography
        variant={typographyVariant}
        className={twMerge("toast-description block", className)}
      >
        {children}
      </Typography>
    </RxToast.Description>
  );
}

export default ToastDescription;
