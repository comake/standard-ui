import React, {
  ReactNode,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from 'react';
import { twMerge } from 'tailwind-merge';
import type {
  NavigationBarItemClasses,
  NavigationBarSpacing,
  NavigationBarVariant,
} from './types';

export interface NavigationBarItemProps {
  textLeft: ReactNode;
  textRight?: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  classes?: NavigationBarItemClasses;
  className?: string;
  variant?: NavigationBarVariant;
  spacing?: NavigationBarSpacing;
  leftIndent?: number;
  isActive?: boolean;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLLIElement>;
  onStartIconClick?: React.MouseEventHandler<HTMLButtonElement>;
  onContextMenu?: React.MouseEventHandler<HTMLLIElement>;
  /** Optional renderer to wrap the item in a link (e.g., Next/Link, react-router Link). */
  renderLink?: (
    children: ReactNode,
    itemProps: {
      className: string;
      style: React.CSSProperties;
      onClick?: React.MouseEventHandler<HTMLElement>;
      onContextMenu?: React.MouseEventHandler<HTMLElement>;
    }
  ) => ReactNode;
  /** When the label overflows, an external tooltip wrapper can be triggered via this callback. */
  onOverflowChange?: (isOverflowing: boolean) => void;
}

const spacingClass: Record<NavigationBarSpacing, string> = {
  0: 'level-0',
  1: 'level-1',
  2: 'level-2',
};

const NavigationBarItem = forwardRef<HTMLLIElement, NavigationBarItemProps>(
  function NavigationBarItem(
    {
      textLeft,
      textRight,
      startIcon,
      endIcon,
      classes,
      className,
      variant = 'primary',
      spacing = 0,
      leftIndent = 0,
      isActive,
      disabled,
      onClick,
      onStartIconClick,
      onContextMenu,
      renderLink,
      onOverflowChange,
    },
    ref
  ) {
    const localRef = useRef<HTMLLIElement | null>(null);
    const setRef = (node: HTMLLIElement | null) => {
      localRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLLIElement | null>).current = node;
    };

    const [isOverflowing, setIsOverflowing] = useState(false);
    useEffect(() => {
      const el = localRef.current;
      if (!el) return;
      const overflowing =
        el.offsetHeight < el.scrollHeight || el.offsetWidth < el.scrollWidth;
      setIsOverflowing(overflowing);
      onOverflowChange?.(overflowing);
    }, [textLeft, onOverflowChange]);

    const rootClassName = twMerge(
      'navigation-bar-item flex justify-between items-center',
      variant,
      spacingClass[spacing],
      'focus:selected',
      isActive && 'selected',
      disabled &&
        'data-[disabled]:disabled data-[disabled]:hover:bg-transparent data-[disabled]:cursor-not-allowed',
      classes?.root,
      className
    );

    const style: React.CSSProperties =
      leftIndent > 0 ? { paddingLeft: `${leftIndent}px` } : {};

    const content = (
      <>
        <div className="flex items-center relative">
          {startIcon &&
            (onStartIconClick ? (
              <button
                onClick={onStartIconClick}
                className={twMerge('left icon', classes?.startIcon)}
              >
                {startIcon}
              </button>
            ) : (
              <span className={twMerge('left icon', classes?.startIcon)}>
                {startIcon}
              </span>
            ))}
          <span
            className={twMerge('left line-clamp-1 text-left', classes?.textLeft)}
            data-overflowing={isOverflowing || undefined}
          >
            {textLeft}
          </span>
        </div>
        <div className="flex items-center">
          {textRight && (
            <span className={twMerge('right', classes?.textRight)}>{textRight}</span>
          )}
          {endIcon && (
            <span className={twMerge('ml-auto mr-0 right icon', classes?.endIcon)}>
              {endIcon}
            </span>
          )}
        </div>
      </>
    );

    if (renderLink) {
      return (
        <>
          {renderLink(content, {
            className: rootClassName,
            style,
            onClick: disabled
              ? undefined
              : (onClick as unknown as React.MouseEventHandler<HTMLElement>),
            onContextMenu:
              onContextMenu as unknown as React.MouseEventHandler<HTMLElement>,
          })}
        </>
      );
    }

    return (
      <li
        ref={setRef}
        role="button"
        tabIndex={disabled ? -1 : 0}
        data-disabled={disabled || undefined}
        className={rootClassName}
        style={style}
        onClick={disabled ? undefined : onClick}
        onContextMenu={onContextMenu}
      >
        {content}
      </li>
    );
  }
);

export default NavigationBarItem;
