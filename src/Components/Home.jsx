import React, { useEffect, useRef, useState } from 'react'
import '../Home.css';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createPastes, updatePastes } from '../Redux/pasteSlice';
import toast, { Toaster } from 'react-hot-toast';

const Home = () => {

  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get('pasteId');
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      console.log(paste.Title);
      // console.log('value is',allPastes[0].Title);

      setTitle(paste.Title);
      setValue(paste.Content);
    }

  }, [pasteId])

  const date = new Date();

  const options = {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  };

  const inputRef = useRef();
  const textAriaRef = useRef();


  function createPaste() {



    const paste = {
      Title: title,
      Content: value,
      _id: pasteId ||
        Date.now().toString(36),
      createdAt: new Date().toLocaleDateString("en-GB", {
        weekday: "long", day: "2-digit", month: "long", year: "numeric"
      }),
    }



    // console.log(inputRef.current.value);
    // console.log(textAriaRef.current.value);





    // console.log(formatted);
    // 👉 Wednesday, 03 September 2025


    if (pasteId) {
      //Updation

      if (inputRef.current.value == '' || textAriaRef.current.value == '') {

        toast.error("Please Fill Properties");
      } else {

        dispatch(updatePastes(paste));
        toast.success("Paste Updated Succesfully");
        //After Creation or Updation
        setTitle('');
        setValue('');
        setSearchParams({});
      }


    } else {
      //Creation
      if (inputRef.current.value == '' || textAriaRef.current.value == '') {

        toast.error("Please Fill Properties");
      } else {

        dispatch(createPastes(paste));
        //After Creation or Updation
        setTitle('');
        setValue('');
        setSearchParams({});
      }

    }



    // toast.success('data submited');
  }
  return (
    <div className='w-xl mx-auto  p-4'>
      <div className='Title-btn '>
        <input ref={inputRef} type="text" required placeholder='Enter Title Here' className='input border-purple-500' value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={createPaste}> {pasteId ? "Update My Paste" : "Create My Paste"} </button>
      </div>
      <div className='pt-6'>
        <textarea ref={textAriaRef} className='textAria' required placeholder='Enter Content Here' rows={20}
          value={value} onChange={(e) => setValue(e.target.value)}
        ></textarea>
      </div>
    </div>
  )
}

export default Home
