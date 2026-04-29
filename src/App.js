import { BrowserRouter, Routes, Route } from "react-router-dom";

import Om from "./page_om/om";
import Emp from "./emp_1/emp";
import Hor from "./Hor_1/hor";
import Login from "./page_login/log";
import Mpp from "./gestion/ge";
import Mpi from "./Des/des";
import Cep from "./Cempl/cempl";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Om />} />
        <Route path="/om" element={<Om />} />
        <Route path="/emp" element={<Emp />} />
        <Route path="/hor" element={<Hor />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ge" element={<Mpp />} />
        <Route path="/des" element={<Mpi />} />
         <Route path="/cempl" element={<Cep />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;