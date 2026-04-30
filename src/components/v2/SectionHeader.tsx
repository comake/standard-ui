import React, { useMemo } from 'react';
import { twMerge } from 'tailwind-merge';
import HorizontalSpacer from '../HorizontalSpacer';
import Typography from '../Typography';
import VerticalSpacer from '../VerticalSpacer';

export interface SectionHeaderProps {
  label?: string;
  type?: 'title-with-actions' | 'header';
  leftAlignedChildren?: React.ReactNode;
  rightAlignedChildren?: React.ReactNode;
  className?: string;
  shouldAddVerticalSpacers?: boolean;
}

export function SectionHeader({
  label,
  type = 'header',
  leftAlignedChildren,
  rightAlignedChildren,
  className,
  shouldAddVerticalSpacers = true,
}: SectionHeaderProps) {
  const isTitleWithActions = type === 'title-with-actions';
  const leftContent = useMemo(
    () => (
      <>
        <div className="flex items-center">
          {label && (
            <div className="flex">
              <HorizontalSpacer size={'l'} isFlexChild />
              <Typography className="font-semibold">{label}</Typography>
            </div>
          )}
        </div>
        {!!leftAlignedChildren && (
          <div className="flex items-center gap-core-dimension-50">
            {leftAlignedChildren}
          </div>
        )}
      </>
    ),
    [label, leftAlignedChildren]
  );

  return (
    <div
      className={twMerge(
        isTitleWithActions ? 'border-b' : undefined,
        'w-full',
        className
      )}
    >
      {shouldAddVerticalSpacers && <VerticalSpacer size={'xs'} />}
      <div className="flex w-full">
        {leftContent}
        <div className="flex-1"></div>
        <div className="flex">
          {!!rightAlignedChildren && (
            <div className="flex items-center gap-core-dimension-50">
              {rightAlignedChildren}
            </div>
          )}
          <HorizontalSpacer size={'l'} isFlexChild />
        </div>
      </div>
      {shouldAddVerticalSpacers && <VerticalSpacer size={'xs'} />}
    </div>
  );
}

export default SectionHeader;
