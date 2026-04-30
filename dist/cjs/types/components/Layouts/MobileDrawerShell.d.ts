import { FC, PropsWithChildren, ReactNode, RefObject } from 'react';
export interface MobileDrawerShellClasses {
    root?: string;
    header?: string;
    headerInner?: string;
}
export interface MobileDrawerShellProps {
    drawer: ReactNode;
    drawerOpen: boolean;
    hideHeader?: boolean;
    showBackButton?: boolean;
    onBack?: () => void;
    backButtonId?: string;
    headerSlotRef: RefObject<HTMLDivElement>;
    classes?: MobileDrawerShellClasses;
}
export declare const MobileDrawerShell: FC<PropsWithChildren<MobileDrawerShellProps>>;
export default MobileDrawerShell;
