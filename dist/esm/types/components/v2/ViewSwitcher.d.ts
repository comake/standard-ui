import React from 'react';
import type { LabelValue } from '../../types';
export interface ViewSwitcherProps<T extends string> {
    onViewChange: (view: T) => void;
    view: T;
    views?: LabelValue<T>[];
    className?: string;
}
declare function ViewSwitcher<T extends string>({ onViewChange, view, views, className, }: ViewSwitcherProps<T>): React.JSX.Element;
export default ViewSwitcher;
