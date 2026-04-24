import { Routes, Route } from "react-router-dom";
import JobList from './JobList.jsx';
import ProtectedRoute from './ProtectedRoute.jsx'
import JobForm from './JobForm.jsx';
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'

function App() {
  return(
    <Routes>
      <Route element={<Login/>} path='/auth/login'></Route>
      <Route element={<Register/>} path='/auth/register'></Route>
      <Route element={<ProtectedRoute><JobList/></ProtectedRoute>} path='/'></Route>
      <Route element={<ProtectedRoute><JobForm/></ProtectedRoute>} path='/add'></Route>
      <Route element={<ProtectedRoute><JobForm/></ProtectedRoute>} path='/edit/:id'></Route>
    </Routes>
  )
}

export default App
