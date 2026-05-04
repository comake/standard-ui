import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface DialogDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function DialogDescription({ className, typographyVariant, children, }: DialogDescriptionProps): React.JSX.Element;
export default DialogDescription;
