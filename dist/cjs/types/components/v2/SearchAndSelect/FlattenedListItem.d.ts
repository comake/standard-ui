import { type FC } from 'react';
import { SuggestionItem } from './Types';
interface FlattenedListItemProps {
    labels: string[];
    values: string[];
    onClick: (suggestionItem: SuggestionItem, level: 0) => void;
    isFocused?: boolean;
}
declare const FlattenedListItem: FC<FlattenedListItemProps>;
export default FlattenedListItem;
