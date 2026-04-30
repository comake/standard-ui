import React, { PropsWithChildren } from "react";
export type ToastVariants = "info" | "success" | "warning" | "error";
export interface ToastProps extends PropsWithChildren {
    variant?: ToastVariants;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    duration?: number;
    className?: string;
    type?: "foreground" | "background";
}
export declare function Toast({ variant, open, defaultOpen, onOpenChange, duration, className, type, children, }: ToastProps): React.JSX.Element;
export default Toast;
