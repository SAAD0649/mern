import { Routes, Route } from "react-router-dom";
import ListUser from "./getuser/getuser.jsx";
import Newuser from "./newuser/newuser.jsx";
import Update from "./updateuser/updateuser.jsx"
function App() {
  return (
    <Routes>
      <Route path="/" element={<ListUser />} />
      <Route path="/newuser" element={<Newuser />} />
      <Route path="/update/:id" element={<Update />} />
      
    </Routes>
  );
}

export default App;

