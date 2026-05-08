import Note from "../models/Note.js";

export const getAllNotes =  async (req, res) => {
    try{
        //newest fethch first
        const notes = (await Note.find()).reverse();
        res.status(200).json(notes);
    }catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({message:"Internal Server Error"});
    }
};

export const getNotedById = async (req, res) => {
    try{
        const { id } = req.params;
        const note = await Note.findById(id);
        if(!note){
            return res.status(404).json({message:"Note not found"});
        }   
        res.status(200).json(note);
    }catch (error) {
        console.error("Error fetching note:", error);
        res.status(500).json({message:"Internal Server Error"});
    }   
};

export const createNote = async (req, res) => {
    
    try{
        const { title, content } = req.body;
        if(!title || !content){
            return res.status(400).json({message:"Title and content are required"});
        }
        const newNote = new Note({ title, content });
        await newNote.save();
        res.status(201).json(newNote);
    }catch (error) {
        console.error("Error creating note:", error);
        res.status(500).json({message:"Internal Server Error"});
    }
};

export const updateNote = async (req, res) => {
    try{
        const { id } = req.params;
        const { title, content } = req.body;    
        if(!title || !content){
            return res.status(400).json({message:"Title and content are required"});
        }
        const updatedNote = await Note.findByIdAndUpdate(id, { title, content }, { new: true });
        if(!updatedNote){
            return res.status(404).json({message:"Note not found"});
        }
        // Here you would typically find the note by ID and update it in the database
        res.status(200).json({message:"note updated successfully!", note: updatedNote});
    }catch (error) {
        console.error("Error updating note:", error);
        res.status(500).json({message:"Internal Server Error"});
    }
};

export const deleteNote = async (req, res) => {
    try{
        const { id } = req.params;
        const deletedNote = await Note.findByIdAndDelete(id);
        if(!deletedNote){
            return res.status(404).json({message:"Note not found"});
        }
        // Here you would typically find the note by ID and delete it from the database
        res.status(200).json({message:"note deleted successfully!" , note: deletedNote});
    }catch (error) {
        console.error("Error deleting note:", error);
        res.status(500).json({message:"Internal Server Error"});
    }
};
