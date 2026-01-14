
import './components/css/style.scss'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './components/auth/Register'
import Login from './components/auth/Login';
import Dashboard from './components/admin/Dashboard';
import ProtectedRoute from "./components/admin/ProtectedRoutes";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  

  return (
    <>
      
        <Routes>
          <Route path='/' element={<Register/>}></Route>
          <Route path='/login' element={<Login/>}></Route>

          {/* protected routes*/}
         
            <Route path='/dashboard' element={
                <ProtectedRoute>
                    <Dashboard/>
                </ProtectedRoute>
              }>
            </Route>
         
        </Routes>
      
    </>
  )
}

export default App
