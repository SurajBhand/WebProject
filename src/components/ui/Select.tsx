import React, { useState } from 'react';

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
}

interface SelectTriggerProps {
  children: React.ReactNode;
}

interface SelectContentProps {
  children: React.ReactNode;
}

interface SelectItemProps {
  value: string;
  children: React.ReactNode;
}

interface SelectValueProps {}

export function Select({ value, onValueChange, children }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div onClick={() => setIsOpen(!isOpen)}>
        {React.Children.map(children, child => {
          if (React.isValidElement(child) && child.type === SelectTrigger) {
            return child;
          }
          return null;
        })}
      </div>
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          {React.Children.map(children, child => {
            if (React.isValidElement(child) && child.type === SelectContent) {
              return React.cloneElement(child, { onValueChange, setIsOpen, currentValue: value });
            }
            return null;
          })}
        </div>
      )}
    </div>
  );
}

export function SelectTrigger({ children }: SelectTriggerProps) {
  return (
    <button className="flex items-center justify-between w-full px-3 py-2 text-left bg-white border border-gray-300 rounded-md shadow-sm cursor-pointer hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500">
      {children}
      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

export function SelectContent({ children, onValueChange, setIsOpen, currentValue }: SelectContentProps & any) {
  return (
    <div className="py-1">
      {React.Children.map(children, child => {
        if (React.isValidElement(child) && child.type === SelectItem) {
          return React.cloneElement(child, { onValueChange, setIsOpen, currentValue });
        }
        return null;
      })}
    </div>
  );
}

export function SelectItem({ value, children, onValueChange, setIsOpen, currentValue }: SelectItemProps & any) {
  const handleClick = () => {
    onValueChange(value);
    setIsOpen(false);
  };

  return (
    <div
      onClick={handleClick}
      className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${
        currentValue === value ? 'bg-blue-50 text-blue-600' : ''
      }`}
    >
      {children}
    </div>
  );
}

export function SelectValue() {
  return <span>Select...</span>;
}