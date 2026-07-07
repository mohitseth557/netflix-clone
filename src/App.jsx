import React from 'react'
import Home from './pages/home'
import Signin from './pages/signin'
import Browse from './pages/browse'
import {BrowserRouter ,Routes ,Route } from 'react-router-dom'

const App = () => {
  return (
     <BrowserRouter>
     <Routes>
     <Route path='/' element={<Home />} />
     <Route path='/signin' element={<Signin />}/>
    <Route path='/browse' element={<Browse />}/>

    
    
     </Routes>
     </BrowserRouter>
  )
}

export default App         