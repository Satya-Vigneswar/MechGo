// import React from 'react';
// import HelloTeam from './HelloTeam';
// import Interface from './Interface';

// function App() {
//   return (
//     <div>
//       <Interface/>
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Interface from "./Interface";
import Register from "./Register/Register";
import MechRegister from "./Register/MechRegitser";
import UserRegister from "./Register/UserRegister";
import Login from "./Register/Login";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Interface />} />
        <Route path="/Register/*" element={<Register/>}/>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/mech/register" element={<MechRegister/>} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
