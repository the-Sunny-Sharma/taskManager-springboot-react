import { useState, useEffect } from "react";

const INITIAL_FORM = {title : "", description: "", status: "TODO"};

function TaskForm({onSubmit, editingTask, onCancelEdit}) {
    const[form, setForm] = useState(INITIAL_FORM);
    const[loading, setLoading] = useState(false);
    const[error, setError] = useState(null);

    useEffect(() => {
        if(editingTask){
            setForm({
                title: editingTask.title,
                description: editingTask.description || "",
                status : editingTask.status,
            });
        } else {
            setForm(INITIAL_FORM);
        }
    }, [editingTask]);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        //Basic client-side validation
        if(!form.title.trim()){
            setError("Title cannot be empty");
            setLoading(false);
            return;
        }

        try{
            await onSubmit(form);
            setForm(INITIAL_FORM);
        }catch(err){
            setError(err.response?.data?.message || "Something went wwong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-card">
            <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

            {error && <div className="error-banner">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Title *</label>
                    <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter task title"/>
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter description (optional)"
                        rows={3}
                    />
                </div>

                <div className="form-group">
                <label>Status</label>
                <select name="status" value={form.status} onChange={handleChange}>
                    <option value="TODO">Todo</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DONE">Done</option>
                </select>
                </div>

                 <div className="form-actions">
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? "Saving..." : editingTask ? "Update Task" : "Add Task"}
                    </button>

                    {editingTask && (
                        <button type="button" className="btn-secondary" onClick={onCancelEdit}>
                        Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );

}

export default TaskForm;