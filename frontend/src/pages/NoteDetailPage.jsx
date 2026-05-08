import { LoaderIcon } from 'lucide-react';
import React from 'react'
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router';
import api from "../lib/axios.js";

const NoteDetailPage = () => {
    const [note, setNote] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [saving, setSaving] = React.useState(false);

    const handleSave = async () => {

        if (!note.title.trim() || !note.content.trim()) {
            toast.error("Please fill all fields");
            return;
        }

        try {

            setSaving(true);

            await api.put(
                `/notes/${id}`,
                {
                    title: note.title,
                    content: note.content,
                }
            );

            toast.success("Note updated successfully");

        } catch (error) {

            toast.error("Failed to update note");

        } finally {

            setSaving(false);

        }
    };  

    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(
                `/notes/${id}`
            );

            toast.success("Note deleted");

            navigate("/");

        } catch (error) {

            toast.error("Failed to delete note");

        }
    };


    const navigate = useNavigate();
    const { id } = useParams();
    useEffect(() => {
        const fetchNote = async () => {
            try {
                const res = await api.get(`/notes/${id}`);
                setNote(res.data);

            } catch (error) {
                toast.error("Error fetching note details");
            }finally{
                setLoading(false);  
            }
        }
        fetchNote();
    }, [id]);

    if (loading) {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center gap-4 bg-base-200'>
      <LoaderIcon className='animate-spin size-10 text-primary' />

      <p className='text-primary font-semibold'>
        Loading note details...
      </p>
    </div>
  );
}

  return (
  <div className="min-h-screen bg-base-200 py-10 px-4">

    <div className="max-w-4xl mx-auto">

      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-8">

        <button
          onClick={() => navigate("/")}
          className="
            btn
            btn-ghost
            rounded-2xl
            hover:bg-base-300
            transition-all
          "
        >
          ← Back
        </button>

        <div className="flex items-center gap-3">

          {/* Delete Button */}
          <button
            className="
              btn
              btn-outline
              btn-error
              rounded-2xl
              hover:scale-105
              transition-transform
            "
            onClick={handleDelete}
          >
            Delete
          </button>

          {/* Save Button */}
          <button
            disabled={saving}
            onClick={handleSave}
            className="
              btn
              btn-primary
              rounded-2xl
              px-8
              hover:scale-105
              transition-transform
              shadow-lg
            "
          >
            {
              saving
                ? (
                  <>
                    <LoaderIcon className="animate-spin size-4" />
                    Saving...
                  </>
                )
                : "Save Changes"
            }
          </button>

        </div>
      </div>

      {/* Main Card */}
      <div className="
        card
        bg-base-100
        border
        border-base-300
        shadow-2xl
        rounded-3xl
        overflow-hidden
      ">

        {/* Gradient Accent */}
        <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent"></div>

        <div className="card-body p-8 md:p-10">

          {/* Header */}
          <div className="mb-8">

            <h1 className="
              text-4xl
              font-black
              tracking-tight
              text-base-content
            ">
              Edit Note
            </h1>

            <p className="text-base-content/60 mt-2">
              Update your note and save your changes.
            </p>

          </div>

          {/* Form */}
          <div className="space-y-8">

            {/* Title */}
            <div className="form-control">

              <label className="label">
                <span className="label-text text-base font-semibold">
                  Note Title
                </span>
              </label>

              <input
                type="text"
                value={note?.title || ""}
                onChange={(e) =>
                  setNote({
                    ...note,
                    title: e.target.value
                  })
                }
                placeholder="Enter note title..."
                className="
                  input
                  input-bordered
                  w-full
                  rounded-2xl
                  bg-base-200/60
                  border-base-300
                  focus:border-primary
                  focus:outline-none
                  focus:ring-2
                  focus:ring-primary/20
                  text-lg
                  transition-all
                "
              />
            </div>

            {/* Content */}
            <div className="form-control">

              <label className="label">
                <span className="label-text text-base font-semibold">
                  Note Content
                </span>
              </label>

              <textarea
                rows="14"
                value={note?.content || ""}
                onChange={(e) =>
                  setNote({
                    ...note,
                    content: e.target.value
                  })
                }
                placeholder="Write your note..."
                className="
                  textarea
                  textarea-bordered
                  w-full
                  rounded-2xl
                  bg-base-200/60
                  border-base-300
                  focus:border-primary
                  focus:outline-none
                  focus:ring-2
                  focus:ring-primary/20
                  text-base
                  resize-none
                  leading-relaxed
                  transition-all
                "
              ></textarea>
            </div>

            {/* Footer */}
            <div className="
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-4
              pt-4
              border-t
              border-base-300
            ">

              {/* Created Date */}
              <div className="text-sm text-base-content/50">

                Created:

                <span className="ml-2 font-medium text-primary">
                  {
                    note?.createdAt
                      ? new Date(note.createdAt).toLocaleString()
                      : "Unknown"
                  }
                </span>

              </div>

              {/* Last Updated */}
              <div className="text-sm text-base-content/50">

                Last Updated:

                <span className="ml-2 font-medium text-secondary">
                  {
                    note?.updatedAt
                      ? new Date(note.updatedAt).toLocaleString()
                      : "Unknown"
                  }
                </span>

              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
)
}

export default NoteDetailPage