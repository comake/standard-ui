import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import TabButton, { TabVariant } from './TabButton';

export interface TabDescriptor<TValue = string> {
  label: ReactNode;
  value: TValue;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface TabBarProps<TValue = string> {
  tabs: TabDescriptor<TValue>[];
  activeValue: TValue;
  onTabChange: (value: TValue) => void;
  variant?: TabVariant;
  className?: string;
  /** 'scroll' shows a horizontal overflow scroller; 'wrap' allows tabs to wrap. */
  overflow?: 'scroll' | 'wrap';
  /** Optional sticky offset (px). Caller controls whether to make it sticky. */
  isSticky?: boolean;
  stickToTopThreshold?: number;
  disableBorder?: boolean;
  /** Optional renderer for cases where each tab should be a link (e.g., url-linked tabs). */
  renderTab?: (
    tab: TabDescriptor<TValue>,
    isActive: boolean,
    defaultProps: { className: string }
  ) => ReactNode;
}

export function TabBar<TValue = string>({
  tabs,
  activeValue,
  onTabChange,
  variant = 'primary',
  className,
  overflow = 'scroll',
  isSticky,
  stickToTopThreshold = 0,
  disableBorder,
  renderTab,
}: TabBarProps<TValue>) {
  const snapClass = overflow === 'scroll' ? 'snap-start' : '';

  return (
    <div
      role="tablist"
      style={{ top: isSticky ? stickToTopThreshold : undefined }}
      className={twMerge(
        'flex items-start gap-system-horizontal-spacing-s bg-base z-[1]',
        overflow === 'scroll' && 'overflow-x-auto snap-x snap-mandatory flex-nowrap',
        overflow === 'wrap' && 'flex-wrap',
        isSticky && 'sticky',
        !disableBorder && 'border-b border-b-gray-300',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.value === activeValue;
        if (renderTab) {
          return (
            <React.Fragment key={String(tab.value)}>
              {renderTab(tab, isActive, { className: snapClass })}
            </React.Fragment>
          );
        }
        return (
          <TabButton
            key={String(tab.value)}
            label={tab.label}
            value={tab.value}
            icon={tab.icon}
            isActive={isActive}
            variant={variant}
            className={snapClass}
            onClick={tab.disabled ? undefined : onTabChange}
          />
        );
      })}
    </div>
  );
}

export default TabBar;
