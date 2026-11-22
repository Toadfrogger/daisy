export async function POST(request) {
    const{title, markdown}= await request.json();

    const response = await fetch("https://dev.to", {


        method:"POST", 
        headers: {
            "Content-Type": "application/json",
            "api-key": process.env.DEVTO_API_KEY,
        },
        body:JSON.stringify({
            article:{
                title: title,
                published: false,
                body_markdown:markdown,
            }
        })



    })

    const data = await response.json();
    return Response.json(data, {status: response.status})
}

