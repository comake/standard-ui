import React from 'react';
import { SvgSupportedIconProps } from '../SvgIcon';
export interface TagProps {
    variant?: string;
    label: string;
    icon?: SvgSupportedIconProps['icon'];
    className?: string;
}
declare function Tag({ label, variant, icon, className }: TagProps): React.JSX.Element;
export default Tag;
