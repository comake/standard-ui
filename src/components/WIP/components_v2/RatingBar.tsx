import { createElement, type FC } from 'react';
import { SvgIcon, SvgSupportedIconProps } from 'standard-ui';
import { twMerge } from 'tailwind-merge';

export interface RatingBarProps {
  className?: string;
  icon: SvgSupportedIconProps['icon'];
  rating: string;
  bar: number;
  text: string;
  linkUrl: string;
}

const RatingBar: FC<RatingBarProps> = ({
  className,
  icon,
  rating,
  bar = 12,
  text,
  linkUrl,
}) =>
  createElement(
    linkUrl ? 'a' : 'div',
    {
      ...{
        href: linkUrl ? linkUrl : undefined,
        target: linkUrl ? '_blank' : undefined,
        className: twMerge(className, 'flex flex-row gap-x-light-2 items-center'),
      },
    },
    <>
      <SvgIcon icon={icon} />
      <span className="font-bold">{rating}</span>
      <StatusBar status={bar} />
      <span className="min-w-fit text-xs font-normal text-text-light-primary">
        {text}
      </span>
      {/* <Icon
        name="open_in_new"
        type="outlined"
        className="text-surface-light-invert-secondary text-xs"
      /> */}
    </>
  );

export default RatingBar;

export interface StatusBarProps {
  className?: string;
  status: number;
}

const StatusBar: FC<StatusBarProps> = ({ className, status = 30 }) => {
  return (
    <div
      className={twMerge(
        'w-full bg-surface-light-tertiary rounded-full h-[3px] dark:bg-gray-700',
        className
      )}
    >
      {/* TODO: Change bgcolor to reflect figma design */}
      <div className="bg-yellow01 h-[3px] rounded-full" style={{ width: `${status}%` }} />
    </div>
  );
};
