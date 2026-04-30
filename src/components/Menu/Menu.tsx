import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface MenuOption {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  endText?: ReactNode;
  endIcon?: ReactNode;
  disabled?: boolean;
}

export type MenuItemDescriptor = MenuOption | { divider: true };

export interface MenuProps {
  options: MenuItemDescriptor[];
  label?: ReactNode;
  className?: string;
  onSelect?: (id: string, e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function Menu({ options, label, className, onSelect }: MenuProps) {
  return (
    <div
      role="menu"
      className={twMerge(
        'flex flex-col rounded-core-border-radius-25 py-system-vertical-spacing-xs min-w-[140px]',
        className
      )}
    >
      {label && (
        <div className="px-system-vertical-spacing-xs caption1">{label}</div>
      )}
      {options.map((option, index) => {
        if ('divider' in option) {
          return <hr key={`divider-${index}`} role="separator" />;
        }
        return (
          <button
            type="button"
            role="menuitem"
            key={option.id}
            disabled={option.disabled}
            onClick={(e) => onSelect?.(option.id, e)}
            className={twMerge(
              'flex items-center justify-between p-system-vertical-spacing-xs',
              'focus-visible:outline-none hover:bg-core-color-gray-200',
              option.disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <span className="flex items-center gap-1">
              {option.icon}
              <span className="caption1">{option.label}</span>
            </span>
            {(option.endText || option.endIcon) && (
              <span className="flex items-center gap-1">
                {option.endText && <span className="caption1">{option.endText}</span>}
                {option.endIcon}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default Menu;
