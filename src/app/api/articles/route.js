export async function POST(request) {
    method:"POST",
    body: JSON.stringify({
        article: {
            title:title,
            published:false,
            body_markdown:markdown,
        },
    }),
    headers: {
        "Content-Type": "application/json",
        api_key: process.env.DEVTO_API_KEY,
    }

}