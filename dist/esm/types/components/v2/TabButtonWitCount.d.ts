import React from 'react';
export interface TabButtonWithCountProps<T = string> {
    activeTab: T;
    value: T;
    setTab: (tab: T) => void;
    label: string;
    /** When set, shown next to the label. Omit for tabs without a badge. */
    count?: number;
    id?: string;
    role?: React.AriaRole;
    'aria-selected'?: boolean;
    'aria-controls'?: string;
    tabIndex?: number;
    onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
    className?: string;
}
declare function TabButtonWithCount<T>(props: TabButtonWithCountProps<T>): React.JSX.Element;
export default TabButtonWithCount;
