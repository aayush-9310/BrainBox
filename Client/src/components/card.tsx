import { ShareIcon } from "../icons/ShareIcon";
import { CrossIcon } from "../icons/CrossIcon";

interface CardProps{
  title : string;
  link : string;
  type : "twitter" | "youtube" | "facebook" | "instagram" | "linkedIn";
}

export function Card({title, link, type} : CardProps) {
  return (
    <div>
      <div
        className={" p-2 bg-white rounded-md border-gray-200 border-2 max-w-72"}
      >
        <div className="flex justify-between">
          <div className="flex items-center text-md">
            {/* <div className="text-gray-500">
              <ShareIcon size={"md"} />
            </div> */}
            <div className="text-gray-500">
               {title} 
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="text-gray-500">
              <a href="{link}"><ShareIcon size="md" /></a>
            </div>
            <div className="text-gray-500">
              <CrossIcon size="lg" />
            </div>
          </div>
        </div>
        <div className = 'pt-4'>
          {type == "youtube" && <iframe
            className = 'w-full'
            src= {link.replace("youtu.be", "www.youtube.com/embed")}   // watch is used to play and embed is used to show the thumbnail types
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            ></iframe>}

        </div>
      </div>
    </div>
  );
}
