import React, { ReactNode } from 'react';
import type { NavigationBarItemClasses, NavigationBarSpacing, NavigationBarVariant } from './types';
export interface NavigationBarItemProps {
    textLeft: ReactNode;
    textRight?: ReactNode;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    classes?: NavigationBarItemClasses;
    className?: string;
    variant?: NavigationBarVariant;
    spacing?: NavigationBarSpacing;
    leftIndent?: number;
    isActive?: boolean;
    disabled?: boolean;
    onClick?: React.MouseEventHandler<HTMLLIElement>;
    onStartIconClick?: React.MouseEventHandler<HTMLButtonElement>;
    onContextMenu?: React.MouseEventHandler<HTMLLIElement>;
    /** Optional renderer to wrap the item in a link (e.g., Next/Link, react-router Link). */
    renderLink?: (children: ReactNode, itemProps: {
        className: string;
        style: React.CSSProperties;
        onClick?: React.MouseEventHandler<HTMLElement>;
        onContextMenu?: React.MouseEventHandler<HTMLElement>;
    }) => ReactNode;
    /** When the label overflows, an external tooltip wrapper can be triggered via this callback. */
    onOverflowChange?: (isOverflowing: boolean) => void;
}
declare const NavigationBarItem: React.ForwardRefExoticComponent<NavigationBarItemProps & React.RefAttributes<HTMLLIElement>>;
export default NavigationBarItem;
