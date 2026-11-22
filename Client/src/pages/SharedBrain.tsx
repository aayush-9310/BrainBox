import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card } from "../components/card";
import { LogoIcon } from "../icons/logoIcon";
import { BACKEND_URL } from "../config";
import axios from "axios";

interface SharedContentItem {
    _id: string;
    title: string;
    link: string;
    type: string;
}

export function SharedBrain() {
    const { hash } = useParams<{ hash: string }>();
    const [content, setContent] = useState<SharedContentItem[]>([]);
    const [username, setUsername] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchSharedBrain() {
            if (!hash) {
                setError("No share link provided");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const response = await axios.get(`${BACKEND_URL}/api/v1/brain/${hash}`);
                setUsername(response.data.username || "Shared");
                setContent(response.data.content || []);
            } catch (err: unknown) {
                if (axios.isAxiosError(err) && err.response?.data?.message) {
                    setError(err.response.data.message);
                } else {
                    setError("This shared brain could not be loaded or has been made private.");
                }
            } finally {
                setLoading(false);
            }
        }

        fetchSharedBrain();
    }, [hash]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Top Navigation */}
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-8 sm:py-4">
                <div className="flex items-center gap-3">
                    <LogoIcon />
                    <span className="text-xl font-bold text-gray-800">BrainBox</span>
                </div>
                <Link
                    to="/signup"
                    className="rounded-lg bg-purple-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-purple-900 sm:px-4 sm:text-sm"
                >
                    Create Your Own Brain
                </Link>
            </header>

            {/* Main Content */}
            <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">
                {loading ? (
                    <div className="flex justify-center items-center py-24 text-gray-400">
                        Loading shared brain...
                    </div>
                ) : error ? (
                    <div className="max-w-md mx-auto text-center py-20">
                        <div className="text-4xl mb-4">🧠🔒</div>
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Unavailable</h2>
                        <p className="text-gray-500 mb-6">{error}</p>
                        <Link
                            to="/signin"
                            className="text-sm text-purple-700 font-semibold hover:underline"
                        >
                            Back to Sign In
                        </Link>
                    </div>
                ) : (
                    <div>
                        <div className="mb-8">
                            <h1 className="mb-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                                {username}'s Second Brain
                            </h1>
                            <p className="text-gray-500 text-sm">
                                Public collection containing {content.length} {content.length === 1 ? "item" : "items"}
                            </p>
                        </div>

                        {content.length === 0 ? (
                            <div className="text-center py-16 text-gray-400">
                                This user hasn't added any public items yet.
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-start gap-4 sm:gap-6">
                                {content.map((item) => (
                                    <Card
                                        key={item._id}
                                        id={item._id}
                                        title={item.title}
                                        link={item.link}
                                        type={item.type}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
