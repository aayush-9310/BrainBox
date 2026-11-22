import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    placeholder: string;
    type?: string;
    ref?: React.Ref<HTMLInputElement>;
}

export function Input({ placeholder, type = "text", ref, className = "", ...props }: InputProps) {
    return (
        <div className="w-full">
            <input
                ref={ref}
                type={type}
                placeholder={placeholder}
                className={`px-4 py-2 border border-gray-300 rounded mb-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-700 ${className}`}
                {...props}
            />
        </div>
    );
}