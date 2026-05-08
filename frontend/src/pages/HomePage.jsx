import React from 'react'
import Navbar from '../components/Navbar.jsx'
import RateLimitedUI from '../components/RateLimitedUI.jsx';
import { useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import api from '../lib/axios.js';
import Note from '../../../backend/src/models/Note.js';
import NoteCard from '../components/NoteCard.jsx';
const HomePage = () => {

const [isRateLimited, setIsRateLimited] = React.useState(false);
const [notes, setNotes] = React.useState([]);
const [loading, setLoading] = React.useState(true);

useEffect(() => {
    // Simulate API call
    const fetchNotes = async () => {
        try {
            const response = await api.get("/notes");
            console.log("Fetched notes:", response.data);
            setNotes(response.data);
            setIsRateLimited(false);
        } catch (error) {
            console.error("Error fetching notes:", error);
            if(error.response.status === 429){
                setIsRateLimited(true);
            }else{
                toast.error("Failed to fetch notes. Please try again later.");
            }
        }finally{
            setLoading(false);
        }
    }
    fetchNotes();

}, []);
  return (
    <div className="min-h-screen ">
        <Navbar />
        {isRateLimited && <RateLimitedUI />}

        <div className='max-w-7xl mx-auto p-4 mt-6'>
            {loading && <div className='text-center text-primary py-10'>Loading notes...</div>}
            {notes.length === 0 && !loading && <div className='text-center text-primary py-10'>No notes found. Create your first note!</div>}
            {notes.length >0 && !isRateLimited && (
                <div className='grid md:grid-cols-3 gap-6'>
                    {notes.map(note => (
                        <NoteCard key={note._id} note={note} setNotes = {setNotes} />
                    ))}
                </div>
            )  }
        </div>
    </div>
  )
}

export default HomePage