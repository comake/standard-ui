import React, { PropsWithChildren, ReactNode } from 'react';
export interface AppShellClasses {
    root?: string;
    body?: string;
    sidebar?: string;
}
export interface AppShellProps {
    header: ReactNode;
    sidebar: ReactNode;
    mobileDrawer?: ReactNode;
    isSidebarCollapsed?: boolean;
    isMobile?: boolean;
    classes?: AppShellClasses;
}
export declare function AppShell(props: PropsWithChildren<AppShellProps>): React.JSX.Element;
export default AppShell;
