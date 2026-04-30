import React, { type FC } from 'react';
import { twMerge } from 'tailwind-merge';
import SvgIcon, { SvgSupportedIconProps } from '../SvgIcon';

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
      <div className="bg-yellow01 h-[3px] rounded-full" style={{ width: `${status}%` }} />
    </div>
  );
};

export interface RatingBarProps {
  className?: string;
  icon: SvgSupportedIconProps['icon'];
  rating: string;
  bar: number;
  text: string;
  linkUrl?: string;
}

const RatingBar: FC<RatingBarProps> = ({
  className,
  icon,
  rating,
  bar = 12,
  text,
  linkUrl,
}) => {
  const content = (
    <>
      <SvgIcon icon={icon} />
      <span className="font-bold">{rating}</span>
      <StatusBar status={bar} />
      <span className="min-w-fit text-xs font-normal text-text-light-primary">
        {text}
      </span>
    </>
  );

  const rootClassName = twMerge(
    'flex flex-row gap-x-light-2 items-center',
    className
  );

  if (linkUrl) {
    return (
      <a href={linkUrl} target="_blank" rel="noreferrer" className={rootClassName}>
        {content}
      </a>
    );
  }
  return <div className={rootClassName}>{content}</div>;
};

export default RatingBar;
