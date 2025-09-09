import type { ReactElement } from "react";

interface ButtonsProps {
    variant: "primary" | "secondary",
    size: "sm" | "md" | "lg",
    text: string,
    icon?: ReactElement,
    onClick: () => void,
    disabled: boolean 
}

const variantStyles = {
    "primary": "bg-pink-500 text-white rounded-xl",
    "secondary": "bg-purple-400 text-white"
}

const sizeStyles = {
    sm: "py-2 px-4 text-sm",
    md: "py-3 px-6 text-base",
    lg: "py-4 px-8 text-lg"
}

const defaultStyles = "rounded-lg flex gap-2 items-center justify-center font-medium transition-all duration-300 ease-in-out shadow-md hover:shadow-lg focus:ring-2  ";

export const Button = (props: ButtonsProps) => {
    return <button className={`${variantStyles[props.variant]} ${defaultStyles} ${sizeStyles[props.size]}`} 
        onClick={props.onClick}
        disabled={props.disabled}>
            {props.icon} {props.text}
    </button>
}