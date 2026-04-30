import React from 'react';
interface OTPInputProps {
    length: number;
    onChange: (otp: string) => void;
}
declare const OTPInput: React.FC<OTPInputProps>;
export default OTPInput;
