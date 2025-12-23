import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-[#f7f6f4] dark:bg-gray-900 text-gray-900 dark:text-gray-100">

        <Header dark={dark} toggleDark={() => setDark(!dark)} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>

        <footer className="text-center py-6 text-sm opacity-60">
          © 2025 InteriorWorks 
        All rights reserved.

        </footer>
        
      </div>
    </div>
  );
}
