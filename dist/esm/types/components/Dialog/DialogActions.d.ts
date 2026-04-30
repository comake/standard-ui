import React, { PropsWithChildren } from "react";
export interface DialogActionsProps extends PropsWithChildren {
    className?: string;
}
export declare function DialogActions({ className, children }: DialogActionsProps): React.JSX.Element;
export default DialogActions;
