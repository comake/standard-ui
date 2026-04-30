import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface AlertTitleProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function AlertTitle({ className, typographyVariant, children, }: AlertTitleProps): React.JSX.Element;
export default AlertTitle;
