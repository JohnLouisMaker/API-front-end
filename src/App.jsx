import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "../src/pages/home";
import Login from "../src/pages/login";
import SignUp from "./pages/signUp";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}
