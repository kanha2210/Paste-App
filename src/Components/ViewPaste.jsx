import React, { useEffect, useState } from 'react'
import '../Home.css';
import { useParams, useSearchParams } from 'react-router-dom';
import {  useDispatch, useSelector } from 'react-redux';
import { createPastes, updatePastes } from '../Redux/pasteSlice';
import toast, { Toaster } from 'react-hot-toast';

const notify = () => toast.success('Content Copied.');

const ViewPaste = () => {

  const {id} = useParams();

  const allPastes=useSelector((state)=>state.paste.pastes);

  const paste = allPastes.filter((p)=>p._id===id)[0];
  console.log(paste)
  return (
    <div className='w-xl mx-auto  p-4'>
        <div className='Title-btn '>
      <input disabled type="text" placeholder='Enter Title Here' className='input' value={paste.Title}
      
      />
      <button onClick={()=>{navigator.clipboard.writeText(paste.Content); notify()} }> Copy Content </button>
    </div>
    <div className='pt-6'>
        <textarea disabled className='textAria' placeholder='Enter Content Here' rows={20}
        value={paste.Content}
        ></textarea>
    </div>
    </div>
  )
}

export default ViewPaste
