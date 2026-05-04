import { SuggestionItem, SuggestionList } from './Types';
import { FlattenedList } from './Types';
export declare const SEARCH_SELECT_SEPARATOR = "~";
export declare const isValueInListShallow: (suggestionList: SuggestionList, value: string, strict?: boolean) => boolean;
export declare const isValueInListDeep: (suggestionList: SuggestionList, value: string, strict?: boolean) => boolean;
export declare const filterSortSuggestions: (suggestionList: SuggestionList, searchValue: string) => SuggestionItem[];
export declare const getList: (suggestionList: SuggestionList, value: string) => SuggestionList | undefined;
export declare const createFlattenedList: (suggestionList: SuggestionList) => FlattenedList;
export interface HierarchicalSelectOption {
    value: string | number;
    label: string;
    parents?: (string | number)[];
    showAtTopLevel?: boolean;
}
export declare function buildSuggestionListFromSelectOptions(selectOptions: HierarchicalSelectOption[], parent?: string | number, label?: string): SuggestionList;
export declare function getLabel(suggestionList: SuggestionList, path: string[]): string;
