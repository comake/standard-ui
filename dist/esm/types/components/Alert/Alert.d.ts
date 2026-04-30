import React, { PropsWithChildren } from "react";
export type AlertVariants = "info" | "success" | "warning" | "error";
export interface AlertProps extends PropsWithChildren {
    variant?: AlertVariants;
    className?: string;
    role?: "alert" | "status";
}
export declare function Alert({ variant, className, role, children, }: AlertProps): React.JSX.Element;
export default Alert;
