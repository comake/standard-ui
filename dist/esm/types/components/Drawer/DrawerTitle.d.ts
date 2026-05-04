import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface DrawerTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function DrawerTitle({ className, typographyVariant, children, }: DrawerTitleProps): React.JSX.Element;
export default DrawerTitle;
