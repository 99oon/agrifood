import React from 'react';

interface PhoneNumberProps {
  number: string;
  className?: string;
  isRTL?: boolean;
}

const PhoneNumber: React.FC<PhoneNumberProps> = ({ number, className = '', isRTL = false }) => {
  return (
    <span 
      className={`phone-number ${className}`}
      dir="ltr"
      style={{
        unicodeBidi: 'isolate',
        textAlign: isRTL ? 'right' : 'left',
        display: 'inline-block',
        fontFamily: 'Inter, Montserrat, monospace'
      }}
    >
      {number}
    </span>
  );
};

export default PhoneNumber;