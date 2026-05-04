import React, { useRef, useState } from 'react';

interface OTPInputProps {
  length: number;
  onChange: (otp: string) => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ length, onChange }) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    // Only allow numeric input
    if (/[^0-9]/.test(value)) return;

    // Handle case where user pastes multiple digits into a single field
    const numericValue = value.replace(/[^0-9]/g, '');
    if (numericValue.length > 1) {
      // Distribute digits across fields
      const newOtp = [...otp];
      for (let i = 0; i < numericValue.length && index + i < length; i++) {
        newOtp[index + i] = numericValue[i];
      }
      setOtp(newOtp);
      onChange(newOtp.join(''));
      // Focus the last filled field or next empty field
      const nextIndex = Math.min(index + numericValue.length, length - 1);
      inputs.current[nextIndex]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = numericValue.slice(-1); // Take only the last character
    setOtp(newOtp);
    onChange(newOtp.join(''));

    if (numericValue && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    // Extract only numeric characters
    const numericData = pastedData.replace(/[^0-9]/g, '');

    if (!numericData) return;

    // Distribute pasted digits across fields starting from the current index
    const activeElement = document.activeElement;
    const currentIndex = inputs.current.findIndex(ref => ref === activeElement);
    const startIndex = currentIndex >= 0 ? currentIndex : 0;

    const newOtp = [...otp];
    for (let i = 0; i < numericData.length && startIndex + i < length; i++) {
      newOtp[startIndex + i] = numericData[i];
    }

    setOtp(newOtp);
    onChange(newOtp.join(''));

    // Focus the next empty field or the last field
    const nextIndex = Math.min(startIndex + numericData.length, length - 1);
    inputs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
      return;
    }
  };

  return (
    <div className="otp-input flex gap-2">
      {otp.map((_, index) => (
        <input
          key={index}
          className="w-12 h-12 text-center border rounded-md text-lg"
          type="tel"
          inputMode="numeric"
          maxLength={1}
          value={otp[index]}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          ref={(ref) => {
            inputs.current[index] = ref;
          }}
        />
      ))}
    </div>
  );
};

export default OTPInput;
