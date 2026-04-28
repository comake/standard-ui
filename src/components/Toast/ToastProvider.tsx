"use client";
// react-toast uses context. In next, import as a client-only file.
import React, { PropsWithChildren } from "react";
import * as RxToast from "@radix-ui/react-toast";

export interface ToastProviderProps extends PropsWithChildren {
  duration?: number;
  swipeDirection?: RxToast.ToastProviderProps["swipeDirection"];
  swipeThreshold?: number;
  label?: string;
}

export function ToastProvider({
  duration = 5000,
  swipeDirection = "right",
  swipeThreshold,
  label = "Notification",
  children,
}: ToastProviderProps) {
  return (
    <RxToast.Provider
      duration={duration}
      swipeDirection={swipeDirection}
      swipeThreshold={swipeThreshold}
      label={label}
    >
      {children}
    </RxToast.Provider>
  );
}

export default ToastProvider;
