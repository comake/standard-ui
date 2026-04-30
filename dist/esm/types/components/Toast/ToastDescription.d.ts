import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface ToastDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function ToastDescription({ className, typographyVariant, children, }: ToastDescriptionProps): React.JSX.Element;
export default ToastDescription;
