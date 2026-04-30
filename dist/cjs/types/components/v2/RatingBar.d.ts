import { type FC } from 'react';
import { SvgSupportedIconProps } from '../SvgIcon';
export interface StatusBarProps {
    className?: string;
    status: number;
}
export interface RatingBarProps {
    className?: string;
    icon: SvgSupportedIconProps['icon'];
    rating: string;
    bar: number;
    text: string;
    linkUrl?: string;
}
declare const RatingBar: FC<RatingBarProps>;
export default RatingBar;
