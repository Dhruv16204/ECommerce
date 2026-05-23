import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from './pages/Login'
import ProtectedRoute from './routes/ProtectedRoute'
import Home from './pages/Home'
import Checkout from './pages/Checkout'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/home' element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path='/checkout' element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App


