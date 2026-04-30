import type { ReactNode } from 'react';
export type MultiSelectVariant = 'primary' | 'secondary';
export interface MultiSelectOption<TValue extends string = string> {
    value: TValue;
    label: ReactNode;
    iconUrl?: string;
    icon?: ReactNode;
    disabled?: boolean;
}
export interface MultiSelectClasses {
    root?: string;
    trigger?: string;
    popover?: string;
    option?: string;
}
