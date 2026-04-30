import React, { PropsWithChildren } from "react";
import { TypographyVariants } from "../Typography";
export interface AlertDescriptionProps extends PropsWithChildren {
    className?: string;
    typographyVariant?: TypographyVariants;
}
export declare function AlertDescription({ className, typographyVariant, children, }: AlertDescriptionProps): React.JSX.Element;
export default AlertDescription;
