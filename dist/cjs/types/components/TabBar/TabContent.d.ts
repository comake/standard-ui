import React, { ReactNode } from 'react';
export interface TabContentProps<TValue = string> {
    value: TValue;
    activeValue: TValue;
    children: ReactNode;
    className?: string;
    /** When true, the content stays mounted but is hidden when inactive. */
    keepMounted?: boolean;
}
export declare function TabContent<TValue = string>({ value, activeValue, children, className, keepMounted, }: TabContentProps<TValue>): React.JSX.Element | null;
export default TabContent;
