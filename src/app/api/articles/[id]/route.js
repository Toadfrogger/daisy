import { NextResponse } from "next/server";
import { deleteArticle, updateArticle } from "@/lib/articles-db";

function parseId(value) {
    const id = Number(value);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function PUT(request, { params }) {
    const { id: rawId } = await params;
    const id = parseId(rawId);
    if (id === null) {
        return NextResponse.json({ error: "Invalid article ID" }, { status: 400 });
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Request body must be valid JSON" }, { status: 400 });
    }

    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const body_markdown =
        typeof body?.body_markdown === "string" ? body.body_markdown.trim() : "";
    if (!title || !body_markdown) {
        return NextResponse.json(
            { error: "Title and content are required" },
            { status: 400 }
        );
    }

    try {
        const article = updateArticle(id, { title, body_markdown });
        if (!article) {
            return NextResponse.json({ error: "Article not found" }, { status: 404 });
        }
        return NextResponse.json(article);
    } catch (error) {
        console.error("Failed to update article:", error);
        return NextResponse.json({ error: "Failed to update article" }, { status: 500 });
    }
}

export async function DELETE(_request, { params }) {
    const { id: rawId } = await params;
    const id = parseId(rawId);
    if (id === null) {
        return NextResponse.json({ error: "Invalid article ID" }, { status: 400 });
    }

    try {
        if (!deleteArticle(id)) {
            return NextResponse.json({ error: "Article not found" }, { status: 404 });
        }
        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("Failed to delete article:", error);
        return NextResponse.json({ error: "Failed to delete article" }, { status: 500 });
    }
}
