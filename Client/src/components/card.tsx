import { useEffect } from "react";
import { ShareIcon } from "../icons/ShareIcon";
import { CrossIcon } from "../icons/CrossIcon";
import { YoutubeIcon } from "../icons/youtubeIcon";
import { TwitterIcon } from "../icons/twitterIcon";
import { FacebookIcon } from "../icons/facebookIcon";
import { InstagramIcon } from "../icons/instagramIcon";
import { LinkedInIcon } from "../icons/linkedInIcon";

interface CardProps {
  id?: string;
  title: string;
  link: string;
  type: string;
  onDelete?: (id: string) => void;
  fullWidth?: boolean;
}

declare global {
  interface Window {
    twttr?: {
      widgets?: {
        load: (element?: HTMLElement | null) => void;
      };
    };
  }
}

export function Card({ id, title, link, type, onDelete, fullWidth = false }: CardProps) {
  const normalizedType = (type || "").toLowerCase();

  // YouTube embed converter
  const getYouTubeEmbed = (url: string) => {
    if (url.includes("youtu.be/")) {
      const vidId = url.split("youtu.be/")[1]?.split(/[?#]/)[0];
      return `https://www.youtube.com/embed/${vidId}`;
    }
    if (url.includes("/shorts/")) {
      const vidId = url.split("/shorts/")[1]?.split(/[?#]/)[0];
      return `https://www.youtube.com/embed/${vidId}`;
    }
    return url.replace("watch?v=", "embed/");
  };

  // Instagram embed converter (supports reels, posts, tv)
  const getInstagramId = (url: string) => {
    const match = url.match(/instagram\.com\/(?:reel|p|tv)\/([^/?#&]+)/i);
    return match ? match[1] : null;
  };

  // Facebook embed converter (supports reels, videos, posts)
  const getFacebookEmbed = (url: string) => {
    const isVideo = url.includes("/share/r/") || url.includes("/reel/") || url.includes("/videos/") || url.includes("/watch");
    const endpoint = isVideo ? "video.php" : "post.php";
    return `https://www.facebook.com/plugins/${endpoint}?href=${encodeURIComponent(url)}&show_text=false&width=280`;
  };

  // LinkedIn embed converter
  const getLinkedInId = (url: string) => {
    const match = url.match(/activity[-:](\d+)/i) || url.match(/urn:li:activity:(\d+)/i);
    return match ? match[1] : null;
  };

  // Load Twitter widgets when card is Twitter type
  useEffect(() => {
    if (normalizedType === "twitter") {
      if (window.twttr?.widgets) {
        window.twttr.widgets.load();
      } else {
        const timer = setTimeout(() => {
          window.twttr?.widgets?.load();
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, [normalizedType, link]);

  const instagramId = getInstagramId(link);
  const linkedInId = getLinkedInId(link);

  // Platform styling
  const badgeConfig = {
    youtube: { label: "YouTube", bg: "bg-red-50 text-red-600 border-red-200", icon: <YoutubeIcon /> },
    twitter: { label: "Twitter", bg: "bg-sky-50 text-sky-600 border-sky-200", icon: <TwitterIcon /> },
    instagram: { label: "Instagram", bg: "bg-pink-50 text-pink-600 border-pink-200", icon: <InstagramIcon /> },
    facebook: { label: "Facebook", bg: "bg-blue-50 text-blue-600 border-blue-200", icon: <FacebookIcon /> },
    linkedin: { label: "LinkedIn", bg: "bg-indigo-50 text-indigo-600 border-indigo-200", icon: <LinkedInIcon /> },
  }[normalizedType] || { label: normalizedType || "Link", bg: "bg-purple-50 text-purple-700 border-purple-200", icon: <ShareIcon size="md" /> };

  return (
    <div className={`${fullWidth ? "w-full" : "w-full max-w-xs"} bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all p-4 flex flex-col justify-between`}>
      <div>
        {/* Header: Platform Badge + Actions */}
        <div className="flex justify-between items-center mb-2">
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${badgeConfig.bg}`}>
            <span className="w-3.5 h-3.5 flex items-center justify-center">
              {badgeConfig.icon}
            </span>
            <span>{badgeConfig.label}</span>
          </span>

          <div className="flex items-center gap-2">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-700 transition-colors"
              title="Open original link"
            >
              <ShareIcon size="md" />
            </a>
            {onDelete && id && (
              <button
                type="button"
                onClick={() => onDelete(id)}
                className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                title="Delete note"
              >
                <CrossIcon size="lg" />
              </button>
            )}
          </div>
        </div>

        {/* Note Title */}
        <h3 className="text-gray-800 font-semibold text-base mb-3 truncate" title={title}>
          {title}
        </h3>

        {/* Media / Embed Preview Area */}
        <div>
          {/* 1. YouTube Player */}
          {normalizedType === "youtube" && (
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-black shadow-inner">
              <iframe
                className="w-full h-full"
                src={getYouTubeEmbed(link)}
                title={title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}

          {/* 2. Instagram Player / Embed */}
          {normalizedType === "instagram" && (
            instagramId ? (
              <div className="w-full h-80 rounded-lg overflow-hidden border border-gray-100 bg-white">
                <iframe
                  className="w-full h-full"
                  src={`https://www.instagram.com/p/${instagramId}/embed`}
                  title={title}
                  frameBorder="0"
                  scrolling="no"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            ) : (
              <div className="p-3 bg-pink-50/60 border border-pink-200 rounded-lg">
                <p className="text-xs font-semibold text-pink-700 mb-1">Instagram Post / Reel</p>
                <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-pink-600 hover:underline break-all">
                  {link}
                </a>
              </div>
            )
          )}

          {/* 3. Facebook Player / Embed */}
          {normalizedType === "facebook" && (
            <div className="w-full h-72 rounded-lg overflow-hidden border border-gray-100 bg-white">
              <iframe
                className="w-full h-full border-0"
                src={getFacebookEmbed(link)}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}

          {/* 4. Twitter / X Post Embed */}
          {normalizedType === "twitter" && (
            <div className="max-h-80 overflow-y-auto w-full bg-gray-50 rounded-lg p-2 border border-gray-100">
              <blockquote className="twitter-tweet" data-dnt="true">
                <a href={link.replace("x.com", "twitter.com")}>
                  <span className="text-xs text-gray-500">Loading tweet...</span>
                </a>
              </blockquote>
            </div>
          )}

          {/* 5. LinkedIn Embed / Preview */}
          {normalizedType === "linkedin" && (
            linkedInId ? (
              <div className="w-full h-72 rounded-lg overflow-hidden border border-gray-100 bg-white">
                <iframe
                  className="w-full h-full border-0"
                  src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${linkedInId}`}
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="p-3 bg-indigo-50/60 border border-indigo-200 rounded-lg">
                <p className="text-xs font-semibold text-indigo-700 mb-1">LinkedIn Post</p>
                <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-600 hover:underline break-all">
                  {link}
                </a>
              </div>
            )
          )}

          {/* 6. General Link Fallback */}
          {normalizedType !== "youtube" && normalizedType !== "instagram" && normalizedType !== "facebook" && normalizedType !== "twitter" && normalizedType !== "linkedin" && (
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm">
              <a href={link} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:underline break-all text-xs">
                {link}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
