'use client'

import { EditArticle } from "./EditArticle";
import { useEffect, useState } from "react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';




export default function Page() {
    const [articles, setArticles] = useState([]);
    const [editing, setEditing] = useState(null);

    function loadArticles() {
        fetch("/api/articles").then((res) => res.json()).then((result) => { setArticles(result) });
    }

    useEffect(() => {
        loadArticles();
    }, []);

    function editArticle(article){
        setEditing(article);
        document.getElementById{editArticle}?.showModal();

    }

    return (

        <div className="overflow-x-auto">
            <EditArticle onAdd={loadArticles} editing={editing} />
            <ToastContainer />

            <table className="table">
                {/* head */}
                <thead>
                    <tr>
                        <th>
                            <label>
                                <input type="checkbox" className="checkbox" />
                            </label>
                        </th>
                        <th>Name</th>
                        <th>Job</th>
                        <th>Favorite Color</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {articles.map((article) => (
                        <tr key={article.id}>
                            <th>
                                <label>
                                    <input type="checkbox" className="checkbox" />
                                </label>
                            </th>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask mask-squircle h-12 w-12">
                                            <img
                                                src={article.social_image}
                                                alt={article.title|| "Article image"} />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold">{article.title}</div>
                                        <div className="text-sm opacity-50">{article.user?.name}</div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                Zemlak, Daniel and Leannon
                                <br />
                                <span className="badge badge-ghost badge-sm">Desktop Support Technician</span>
                            </td>
                            <th>
                                <button className="btn btn-ghost btn-xs" onClick={editArticle(article)}>Edit</button>
                            </th>
                        </tr>
                    ))}

                </tbody>

            </table>
        </div>

    );
}

async function loadArticles() {
    try {
        const res = await fetch("/api/artilces");

        if (!res.ok) {
            console.error("Server error:", res.status, await res.text());
            return;
        }

        const text = await res.text();
        const result = text ? JSON.parse(text) : [];
        setArticles(result);
    } catch (error) {
        console.error("Failed to load articles:", error);
    }
}