import React, { ReactNode } from 'react';
import type { SelectClasses, SelectOption, SelectVariant } from './types';
export interface MultiSelectProps<TValue extends string = string> {
    options: SelectOption<TValue>[];
    value?: TValue[];
    onChange?: (value: TValue[]) => void;
    placeholder?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    variant?: SelectVariant;
    ariaLabel?: string;
    classes?: SelectClasses;
    className?: string;
    triggerIcon?: ReactNode;
    arrowIcon?: ReactNode;
    renderTriggerLabel?: (selected: SelectOption<TValue>[]) => ReactNode;
    renderOption?: (option: SelectOption<TValue>, isActive: boolean) => ReactNode;
}
export declare function MultiSelect<TValue extends string = string>({ options, value, onChange, placeholder, disabled, fullWidth, variant, ariaLabel, classes, className, triggerIcon, arrowIcon, renderTriggerLabel, renderOption, }: MultiSelectProps<TValue>): React.JSX.Element;
export default MultiSelect;
