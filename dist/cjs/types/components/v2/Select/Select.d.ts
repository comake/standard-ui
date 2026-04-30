import React, { ReactNode } from 'react';
import type { SelectClasses, SelectOption, SelectVariant } from './types';
export interface SelectProps<TValue extends string = string> {
    options: SelectOption<TValue>[];
    value?: TValue;
    onChange?: (value: TValue) => void;
    placeholder?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    variant?: SelectVariant;
    ariaLabel?: string;
    classes?: SelectClasses;
    className?: string;
    triggerIcon?: ReactNode;
    arrowIcon?: ReactNode;
    /** Renders the option row. Defaults to label-only. */
    renderOption?: (option: SelectOption<TValue>, isActive: boolean) => ReactNode;
    onClearSelection?: () => void;
}
export declare function Select<TValue extends string = string>({ options, value, onChange, placeholder, disabled, fullWidth, variant, ariaLabel, classes, className, triggerIcon, arrowIcon, renderOption, onClearSelection, }: SelectProps<TValue>): React.JSX.Element;
export default Select;
