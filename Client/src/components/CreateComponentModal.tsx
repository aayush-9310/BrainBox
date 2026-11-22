import { useState, useRef } from "react";
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./Button";
import { Input } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";

enum ContentType {
    Youtube = "youtube",
    Twitter = "twitter",
    Facebook = "facebook",
    LinkedIn = "linkedin",
    Instagram = "instagram"
}

interface CreateContentModalProps {
    open: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

export function CreateContentModal({ open, onClose, onSuccess }: CreateContentModalProps) {
    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType] = useState<ContentType>(ContentType.Youtube);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function addContent() {
        const title = titleRef.current?.value?.trim();
        const link = linkRef.current?.value?.trim();

        if (!title || !link) {
            setError("Both Title and Link are required");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            await axios.post(
                BACKEND_URL + "/api/v1/content",
                {
                    title,
                    link,
                    type,
                },
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            );

            if (titleRef.current) titleRef.current.value = "";
            if (linkRef.current) linkRef.current.value = "";
            if (onSuccess) onSuccess();
            onClose();
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.data?.msg) {
                setError(err.response.data.msg);
            } else {
                setError("Failed to add content. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    if (!open) return null;

    const contentTypes = [
        { label: "Youtube", value: ContentType.Youtube },
        { label: "Twitter", value: ContentType.Twitter },
        { label: "Facebook", value: ContentType.Facebook },
        { label: "Instagram", value: ContentType.Instagram },
        { label: "LinkedIn", value: ContentType.LinkedIn },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            />

            <div
                onClick={(e) => e.stopPropagation()}
                className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-800">Add Content</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                        <CrossIcon size="md" />
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-2.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-md">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">TITLE</label>
                        <Input ref={titleRef} placeholder="eg. Resident Evil 4" />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">LINK / URL</label>
                        <Input ref={linkRef} placeholder="https://..." />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">TYPE</label>
                        {/* 5 type buttons in one single row */}
                        <div className="grid w-full grid-cols-2 gap-2 pt-1 sm:grid-cols-3">
                            {contentTypes.map((item) => (
                                <button
                                    key={item.value}
                                    type="button"
                                    onClick={() => setType(item.value)}
                                    className={`rounded-lg px-2 py-2 text-center text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                                        type === item.value
                                            ? "bg-purple-700 text-white shadow-xs font-semibold"
                                            : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-2 mt-6">
                    <Button
                        variant="secondary"
                        text="Cancel"
                        size="md"
                        onClick={onClose}
                    />
                    <Button
                        onClick={addContent}
                        loading={loading}
                        variant="primary"
                        text={loading ? "Submitting..." : "Submit"}
                        size="md"
                    />
                </div>
            </div>
        </div>
    );
}
