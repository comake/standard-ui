import { Dispatch, RefObject, SetStateAction } from 'react';
import { FlattenedList, ListPosValues, SuggestionList } from './Types';
export declare const ArrowUpKey = "ArrowUp";
export declare const ArrowDownKey = "ArrowDown";
export declare const ArrowRightKey = "ArrowRight";
export declare const ArrowLeftKey = "ArrowLeft";
export declare const EnterKey = "Enter";
export declare const SpaceKey = " ";
export declare const keysUsedInInput: string[];
export declare const selectionKeys: string[];
export declare const expandOrSelectKeys: string[];
export declare const keyboardNavKeys: string[];
export declare const HTMLInputElementName = "input";
export declare const InputFocusIndex = -1;
type KeyboardNavState = {
    listPos: ListPosValues;
    itemIndex: number;
} | undefined;
declare function useKeyboardNavigationState(inputRef: RefObject<HTMLInputElement | null>, onSuggestionSelection: (selectionValue: string) => void, handleBack: () => void, suggestionList: SuggestionList, setSelectedPath: Dispatch<SetStateAction<string | undefined>>, flat?: boolean, flattenedList?: FlattenedList, parentList?: SuggestionList, list?: SuggestionList, selectedPath?: string): {
    handleKeyboardNavigation: (e: React.KeyboardEvent<HTMLDivElement>) => void;
    keyboardNavState: KeyboardNavState;
};
export default useKeyboardNavigationState;
