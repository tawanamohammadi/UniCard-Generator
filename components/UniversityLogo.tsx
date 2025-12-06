import React from 'react';

interface Props {
  className?: string;
  color?: string;
}

export const UniversityLogo: React.FC<Props> = ({ className = "w-16 h-16", color = "currentColor" }) => {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Abstract Book/Bird shape typical of the logo */}
      <path 
        d="M50 85 C 50 85, 20 60, 10 30 C 5 15, 15 5, 30 10 C 40 15, 45 30, 50 40 C 55 30, 60 15, 70 10 C 85 5, 95 15, 90 30 C 80 60, 50 85, 50 85 Z" 
        stroke={color} 
        strokeWidth="6" 
        strokeLinejoin="round"
      />
      <circle cx="50" cy="25" r="3" fill={color} />
      <path d="M50 40 V 85" stroke={color} strokeWidth="2" />
      {/* Stylized book pages */}
      <path d="M20 35 Q 35 45 50 40" stroke={color} strokeWidth="3" strokeLinecap="round"/>
      <path d="M80 35 Q 65 45 50 40" stroke={color} strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
};
