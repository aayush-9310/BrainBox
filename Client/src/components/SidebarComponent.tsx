import { type ReactElement } from "react";

// interface a{
//     text : String,
//     icon : ReactElement
// }

export function SidebarComponent({text, icon} :{
    text : string;
    icon : ReactElement;
}){ 
    
    return <div className="flex items-center text-gray-700 cursor-pointer
            hover:bg-gray-200 rounded max-w-48 transition-all ">
        <div className="p-2 w-10">
            {icon}
        </div>
        <div className="p-1">
            {text}
        </div>

    </div>
}