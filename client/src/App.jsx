import { Routes, Route } from "react-router-dom";
import JobList from './JobList.jsx';
import JobCard from './JobCard.jsx';
import JobForm from './JobForm.jsx';

function App() {
  return(
    <Routes>
      <Route element={<JobList/>} path='/'></Route>
      <Route element={<JobCard/>}></Route>
      <Route element={<JobForm/>} path='/add'></Route>
      <Route element={<JobForm/>} path='/edit/:id'></Route>
    </Routes>
  )
}

export default App
