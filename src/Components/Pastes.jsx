import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../Redux/pasteSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import '../pastes.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy, faEye, faPenToSquare, faShareNodes, faTrashCan } from '@fortawesome/free-solid-svg-icons'

const Pastes = () => {

  const pastes = useSelector((state) => state.paste.pastes);
  // console.log(pastes);
  const [search, setSearch] = useState('');

  const dispatch = useDispatch();

  const filteredData = pastes.filter(
    (paste,index) => {
      return paste.Title .toLowerCase().includes(search.toLowerCase());
      // console.log(paste);
    });

  // console.log(filteredData);

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    toast.success("Deleted");
  }

  function handleShare(id) {
    const url = window.location.href;

    navigator.clipboard.writeText(`${url}/${id}`);
    // alert('Url Copied');
    toast.success("URL Copied")

  }
  return (
    <div className='w-xl mx-auto  p-4'>
      <input type="search" className='p-2 rounded-2xl w-xl mt-4 focus:outline-none border-1 border-purple-500'
        value={search} placeholder='Search Here'
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className='flex flex-col gap-5 mt-5'>
        {
          filteredData.length > 0 ? (
            
          filteredData.map(
            (item) => {
              // console.log(item.Title)
              return (
                <div className='border border-slate-400 p-2 ' key={item?._id}>
                  <div className='flex flex-col'>
                    <h2 className=' text-3xl font-bold'>{item.Title}</h2>
                    <p>{item.Content}</p>
                  </div>
                  <div className='flex flex-col'>
                    <div className='flex flex-row gap-4 justify-end'>
                      <button className='cursor-pointer'><Link className='textColor' to={`/?pasteId=${item._id}`}>
                        <FontAwesomeIcon icon={faPenToSquare} /></Link></button>
                      <button className='cursor-pointer' onClick={() => handleDelete(item._id)}>
                        <FontAwesomeIcon icon={faTrashCan} />
                      </button>
                      <button className='cursor-pointer' onClick={() => handleShare(item._id)}>
                        <FontAwesomeIcon icon={faShareNodes} />
                      </button>
                      <button className='cursor-pointer' ><Link className='textColor' to={`/pastes/${item._id}`}>
                        <FontAwesomeIcon icon={faEye} />
                      </Link></button>
                      <button className='cursor-pointer' onClick={() => {
                        navigator.clipboard.writeText(item.Content);
                        toast.success("Copied to Clipboard")
                      }}> <FontAwesomeIcon icon={faCopy} /></button>
                    </div>
                    <div>{item.createdAt}</div>
                  </div>
                </div>
              )

            }
          

          )
          ) : (
            <div className="text-2xl text-center w-full text-chileanFire-500">
                No Data Found
              </div>
          )
        
        
        }
      </div>
    </div>
  )
}

export default Pastes
