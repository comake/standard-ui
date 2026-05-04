import React, { PropsWithChildren } from "react";
export interface AlertActionsProps extends PropsWithChildren {
    className?: string;
}
export declare function AlertActions({ className, children }: AlertActionsProps): React.JSX.Element;
export default AlertActions;
