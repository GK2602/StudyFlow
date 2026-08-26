import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./Pages/Login"
import DashBoard from "./Pages/DashBoard"
import CreateAccount from "./Pages/CreateAccount";
import { UserProvider } from "./Reducer/UserContext.jsx";
import NewTasks from "./Pages/Tasks/NewTasks.jsx";

function Routess() {

  return (
    <BrowserRouter>
      <UserProvider>

        <Routes>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/createAccount" element={<CreateAccount />} />
          <Route path="/DashBoard" element={<DashBoard />} />

          <Route path="/NewTasks" element={<NewTasks />} />


        </Routes>
      </UserProvider>
    </BrowserRouter>

  )

}
export default Routess;
