import React, { ReactNode } from 'react';
import { TabVariant } from './TabButton';
export interface TabDescriptor<TValue = string> {
    label: ReactNode;
    value: TValue;
    icon?: ReactNode;
    disabled?: boolean;
}
export interface TabBarProps<TValue = string> {
    tabs: TabDescriptor<TValue>[];
    activeValue: TValue;
    onTabChange: (value: TValue) => void;
    variant?: TabVariant;
    className?: string;
    /** 'scroll' shows a horizontal overflow scroller; 'wrap' allows tabs to wrap. */
    overflow?: 'scroll' | 'wrap';
    /** Optional sticky offset (px). Caller controls whether to make it sticky. */
    isSticky?: boolean;
    stickToTopThreshold?: number;
    disableBorder?: boolean;
    /** Optional renderer for cases where each tab should be a link (e.g., url-linked tabs). */
    renderTab?: (tab: TabDescriptor<TValue>, isActive: boolean, defaultProps: {
        className: string;
    }) => ReactNode;
}
export declare function TabBar<TValue = string>({ tabs, activeValue, onTabChange, variant, className, overflow, isSticky, stickToTopThreshold, disableBorder, renderTab, }: TabBarProps<TValue>): React.JSX.Element;
export default TabBar;
