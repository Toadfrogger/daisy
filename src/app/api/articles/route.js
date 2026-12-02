import { NextResponse } from "next/server";
import { createArticle, listArticles } from "@/lib/articles-db";

export async function POST(request) {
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
        const article = createArticle({ title, body_markdown });
        return NextResponse.json(article, { status: 201 });
    } catch (error) {
        console.error("Failed to publish article:", error);
        return NextResponse.json({ error: "Failed to publish article" }, { status: 500 });
    }
}

export async function GET() {
    try {
        return NextResponse.json(listArticles(), {
            headers: { "Cache-Control": "no-store" },
        });
    } catch (error) {
        console.error("Failed to load articles:", error);
        return NextResponse.json({ error: "Failed to load articles" }, { status: 500 });
    }
}
