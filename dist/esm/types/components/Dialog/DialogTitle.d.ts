import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface DialogTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function DialogTitle({ className, typographyVariant, children, }: DialogTitleProps): React.JSX.Element;
export default DialogTitle;
