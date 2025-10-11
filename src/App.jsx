import { Route, Routes } from 'react-router-dom';
import About from './pages/About/About';
import Catalog from './pages/Catalog/Catalog';
import HomePage from './pages/HomePage/HomePage';
import Promotions from './pages/Promotions/Promotions';
import QuestionPage from './pages/QuestionPage/QuestionPage';

const App = () => {

  return (
    <div>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/all-promotions" element={<Promotions />} />
        <Route path="/about-company" element={<About />} />
        <Route path='/question' element={<QuestionPage />} />
      </Routes>
    </div>
  )
}

export default App