import React, { PropsWithChildren } from "react";
export interface ToastActionProps extends PropsWithChildren {
    altText: string;
    asChild?: boolean;
    className?: string;
}
export declare function ToastAction({ altText, asChild, className, children, }: ToastActionProps): React.JSX.Element;
export default ToastAction;
