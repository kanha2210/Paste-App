import { createSlice } from '@reduxjs/toolkit'
import toast, { Toaster } from 'react-hot-toast';

const notify = () => toast.success('Paste Created Succesfully.');

const initialState = {
  pastes: localStorage.getItem('pastes') ? JSON.parse(localStorage.getItem("pastes")) : [],
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    createPastes: (state, action) => {
      const paste=action.payload;
      state.pastes.push(paste);
      
      localStorage.setItem('Pastes', JSON.stringify(state.pastes));
      notify();
      
      // toast('Paste Created Succesfully.');
      // alert('Paste Created Succesfully.');
    },
    updatePastes: (state, action) => {

      const paste = action.payload;

      const index = state.pastes.findIndex( (item) => item._id === paste._id );

      if( index>=0 ){

        state.pastes[index] = paste;
        localStorage.setItem('pastes',JSON.stringify(state.pastes));

      }
      
       
    },
    deleteAllPastes: (state, action) => {

      state.pastes=[];

      localStorage.removeItem("pastes");
       
    },
    removeFromPastes: (state, action) => {

      const pasteId=action.payload;
      console.log(pasteId);

      const index=state.pastes.findIndex((item)=> item._id===pasteId);

      if(index>=0){
        state.pastes.splice(index,1);

        localStorage.setItem("pastes",JSON.stringify(state.pastes));
      }
       
    },
  },
})

// Action creators are generated for each case reducer function
export const { createPastes, updatePastes, deleteAllPastes, removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer