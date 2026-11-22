import { type ReactElement } from "react";

export function SidebarComponent({
    text,
    icon,
    active = false,
    onClick,
    count
}: {
    text: string;
    icon?: ReactElement;
    active?: boolean;
    onClick?: () => void;
    count?: number;
}) {
    return (
        <div
            onClick={onClick}
            className={`flex w-fit shrink-0 items-center cursor-pointer rounded-lg px-3 py-2.5 my-1 transition-all text-sm font-medium lg:w-full ${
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
            {count !== undefined && (
                <span
                    className={`ml-auto min-w-6 rounded-full px-2 py-0.5 text-center text-xs ${
                        active ? "bg-white text-purple-700" : "bg-gray-100 text-gray-500"
                    }`}
                >
                    {count}
                </span>
            )}
        </div>
    );
}