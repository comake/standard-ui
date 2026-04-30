import { type FC } from 'react';
import { SuggestionList } from './Types';
import { ButtonProps } from '../../Button';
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
    customLeftButtonsConfig?: ButtonProps[];
}
declare const SearchAndSelect: FC<SearchAndSelectProps>;
export default SearchAndSelect;
