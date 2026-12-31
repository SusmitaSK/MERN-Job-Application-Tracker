import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>Job Application Tracker &middot; MERN Stack Project</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
