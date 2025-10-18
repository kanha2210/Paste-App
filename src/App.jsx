import './App.css'
import {  createBrowserRouter, RouterProvider} from "react-router"; 
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Pastes from './Components/Pastes';
import ViewPaste from './Components/ViewPaste';
import { Toaster } from 'react-hot-toast'



function App() {

  const router=createBrowserRouter(
    [
      {
        path:'/',
        element:
        <>
          <Navbar/>
          <Home/>
        </>
      },
      {
        path:'/pastes',
        element:
        <>
          <Navbar/>
          <Pastes/>
        </>
      },
      {
        path:'/pastes/:id',
        element:
        <>
          <Navbar/>
          <ViewPaste/>
        </>
      },
    ]
  );

  return (
    < >
      <RouterProvider router={router}/>
      <Toaster position="top-center" reverseOrder={false} />
      
    </>
  )
}

export default App
