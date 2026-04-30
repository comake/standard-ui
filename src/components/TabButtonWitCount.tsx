import React from 'react';
import { twMerge } from 'tailwind-merge';

export interface TabButtonWithCountProps<T = string> {
  activeTab: T;
  value: T;
  setTab: (tab: T) => void;
  label: string;
  /** When set, shown next to the label. Omit for tabs without a badge. */
  count?: number;
  id?: string;
  role?: React.AriaRole;
  'aria-selected'?: boolean;
  'aria-controls'?: string;
  tabIndex?: number;
  onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
  className?: string;
}

function TabButtonWithCount<T>(props: TabButtonWithCountProps<T>) {
  const {
    activeTab,
    value,
    setTab,
    label,
    count,
    id,
    role,
    'aria-selected': ariaSelected,
    'aria-controls': ariaControls,
    tabIndex,
    onKeyDown,
    className,
  } = props;
  const isActive = value === activeTab;

  return (
    <button
      type="button"
      id={id}
      role={role}
      aria-selected={ariaSelected}
      aria-controls={ariaControls}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      className={twMerge(
        'p-2 rounded-md flex items-center gap-2 text-sm font-medium transition-colors',
        'text-left text-text-base-base-600 hover:bbg-background-selected-selected-200',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-core-brand-colors-secondary-300',
        isActive && 'bg-background-selected-selected-300 border border-background-selected-selected-400 ',
        className
      )}
      onClick={() => setTab(value)}
    >
      <span>{label}</span>
      {count !== undefined ? <span>{count}</span> : null}
    </button>
  );
}

export default TabButtonWithCount;
