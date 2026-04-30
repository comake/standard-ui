import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface ToastTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function ToastTitle({ className, typographyVariant, children, }: ToastTitleProps): React.JSX.Element;
export default ToastTitle;
