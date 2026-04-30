import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export type TabSize = 'small' | 'large';
export type TabVariant = 'primary' | 'secondary';

export interface TabButtonProps<TValue = string> {
  label: ReactNode;
  value: TValue;
  isActive?: boolean;
  size?: TabSize;
  variant?: TabVariant;
  icon?: ReactNode;
  isPending?: boolean;
  className?: string;
  onClick?: (value: TValue) => void;
  onContextMenu?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const sizeClass: Record<TabSize, string> = {
  small: 'small',
  large: '',
};

const variantClass: Record<TabVariant, string> = {
  primary: 'primary active:pressed',
  secondary: 'secondary active:pressed',
};

const activeVariantClass: Record<TabVariant, string> = {
  primary: '!border-t-0 !border-r-0 !border-l-0 selected',
  secondary: 'selected',
};

export function TabButton<TValue = string>({
  label,
  value,
  isActive,
  size = 'large',
  variant = 'primary',
  icon,
  isPending,
  className,
  onClick,
  onContextMenu,
}: TabButtonProps<TValue>) {
  return (
    <button
      type="button"
      onClick={() => onClick?.(value)}
      onContextMenu={onContextMenu}
      aria-selected={isActive}
      role="tab"
      className={twMerge(
        'tabs inline-flex items-center active:pressed relative',
        variantClass[variant],
        sizeClass[size],
        isActive && activeVariantClass[variant],
        isPending && 'animate-pulse',
        className
      )}
    >
      {label}
      {icon}
    </button>
  );
}

export default TabButton;
