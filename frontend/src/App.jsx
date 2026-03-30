import React from 'react'
import {
 BrowserRouter as Router,
 Routes,
 Route,
 Navigate
} from 'react-router-dom'

import Login from './pages/Auth/Login'
import SignUp from './pages/Auth/SignUp'
import Home from './pages/Dashboard/Home'
import Profile from './pages/Dashboard/Profile'
import Note from './pages/Dashboard/Note'


const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element ={<Root />}/>
          <Route path='/login' element={<Login />}/>
          <Route path='/signup' element={<SignUp />}/>
          <Route path='/home' element={<Home />}/>
          <Route path='/profile' element={<Profile />}/>
          <Route path='/note' element={<Note />}/>

        </Routes>
      </Router>
    </div>
  )
}

const Root = () =>{
  //Check if token already exist in localstorage.
  const isAuthenticated = !!localStorage.getItem('token');

  //Redirect to home if Authenticated, otherwise redirect to login.
  return isAuthenticated ? (
    <Navigate to='/home'/>
  ) :(
    <Navigate to='/login'/>
  )
}

export default App
