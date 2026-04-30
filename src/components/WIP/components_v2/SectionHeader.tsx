import { useMemo } from 'react';
import { HorizontalSpacer, Typography, VerticalSpacer } from 'standard-ui';
import { twMerge } from 'tailwind-merge';

interface SectionHeaderProps {
  label?: string;
  /**
   * title-with-actions will add a border on the bottom and is intended for a few cases
   * as of now. 'header' should suffice for most uses
   */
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
