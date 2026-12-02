"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { EditArticle } from "./EditArticle";

export default function Page() {
    const [articles, setArticles] = useState([]);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [deletingId, setDeletingId] = useState(null);
    const [editorSession, setEditorSession] = useState(0);

    const requestArticles = useCallback(async () => {
        const response = await fetch("/api/articles", { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`Could not load articles (Status ${response.status})`);
        }
        return response.json();
    }, []);

    const loadArticles = useCallback(async () => {
        try {
            setArticles(await requestArticles());
            setLoadError("");
        } catch (error) {
            setLoadError(error.message || "Could not load articles");
        } finally {
            setLoading(false);
        }
    }, [requestArticles]);

    useEffect(() => {
        let isCurrent = true;
        requestArticles()
            .then((result) => {
                if (isCurrent) {
                    setArticles(result);
                    setLoading(false);
                }
            })
            .catch((error) => {
                if (isCurrent) {
                    setLoadError(error.message || "Could not load articles");
                    setLoading(false);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, [requestArticles]);

    function editArticle(article) {
        setEditing(article);
        setEditorSession((current) => current + 1);
        document.getElementById("editArticle")?.showModal();
    }

    function newArticle() {
        setEditing(null);
        setEditorSession((current) => current + 1);
    }

    async function removeArticle(article) {
        if (!window.confirm(`Delete "${article.title}"? This cannot be undone.`)) {
            return;
        }

        setDeletingId(article.id);
        try {
            const response = await fetch(`/api/articles/${article.id}`, { method: "DELETE" });
            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(
                    error.error || `Could not delete article (Status ${response.status})`
                );
            }
            toast.success("Article deleted");
            await loadArticles();
        } catch (error) {
            toast.error(error.message || "Could not delete article");
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <section>
            <EditArticle
                onAdd={loadArticles}
                editing={editing}
                onNew={newArticle}
                editorSession={editorSession}
            />

            <header className="mb-6">
                <h1 className="text-3xl font-bold">Articles</h1>
                <p className="mt-2 text-base-content/70">
                    Create, edit, and manage your articles.
                </p>
            </header>

            {loadError && (
                <div role="alert" className="alert alert-error mb-4">
                    <span>{loadError}</span>
                    <button
                        className="btn btn-sm"
                        onClick={() => {
                            setLoading(true);
                            loadArticles();
                        }}
                    >
                        Try again
                    </button>
                </div>
            )}

            <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Article</th>
                            <th>Last updated</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="3" className="py-10 text-center">
                                    <span
                                        className="loading loading-spinner loading-md"
                                        aria-label="Loading articles"
                                    />
                                </td>
                            </tr>
                        ) : articles.length === 0 && !loadError ? (
                            <tr>
                                <td colSpan="3" className="py-10 text-center text-base-content/70">
                                    No articles yet. Create your first one to get started.
                                </td>
                            </tr>
                        ) : (
                            articles.map((article) => (
                                <tr key={article.id}>
                                    <td>
                                        <div className="font-semibold">{article.title}</div>
                                        <div className="mt-1 max-w-xl truncate text-sm text-base-content/60">
                                            {article.body_markdown}
                                        </div>
                                    </td>
                                    <td>{new Date(article.updated_at).toLocaleDateString()}</td>
                                    <td>
                                        <div className="flex justify-end gap-2">
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                onClick={() => editArticle(article)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn btn-ghost btn-sm text-error"
                                                onClick={() => removeArticle(article)}
                                                disabled={deletingId === article.id}
                                            >
                                                {deletingId === article.id ? "Deleting..." : "Delete"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
