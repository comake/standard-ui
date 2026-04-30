import React, { PropsWithChildren, ReactNode } from 'react';
export interface FixedSidebarClasses {
    root?: string;
    sidebar?: string;
    content?: string;
    contentInner?: string;
    topRight?: string;
}
export interface FixedSidebarLayoutProps {
    sidebar: ReactNode;
    topRightSlot?: ReactNode;
    classes?: FixedSidebarClasses;
}
export declare function FixedSidebarLayout(props: PropsWithChildren<FixedSidebarLayoutProps>): React.JSX.Element;
export default FixedSidebarLayout;
