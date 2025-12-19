import React from 'react'
import { BrowserRouter,Routes,Route, Link} from 'react-router-dom';
import Home from './Home';

import RegistrationForm from './RegistrationForm';
import Login from './Login';
import Dashboard from './Dashboard';
function AppRouter() {
  return (
    
    <div>
      <BrowserRouter>
     
           <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/register' element={<RegistrationForm/>}></Route>
            <Route path='/login' element={<Login/>}></Route>
            <Route path='/Dashboard' element={<Dashboard/>}></Route>
           </Routes>
      </BrowserRouter>
    </div>
  )
}

export default AppRouter
