import type { ReactNode } from 'react';
export type SelectVariant = 'primary' | 'secondary';
export interface SelectOption<TValue extends string = string> {
    value: TValue;
    label: ReactNode;
    iconUrl?: string;
    icon?: ReactNode;
    disabled?: boolean;
}
export interface SelectClasses {
    root?: string;
    trigger?: string;
    popover?: string;
    option?: string;
}
