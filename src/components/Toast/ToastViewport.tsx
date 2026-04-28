"use client";
import React from "react";
import * as RxToast from "@radix-ui/react-toast";
import { twMerge } from "tailwind-merge";

export type ToastViewportPosition =
  | "top-left"
  | "top-right"
  | "top-center"
  | "bottom-left"
  | "bottom-right"
  | "bottom-center";

export interface ToastViewportProps {
  className?: string;
  position?: ToastViewportPosition;
  hotkey?: string[];
  label?: string;
}

const positionClassMapping: Record<ToastViewportPosition, string> = {
  "top-left": "position-top-left",
  "top-right": "position-top-right",
  "top-center": "position-top-center",
  "bottom-left": "position-bottom-left",
  "bottom-right": "position-bottom-right",
  "bottom-center": "position-bottom-center",
};

export function ToastViewport({
  className,
  position = "bottom-right",
  hotkey,
  label,
}: ToastViewportProps) {
  return (
    <RxToast.Viewport
      hotkey={hotkey}
      label={label}
      className={twMerge(
        "toast-viewport fixed flex flex-col z-50 outline-none",
        positionClassMapping[position],
        className
      )}
    />
  );
}

export default ToastViewport;
