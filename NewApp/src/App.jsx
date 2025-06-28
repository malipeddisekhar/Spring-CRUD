// import './App.css'
// import Register from './Components/Register'
// import Login from './Components/Login'
// function App() {
//   return (
//     <>
//     <h1>This is the Main app</h1>
//     <Register/>
//     <Login/>
//     </>
//   )
// }

// export default App
import './App.css'
import './index.css'
import './Main.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from './Components/Register'
import Login from './Components/Login'
import Home from './Components/Home'
import Admin from './Components/Admin'
import Update from './Components/Update'
import Delete from './Components/Delete'
import Viewall from './Components/Viewall'
function App() {
  return (
    <>
    <h1>This is the Main app</h1>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/reg' element={<Register/>}/>
    <Route path='/log' element={<Login/>}/>
    <Route path='/adm' element={<Admin/>}/>
    <Route path='/upd' element={<Update/>}/>
    <Route path='/del' element={<Delete/>}/>
    <Route path='/vall' element={<Viewall/>}/>
   </Routes>
   </BrowserRouter>
    </>
  )
}

export default App
