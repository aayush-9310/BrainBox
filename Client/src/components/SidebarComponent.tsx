import { type ReactElement } from "react";

export function SidebarComponent({
    text,
    icon,
    active = false,
    onClick
}: {
    text: string;
    icon?: ReactElement;
    active?: boolean;
    onClick?: () => void;
}) {
    return (
        <div
            onClick={onClick}
            className={`flex items-center cursor-pointer rounded-lg px-3 py-2.5 my-1 transition-all text-sm font-medium ${
                active
                    ? "bg-purple-100 text-purple-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            }`}
        >
            {icon && (
                <div className="w-6 mr-3 flex items-center justify-center text-inherit">
                    {icon}
                </div>
            )}
            <div>{text}</div>
        </div>
    );
}