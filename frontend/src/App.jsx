import React from 'react'
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage.jsx';
import CreatePAge from './pages/CreatePage.jsx';
import NoteDetailPage from './pages/NoteDetailPage.jsx';
import { toast } from 'react-hot-toast';

const App = () => {
  return (
    <div data-theme="forest" className='min-h-screen bg-base-200'>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CreatePAge />} />
        <Route path='/note/:id' element={<NoteDetailPage />} />
      </Routes>
    </div>
  )
}

export default App