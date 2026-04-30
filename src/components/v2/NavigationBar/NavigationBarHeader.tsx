import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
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

const spacingClass: Record<NavigationBarSpacing, string> = {
  0: 'level-0',
  1: 'level-1',
  2: 'level-2',
};

export function NavigationBarHeader({
  contentLeft,
  contentRight,
  startIcon,
  endIcon,
  variant = 'primary',
  spacing = 0,
  className,
  onClick,
}: NavigationBarHeaderProps) {
  return (
    <div
      onClick={onClick}
      className={twMerge(
        'navigation-bar-header flex justify-between',
        variant,
        spacingClass[spacing],
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className="flex gap-[inherit] items-center justify-between">
        {startIcon}
        {contentLeft}
      </div>
      <div className="flex gap-[inherit] items-center">
        {contentRight}
        {endIcon}
      </div>
    </div>
  );
}

export default NavigationBarHeader;
