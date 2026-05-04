import React, { ReactNode } from 'react';
import { SvgSupportedIconProps } from './SvgIcon';
import type { SpacingVariants } from './_internal/types';
type NavigationBarVariants = 'primary' | 'secondary';
interface NavigationBarHeaderProps {
    contentLeft: string | ReactNode;
    contentRight?: string | ReactNode;
    variant?: NavigationBarVariants;
    leftIcon?: SvgSupportedIconProps['icon'];
    rightIcon?: SvgSupportedIconProps['icon'];
    className?: string;
    spacing?: SpacingVariants;
    onClick?: () => void;
}
export declare function NavigationBarHeader({ contentLeft, contentRight, leftIcon, rightIcon, variant, className: cn, spacing, onClick, }: NavigationBarHeaderProps): React.JSX.Element;
export default NavigationBarHeader;
