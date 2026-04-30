'use client';

import {
  Dispatch,
  RefObject,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { FlattenedList, ListPosValues, SuggestionList } from './Types';
import { SEARCH_SELECT_SEPARATOR, getList } from './Utils';

export const ArrowUpKey = 'ArrowUp';
export const ArrowDownKey = 'ArrowDown';
export const ArrowRightKey = 'ArrowRight';
export const ArrowLeftKey = 'ArrowLeft';
export const EnterKey = 'Enter';
export const SpaceKey = ' ';
export const keysUsedInInput = [SpaceKey, ArrowRightKey, ArrowLeftKey];
export const selectionKeys = [EnterKey, SpaceKey];
export const expandOrSelectKeys = [...selectionKeys, ArrowRightKey];
export const keyboardNavKeys = [
  ArrowDownKey,
  ArrowRightKey,
  ArrowLeftKey,
  ArrowUpKey,
  EnterKey,
  SpaceKey,
];
export const HTMLInputElementName = 'input';

export const InputFocusIndex = -1; // When itemIndex is InputFocusIndex in keyboardNavState, focus on the input

type KeyboardNavState =
  | {
      listPos: ListPosValues;
      itemIndex: number;
    }
  | undefined;

function useKeyboardNavigationState(
  inputRef: RefObject<HTMLInputElement | null>,
  onSuggestionSelection: (selectionValue: string) => void,
  handleBack: () => void,
  suggestionList: SuggestionList,
  setSelectedPath: Dispatch<SetStateAction<string | undefined>>,
  flat?: boolean,
  flattenedList?: FlattenedList,
  parentList?: SuggestionList,
  list?: SuggestionList,
  selectedPath?: string
) {
  const [keyboardNavState, setKeyboardNavState] = useState<KeyboardNavState>();

  useEffect(() => {
    if (keyboardNavState?.itemIndex === InputFocusIndex) {
      inputRef.current?.focus();
    }
  }, [inputRef, keyboardNavState?.itemIndex]);

  const resetKeyboardNav = useCallback(() => {
    setKeyboardNavState(undefined);
  }, []);

  useEffect(() => {
    document?.body.addEventListener('click', resetKeyboardNav);
    return () => {
      document?.body.removeEventListener('click', resetKeyboardNav);
    };
  }, [resetKeyboardNav]);

  useEffect(() => {
    setKeyboardNavState({ itemIndex: InputFocusIndex, listPos: ListPosValues.left });
  }, [flat]);

  const getKbNavStateArrowDown = useCallback(
    (
      curr: KeyboardNavState,
      activeListSuggestions: FlattenedList | SuggestionList['suggestions'],
      list?: SuggestionList
    ): KeyboardNavState => {
      if (!curr) {
        return {
          itemIndex: 0,
          listPos: ListPosValues.left,
        };
      }
      // Move to next item if possible, Otherwise focus on input
      if (
        (curr.listPos === ListPosValues.left &&
          curr.itemIndex < activeListSuggestions.length - 1) ||
        (curr.listPos === ListPosValues.right &&
          list &&
          curr.itemIndex < list.suggestions.length - 1)
      ) {
        return {
          ...curr,
          itemIndex: curr.itemIndex + 1,
        };
      } else {
        return { ...curr, itemIndex: InputFocusIndex };
      }
    },
    []
  );

  const getKbNavStateArrowLeft = useCallback(
    (
      curr: KeyboardNavState,
      selectedPath: string,
      suggestionList: SuggestionList,
      parentList?: SuggestionList
    ): KeyboardNavState => {
      const splitPath = selectedPath.split(SEARCH_SELECT_SEPARATOR);
      if (curr?.listPos === ListPosValues.right) {
        const prevSelectedItemValue = splitPath.at(-1);
        if (!parentList) return curr;
        const itemIndex = parentList.suggestions.findIndex(
          ({ value }) => value === prevSelectedItemValue
        );
        return {
          itemIndex,
          listPos: ListPosValues.left,
        };
      } else {
        handleBack();
        //   Calculating what the  new path and parentList will be after handleBack is completed.
        const splitPath = selectedPath.split(SEARCH_SELECT_SEPARATOR);
        const prevSelectedItemValue = splitPath.at(-2);
        const searchPath = splitPath
          .slice(0, splitPath.length - (splitPath.length >= 2 ? 2 : 1))
          .join(SEARCH_SELECT_SEPARATOR);
        const parentList =
          searchPath !== '' ? getList(suggestionList, searchPath) : suggestionList;

        if (!parentList) {
          return;
        }

        const itemIndex = parentList.suggestions.findIndex(
          ({ value }) => value === prevSelectedItemValue
        );

        return {
          itemIndex,
          listPos: ListPosValues.left,
        };
      }
    },
    [handleBack]
  );

  const getKbNavStateArrowUp = useCallback(
    (
      curr: KeyboardNavState,
      activeListSuggestions: SuggestionList['suggestions'] | FlattenedList
    ): KeyboardNavState => {
      // If there is a previous item, move there; else focus on input. If already on input, go to last item
      if (!curr || curr.itemIndex === InputFocusIndex) {
        return {
          itemIndex: activeListSuggestions.length - 1,
          listPos: ListPosValues.left,
        };
      } else if (curr.itemIndex >= 0) {
        return { ...curr, itemIndex: curr.itemIndex - 1 };
      }
      return curr;
    },
    []
  );

  const getKbNavStateExpandOrSelect = useCallback(
    (
      curr: KeyboardNavState,
      pressedKey: string,
      parentList: SuggestionList,
      rightList?: SuggestionList
    ): KeyboardNavState => {
      if (!curr) return curr;
      let currentlyActiveList: SuggestionList | undefined = undefined;
      if (curr.listPos === ListPosValues.left) {
        currentlyActiveList = parentList;
      } else if (rightList) {
        currentlyActiveList = rightList;
      }

      if (!currentlyActiveList) {
        // Unlikely scenario. Handled in case implementation details change and makes this possible
        return curr;
      }

      if (currentlyActiveList.suggestions[curr.itemIndex].subSuggestions) {
        return {
          itemIndex: 0,
          listPos: ListPosValues.right,
        };
      } else if (selectionKeys.includes(pressedKey)) {
        onSuggestionSelection(currentlyActiveList.suggestions[curr.itemIndex].value);
        return undefined;
      }
      return curr;
    },
    [onSuggestionSelection]
  );

  const handleKbSelection = useCallback(() => {
    let currentlyActiveList: SuggestionList | undefined = undefined;
    if (!keyboardNavState) return;

    if (keyboardNavState.listPos === ListPosValues.left) {
      currentlyActiveList = parentList;
    } else if (list) {
      currentlyActiveList = list;
    }
    if (!currentlyActiveList) return;
    setSelectedPath((currSP) => {
      const splitPath = currSP?.split(SEARCH_SELECT_SEPARATOR) ?? [];

      if (
        splitPath.at(-1) ===
        currentlyActiveList!.suggestions[keyboardNavState.itemIndex].value
      ) {
        return currSP;
      }
      if (keyboardNavState.listPos === ListPosValues.right) {
        return splitPath
          .concat([currentlyActiveList!.suggestions[keyboardNavState.itemIndex].value])
          .join(SEARCH_SELECT_SEPARATOR);
      } else {
        return splitPath
          .slice(0, -1)
          .concat([currentlyActiveList!.suggestions[keyboardNavState.itemIndex].value])
          .join(SEARCH_SELECT_SEPARATOR);
      }
    });
  }, [keyboardNavState, list, parentList, setSelectedPath]);

  const handleKeyboardNavigation = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const target = e.nativeEvent.target as HTMLElement | null;
      if (keyboardNavKeys.includes(e.key)) {
        if (
          !keysUsedInInput.includes(e.key) ||
          (keysUsedInInput.includes(e.key) &&
            target?.nodeName.toLowerCase() !== HTMLInputElementName)
        ) {
          // If user is not trying to add a space in the input and is not trying to
          // move their cursor, prevent the default behaviour and assume they're trying to navigate the list
          e.preventDefault();
        }

        if (
          (flat &&
            [ArrowRightKey, ArrowLeftKey].includes(e.key) &&
            target?.nodeName.toLocaleLowerCase() !== HTMLInputElementName) ||
          (target?.nodeName.toLowerCase() === HTMLInputElementName &&
            keysUsedInInput.includes(e.key))
        ) {
          return;
        }

        if (e.key === ArrowDownKey) {
          setKeyboardNavState((curr) =>
            getKbNavStateArrowDown(
              curr,
              flat
                ? flattenedList ?? []
                : (parentList ?? list ?? suggestionList).suggestions,
              list
            )
          );
        } else if (e.key === ArrowUpKey) {
          setKeyboardNavState((curr) =>
            getKbNavStateArrowUp(
              curr,
              flat ? flattenedList ?? [] : (parentList ?? suggestionList).suggestions
            )
          );
        } else if (expandOrSelectKeys.includes(e.key)) {
          handleKbSelection();
          setKeyboardNavState((curr) => {
            return getKbNavStateExpandOrSelect(
              curr,
              e.key,
              parentList ?? suggestionList,
              list
            );
          });
        } else if (e.key === ArrowLeftKey && selectedPath) {
          setKeyboardNavState((curr) =>
            getKbNavStateArrowLeft(curr, selectedPath, suggestionList, parentList)
          );
        }
      }
    },
    [
      flat,
      selectedPath,
      getKbNavStateArrowDown,
      flattenedList,
      parentList,
      list,
      suggestionList,
      getKbNavStateArrowUp,
      handleKbSelection,
      getKbNavStateExpandOrSelect,
      getKbNavStateArrowLeft,
    ]
  );
  return { handleKeyboardNavigation, keyboardNavState };
}

export default useKeyboardNavigationState;
