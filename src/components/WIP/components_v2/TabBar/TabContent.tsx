import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface TabContentProps<TValue = string> {
  value: TValue;
  activeValue: TValue;
  children: ReactNode;
  className?: string;
  /** When true, the content stays mounted but is hidden when inactive. */
  keepMounted?: boolean;
}

export function TabContent<TValue = string>({
  value,
  activeValue,
  children,
  className,
  keepMounted,
}: TabContentProps<TValue>) {
  const isActive = value === activeValue;
  if (!isActive && !keepMounted) return null;

  return (
    <div
      role="tabpanel"
      hidden={!isActive}
      className={twMerge('tab-content', className)}
    >
      {children}
    </div>
  );
}

export default TabContent;
