"use client";

import { toast } from "react-toastify";
import { useState } from "react";
import { useEffect } from 'react';


export function EditArticle({ onAdd, editing }) {
    const [title, setTitle] = useState(editing ? editing.title : "");
    const [markdown, setMarkdown] = useState(editing ? editing.body_markdown : "");
    const [saving, setSaving] = useState(false);

    useEffect(() => {

        if (editing) {
            setTitle(editing.title);
            setMarkdown(editing.body_markdown);
        } else {
            setTitle("");
            setMarkdown("");
        }


    }, [editing]);


    console.log(editing);

    async function submit() {
        setSaving(true);

        if (editing) {
            await fetch(`/api/articles/${editing.id}`, {
                method: "PUT",
                body: JSON.stringify({ title, markdown }),

            });

        } else {
            await fetch("/api/articles", {
                method: "POST",
                body: JSON.stringify({ title, markdown }),

            });



        }


        setSaving(false);
        document.getElementById("editArticle").close();

        onAdd();
        toast.success("New aricle successfule created");
    }

    return (
        <div className="text-right mb-8">
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <button className="btn" onClick={() => document.getElementById('my_modal_1').showModal()}>New Article</button>
            <dialog id="my_modal_1" className="modal bg-gray-100">
                <div className="modal-box">
                    <input type="text" placeholder="Type here" className="input w-full mb-8 border-2 border-gray-200" />
                    <textarea className="textarea w-full mb-8 border-2 border-gray-200" placehollder="Bio"></textarea>
                    <div className="modal-action">
                        <form method="dialog">
                            {/* if there is a button in form, it will close the modal */}
                            <button className="btn">Close</button>
                            <button className="btn btn-success">Publish</button>
                        </form>

                    </div>
                </div>
            </dialog>


        </div>
    )
}