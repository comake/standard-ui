import React, { type FC } from 'react';
export interface AccordionProps {
    className?: string;
    description: React.ReactElement;
    summary: React.ReactElement;
    isOpen?: boolean;
    onStateChange?: (open: boolean) => void | Promise<void>;
}
declare const Accordion: FC<AccordionProps>;
export default Accordion;
