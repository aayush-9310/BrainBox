import { SidebarComponent } from "./SidebarComponent";
import { TwitterIcon } from "../icons/twitterIcon";
import { YoutubeIcon } from "../icons/youtubeIcon";
import { LogoIcon } from "../icons/logoIcon";
import { FacebookIcon } from "../icons/facebookIcon";
import { LinkedInIcon } from "../icons/linkedInIcon";
import { InstagramIcon } from "../icons/instagramIcon";

export function Sidebar(){
    return <div className="h-screen bg-white  w-76 fixed left-0 top-0">
        
        <div className="flex items-center text-2xl pl-7.5 pt-4"><LogoIcon />Brainly</div>
        <div className="pt-6 pl-6">
            <SidebarComponent text="Twitter" icon = {<TwitterIcon/>}/>
            <SidebarComponent text="Youtube" icon = {<YoutubeIcon/>}/>
            <SidebarComponent text="Facebook" icon = {<FacebookIcon />}/>
            <SidebarComponent text="LinkedIn" icon = {<LinkedInIcon />}/>
            <SidebarComponent text="Instagram" icon = {<InstagramIcon />}/>
        </div>
    </div>
}