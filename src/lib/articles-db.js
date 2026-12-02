import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const databasePath =
    process.env.ARTICLE_DATABASE_PATH || join(process.cwd(), "data", "articles.sqlite");

function createDatabase() {
    mkdirSync(dirname(databasePath), { recursive: true });

    const database = new DatabaseSync(databasePath);
    database.exec(`
        PRAGMA journal_mode = WAL;
        PRAGMA busy_timeout = 5000;
        CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            body_markdown TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
            updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
        );
    `);

    return database;
}

const database = globalThis.__articlesDatabase ?? createDatabase();
globalThis.__articlesDatabase = database;

export function listArticles() {
    return database
        .prepare("SELECT * FROM articles ORDER BY updated_at DESC, id DESC")
        .all();
}

export function createArticle({ title, body_markdown }) {
    const result = database
        .prepare("INSERT INTO articles (title, body_markdown) VALUES (?, ?)")
        .run(title, body_markdown);

    return database
        .prepare("SELECT * FROM articles WHERE id = ?")
        .get(Number(result.lastInsertRowid));
}

export function updateArticle(id, { title, body_markdown }) {
    const result = database
        .prepare(`
            UPDATE articles
            SET title = ?, body_markdown = ?,
                updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
            WHERE id = ?
        `)
        .run(title, body_markdown, id);

    if (result.changes === 0) {
        return null;
    }

    return database.prepare("SELECT * FROM articles WHERE id = ?").get(id);
}

export function deleteArticle(id) {
    return database.prepare("DELETE FROM articles WHERE id = ?").run(id).changes > 0;
}
