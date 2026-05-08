import { ArrowLeftIcon } from 'lucide-react';
import React from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Link, useNavigate } from 'react-router';
import api from '../lib/axios.js';

const CreatePage = () => {

  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {

      await api.post("/notes", {
        title,
        content,
      });

      toast.success("Note created successfully");

      navigate("/");

    } catch (error) {

      toast.error("Error creating note");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className='min-h-screen bg-base-200'>

      <div className='container mx-auto px-4 py-8'>

        <div className='max-w-2xl mx-auto'>

          <Link to={"/"} className='btn btn-ghost mb-6'>
            <ArrowLeftIcon className='size-5' />
            Back to Notes
          </Link>

          <div className="card bg-base-100 border border-base-300 shadow-2xl rounded-3xl overflow-hidden">

            <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent"></div>

            <div className="card-body p-8">

              <div className="mb-8">

                <h2 className="card-title text-3xl font-extrabold text-base-content">
                  Create New Note
                </h2>

                <p className="text-base-content/60 mt-2">
                  Capture your thoughts, ideas, and inspirations.
                </p>

              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Title */}
                <div className="form-control">

                  <label className="label">
                    <span className="label-text text-base font-semibold">
                      Note Title
                    </span>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your note title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="
                      input
                      input-bordered
                      w-full
                      rounded-2xl
                      bg-base-200/60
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
                    rows="8"
                    placeholder="Write your thoughts here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="
                      textarea
                      textarea-bordered
                      w-full
                      rounded-2xl
                      bg-base-200/60
                    "
                  ></textarea>

                </div>

                {/* Buttons */}
                <div className="flex justify-between items-center pt-4">

                  <p className="text-sm text-base-content/50">
                    Your note will be securely saved.
                  </p>

                  <div className="flex gap-3">

                    <button
                      type="button"
                      className="btn btn-ghost rounded-xl px-6"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="
                        btn
                        btn-primary
                        rounded-xl
                        px-8
                      "
                    >
                      {loading ? "Creating..." : "Create Note"}
                    </button>

                  </div>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;