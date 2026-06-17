import React from 'react'
import { useState } from 'react';

export const AddTodo = (props) => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const submit = (e) => {
        e.preventDefault();

        if (!title || !desc) {
            alert("Title or Description cannot be blank");
        } else {
            props.addTodo(title, desc);
            setTitle("");
            setDesc("");
        }
    }
    return (
        <div className="container d-flex justify-content-center mt-5">
            <div
                className="card shadow-lg border-0"
                style={{ width: "500px", borderRadius: "15px" }}
            >
                <div
                    className="card-header text-center text-white"
                    style={{
                        background: "linear-gradient(135deg, #198754, #20c997)",
                        borderRadius: "15px 15px 0 0",
                    }}
                >
                    <h3 className="mb-0">📝 Add New Todo</h3>
                </div>

                <div className="card-body p-4">
                    <form onSubmit={submit}>
                        <div className="mb-3">
                            <label htmlFor="title" className="form-label fw-bold">
                                Todo Title
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="form-control"
                                id="title"
                                placeholder="Enter todo title..."
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="desc" className="form-label fw-bold">
                                Description
                            </label>
                            <textarea
                                value={desc}
                                onChange={(e) => setDesc(e.target.value)}
                                className="form-control"
                                id="desc"
                                rows="4"
                                placeholder="Enter todo description..."
                            ></textarea>
                        </div>

                        <div className="d-grid">
                            <button type="submit" className="btn btn-success btn-lg">
                                ➕ Add Todo
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
