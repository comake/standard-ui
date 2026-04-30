import React, { ReactNode, useCallback, useMemo, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { twMerge } from 'tailwind-merge';
import type {
  MultiSelectClasses,
  MultiSelectOption,
  MultiSelectVariant,
} from './types';

export interface MultiSelectProps<TValue extends string = string> {
  options: MultiSelectOption<TValue>[];
  value?: TValue[];
  onChange?: (value: TValue[]) => void;
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  variant?: MultiSelectVariant;
  ariaLabel?: string;
  classes?: MultiSelectClasses;
  className?: string;
  triggerIcon?: ReactNode;
  arrowIcon?: ReactNode;
  renderTriggerLabel?: (selected: MultiSelectOption<TValue>[]) => ReactNode;
  renderOption?: (
    option: MultiSelectOption<TValue>,
    isActive: boolean
  ) => ReactNode;
}

export function MultiSelect<TValue extends string = string>({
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
  renderTriggerLabel,
  renderOption,
}: MultiSelectProps<TValue>) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedValues = useMemo(() => new Set(value ?? []), [value]);

  const selected = useMemo(
    () => options.filter((opt) => selectedValues.has(opt.value)),
    [options, selectedValues]
  );

  const handleToggle = useCallback(
    (option: MultiSelectOption<TValue>) => {
      if (option.disabled) return;
      const next = new Set(selectedValues);
      if (next.has(option.value)) next.delete(option.value);
      else next.add(option.value);
      onChange?.(Array.from(next) as TValue[]);
    },
    [onChange, selectedValues]
  );

  const triggerLabel: ReactNode = renderTriggerLabel
    ? renderTriggerLabel(selected)
    : selected.length
      ? selected.map((s) => s.label).join(', ')
      : (placeholder ?? '');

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
          <ul role="listbox" aria-multiselectable className="flex flex-col">
            {options.map((option) => {
              const isActive = selectedValues.has(option.value);
              if (renderOption) {
                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isActive}
                    aria-disabled={option.disabled}
                    onClick={() => handleToggle(option)}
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
                  onClick={() => handleToggle(option)}
                  className={twMerge(
                    'flex items-center gap-2 cursor-pointer px-2 py-1 hover:bg-core-color-gray-200',
                    isActive && 'selected',
                    option.disabled && 'opacity-50 cursor-not-allowed',
                    classes?.option
                  )}
                >
                  <input
                    type="checkbox"
                    readOnly
                    checked={isActive}
                    aria-hidden
                    tabIndex={-1}
                  />
                  {option.icon}
                  <span className="truncate">{option.label}</span>
                </li>
              );
            })}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export default MultiSelect;
