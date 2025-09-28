import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom'
import Login from './pages/Login'
import SignUp from './pages/Signup'
import Home from './pages/Home'
import RefreshHandler from './utils/RefreshHandler'

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const PrivateRoute =({element})=>{
    return isAuthenticated? element : <Navigate to ='/login'/>
  }

  return (
    <>
    <RefreshHandler setIsAuthenticated={setIsAuthenticated}/>
    <Routes>
      <Route path='/' element={<Navigate to ="/login" />}/>
      <Route path='/login' element={<Login/>} />
      <Route path='/signUp' element={<SignUp/>} />
      <Route path='/home' element={<PrivateRoute element={<Home/>}/>}/>
    </Routes>
    </>
  )
}

export default App
