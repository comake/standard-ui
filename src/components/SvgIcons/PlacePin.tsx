import React, { FC } from "react";

export interface PlacePinProps {
    className?: string;
}

const variant = 'default'
const PlacePin: FC<PlacePinProps> = ({ className }) => {
    const fillColor = {
        default: "#4AC41F",
        dark: "#000000",
        light: "#FFFFFF",
    };
    return (
        <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M33 15.5C33 21.7298 28.5255 26.7887 23 28.499C21.1365 29.0758 20.7443 29.9609 20.5 32C20.1811 34.6624 20.609 38 20 38C19.5 38 20 38 19 38C18.391 38 18.813 34.6624 18.5 32C18.2601 29.9599 17.8626 29.0755 16 28.499C10.4745 26.7887 6 21.7298 6 15.5C6 8.04416 12.0442 2 19.5 2C26.9558 2 33 8.04416 33 15.5Z"
                fill={fillColor[variant]}
            />
            <circle cx="19.5" cy="15.25" r="5.5" fill="white" />
        </svg>
    );
};

export default PlacePin;
