import React, { ReactNode } from 'react';
export type MobileActivePanel = 'left' | 'right';
export interface SplitPaneClasses {
    root?: string;
    left?: string;
    right?: string;
    handle?: string;
}
export interface SplitPaneLayoutProps {
    left: ReactNode;
    right?: ReactNode;
    isMobile?: boolean;
    mobileActivePanel?: MobileActivePanel;
    defaultLeftSize?: number;
    defaultRightSize?: number;
    classes?: SplitPaneClasses;
}
export declare function SplitPaneLayout(props: SplitPaneLayoutProps): React.JSX.Element;
export default SplitPaneLayout;
