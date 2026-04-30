import React, { type FC } from 'react';

export interface AccordionProps {
    className?: string;
    description: React.ReactElement;
    summary: React.ReactElement;
    isOpen?: boolean;
    onStateChange?: (open: boolean) => void | Promise<void>;
}

const Accordion: FC<AccordionProps> = ({
    className,
    description,
    summary,
    isOpen = false,
    onStateChange,
}) => {
    const [open, setOpen] = React.useState<boolean>(isOpen);

    const handleChange = (state: boolean) => {
        setOpen(state);
        void onStateChange?.(state);
    };

    return (
        <div className={className}>
            <div
                onClick={() => {
                    handleChange(!open);
                }}
                className="cursor-pointer"
            >
                {summary}
            </div>
            {open ? <div>{description}</div> : null}
        </div>
    );
};

export default Accordion;
