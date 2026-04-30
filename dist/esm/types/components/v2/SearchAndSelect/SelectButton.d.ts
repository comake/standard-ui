import { FC } from 'react';
import { SelectOption } from '../../Select';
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
declare const SelectButton: FC<SelectButtonProps>;
export default SelectButton;
