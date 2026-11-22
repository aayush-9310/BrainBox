import { SidebarComponent } from "./SidebarComponent";
import { TwitterIcon } from "../icons/twitterIcon";
import { YoutubeIcon } from "../icons/youtubeIcon";
import { LogoIcon } from "../icons/logoIcon";
import { FacebookIcon } from "../icons/facebookIcon";
import { LinkedInIcon } from "../icons/linkedInIcon";
import { InstagramIcon } from "../icons/instagramIcon";

interface SidebarProps {
    selectedType?: string | null;
    onSelectType?: (type: string | null) => void;
}

export function Sidebar({ selectedType = null, onSelectType }: SidebarProps) {
    return (
        <aside className="h-screen bg-white w-64 border-r border-gray-200 fixed left-0 top-0 flex flex-col justify-between z-20">
            <div>
                <div className="flex items-center gap-3 px-6 py-5 text-xl font-bold text-gray-800 border-b border-gray-100">
                    <LogoIcon />
                    <span>Brainly</span>
                </div>

                <div className="p-4">
                    <SidebarComponent
                        text="All Notes"
                        active={selectedType === null}
                        onClick={() => onSelectType && onSelectType(null)}
                    />
                    <SidebarComponent
                        text="Youtube"
                        icon={<YoutubeIcon />}
                        active={selectedType === "youtube"}
                        onClick={() => onSelectType && onSelectType("youtube")}
                    />
                    <SidebarComponent
                        text="Twitter"
                        icon={<TwitterIcon />}
                        active={selectedType === "twitter"}
                        onClick={() => onSelectType && onSelectType("twitter")}
                    />
                    <SidebarComponent
                        text="Facebook"
                        icon={<FacebookIcon />}
                        active={selectedType === "facebook"}
                        onClick={() => onSelectType && onSelectType("facebook")}
                    />
                    <SidebarComponent
                        text="LinkedIn"
                        icon={<LinkedInIcon />}
                        active={selectedType === "linkedin"}
                        onClick={() => onSelectType && onSelectType("linkedin")}
                    />
                    <SidebarComponent
                        text="Instagram"
                        icon={<InstagramIcon />}
                        active={selectedType === "instagram"}
                        onClick={() => onSelectType && onSelectType("instagram")}
                    />
                </div>
            </div>

            {/* <div className="p-4 border-t border-gray-100 text-xs text-gray-400 text-center">
                Second Brain v1.0
            </div> */}
        </aside>
    );
}