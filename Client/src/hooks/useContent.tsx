import { useEffect, useState, useCallback } from "react";
import { BACKEND_URL } from "../config";
import axios from "axios";

export interface ContentItem {
    _id: string;
    title: string;
    link: string;
    type: string;
    tags?: string[];
}

export function useContent() {
    const [contents, setContents] = useState<ContentItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refresh = useCallback(async () => {
        const token = localStorage.getItem("token");
        if (!token) return;

        try {
            setLoading(true);
            setError(null);
            const response = await axios.get(`${BACKEND_URL}/api/v1/content`, {
                headers: {
                    Authorization: token
                }
            });
            if (response.data && Array.isArray(response.data.content)) {
                setContents(response.data.content);
            }
        } catch (err: unknown) {
            console.error("Failed to load content", err);
            setError("Failed to load content");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        refresh();
        const interval = setInterval(() => {
            refresh();
        }, 15 * 1000);

        return () => {
            clearInterval(interval);
        };
    }, [refresh]);

    return { contents, refresh, loading, error };
}