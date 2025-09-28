// import React from 'react'

// const App = () => {
//   return (
//     <div>App</div>
//   )
// }

// export default App


import { Route, Routes } from 'react-router-dom';
import About from './pages/About/About';
import Accessorie from './pages/Accessories/Accessories';
import Cart from './pages/Cart/Cart';
import Catalog from './pages/Catalog/Catalog';
import HomePage from './pages/HomePage/HomePage';
import Mixers from './pages/Mixers/Mixers';
import Promotions from './pages/Promotions/Promotions';
import Showers from './pages/Showers/Showers';
import Showersys from './pages/Showersys/Showersys';
import Spouts from './pages/Spouts/Spouts';
import QuestionPage from './pages/QuestionPage/QuestionPage';
// import Accessories from './pages/Accessories/Accessories';
// import { useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'


const App = () => {
  //  const navigate = useNavigate()

  // useEffect(() => {
  //   navigate('/')
  // }, [navigate])
  return (
    <div>
       <Routes>
        
          <Route index element={<HomePage />} />
          {/* <Route index element={<Catalog/>}/> */}
       <Route path="/catalog" element={<Catalog/>} />
       <Route path="/all-promotions" element={<Promotions/>} />
       <Route path="/mixers" element={<Mixers/>} />
       <Route path="/shower-systems" element={<Showersys/>} />
       <Route path="/shower-stands" element={<Showers/>} />
       <Route path="/spouts" element={<Spouts/>} />
       <Route path="/accessories" element={<Accessorie/>} />
       <Route path="/cart" element={<Cart/>} />
       <Route path="/about-company" element={<About/>} />
      {/* <Route path='/question' element={<Question/>}/> */}
      <Route path='/question' element={<QuestionPage/>}/>
      </Routes>
    </div>
  )
}

export default App