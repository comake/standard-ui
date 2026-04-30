import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface DrawerDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function DrawerDescription({ className, typographyVariant, children, }: DrawerDescriptionProps): React.JSX.Element;
export default DrawerDescription;
