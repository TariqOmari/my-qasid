import React from 'react'
import { BrowserRouter, Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Buses from './pages/Buses'
import Orders from './pages/Orders'
import Employees from './pages/Employees'
import Admin from './pages/Admin'
import Sells from './pages/Sells'
import Driver from './pages/Driver'
function App() {
  return (
    <div>


   <BrowserRouter>

 <Routes>
  <Route  path='/'  element={<Home/>}/>
    <Route  path='/login'  element={<Login/>}/>
      <Route  path='/bus'  element={<Buses/>}/>
        <Route  path='/orders'  element={<Orders/>}/>
      <Route  path='/employees'  element={<Employees/>}/>
      <Route  path='/admins'  element={<Admin/>}/>
        <Route  path='/sells'  element={<Sells/>}/>
         <Route  path='/driver'  element={<Driver/>}/>
 </Routes>
   
   </BrowserRouter>







      
    </div>
  )
}

export default App
