'use client';

import React, {
  useState,
  type FC,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  Fragment,
} from 'react';
import SuggestionListItem from './SuggestionListItem';
import { SEARCH_SELECT_SEPARATOR, createFlattenedList, getLabel, getList } from './Utils';
import FlattenedListItem from './FlattenedListItem';
import { SuggestionItem, SuggestionList, ListPosValues } from './Types';
import useKeyboardNavigationState, { EnterKey } from './useKeyboardNavigation';
import { twMerge } from 'tailwind-merge';
import Typography from '../../Typography';
import SvgIcon from '../../SvgIcon';
import Button, { ButtonProps } from '../../Button';
import NavigationBarHeader from '../../NavigationBarHeader';
import OverlaySearchHeader, { OverlaySearchHeaderProps } from './OverlaySearchHeader';
import { useIsMobile } from '../../../hooks/useMediaQuery';

export interface SearchAndSelectProps {
  label?: string;
  suggestionList: SuggestionList;
  onSuggestionSelection: (suggestionValue: string) => void;
  onSearchValueChange: (searchValue: string) => void;
  flat?: boolean;
  searchValue?: string;
  listClass?: string;
  selectedValue?: string[];
  clearSelectedValue?: () => void;
  allowArbitraryValue?: boolean;
  onClose?: () => void;
  // Custom left buttons config - if provided, overrides default back/forward buttons
  customLeftButtonsConfig?: ButtonProps[];
}

// FIXME: Abstract out the search part and move this to standard-ui package. This is a temporary solution.

