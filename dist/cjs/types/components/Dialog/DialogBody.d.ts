import React, { PropsWithChildren } from "react";
export interface DialogBodyProps extends PropsWithChildren {
    className?: string;
}
export declare function DialogBody({ className, children }: DialogBodyProps): React.JSX.Element;
export default DialogBody;
