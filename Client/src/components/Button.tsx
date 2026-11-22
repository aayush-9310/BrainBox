import type { ReactElement } from "react";

export interface ButtonProps {
    variant: "primary" | "secondary";
    size: "sm" | "md" | "lg";
    text: string;
    startIcon?: ReactElement;
    endIcon?: ReactElement;
    fullWidth?: boolean;
    onClick?: () => void;
    loading?: boolean;
    type?: "button" | "submit" | "reset";
}

const variantStyles = {
    "primary": "bg-purple-700 text-white hover:bg-purple-900 transition-colors",
    "secondary": "bg-purple-300 text-purple-900 hover:bg-purple-400 transition-colors"
};

const sizeStyles = {
    "sm": "py-1.5 px-3 text-sm",
    "md": "py-2 px-4 text-base",
    "lg": "py-3 px-6 text-lg"
};

const defaultStyles = "rounded-md font-medium flex items-center justify-center cursor-pointer transition-all";

export const Button = (props: ButtonProps) => {
    return (
        <button
            type={props.type || "button"}
            disabled={props.loading}
            onClick={props.onClick}
            className={`${defaultStyles} ${props.fullWidth ? "w-full" : "mr-2"} ${
                props.loading ? "opacity-50 cursor-not-allowed" : ""
            } ${variantStyles[props.variant]} ${sizeStyles[props.size]}`}
        >
            {props.startIcon && <span className="mr-2 flex items-center">{props.startIcon}</span>}
            <span>{props.text}</span>
            {props.endIcon && <span className="ml-2 flex items-center">{props.endIcon}</span>}
        </button>
    );
};