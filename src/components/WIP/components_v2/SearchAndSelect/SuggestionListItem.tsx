import React, { useEffect, type FC, useRef, useMemo, useCallback } from 'react';
import { SuggestionItem } from './Types';
import { Tooltip, SvgIcon, NavigationBarItem, Typography } from '../../../';
import { twMerge } from 'tailwind-merge';

interface SuggestionItemProps extends SuggestionItem {
  onClick: (suggestionItem: SuggestionItem, level: -1 | 0) => void;
  level: -1 | 0;
  selected?: boolean;
  disabled?: boolean;
  isFocused?: boolean;
}

const SuggestionListItem: FC<SuggestionItemProps> = ({
  onClick,
  selected,
  disabled,
  level,
  isFocused,
  ...rest
}) => {
  const isMobile = useIsMobile();
  const { label, value, subSuggestions, tooltip } = rest;
  const itemRef = useRef<HTMLLIElement | null>(null);
  useEffect(() => {
    if (isFocused)
      setTimeout(() => {
        itemRef.current?.focus();
      }, 10);
  }, [isFocused]);
  const labelContent = useMemo(
    () => (
      <>
        {label}

        {!!tooltip && (
          <Tooltip content={tooltip}>
            <SvgIcon icon="questionCircle" />
          </Tooltip>
        )}
      </>
    ),
    [label, tooltip]
  );

  const handleClick = useCallback(() => onClick(rest, level), [onClick, rest, level]);

  return (
    // <NavigationBarItem
    //   ref={itemRef}
    //   isActive={selected}
    //   key={value}
    //   onClick={!disabled ? handleClick : undefined}
    //   textLeft={labelContent}
    //   spacing={1}
    //   endIcon={subSuggestions ? 'chevronRight' : undefined}
    // ></NavigationBarItem>
    <div
      role='button' className={twMerge(
        "flex flex-col gap-2 w-full border-b border-border-base-base-300 hover:bg-background-base-base-400 cursor-pointer",
        isMobile ? "py-2 px-3" : "py-2 px-4",
        selected && "bg-background-base-base-400"
      )}
      onClick={handleClick}
    >
      <div className="flex justify-between">
        <Typography variant='caption1' className='!font-semibold'>{label}</Typography>
        {subSuggestions && <SvgIcon icon="chevronRight" />}
      </div>
      <Typography variant="caption2">{value}</Typography>
    </div>
  );
};

export default SuggestionListItem;
