import { type FC } from 'react';
import { SuggestionItem } from './Types';
interface SuggestionItemProps extends SuggestionItem {
    onClick: (suggestionItem: SuggestionItem, level: -1 | 0) => void;
    level: -1 | 0;
    selected?: boolean;
    disabled?: boolean;
    isFocused?: boolean;
}
declare const SuggestionListItem: FC<SuggestionItemProps>;
export default SuggestionListItem;
