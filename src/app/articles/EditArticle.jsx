"use client";

import { useState } from "react";
import { toast } from "react-toastify";

export function EditArticle({ onAdd, editing, onNew, editorSession }) {
    function handleNewClick() {
        onNew();
        document.getElementById("editArticle")?.showModal();
    }

    return (
        <div className="mb-8 text-right">
            <button className="btn" onClick={handleNewClick}>
                New Article
            </button>

            <dialog id="editArticle" className="modal bg-gray-100">
                <div className="modal-box text-left">
                    <h3 className="mb-4 text-lg font-bold">
                        {editing ? "Edit Article" : "New Article"}
                    </h3>
                    <ArticleForm
                        key={editorSession}
                        onAdd={onAdd}
                        editing={editing}
                    />
                </div>
            </dialog>
        </div>
    );
}

function ArticleForm({ onAdd, editing }) {
    const [title, setTitle] = useState(editing?.title || "");
    const [markdown, setMarkdown] = useState(editing?.body_markdown || "");
    const [saving, setSaving] = useState(false);

    async function submit(event) {
        event.preventDefault();
        if (!title.trim() || !markdown.trim()) {
            toast.error("Title and content are required");
            return;
        }

        setSaving(true);
        try {
            const response = await fetch(
                editing ? `/api/articles/${editing.id}` : "/api/articles",
                {
                    method: editing ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ title, body_markdown: markdown }),
                }
            );

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(
                    error.error || `Failed to save article (Status ${response.status})`
                );
            }

            document.getElementById("editArticle")?.close();
            await onAdd();
            toast.success(editing ? "Article updated!" : "Article published!");
        } catch (error) {
            toast.error(error.message || "Failed to save article");
        } finally {
            setSaving(false);
        }
    }

    return (
        <form onSubmit={submit}>
            <input
                type="text"
                placeholder="Article Title"
                className="input mb-4 w-full border-2 border-gray-200"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
            />

            <textarea
                className="textarea mb-4 h-40 w-full border-2 border-gray-200"
                placeholder="Write your markdown here..."
                value={markdown}
                onChange={(event) => setMarkdown(event.target.value)}
                required
            />

            <div className="modal-action">
                <button
                    type="button"
                    className="btn"
                    onClick={() => document.getElementById("editArticle")?.close()}
                    disabled={saving}
                >
                    Cancel
                </button>
                <button type="submit" className="btn btn-success" disabled={saving}>
                    {saving ? "Saving..." : "Publish"}
                </button>
            </div>
        </form>
    );
}
