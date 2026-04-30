import React, { ReactNode } from 'react';
import type { NavigationBarSpacing, NavigationBarVariant } from './types';
export interface NavigationBarHeaderProps {
    contentLeft: ReactNode;
    contentRight?: ReactNode;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    variant?: NavigationBarVariant;
    spacing?: NavigationBarSpacing;
    className?: string;
    onClick?: () => void;
}
export declare function NavigationBarHeader({ contentLeft, contentRight, startIcon, endIcon, variant, spacing, className, onClick, }: NavigationBarHeaderProps): React.JSX.Element;
export default NavigationBarHeader;
