import { BrowserRouter, Routes, Route, NavLink } from 'react-router'
import {useState } from 'react'

import Home from './Pages/Home'
import Login from './Pages/Login'
import Layout from './Components/Layout'
import Favourite from './Pages/Favourite'
import Gallery from './Pages/Gallery'
import Protected from './Pages/Protected'

import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
    <BrowserRouter>
    <Routes>
       <Route
          path="/"
          element={
            <Layout isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
          }
        ></Route>
      <Route path='/' element={<Layout />}>
      <Route index  element={<Home />} />
      <Route path='/gallery/:id' element={<Gallery />} />
      <Route path="login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
      <Route
            path="favorites"
            element={
              <Protected isLoggedIn={isLoggedIn}>
                <Favourite />
              </Protected>
            }
          />
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App