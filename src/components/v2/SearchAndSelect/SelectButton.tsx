import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import SearchAndSelect from './SearchAndSelect';
import {
  SEARCH_SELECT_SEPARATOR,
  buildSuggestionListFromSelectOptions,
  filterSortSuggestions,
} from './Utils';
import { SuggestionList } from './Types';
import Button from '../../Button';
import Dialog from '../../Dialog';
import DialogContent from '../../Dialog/DialogContent';
import { DialogBody } from '../../Dialog/DialogBody';
import { SelectOption } from '../../Select';
import Typography from '../../Typography';
import FullScreenOverlayLoader from '../FullScreenOverlayLoader';
import { useIsMobile } from '../../../hooks/useMediaQuery';

export interface SelectButtonProps {
  label: string;
  defaultOptionLabel: string;
  options: SelectOption<string | number>[];
  value?: string;
  isLoading?: boolean;
  classes?: {
    label?: string;
  };
  onSuggestionSelection: (suggestionValue: string) => void;
}

const SelectButton: FC<SelectButtonProps> = (props) => {
  const {
    label,
    defaultOptionLabel,
    value,
    classes,
    options,
    onSuggestionSelection,
    isLoading = false,
  } = props;
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const isMobile = useIsMobile();

  const suggestionList = useMemo<SuggestionList>(() => {
    return buildSuggestionListFromSelectOptions(options);
  }, [options]);

  const suggestionsListFiltered = useMemo(() => {
    if (!searchValue) {
      return suggestionList;
    } else {
      return {
        ...suggestionList,
        suggestions: filterSortSuggestions(suggestionList, searchValue),
      };
    }
  }, [searchValue, suggestionList]);

  useEffect(() => {
    setSearchValue('');
  }, [isOpen]);

  const selectedValue = useMemo(() => {
    if (!value) return defaultOptionLabel;
    const option = options.find((option) => option.value === value);
    return option?.label ?? value;
  }, [value, defaultOptionLabel, options]);

  const handleSuggestionSelection = (suggestionValue: string) => {
    const value = suggestionValue.split(SEARCH_SELECT_SEPARATOR).slice(-1)[0];
    if (!value) return;
    onSuggestionSelection(value);
    setSearchValue('');
    setIsOpen(false);
  };

  const closeDialog = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleOpen = useCallback(() => setIsOpen((prev) => !prev), []);

  return (
    <div className={twMerge(
      "flex items-center",
      isMobile ? "flex-col gap-2 w-full" : "gap-system-horizontal-spacing-s"
    )}>
      {isLoading ? <FullScreenOverlayLoader /> : null}
      {label && (
        <label className={twMerge(
          isMobile ? 'text-left w-full' : 'text-right',
          classes?.label
        )}>
          <Typography
            variant="caption2"
            className="!font-bold uppercase text-text-contrast-contrast-300"
          >
            {label}
          </Typography>
        </label>
      )}

      <Button
        tooltipProps={{ content: selectedValue }}
        endIcon="arrowDownSolid"
        endIconClass="!h-2 !w-2 !min-w-4 !min-h-2"
        onClick={toggleOpen}
        className={twMerge(
          'text-text-contrast-contrast-300 !font-normal justify-between',
          isMobile ? '!w-full' : '!w-core-dimension-1200'
        )}
      >
        <Typography className="inline-block overflow-hidden text-ellipsis whitespace-nowrap max-w-core-dimension-1100">
          {selectedValue}
        </Typography>
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogBody
            className={twMerge(
              'relative mx-auto mt-10',
              isMobile ? 'w-full max-w-full mx-0 mt-0 h-full' : 'w-fit'
            )}
          >
            <SearchAndSelect
              label={label}
              flat={!!searchValue}
              searchValue={searchValue}
              onSuggestionSelection={handleSuggestionSelection}
              onSearchValueChange={setSearchValue}
              suggestionList={suggestionsListFiltered}
              onClose={closeDialog}
            />
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SelectButton;
