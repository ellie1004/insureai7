import React from 'react';

interface RadioGroupProps<T extends string> {
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
  icon?: React.ReactNode;
}

const RadioGroup = <T extends string>({ label, value, options, onChange, icon }: RadioGroupProps<T>) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
        {icon}
        {label}
      </label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
              value === opt
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-[1.02]'
                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RadioGroup;