const SearchAndSelect: FC<SearchAndSelectProps> = ({
  label,
  suggestionList,
  onSuggestionSelection,
  searchValue,
  onSearchValueChange,
  flat,
  listClass,
  selectedValue,
  clearSelectedValue,
  onClose,
  allowArbitraryValue = false,
  customLeftButtonsConfig,
}) => {
  const [longestPath, setLongestPath] = useState<string | undefined>();
  const [selectedPath, setSelectedPath] = useState<string | undefined>();
  const isMobile = useIsMobile();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSuggestionItemClick = useCallback(
    (suggestionItem: SuggestionItem, level: -1 | 0) => {
      if (suggestionItem.subSuggestions) {
        let newPath = selectedPath;
        if (!newPath) newPath = suggestionItem.value;
        else if (level === 0) {
          newPath = [selectedPath, suggestionItem.value].join(SEARCH_SELECT_SEPARATOR);
        } else {
          const splitVals = selectedPath?.split(SEARCH_SELECT_SEPARATOR) ?? [];
          newPath =
            splitVals.length === 1
              ? suggestionItem.value
              : [...splitVals.slice(0, splitVals.length - 1), suggestionItem.value].join(
                SEARCH_SELECT_SEPARATOR
              );
        }
        setSelectedPath(newPath);
        setLongestPath(newPath);
      } else {
        onSuggestionSelection(suggestionItem.value);
      }
    },
    [selectedPath, onSuggestionSelection]
  );

  const handleSelectCurrent = useCallback(() => {
    if (selectedPath) {
      onSuggestionSelection(selectedPath);
    }
  }, [selectedPath, onSuggestionSelection]);

  const handleBack = useCallback(() => {
    setSelectedPath((curr) => {
      if (!curr) return curr;
      const split = curr.split(SEARCH_SELECT_SEPARATOR);
      if (split.length <= 1) {
        return undefined;
      }
      return split.slice(0, split.length - 1).join(SEARCH_SELECT_SEPARATOR);
    });
  }, []);

  const handleForward = useCallback(() => {
    setSelectedPath((curr) => {
      if (!longestPath) return curr;
      const len = curr?.split(SEARCH_SELECT_SEPARATOR).length ?? 0;
      return longestPath
        .split(SEARCH_SELECT_SEPARATOR)
        .slice(0, len + 1)
        .join(SEARCH_SELECT_SEPARATOR);
    });
  }, [longestPath]);

  const { parentList, splitPath } = useMemo(() => {
    const splitPath = selectedPath?.split(SEARCH_SELECT_SEPARATOR);
    return {
      splitPath,
      parentList:
        splitPath && splitPath.length > 1
          ? getList(
            suggestionList,
            splitPath.slice(0, splitPath.length - 1).join(SEARCH_SELECT_SEPARATOR)
          )
          : suggestionList,
    };
  }, [suggestionList, selectedPath]);

  const list = useMemo(
    () => (selectedPath ? getList(suggestionList, selectedPath) : undefined),
    [selectedPath, suggestionList]
  );

  const disableForward = useMemo(
    () => !longestPath || longestPath === selectedPath,
    [longestPath, selectedPath]
  );
  const flattenedList = useMemo(
    () => (flat ? createFlattenedList(suggestionList) : []),
    [flat, suggestionList]
  );

  const { handleKeyboardNavigation, keyboardNavState } = useKeyboardNavigationState(
    inputRef,
    onSuggestionSelection,
    handleBack,
    suggestionList,
    setSelectedPath,
    flat,
    flattenedList,
    parentList,
    list,
    selectedPath
  );

  const handleInputKeyPress = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === EnterKey) {
        const valueToUse = searchValue || inputRef.current?.value;
        if (valueToUse && allowArbitraryValue) {
          e.stopPropagation();
          onSuggestionSelection(valueToUse);
        }
      }
    },
    [onSuggestionSelection, searchValue, allowArbitraryValue]
  );

  const currentSelection = useMemo(() => {
    if (!selectedPath) return undefined;
    const splitPath = selectedPath.split(SEARCH_SELECT_SEPARATOR);
    const selection = splitPath.at(-1);
    if (!selection) return undefined;
    return {
      label: getLabel(suggestionList, splitPath),
      path: selection,
    };
  }, [selectedPath, suggestionList]);

  const overlayHeaderProps = useMemo(() => {
    // Use custom left buttons if provided, otherwise use default back/forward buttons
    const defaultLeftButtons = !flat && !isMobile
      ? [
        {
          startIcon: 'chevronLeft',
          className: 'disabled:opacity-50',
          onClick: handleBack,
          disabled: !selectedPath,
        },
        {
          startIcon: 'chevronRight',
          className: 'disabled:opacity-50',
          onClick: handleForward,
          disabled: disableForward,
        },
      ]
      : undefined;

    return {
      // Use custom buttons if provided, otherwise use default navigation buttons
      // Custom buttons are shown even on mobile if provided
      leftButtonsConfig: customLeftButtonsConfig || defaultLeftButtons,
      rightButtonsConfig: [
        {
          startIcon: 'ellipsis',
        },
      ],
      inputProps: {
        ref: inputRef,
        onKeyDown: handleInputKeyPress,
      },
      onClose,
      // Force compact header on mobile, even when onClose is present
      variant: isMobile ? 'small' : onClose ? 'largeNavigation' : 'small',
    } as Partial<OverlaySearchHeaderProps>;
  }, [
    customLeftButtonsConfig,
    disableForward,
    flat,
    handleBack,
    handleForward,
    handleInputKeyPress,
    isMobile,
    onClose,
    selectedPath,
  ]);


  return (
    <div onKeyDown={handleKeyboardNavigation} role="combobox" className='search-and-select' aria-expanded="true" aria-haspopup="listbox">
      <OverlaySearchHeader
        {...overlayHeaderProps}
        header={label}
        onSearchValueChange={onSearchValueChange}
        searchValue={searchValue}
      />
      {selectedValue && selectedValue.length > 0 && clearSelectedValue && (
        <div className={twMerge(
          "flex py-2 bg-slate-100 gap-2 items-center justify-start",
          isMobile ? "px-3 flex-wrap" : "px-5"
        )}>
          <div className="flex flex-wrap gap-2 items-center flex-1 min-w-0">
            {selectedValue?.map((label, index) => (
              <Fragment key={index}>
                <Typography variant="caption1" className="whitespace-nowrap">{label}</Typography>
                {index !== selectedValue.length - 1 && <SvgIcon icon="chevronRight" className="flex-shrink-0" />}
              </Fragment>
            ))}
          </div>
          <Button
            className={twMerge("p-1 flex-shrink-0", isMobile ? "" : "ml-auto mr-0")}
            startIcon="close"
            isIconButton
            onClick={clearSelectedValue}
          />
        </div>
      )}
      {allowArbitraryValue && !!searchValue && (
        <FlattenedListItem
          onClick={handleSuggestionItemClick}
          labels={[searchValue]}
          values={[searchValue]}
        />
      )}
      {flat && (
        <ul
          role="listbox"
          aria-label={label ? `${label} suggestions` : 'Suggestions'}
          className={twMerge(
            'h-full overflow-y-auto w-full pb-10',
            isMobile ? 'max-h-[50vh]' : 'max-h-[64vh]',
            listClass
          )}
        >
          {!!searchValue && (
            <NavigationBarHeader
              variant="secondary"
              contentLeft={`${flattenedList.length} RESULTS`}
            />
          )}
          {flattenedList.map((item, index) => (
            <FlattenedListItem
              onClick={handleSuggestionItemClick}
              {...item}
              key={item.labels.join(SEARCH_SELECT_SEPARATOR) + index}
              isFocused={
                index === keyboardNavState?.itemIndex &&
                keyboardNavState.listPos === 'left'
              }
            />
          ))}
        </ul>
      )}
      {!flat && (
        <div className={twMerge(
          "flex",
          isMobile ? "flex-col" : ""
        )}>
          <div className={twMerge(
            "flex-1 transition relative",
            isMobile ? "w-full max-w-full" : "max-w-[60%]"
          )}>
            <NavigationBarHeader
              variant="secondary"
              contentLeft={selectedPath ? parentList?.label : suggestionList.label}
              className={twMerge(
                "uppercase py-2 font-semibold",
                isMobile ? "px-3 border-b" : "px-4 border-r"
              )}
            />
            <ul
              role="listbox"
              aria-label={selectedPath ? `${parentList?.label || 'Parent'} suggestions` : `${suggestionList.label} suggestions`}
              className={twMerge(
                'h-full overflow-y-auto pb-10',
                isMobile ? 'max-h-[40vh] border-b' : 'max-h-[64vh] border-r',
                listClass
              )}
            >
              {parentList?.suggestions.map((item, index) => (
                <SuggestionListItem
                  {...item}
                  isFocused={
                    index === keyboardNavState?.itemIndex &&
                    keyboardNavState.listPos === ListPosValues.left
                  }
                  level={selectedPath ? -1 : 0}
                  selected={splitPath && splitPath[splitPath.length - 1] === item.value}
                  onClick={handleSuggestionItemClick}
                  key={item.value}
                />
              ))}
            </ul>
          </div>
          {selectedPath && list && (
            <div className={twMerge(
              "transition flex-1 max-h-full relative",
              isMobile ? "w-full max-w-full border-t" : "border-r"
            )}>
              <NavigationBarHeader
                variant="secondary"
                className="uppercase"
                contentLeft={list.label}
              />
              <ul
                role="listbox"
                aria-label={`${list.label} suggestions`}
                className={twMerge(
                  'h-full overflow-y-auto pb-10',
                  isMobile ? 'max-h-[40vh]' : 'max-h-[64vh]',
                  listClass
                )}
              >
                {selectedPath &&
                  list?.suggestions.map((item, index) => (
                    <SuggestionListItem
                      {...item}
                      level={0}
                      onClick={handleSuggestionItemClick}
                      key={item.value}
                      isFocused={
                        index === keyboardNavState?.itemIndex &&
                        keyboardNavState.listPos === ListPosValues.right
                      }
                    />
                  ))}
              </ul>
            </div>
          )}
        </div>
      )}
      {currentSelection && (
        <div className={twMerge(
          "py-2 flex border-t border-t-gray-200",
          isMobile ? "px-3 justify-center" : "px-4 justify-end"
        )}>
          <Button onClick={handleSelectCurrent} variant="primary" className={isMobile ? "w-full" : ""}>
            Select {currentSelection.label}
          </Button>
        </div>
      )}
    </div>
  );
};

export default SearchAndSelect;
