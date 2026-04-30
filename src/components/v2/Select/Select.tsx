import React, { ReactNode, useCallback, useMemo, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { twMerge } from 'tailwind-merge';
import type { SelectClasses, SelectOption, SelectVariant } from './types';

export interface SelectProps<TValue extends string = string> {
  options: SelectOption<TValue>[];
  value?: TValue;
  onChange?: (value: TValue) => void;
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  variant?: SelectVariant;
  ariaLabel?: string;
  classes?: SelectClasses;
  className?: string;
  triggerIcon?: ReactNode;
  arrowIcon?: ReactNode;
  /** Renders the option row. Defaults to label-only. */
  renderOption?: (option: SelectOption<TValue>, isActive: boolean) => ReactNode;
  onClearSelection?: () => void;
}

export function Select<TValue extends string = string>({
  options,
  value,
  onChange,
  placeholder,
  disabled,
  fullWidth,
  variant = 'primary',
  ariaLabel,
  classes,
  className,
  triggerIcon,
  arrowIcon,
  renderOption,
  onClearSelection,
}: SelectProps<TValue>) {
  const [isOpen, setIsOpen] = useState(false);

  const selected = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const handleSelect = useCallback(
    (option: SelectOption<TValue>) => {
      if (option.disabled) return;
      onChange?.(option.value);
      setIsOpen(false);
    },
    [onChange]
  );

  const triggerLabel = selected?.label ?? placeholder ?? '';

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger
        type="button"
        aria-label={ariaLabel}
        disabled={disabled}
        className={twMerge(
          'select flex items-center gap-1',
          variant,
          fullWidth ? 'w-full justify-start relative pr-4' : 'w-fit',
          disabled && 'opacity-50 cursor-not-allowed',
          classes?.trigger,
          className
        )}
      >
        {triggerIcon}
        <span className="truncate">{triggerLabel}</span>
        {arrowIcon}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="start"
          side="bottom"
          className={twMerge(
            'min-w-[8rem] max-w-m border z-10 rounded-core-border-radius-37 overflow-y-auto px-2 bg-base',
            classes?.popover
          )}
        >
          <ul role="listbox" className="flex flex-col">
            {options.map((option) => {
              const isActive = option.value === value;
              if (renderOption) {
                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isActive}
                    aria-disabled={option.disabled}
                    onClick={() => handleSelect(option)}
                  >
                    {renderOption(option, isActive)}
                  </li>
                );
              }
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isActive}
                  aria-disabled={option.disabled}
                  onClick={() => handleSelect(option)}
                  className={twMerge(
                    'flex items-center justify-between gap-1 cursor-pointer px-2 py-1 hover:bg-core-color-gray-200',
                    isActive && 'selected',
                    option.disabled && 'opacity-50 cursor-not-allowed',
                    classes?.option
                  )}
                >
                  <span className="flex-1 min-w-0 flex items-center gap-1">
                    {option.icon}
                    <span className="truncate">{option.label}</span>
                  </span>
                  {isActive && onClearSelection && (
                    <button
                      type="button"
                      tabIndex={0}
                      aria-label="Clear selection"
                      className="shrink-0 p-1 rounded-md hover:bg-neutral-100"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onClearSelection();
                        setIsOpen(false);
                      }}
                    >
                      &times;
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export default Select;
