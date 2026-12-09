import React, { useState } from "react";
import axios from "axios";
import { addNewContest } from "../api-client";

const emptyForm = { contestName: "", categoryName: "", description: "" };

const AddNewContest = ({ onSuccess }: { onSuccess: (contest: any) => void }) => {
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!form.contestName.trim()) {
            setError("Contest name is required.");
            return;
        }

        setSaving(true);
        setError("");
        try {
            const contest = await addNewContest({
                contestName: form.contestName.trim(),
                categoryName: form.categoryName.trim(),
                description: form.description.trim(),
            });
            setForm(emptyForm);
            setShowForm(false);
            onSuccess(contest);
        } catch (err) {
            // Mostramos el mensaje que manda el servidor (p. ej. contest duplicado).
            setError(
                axios.isAxiosError(err) && err.response?.data?.error
                    ? err.response.data.error
                    : "Could not create the contest.",
            );
        } finally {
            setSaving(false);
        }
    };

    if (!showForm) {
        return (
            <div className="add-new-contest">
                <a className="link" onClick={() => setShowForm(true)}>
                    + Create a new contest
                </a>
            </div>
        );
    }

    return (
        <div className="add-new-contest">
            <div className="title">New Contest</div>
            <div className="body">
                <form className="form" onSubmit={handleSubmit}>
                    <input type="text" name="contestName" placeholder="Contest name" value={form.contestName} onChange={handleChange} />
                    <input type="text" name="categoryName" placeholder="Category" value={form.categoryName} onChange={handleChange} />
                    <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
                    {error && <div className="error">{error}</div>}
                    <div>
                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Create"}
                        </button>{" "}
                        <button type="button" onClick={() => { setShowForm(false); setError(""); }}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddNewContest;
