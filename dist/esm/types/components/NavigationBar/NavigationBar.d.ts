import React, { ReactNode } from 'react';
export interface NavigationBarProps {
    header?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
    className?: string;
    /** Render as <ul> by default; set to false to render as a <div> for non-list contexts. */
    asList?: boolean;
}
export declare function NavigationBar({ header, footer, children, className, asList, }: NavigationBarProps): React.JSX.Element;
export default NavigationBar;
