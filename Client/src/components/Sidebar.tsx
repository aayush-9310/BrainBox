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
    counts?: {
        all: number;
        youtube: number;
        twitter: number;
        facebook: number;
        linkedin: number;
        instagram: number;
    };
}

export function Sidebar({ selectedType = null, onSelectType, counts }: SidebarProps) {
    return (
        <aside className="z-20 flex h-auto w-full flex-col justify-between border-b border-gray-200 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">
            <div>
                <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 text-lg font-bold text-gray-800 sm:px-6 sm:text-xl md:py-5">
                    <LogoIcon />
                    <span>BrainBox</span>
                </div>

                <div className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:p-4">
                    <SidebarComponent
                        text="All Notes"
                        count={counts?.all}
                        active={selectedType === null}
                        onClick={() => onSelectType && onSelectType(null)}
                    />
                    <SidebarComponent
                        text="Youtube"
                        icon={<YoutubeIcon />}
                        count={counts?.youtube}
                        active={selectedType === "youtube"}
                        onClick={() => onSelectType && onSelectType("youtube")}
                    />
                    <SidebarComponent
                        text="Twitter"
                        icon={<TwitterIcon />}
                        count={counts?.twitter}
                        active={selectedType === "twitter"}
                        onClick={() => onSelectType && onSelectType("twitter")}
                    />
                    <SidebarComponent
                        text="Facebook"
                        icon={<FacebookIcon />}
                        count={counts?.facebook}
                        active={selectedType === "facebook"}
                        onClick={() => onSelectType && onSelectType("facebook")}
                    />
                    <SidebarComponent
                        text="LinkedIn"
                        icon={<LinkedInIcon />}
                        count={counts?.linkedin}
                        active={selectedType === "linkedin"}
                        onClick={() => onSelectType && onSelectType("linkedin")}
                    />
                    <SidebarComponent
                        text="Instagram"
                        icon={<InstagramIcon />}
                        count={counts?.instagram}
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