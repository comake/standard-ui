import React, { PropsWithChildren } from "react";
import * as RxToast from "@radix-ui/react-toast";
export interface ToastProviderProps extends PropsWithChildren {
    duration?: number;
    swipeDirection?: RxToast.ToastProviderProps["swipeDirection"];
    swipeThreshold?: number;
    label?: string;
}
export declare function ToastProvider({ duration, swipeDirection, swipeThreshold, label, children, }: ToastProviderProps): React.JSX.Element;
export default ToastProvider;
