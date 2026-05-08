import React from 'react'
import { Link } from 'react-router'
import api from '../lib/axios.js'
import {
  StickyNote,
  Pencil,
  Trash2,
  ArrowUpRight
} from 'lucide-react'
import toast from 'react-hot-toast'

const NoteCard = ({ note, setNotes }) => {

  const handleDelete = async (e , id) => {
    e.preventDefault();
    if(!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try{
        await api.delete(`/notes/${id}`);
        setNotes(prevNotes => prevNotes.filter(note => note._id !== id));
        toast.success("Note deleted successfully");
    }catch(error){
        console.error("Error deleting note:", error);
        toast.error("Error deleting note");
    }
  }

  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border border-base-300
        bg-base-100/80
        backdrop-blur-md
        p-6
        shadow-xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
        hover:border-primary/40
        hover:bg-base-100
      "
    >

      {/* Forest Glow */}
      <div className="
        absolute
        inset-0
        bg-gradient-to-br
        from-primary/10
        via-transparent
        to-secondary/10
        opacity-0
        group-hover:opacity-100
        transition-opacity
        duration-500
      "></div>

      {/* Floating Blur */}
      <div className="
        absolute
        -top-10
        -right-10
        w-32
        h-32
        rounded-full
        bg-primary/10
        blur-3xl
        group-hover:bg-primary/20
        transition-all
        duration-500
      "></div>

      <div className="relative z-10">

        {/* Top Section */}
        <div className="flex items-start justify-between mb-5">

          {/* Note Icon */}
          <div className="
            flex
            items-center
            justify-center
            w-14
            h-14
            rounded-2xl
            bg-primary/15
            border border-primary/20
            shadow-md
          ">
            <StickyNote
              size={28}
              className="text-primary"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">

            {/* Edit Button */}
            <Link
              to={`/note/${note._id}`}
              className="
                btn
                btn-sm
                btn-circle
                btn-ghost
                hover:bg-primary/20
                hover:text-primary
                transition-all
              "
            >
              <Pencil size={18} />
            </Link>

            {/* Delete Button */}
            <button
              onClick={(e) => handleDelete(e, note._id)}
              className="
                btn
                btn-sm
                btn-circle
                btn-ghost
                hover:bg-error/20
                hover:text-error
                transition-all
              "
            >
              <Trash2 size={18} />
            </button>

          </div>
        </div>

        {/* Clickable Content Only */}
        <Link to={`/note/${note._id}`}>

          {/* Title */}
          <h2 className="
            text-2xl
            font-extrabold
            text-base-content
            tracking-tight
            mb-3
            line-clamp-1
            group-hover:text-primary
            transition-colors
            cursor-pointer
          ">
            {note.title}
          </h2>

          {/* Content */}
          <p className="
            text-base-content/70
            leading-relaxed
            text-sm
            line-clamp-3
            cursor-pointer
          ">
            {note.content}
          </p>

          {/* Footer */}
          <div className="
            mt-6
            flex
            items-center
            justify-between
            pt-4
            border-t border-base-300
          ">

            {/* Date */}
            <span className="
              text-xs
              font-medium
              uppercase
              tracking-widest
              text-primary/70
            ">
              {
                note.createdAt
                  ? new Date(note.createdAt).toLocaleDateString()
                  : "Unknown Date"
              }
            </span>

            {/* Open Indicator */}
            <div className="
              flex
              items-center
              gap-1
              text-primary
              text-sm
              font-semibold
              opacity-0
              translate-x-2
              group-hover:opacity-100
              group-hover:translate-x-0
              transition-all
              duration-300
            ">
              Open
              <ArrowUpRight size={16} />
            </div>

          </div>

        </Link>
      </div>
    </div>
  )
}

export default NoteCard