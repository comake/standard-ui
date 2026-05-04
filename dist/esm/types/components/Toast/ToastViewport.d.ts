import React from "react";
export type ToastViewportPosition = "top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right" | "bottom-center";
export interface ToastViewportProps {
    className?: string;
    position?: ToastViewportPosition;
    hotkey?: string[];
    label?: string;
}
export declare function ToastViewport({ className, position, hotkey, label, }: ToastViewportProps): React.JSX.Element;
export default ToastViewport;
