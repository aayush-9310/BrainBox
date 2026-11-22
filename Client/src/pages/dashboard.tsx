import { useState, useEffect } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/card";
import { CreateContentModal } from "../components/CreateComponentModal";
import { Sidebar } from "../components/Sidebar";
import { PlusIcon } from "../icons/PlusIcon";
import { ShareIcon } from "../icons/ShareIcon";
import { useContent } from "../hooks/useContent";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const { contents, refresh } = useContent();
    const navigate = useNavigate();

    // Redirect to signin if not logged in
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/signin");
        }
    }, [navigate]);

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("username");
        navigate("/signin");
    }

    async function deleteContent(id: string) {
        // Confirmation dialog before deleting
        const confirmDelete = window.confirm("Are you sure you want to delete this note?");
        if (!confirmDelete) return;

        try {
            await axios.delete(`${BACKEND_URL}/api/v1/content/${id}`, {
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });
            refresh();
        } catch (err) {
            console.error("Failed to delete", err);
            alert("Could not delete content. Please try again.");
        }
    }

    async function shareBrain() {
        try {
            const response = await axios.post(
                BACKEND_URL + "/api/v1/brain/share",
                { share: true },
                {
                    headers: {
                        Authorization: localStorage.getItem("token")
                    }
                }
            );
            const shareUrl = `${window.location.origin}/share/${response.data.hash}`;
            if (navigator.clipboard) {
                await navigator.clipboard.writeText(shareUrl);
                alert(`Shareable link copied to clipboard!\n\n${shareUrl}`);
            } else {
                alert(`Your shareable link:\n${shareUrl}`);
            }
        } catch (err) {
            console.error("Share error", err);
            alert("Could not generate share link");
        }
    }

    // Filter by category (from Sidebar) AND search query (from input)
    const filteredContents = contents.filter((item) => {
        const matchesType = !selectedType || item.type?.toLowerCase() === selectedType.toLowerCase();
        const matchesSearch = item.title?.toLowerCase().includes(search.toLowerCase());
        return matchesType && matchesSearch;
    });

    return (
        <div>
            <Sidebar selectedType={selectedType} onSelectType={setSelectedType} />

            <div className="p-6 ml-64 min-h-screen bg-gray-100">
                <CreateContentModal
                    open={modalOpen}
                    onClose={() => {
                        setModalOpen(false);
                        refresh();
                    }}
                />

                {/* Top bar with Search Bar and Actions */}
                <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                    <input
                        type="text"
                        placeholder="Search notes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 w-72 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                    />

                    <div className="flex gap-3 items-center">
                        <Button
                            onClick={() => setModalOpen(true)}
                            startIcon={<PlusIcon size="md" />}
                            variant="primary"
                            size="md"
                            text="Add Content"
                        />
                        <Button
                            onClick={shareBrain}
                            startIcon={<ShareIcon size="md" />}
                            variant="secondary"
                            size="md"
                            text="Share Brain"
                        />
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="px-3.5 py-2 text-sm font-semibold text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-red-200"
                            title="Log out of your account"
                        >
                            Log Out
                        </button>
                    </div>
                </div>

                {/* Cards List */}
                {filteredContents.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-lg font-medium">No notes found</p>
                        <p className="text-sm text-gray-400 mt-1">
                            {search
                                ? "No notes matched your search term."
                                : "Click 'Add Content' to save your first link or video."}
                        </p>
                    </div>
                ) : (
                    <div className="flex gap-5 flex-wrap items-start">
                        {filteredContents.map((item) => (
                            <Card
                                key={item._id}
                                id={item._id}
                                type={item.type}
                                link={item.link}
                                title={item.title}
                                onDelete={deleteContent}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
