import React, { PropsWithChildren, ReactNode } from 'react';
export interface CollapsibleSidebarClasses {
    root?: string;
    sidebar?: string;
    sidebarDetached?: string;
    sidebarAttached?: string;
    content?: string;
    trigger?: string;
}
export interface CollapsibleSidebarLayoutProps {
    sidebar: ReactNode;
    header?: ReactNode;
    isVisible: boolean;
    isDetached: boolean;
    onPin: () => void;
    onUnpin: () => void;
    onSidebarMouseEnter: () => void;
    onSidebarMouseLeave: () => void;
    pinIcon: ReactNode;
    unpinIcon: ReactNode;
    expandIcon: ReactNode;
    classes?: CollapsibleSidebarClasses;
}
export declare function CollapsibleSidebarLayout(props: PropsWithChildren<CollapsibleSidebarLayoutProps>): React.JSX.Element;
export default CollapsibleSidebarLayout;
