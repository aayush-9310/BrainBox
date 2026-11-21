import type { ReactElement } from "react";
 
export interface ButtonProps{
    variant : "primary" | "secondary";
    size : 'sm' | 'md' | 'lg';
    text : string;
    startIcon ?: ReactElement; // ReactElement means a React Component
    endIcon ?: ReactElement;
    fullWidth ?: boolean;
    onClick ?: ()=> void;
    loading ?: boolean;
}

const variantStyles = {
    "primary" : "bg-purple-700 text-white",
    "secondary" : "bg-purple-300 text-purple-900"
}

const sizeStyles = {
    "sm": "py-1 px-2", //padding 2
    "md": "py-2 p-4", 
    "lg": "py-4 p-6"
}

const defaultStyles = "mr-2 rounded-md  font-light flex items-center" // item"s"-center



// props pass ho rha h to sab ko access krne k liye props."somethig" hi to likhega na 
export const Button = (props : ButtonProps) =>{                                                              // to render these text startIcon i have to put them inside {}
    return <button onClick={props.onClick} className={` ${"cursor-pointer"} ${ props.fullWidth ? " w-full flex justify-center items-center" : ""} ${props.loading ? "opacity-45" : ""} ${variantStyles[props.variant]} ${sizeStyles[props.size]} ${defaultStyles}`}>
        <div className = "mr-1">
        {props.startIcon}
        </div>
        {props.text} 
        {props.endIcon}
        </button>
}

{/* <Button variant = "primary" size = "md" onClick = {() =>{}} text = {"fkldj"}></Button> */}