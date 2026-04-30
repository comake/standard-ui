import React, { useEffect, type FC, useRef, useCallback } from 'react';
import { twMerge } from 'tailwind-merge';
import { SuggestionItem } from './Types';
import Tooltip from '../../Tooltip';
import SvgIcon from '../../SvgIcon';
import Typography from '../../Typography';
import { useIsMobile } from '../../../hooks/useMediaQuery';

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
    if (isFocused) {
      setTimeout(() => {
        itemRef.current?.focus();
      }, 10);
    }
  }, [isFocused]);

  const handleClick = useCallback(() => {
    if (!disabled) onClick(rest, level);
  }, [onClick, rest, level, disabled]);

  return (
    <div
      role="button"
      className={twMerge(
        'flex flex-col gap-2 w-full border-b border-border-base-base-300 hover:bg-background-base-base-400 cursor-pointer',
        isMobile ? 'py-2 px-3' : 'py-2 px-4',
        selected && 'bg-background-base-base-400',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
      onClick={handleClick}
    >
      <div className="flex justify-between items-center gap-2">
        <Typography variant="caption1" className="!font-semibold">
          {label}
          {!!tooltip && (
            <Tooltip content={tooltip}>
              <SvgIcon icon="questionCircle" className="ml-1 inline-block" />
            </Tooltip>
          )}
        </Typography>
        {subSuggestions && <SvgIcon icon="chevronRight" />}
      </div>
      <Typography variant="caption2">{value}</Typography>
    </div>
  );
};

export default SuggestionListItem;
