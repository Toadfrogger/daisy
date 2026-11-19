import { useState } from "react";
import {toast} from "react-toastify";


export function EditArticle({onAdd, editing}) {
    const [articles, setArticles] = useState([]);
    const [editing, setEditing] = useState(null);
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