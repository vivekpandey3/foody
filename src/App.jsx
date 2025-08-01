import {BrowserRouter ,Routes,Route}  from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Meals from './Pages/Meals'
import MealDetail from './Components/MealDetail'
import NotFound from './Components/NotFound'

const App =() =>{
  return(
    <BrowserRouter>
    <Navbar></Navbar>
    <Routes>
      <Route path='/' element={<Home/>}/>
    <Route path='/meals' element={<Meals/>}/>
    <Route path='/meal/:idMeal' element={<MealDetail/>}/>
            <Route path="*" element={<NotFound />} />
    </Routes>
    </BrowserRouter>
  )
}
export default App