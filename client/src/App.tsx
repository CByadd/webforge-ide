import { useEffect, useRef } from 'react'
import io, { Socket } from 'socket.io-client'
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import Home from './pages/Home';
import Playground from './pages/Playground';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import './styles/global.css'

function App() {
  const socketRef = useRef<Socket>()

  // useEffect(() => {
  //   let socket: Socket = io(`${import.meta.env.VITE_SOCKET_URL}`, {
  //     auth: {
  //       token: "loggedInUser_id"
  //     }
  //   })
  //   socket.on("connect", () => {
  //     console.log("User is connected to DOCKER")
  //   })
  //   socketRef.current = socket;
  // }, [])

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    }, {
      path: "/playground/:containerID",
      //@ts-ignore
      element: <Playground mainSocket={socketRef.current} />
    },
    {
      path: "/dashboard",
      //@ts-ignore
      element: <Dashboard socket={socketRef.current} />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />
    }
  ])


  return (
    <div className='app_container'>
      <div className='app'>
        <RouterProvider router={routes} />
      </div>
    </div>
  )
}

export default App
