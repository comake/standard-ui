import React, { ReactNode } from 'react';
import type { MultiSelectClasses, MultiSelectOption, MultiSelectVariant } from './types';
export interface MultiSelectProps<TValue extends string = string> {
    options: MultiSelectOption<TValue>[];
    value?: TValue[];
    onChange?: (value: TValue[]) => void;
    placeholder?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    variant?: MultiSelectVariant;
    ariaLabel?: string;
    classes?: MultiSelectClasses;
    className?: string;
    triggerIcon?: ReactNode;
    arrowIcon?: ReactNode;
    renderTriggerLabel?: (selected: MultiSelectOption<TValue>[]) => ReactNode;
    renderOption?: (option: MultiSelectOption<TValue>, isActive: boolean) => ReactNode;
}
export declare function MultiSelect<TValue extends string = string>({ options, value, onChange, placeholder, disabled, fullWidth, variant, ariaLabel, classes, className, triggerIcon, arrowIcon, renderTriggerLabel, renderOption, }: MultiSelectProps<TValue>): React.JSX.Element;
export default MultiSelect;
